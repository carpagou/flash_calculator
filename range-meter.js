// All coordinates are normalized XR view coordinates. getDepthInMeters applies
// the view-to-depth transform and converts the native depth units to meters.
function sampleRangeSubject(info) {
  if (!info || info.width < 32 || info.height < 32) return {state: "missing"};
  const read = (x, y) => info.getDepthInMeters(x, y);
  const valid = distance => Number.isFinite(distance) && distance > 0;
  const center = read(0.5, 0.5);
  if (!valid(center)) return {state: "missing"};

  const patch = [];
  for (const x of [-0.025, 0, 0.025]) {
    for (const y of [-0.025, 0, 0.025]) {
      const distance = read(0.5 + x, 0.5 + y);
      if (!valid(distance)) return {state: "missing"};
      patch.push(distance);
    }
  }
  const tolerance = Math.max(0.035, center * 0.035);
  if (Math.max(...patch) - Math.min(...patch) > tolerance) return {state: "unstable"};

  // Look for a foreground silhouette with farther depth on both sides.
  // A flat wall, an edge, or a gap between nearer subjects is ambiguous.
  const separation = Math.max(0.15, center * 0.1);
  let hasBackground = false;
  for (const radius of [0.08, 0.16, 0.28, 0.4]) {
    let farOnBothSides = true;
    for (const sign of [-1, 1]) {
      for (const y of [-0.04, 0, 0.04]) {
        const side = read(0.5 + sign * radius, 0.5 + y);
        if (valid(side) && side < center - tolerance) return {state: "background"};
        if (!valid(side) || side < center + separation) farOnBothSides = false;
      }
    }
    hasBackground ||= farOnBothSides;
  }
  return hasBackground ? {state: "sample", meters: patch.sort((a, b) => a - b)[4]} : {state: "background"};
}

function setupRangeMeter($, tr, onExit) {
  const overlay = $("rangeView"), number = $("rangeMeters"), status = $("rangeTracking");
  const shutter = $("rangeShutter"), input = $("distanceInput");
  const maxAge = 250;
  const copy = {
    opening: ["거리계를 시작하고 있습니다.", "Starting the rangefinder."],
    missing: ["깊이 정보가 부족합니다. 피사체를 조준하고 휴대폰을 천천히 옆으로 움직이세요.", "Depth is unavailable. Aim at the subject and move the phone slowly sideways."],
    background: ["피사체와 배경을 구분하기 어렵습니다. 몸통을 조준하고 뒤쪽 배경이 양옆에 보이게 하세요.", "Cannot separate the subject from the background. Aim at the torso with the background visible on both sides."],
    unstable: ["거리 변화가 큽니다. 조준점을 피사체에 잠시 유지하세요.", "The depth is changing. Hold the reticle on the subject."],
    tracking: ["위치 추적을 기다리고 있습니다.", "Waiting for position tracking."],
    settling: ["피사체 거리가 안정되는지 확인 중입니다.", "Checking that the subject depth is stable."],
    outOfRange: ["이 거리는 현재 계산기의 입력 범위를 벗어납니다.", "This distance is outside the current calculator range."],
    stable: ["중앙 피사체의 추정 거리", "Estimated distance to the centered subject"]
  };
  let active = null;
  function display(state, meters) {
    const value = state === "stable" ? meters.toFixed(2) + " m" : "—";
    if (number.textContent !== value) number.textContent = value;
    const message = tr(...copy[state]);
    if (status.textContent !== message) status.textContent = message;
    shutter.disabled = state !== "stable";
    overlay.dataset.state = state;
  }
  function invalidate(run, state) {
    run.reading = null;
    run.samples.length = 0;
    clearTimeout(run.expire);
    display(state);
  }
  function observe(run, sample, time) {
    const age = performance.now() - time;
    if (!Number.isFinite(age) || age >= maxAge || age < -100) return invalidate(run, "tracking");
    if (sample.state !== "sample") return invalidate(run, sample.state);
    const samples = run.samples;
    const previous = samples.at(-1);
    if (previous && (time <= previous.time || time - previous.time >= maxAge)) {
      invalidate(run, "tracking");
      return;
    }
    while (samples.length && time - samples[0].time > 450) samples.shift();
    const tolerance = Math.max(0.035, sample.meters * 0.035);
    const depths = samples.map(s => s.meters).concat(sample.meters).sort((a, b) => a - b);
    const span = depths.at(-1) - depths[0];
    if (span > tolerance) {
      // Allow a 4 cm peak-to-peak noise band only for isolated extrema.
      // A jump or a sustained change still uses the original motion threshold.
      if (span > 0.04 || Math.abs(sample.meters - previous.meters) > tolerance) {
        return invalidate(run, "unstable");
      }
      let low = sample.meters, high = sample.meters;
      for (let i = 1; i < samples.length; i++) {
        const next = samples[i + 1]?.meters ?? sample.meters;
        const middle = [samples[i - 1].meters, samples[i].meters, next].sort((a, b) => a - b)[1];
        low = Math.min(low, middle);
        high = Math.max(high, middle);
      }
      if (high - low > tolerance) return invalidate(run, "unstable");
    }
    samples.push({time, meters: sample.meters});
    if (samples.length >= 5 && time - samples[0].time >= 200) {
      const median = depths[Math.floor(depths.length / 2)];
      if (median < Number(input.min) || median > Number(input.max)) return invalidate(run, "outOfRange");
      const meters = Number(median.toFixed(2));
      run.reading = {meters, time: Math.min(time, performance.now())};
      display("stable", meters);
    } else {
      run.reading = null;
      display("settling");
    }
    clearTimeout(run.expire);
    run.expire = setTimeout(() => { if (active === run) invalidate(run, "tracking"); }, Math.max(0, maxAge - age));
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
      else observe(run, sampleRangeSubject(frame.getDepthInformation(pose.views[0])), time);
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
  shutter.addEventListener("click", () => {
    const run = active;
    if (!run?.reading) return;
    // Timers and XR frames may be delayed while the browser handles a gesture.
    if (document.hidden || run.session.visibilityState !== "visible" ||
        performance.now() - run.reading.time >= maxAge) {
      invalidate(run, "tracking");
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
