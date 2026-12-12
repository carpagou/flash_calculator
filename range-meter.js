// Normalized XR view coordinates. getDepthInMeters applies the depth transform.
function rangeMedian(values) {
  values.sort((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
}

function sampleRangeSubject(info, portrait, limit) {
  if (!info || info.width < 32 || info.height < 32) return {state: "missing"};
  const read = (x, y) => info.getDepthInMeters(0.5 + x, 0.5 + y);
  const valid = value => Number.isFinite(value) && value > 0;
  const center = read(0, 0);
  if (!valid(center)) return {state: "missing"};
  if (center < 0.5) return {state: "near"};
  if (center > limit) return {state: "far"};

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
    const meters = rangeMedian(depths);
    if (meters < 0.5) return {state: "near"};
    if (meters > limit) return {state: "far"};
    return {state: "sample", meters};
  }

  const wide = patch(0.025);
  if (!portrait) {
    if (wide.state !== "mixed" && wide.state !== "missing") return wide;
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


// Measure sideways displacement along the initial view's right axis in local XR space.
// Do not accumulate jitter or count a turn in place as sideways movement.
function scanSpace(run, matrix, time) {
  const x = matrix[12], y = matrix[13], z = matrix[14];
  let scan = run.scan;
  if (!scan || time - scan.last >= 250 ||
      Math.hypot(x - scan.x, y - scan.y, z - scan.z) > 0.35) {
    scan = run.scan = {
      origin: [x, y, z], right: [matrix[0], matrix[1], matrix[2]],
      start: time, count: 0, low: 0, high: 0
    };
  }
  scan.x = x; scan.y = y; scan.z = z;
  scan.last = time;
  scan.count++;
  const offset = (x - scan.origin[0]) * scan.right[0] +
    (y - scan.origin[1]) * scan.right[1] + (z - scan.origin[2]) * scan.right[2];
  scan.low = Math.min(scan.low, offset);
  scan.high = Math.max(scan.high, offset);
  // Allow for the precision of the XR transform's Float32Array at 10 cm.
  const motion = Math.min(1, (scan.high - scan.low + 1e-6) / 0.1);
  const depth = Math.min(1, scan.count / 8, (time - scan.start) / 350);
  return Math.floor(100 * (motion * 0.7 + depth * 0.3));
}

function setupRangeMeter($, tr, onExit) {
  const overlay = $("rangeView"), number = $("rangeMeters"), status = $("rangeTracking");
  const shutter = $("rangeShutter"), input = $("distanceInput");
  const modes = $("rangeModes"), modeSlot = $("rangeModeSlot");
  const portrait = $("rangePortrait"), quality = $("rangeQuality");
  const progress = $("rangeProgress"), scan = $("rangeScan");
  const maxAge = 250;
  const copy = {
    opening: ["거리계를 시작하고 있습니다.", "Starting the rangefinder."],
    scanning: ["0.5~1m 앞의 물체를 비추며 휴대폰을 좌우로 10~20cm 천천히 옮기세요.", "Aim at an object 0.5–1 m away. Slowly move the phone 10–20 cm sideways."],
    prepared: ["플래시 위치에서 피사체를 조준하세요.", "Aim at your subject from the flash position."],
    missing: ["깊이 정보가 부족합니다. 무늬가 있는 곳을 비추며 천천히 옆으로 움직이세요.", "Depth is unavailable. Aim at a textured surface and move slowly sideways."],
    mixed: ["여러 거리가 섞여 있습니다. 물체 안쪽을 조준하세요.", "The reticle crosses different depths. Aim farther inside the subject."],
    foreground: ["더 가까운 물체가 감지됐습니다. 인물의 몸통 중앙을 조준하세요.", "A nearer object was detected. Aim at the center of the torso."],
    background: ["인물 양쪽에 배경이 보이게 하세요.", "Frame the person with background on both sides."],
    unstable: ["거리값이 계속 변합니다. 같은 지점을 잠시 조준하세요.", "Readings are changing. Hold the reticle on one point."],
    tracking: ["위치 추적을 기다리고 있습니다. 무늬가 있는 곳을 비춰 보세요.", "Waiting for tracking. Aim at a textured surface."],
    stale: ["새 측정값을 기다리고 있습니다.", "Waiting for a fresh reading."],
    settling: ["같은 지점을 잠시 조준하세요.", "Hold the reticle on one point."],
    checking: ["거리값을 한 번 더 확인하고 있습니다.", "Checking a second set of readings."],
    near: ["너무 가깝습니다. 0.5m 이상 떨어지세요.", "Too close. Move back to at least 0.5 m."],
    far: ["측정 상한을 넘었습니다. 더 가까이 가거나 직접 입력하세요.", "Above the limit. Move closer or enter the distance manually."],
    stable: ["중앙 피사체의 추정 거리", "Estimated distance to the centered subject"]
  };
  const labels = {
    scan: ["공간 인식 중", "Scanning"],
    ready: ["측정 준비 완료", "Ready"],
    good: ["측정 안정", "Stable"],
    check: ["확인 중", "Checking"],
    retry: ["재측정 필요", "Retry"]
  };
  let active = null;
  function display(state, meters) {
    const stable = state === "stable";
    const preparing = active && !active.ready;
    const level = stable ? "good" : state === "prepared" ? "ready" :
      state === "scanning" || state === "opening" ? "scan" :
      state === "checking" || state === "settling" ? "check" : "retry";
    const value = stable ? meters.toFixed(2) + " m" : "—";
    if (number.textContent !== value) number.textContent = value;
    if (overlay.dataset.state !== state) {
      quality.textContent = tr(...labels[level]);
      status.textContent = tr(...copy[state]);
      overlay.dataset.state = state;
      overlay.dataset.quality = level;
    }
    scan.hidden = !preparing;
    number.hidden = !!preparing;
    shutter.disabled = !stable;
  }
  function setProgress(percent) {
    if (progress.value !== percent) progress.value = percent;
    const label = percent + "%";
    if ($("rangePercent").textContent !== label) $("rangePercent").textContent = label;
  }
  function invalidate(run, state) {
    run.reading = null;
    run.check = null;
    run.samples.length = 0;
    clearTimeout(run.expire);
    if (state === "tracking") {
      run.ready = false;
      run.lastFrame = null;
    }
    if (!run.ready && (state === "tracking" || state === "stale" || state === "far" || state === "near")) {
      run.scan = null;
      setProgress(0);
    }
    if (run.ready) run.recheck = true;
    display(state);
  }
  function observe(run, info, matrix, time) {
    const age = performance.now() - time;
    if (!Number.isFinite(age) || age >= maxAge || age < -100 ||
        (run.lastFrame != null && time <= run.lastFrame)) return invalidate(run, "stale");
    const gap = run.lastFrame != null && time - run.lastFrame >= maxAge;
    run.lastFrame = time;
    if (gap) return invalidate(run, "stale");
    const sample = sampleRangeSubject(info, run.ready && portrait.checked, run.limit);
    if (sample.state !== "sample") return invalidate(run, sample.state);
    clearTimeout(run.expire);
    run.expire = setTimeout(() => {
      if (active === run) invalidate(run, "stale");
    }, maxAge - Math.max(0, age));

    if (!run.ready) {
      const percent = scanSpace(run, matrix, time);
      setProgress(percent);
      if (percent < 100) return display("scanning");
      run.ready = true;
      run.scan = null;
      run.recheck = true;
      return display("prepared");
    }

    const samples = run.samples;
    while (samples.length && time - samples[0].time > 450) samples.shift();
    samples.push({time, meters: sample.meters});
    let estimate = stableRange(samples, time);
    if (estimate === null) return invalidate(run, "unstable");
    if (samples.length < 5 || time - samples[0].time < (run.outdoor ? 300 : 200)) {
      if (run.reading) return invalidate(run, "stale");
      if (overlay.dataset.state !== "unstable") display(run.check ? "checking" : "settling");
      return;
    }

    // The first reading, outdoor readings and recovery after a bad frame need
    // two disjoint stable windows. Neither the scan nor a failed window counts.
    if (run.check) {
      if (Math.abs(estimate - run.check.meters) > Math.max(0.035, estimate * 0.035)) {
        return invalidate(run, "unstable");
      }
      // Smooth over the original 450 ms window only after both sets agree.
      samples.unshift(...run.check.samples.filter(s => time - s.time <= 450));
      estimate = stableRange(samples, time);
      if (estimate === null) return invalidate(run, "unstable");
      run.check = null;
      run.recheck = false;
    } else if (run.recheck) {
      run.check = {meters: estimate, samples};
      run.samples = [];
      return display("checking");
    }
    // The raw center and patch median were checked before smoothing.
    // The rounded result must also fit the calculator.
    const meters = Number(estimate.toFixed(2));
    if (meters < Math.max(0.5, Number(input.min))) return invalidate(run, "near");
    if (meters > Math.min(run.limit, Number(input.max))) return invalidate(run, "far");
    run.reading = {meters, time: Math.min(time, performance.now())};
    display("stable", meters);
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
    delete overlay.dataset.state;
    delete overlay.dataset.quality;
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
      const matrix = pose?.transform?.matrix;
      if (!matrix || matrix.length !== 16 || !Number.isFinite(matrix[0] + matrix[1] + matrix[2] +
          matrix[12] + matrix[13] + matrix[14]) || !layer || session.visibilityState !== "visible" || !pose || pose.emulatedPosition ||
          pose.views.length !== 1 || pose.views[0].eye !== "none") invalidate(run, "tracking");
      else observe(run, frame.getDepthInformation(pose.views[0]), matrix, time);
      run.frameId = session.requestAnimationFrame((t, f) => draw(run, t, f));
    } catch {
      stop(run, "measurementError");
    }
  }

  async function start(scene, indoorLimit) {
    if (active) return;
    const indoor = scene === "indoor", outdoor = scene === "outdoor";
    const limit = indoor && Number.isFinite(indoorLimit) ? Math.min(5, Math.max(0.5, indoorLimit)) : 5;
    const run = {samples: [], siblings: [], ready: false, limit, outdoor};
    const label = indoor ? tr("실내", "Indoor") : outdoor ? tr("실외", "Outdoor") : tr("자동", "Auto");
    $("rangeBounds").textContent = label + " · 0.5–" + limit + " m";
    setProgress(0);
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
    if (active) invalidate(active, active.ready ? "settling" : "scanning");
  });
  shutter.addEventListener("click", () => {
    const run = active;
    if (!run?.ready || !run.reading || shutter.disabled || overlay.dataset.state !== "stable" ||
        run.reading.meters < 0.5 || run.reading.meters > run.limit) return;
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
