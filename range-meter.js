// Normalized XR view coordinates. getDepthInMeters applies the depth transform.
function rangeMedian(values) {
  values.sort((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
}

function sampleRangeSubject(info, portrait) {
  if (!info || info.width < 32 || info.height < 32) return {state: "missing"};
  const read = (x, y) => info.getDepthInMeters(0.5 + x, 0.5 + y);
  const valid = value => Number.isFinite(value) && value > 0;
  const center = read(0, 0);
  if (!valid(center)) return {state: "missing"};

  // A majority alone can put the reticle on the wrong side of an edge.
  // Require support for the center on both axes, including each side of it.
  const tolerance = Math.max(0.025, center * 0.05);
  function patch(radius) {
    const depths = [center];
    let count = 1;
    let left = false, right = false, above = false, below = false;
    for (const x of [-radius, 0, radius]) {
      for (const y of [-radius, 0, radius]) {
        if (!x && !y) continue;
        const depth = read(x, y);
        if (!valid(depth)) continue;
        count++;
        if (Math.abs(depth - center) > tolerance) continue;
        depths.push(depth);
        if (x < 0) left = true;
        if (x > 0) right = true;
        if (y < 0) above = true;
        if (y > 0) below = true;
      }
    }
    if (count < 6) return {state: "missing"};
    if (depths.length < 6 || !left || !right || !above || !below) return {state: "mixed"};
    return {state: "sample", meters: rangeMedian(depths)};
  }

  const wide = patch(0.025);
  if (!portrait) {
    if (wide.state === "sample") return wide;
    // Keep adjacent probes at least one depth pixel apart on coarse maps.
    const radius = Math.max(0.0125, 1 / Math.min(info.width, info.height));
    return radius < 0.025 ? patch(radius) : wide;
  }
  if (wide.state !== "sample") return wide;

  const separation = Math.max(0.15, wide.meters * 0.1);
  let hasBackground = false;
  for (const radius of [0.08, 0.16, 0.28, 0.4]) {
    let farOnBothSides = true;
    for (const sign of [-1, 1]) {
      let far = 0, near = 0;
      for (const y of [-0.04, 0, 0.04]) {
        const side = read(sign * radius, y);
        if (!valid(side)) continue;
        if (side <= wide.meters - separation) near++;
        if (side >= wide.meters + separation) far++;
      }
      if (near >= 2) return {state: "foreground"};
      if (far < 2) farOnBothSides = false;
    }
    hasBackground ||= farOnBothSides;
  }
  return hasBackground ? wide : {state: "background"};
}

// Reject motion before smoothing. Weight recent readings more heavily and
// limit the influence of isolated spikes around the temporal median.
function stableRange(samples, time) {
  const depths = samples.map(s => s.meters);
  const median = rangeMedian(depths);
  const change = Math.max(0.035, median * 0.035);
  const latest = samples.at(-1).meters;
  const previous = samples.at(-2);
  if (previous && Math.abs(latest - previous.meters) > change) return null;
  if (Math.abs(latest - median) > change || depths.at(-1) - depths[0] > Math.max(0.04, median * 0.05)) return null;

  const band = Math.max(0.02, median * 0.02);
  let sum = 0, weights = 0;
  for (const sample of samples) {
    const weight = 1 - (time - sample.time) / 900;
    const deviation = Math.max(-band, Math.min(band, sample.meters - median));
    sum += weight * (median + deviation);
    weights += weight;
  }
  return sum / weights;
}


function setupRangeMeter($, tr, onExit) {
  const overlay = $("rangeView"), number = $("rangeMeters"), status = $("rangeTracking");
  const shutter = $("rangeShutter"), input = $("distanceInput");
  const modes = $("rangeModes"), modeSlot = $("rangeModeSlot");
  const portrait = $("rangePortrait");
  const maxAge = 250;
  const copy = {
    opening: ["거리계를 시작하고 있습니다.", "Starting the rangefinder."],
    missing: ["깊이 정보가 부족합니다. 피사체를 향한 채 휴대폰을 천천히 옆으로 움직이세요.", "Depth is unavailable. Keep aiming and move the phone slowly sideways."],
    mixed: ["조준점에 여러 거리가 섞여 있습니다. 물체 안쪽으로 조준점을 옮기세요.", "The reticle crosses different depths. Aim farther inside the subject."],
    foreground: ["더 가까운 물체가 감지됐습니다. 인물의 몸통 중앙을 조준하세요.", "A nearer object was detected. Aim at the center of the torso."],
    background: ["양옆의 배경을 구분하기 어렵습니다. 인물 양쪽에 배경이 보이게 하세요.", "Background unclear. Frame the person with background on both sides."],
    unstable: ["거리값이 계속 변합니다. 같은 지점을 잠시 조준하세요.", "Readings are changing. Hold the reticle on one point."],
    tracking: ["위치 추적을 기다리고 있습니다. 무늬가 있는 곳을 비춰 보세요.", "Waiting for tracking. Aim at a textured surface."],
    stale: ["새 측정값을 기다리고 있습니다.", "Waiting for a fresh reading."],
    settling: ["거리를 안정화하고 있습니다.", "Stabilizing the reading."],
    distant: ["먼 거리 추정값입니다. 오차가 커질 수 있습니다.", "Distant estimate. Accuracy may be lower."],
    outOfRange: ["이 거리는 현재 계산기의 입력 범위를 벗어납니다.", "This distance is outside the current calculator range."],
    stable: ["중앙 피사체의 추정 거리", "Estimated distance to the centered subject"]
  };
  let active = null;
  function display(state, meters) {
    const value = state === "stable" ? meters.toFixed(2) + " m" : "—";
    if (number.textContent !== value) number.textContent = value;
    const message = tr(...copy[state === "stable" && meters > 5 ? "distant" : state]);
    if (status.textContent !== message) status.textContent = message;
    shutter.disabled = state !== "stable";
    overlay.dataset.state = state;
  }
  function invalidate(run, state) {
    run.reading = null;
    run.unstable = state === "unstable";
    run.samples.length = 0;
    clearTimeout(run.expire);
    display(state);
  }
  function observe(run, sample, time) {
    const age = performance.now() - time;
    if (!Number.isFinite(age) || age >= maxAge || age < -100) return invalidate(run, "stale");
    if (sample.state !== "sample") return invalidate(run, sample.state);
    const samples = run.samples;
    const previous = samples.at(-1);
    if (previous && (time <= previous.time || time - previous.time >= maxAge)) {
      return invalidate(run, "stale");
    }
    if (sample.meters < Number(input.min) || sample.meters > Number(input.max)) {
      return invalidate(run, "outOfRange");
    }
    while (samples.length && time - samples[0].time > 450) samples.shift();
    samples.push({time, meters: sample.meters});
    const estimate = stableRange(samples, time);
    if (estimate === null) return invalidate(run, "unstable");
    if (samples.length >= 5 && time - samples[0].time >= 200) {
      run.unstable = false;
      const meters = Number(estimate.toFixed(2));
      run.reading = {meters, time: Math.min(time, performance.now())};
      display("stable", meters);
    } else {
      run.reading = null;
      display(run.unstable ? "unstable" : "settling");
    }
    clearTimeout(run.expire);
    run.expire = setTimeout(() => { if (active === run) invalidate(run, "stale"); }, Math.max(0, maxAge - Math.max(0, age)));
  }

  function stop(run, reason, ended = false) {
    if (active !== run) return;
    const meters = reason === "measurementConfirmed" ? run.reading.meters : undefined;
    active = null;
    invalidate(run, "tracking");
    const {session, gl} = run;
    if (session) {
      session.removeEventListener("end", run.onEnd);
      session.removeEventListener("visibilitychange", run.onVisibility);
      if (run.frameId != null) session.cancelAnimationFrame(run.frameId);
      if (!ended) session.end().catch(() => {});
    }
    if (gl) {
      gl.canvas.removeEventListener("webglcontextlost", run.onContextLost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    modeSlot.append(modes);
    overlay.hidden = true;
    delete overlay.dataset.live;
    for (const element of run.siblings) element.inert = false;
    onExit(reason, meters);
  }
  function draw(run, time, frame) {
    if (active !== run) return;
    run.frameId = null;
    try {
      const {session, gl} = run;
      const layer = session.renderState.baseLayer;
      if (layer) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      const pose = frame.getViewerPose(run.space);
      if (!layer || session.visibilityState !== "visible" || !pose || pose.emulatedPosition ||
          pose.views.length !== 1 || pose.views[0].eye !== "none") invalidate(run, "tracking");
      else observe(run, sampleRangeSubject(frame.getDepthInformation(pose.views[0]), portrait.checked), time);
      run.frameId = session.requestAnimationFrame((t, f) => draw(run, t, f));
    } catch {
      stop(run, "measurementError");
    }
  }

  async function start() {
    if (active) return;
    const run = {samples: [], siblings: []};
    active = run;
    for (const element of document.body.children) {
      if (element !== overlay && !element.inert && element.tagName !== "SCRIPT") {
        element.inert = true;
        run.siblings.push(element);
      }
    }
    overlay.prepend(modes);
    overlay.hidden = false;
    display("opening");
    shutter.textContent = tr("셔터 · 거리 확정", "Shutter · Use distance");
    $("rangeStop").textContent = tr("취소", "Cancel");
    $("rangeStop").focus();
    try {
      const session = await navigator.xr.requestSession("immersive-ar", {
        requiredFeatures: ["depth-sensing", "dom-overlay"],
        depthSensing: {usagePreference: ["cpu-optimized"], dataFormatPreference: ["float32", "luminance-alpha"]},
        domOverlay: {root: overlay}
      });
      if (active !== run) { await session.end(); return; }
      run.session = session;
      run.onEnd = () => stop(run, "measurementEnded", true);
      run.onVisibility = () => invalidate(run, "tracking");
      session.addEventListener("end", run.onEnd);
      session.addEventListener("visibilitychange", run.onVisibility);
      if (session.domOverlayState?.type !== "screen" || session.depthUsage !== "cpu-optimized" ||
          !["float32", "luminance-alpha"].includes(session.depthDataFormat) || !window.XRWebGLLayer) {
        return stop(run, "measurementUnavailable");
      }
      const gl = document.createElement("canvas").getContext("webgl", {alpha: true, xrCompatible: true});
      if (!gl) return stop(run, "measurementUnavailable");
      run.gl = gl;
      run.onContextLost = () => stop(run, "measurementError");
      gl.canvas.addEventListener("webglcontextlost", run.onContextLost);
      await gl.makeXRCompatible();
      if (active !== run) return;
      session.updateRenderState({baseLayer: new XRWebGLLayer(session, gl, {alpha: true})});
      gl.clearColor(0, 0, 0, 0);
      run.space = await session.requestReferenceSpace("local");
      if (active !== run) return;
      overlay.dataset.live = "true";
      invalidate(run, "tracking");
      run.frameId = session.requestAnimationFrame((t, f) => draw(run, t, f));
    } catch (error) {
      const reasons = {NotAllowedError: "denied", SecurityError: "blocked", NotSupportedError: "measurementUnavailable"};
      stop(run, reasons[error.name] || "measurementError");
    }
  }
  modes.addEventListener("change", () => {
    if (active) invalidate(active, "settling");
  });
  shutter.addEventListener("click", () => {
    const run = active;
    if (!run?.reading) return;
    // Timers and XR frames may be delayed while the browser handles a gesture.
    if (document.hidden || run.session.visibilityState !== "visible" ||
        performance.now() - run.reading.time >= maxAge) {
      invalidate(run, "stale");
      return;
    }
    stop(run, "measurementConfirmed");
  });
  $("rangeStop").addEventListener("click", () => { if (active) stop(active, "measurementEnded"); });
  overlay.addEventListener("keydown", event => {
    if (event.key === "Escape" && active) stop(active, "measurementEnded");
  });
  window.addEventListener("pagehide", () => { if (active) stop(active, "measurementEnded"); });
  return {start};
}
