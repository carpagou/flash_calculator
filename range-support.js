/* Model names are for offline lookup. Runtime checks never infer a model from the user agent. */
const RANGE_MODELS = {
  "iPhone": [
    "iPhone 12 mini", "iPhone 12", "iPhone 12 Pro", "iPhone 12 Pro Max",
    "iPhone 13 mini", "iPhone 13", "iPhone 13 Pro", "iPhone 13 Pro Max",
    "iPhone SE (3rd generation)", "iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro",
    "iPhone 14 Pro Max", "iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro",
    "iPhone 15 Pro Max", "iPhone 16e", "iPhone 16", "iPhone 16 Plus",
    "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 17e", "iPhone 17",
    "iPhone Air", "iPhone 17 Pro", "iPhone 17 Pro Max", "iPhone 18 Pro",
    "iPhone 18 Pro Max", "iPhone Duo"
  ],
  "iPad Pro": [
    "iPad Pro 11-inch (2nd generation)", "iPad Pro 12.9-inch (4th generation)", "iPad Pro 11-inch (3rd generation)", "iPad Pro 12.9-inch (5th generation)",
    "iPad Pro 11-inch (4th generation)", "iPad Pro 12.9-inch (6th generation)", "iPad Pro 11-inch (M4)", "iPad Pro 13-inch (M4)",
    "iPad Pro 11-inch (M5)", "iPad Pro 13-inch (M5)"
  ],
  "Galaxy S": [
    "Galaxy S10 5G", "Galaxy S10 Exynos", "Galaxy S10 Lite", "Galaxy S10 Qualcomm",
    "Galaxy S10+ Exynos", "Galaxy S10+ Qualcomm", "Galaxy S10e Exynos", "Galaxy S10e Qualcomm",
    "Galaxy S20", "Galaxy S20 5G", "Galaxy S20 FE 5G", "Galaxy S20 FE",
    "Galaxy S20 Ultra 5G", "Galaxy S20+", "Galaxy S20+ 5G", "Galaxy S21 5G",
    "Galaxy S21 FE 5G", "Galaxy S21 Ultra 5G", "Galaxy S21+ 5G", "Galaxy S22 5G",
    "Galaxy S22 Ultra 5G", "Galaxy S22+ 5G", "Galaxy S23", "Galaxy S23 FE",
    "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S24", "Galaxy S24 FE",
    "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S25", "Galaxy S25 Edge",
    "Galaxy S25 FE", "Galaxy S25 Ultra", "Galaxy S25+", "Galaxy S26",
    "Galaxy S26 FE", "Galaxy S26 Ultra", "Galaxy S26+"
  ],
  "Galaxy Z": [
    "Galaxy Fold", "Galaxy Z Flip", "Galaxy Z Flip3 5G", "Galaxy Z Flip4",
    "Galaxy Z Flip5", "Galaxy Z Flip6", "Galaxy Z Flip7", "Galaxy Z Flip7 FE",
    "Galaxy Z Flip8", "Galaxy Z Flip 5G", "Galaxy Z Fold2 5G", "Galaxy Z Fold3 5G",
    "Galaxy Z Fold4", "Galaxy Z Fold5", "Galaxy Z Fold6", "Galaxy Z Fold7",
    "Galaxy Z Fold8", "Galaxy Z Fold8 Ultra", "Galaxy Z Fold Special Edition", "Galaxy Z TriFold"
  ],
  "Galaxy A": [
    "Galaxy A35 5G", "Galaxy A36 5G", "Galaxy A37 5G", "Galaxy A52",
    "Galaxy A52 5G", "Galaxy A52s 5G", "Galaxy A53 5G", "Galaxy A54 5G",
    "Galaxy A55 5G", "Galaxy A56 5G", "Galaxy A57 5G"
  ],
  "Galaxy Tab S": [
    "Galaxy Tab S7", "Galaxy Tab S7 FE", "Galaxy Tab S7 FE 5G", "Galaxy Tab S7+",
    "Galaxy Tab S7+ Lite", "Galaxy Tab S8", "Galaxy Tab S8 Ultra", "Galaxy Tab S8+",
    "Galaxy Tab S9", "Galaxy Tab S9 5G", "Galaxy Tab S9 FE", "Galaxy Tab S9 FE 5G",
    "Galaxy Tab S9 FE+", "Galaxy Tab S9 FE+ 5G", "Galaxy Tab S9 Ultra", "Galaxy Tab S9 Ultra 5G",
    "Galaxy Tab S9+", "Galaxy Tab S9+ 5G", "Galaxy Tab S10 FE", "Galaxy Tab S10 FE 5G",
    "Galaxy Tab S10 FE+", "Galaxy Tab S10 FE+ 5G", "Galaxy Tab S10 Lite", "Galaxy Tab S10 Lite 5G",
    "Galaxy Tab S10 Ultra", "Galaxy Tab S10 Ultra 5G", "Galaxy Tab S10+", "Galaxy Tab S10+ 5G",
    "Galaxy Tab S11", "Galaxy Tab S11 5G", "Galaxy Tab S11 Ultra", "Galaxy Tab S11 Ultra 5G",
    "Galaxy Tab S12 Ultra", "Galaxy Tab S12 Ultra 5G", "Galaxy Tab S12+", "Galaxy Tab S12+ 5G"
  ]
};

function setupRangeSupport($, tr) {
  const sources = {
    iPhone: ["Apple · iPhone", "https://support.apple.com/en-us/108044"],
    iPad: ["Apple · iPad", "https://support.apple.com/en-us/108043"],
    devices: ["Google · ARCore", "https://developers.google.com/ar/devices"],
    chrome: ["Google · WebXR Depth", "https://developers.google.com/ar/develop/webxr/arcore-comparison"],
    requirements: ["Google · WebXR", "https://developers.google.com/ar/develop/webxr/requirements"],
    browsers: ["Can I use · WebXR Depth Sensing", "https://caniuse.com/wf-webxr-depth-sensing"],
    engines: ["Apple · Browser engines", "https://developer.apple.com/support/alternative-browser-engines/"]
  };
  const status = {
    verified: ["실제 앱 작동 확인 완료", "Verified in this app"],
    api: ["공식 API 지원 확인 · 실제 앱 미검증", "Official API support · app untested"],
    unsupported: ["미지원", "Unsupported"],
    unknown: ["확인되지 않음", "Unverified"]
  };
  const family = $("rangeFamily"), model = $("rangeModel"), browser = $("rangeBrowser");
  const dialog = $("rangeDialog"), check = $("rangeCheck"), depth = $("rangeDepthCheck");
  const panel = $("rangeDevicesPanel"), outcome = $("rangeOutcome");
  const modeName = standalone => standalone ? tr("설치형 PWA", "Installed PWA") : tr("브라우저 탭", "Browser tab");
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  function reportedBrowser() {
    const ua = navigator.userAgent;
    const browsers = [
      ["Samsung Internet", /SamsungBrowser\/([\d.]+)/],
      ["Edge", /(?:EdgiOS|EdgA|Edg)\/([\d.]+)/],
      ["Firefox", /(?:FxiOS|Firefox)\/([\d.]+)/],
      ["Chrome", /(?:CriOS|Chrome)\/([\d.]+)/],
      ["Safari", /Version\/([\d.]+).*Safari\//]
    ];
    const match = browsers.find(([, pattern]) => pattern.test(ua));
    const os = /Android/.test(ua) ? "Android" : /iPhone|iPad|iPod/.test(ua) ||
      (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "iOS / iPadOS" :
      navigator.userAgentData?.platform || navigator.platform;
    const name = match ? match[0] + " " + ua.match(match[1])[1] : tr("브라우저 미확인", "Browser unknown");
    return [os, name].filter(Boolean).join(" · ");
  }
  const apple = () => family.value.startsWith("iP");

  function setOptions(select, options) {
    const previous = select.value;
    select.replaceChildren(...options.map(([key,label]) => new Option(label,key)));
    if (options.some(([key]) => key === previous)) select.value = previous;
  }

  function modelsAndBrowsers() {
    setOptions(model, [...RANGE_MODELS[family.value].map(name => [name,name]), ["other",tr("목록에 없는 모델", "Unlisted model")]]);
    const names = apple() ? ["Safari","Chrome","Firefox","Edge"] : ["Chrome","Samsung Internet","Firefox","Edge"];
    setOptions(browser,[...names.map(name => [name,name]), ["other",tr("기타 브라우저", "Other browser")]]);
    evidence();
  }

  function evidence() {
    const selected = model.value, agent = browser.value;
    const listed = selected !== "other", isApple = apple();
    const nativeDepth = listed && !isApple && selected !== "Galaxy S20 FE 5G";
    const hasLidar = listed && isApple && (family.value === "iPad Pro" || selected.includes(" Pro"));
    const hardware = !listed ? tr("이 모델의 하드웨어 자료는 등록되지 않았습니다.", "No hardware evidence is recorded for this model.")
      : isApple ? hasLidar ? tr("Apple 사양에 LiDAR 스캐너가 명시돼 있습니다.", "Apple lists a LiDAR scanner for this model.")
                          : tr("Apple 모델 목록에서 확인한 기종입니다. 이 목록에 LiDAR 지원 근거는 등록되지 않았습니다.", "Apple lists this model. No LiDAR support evidence is recorded here.")
      : nativeDepth ? tr("Google이 이 모델의 ARCore Depth API 지원을 명시합니다.", "Google lists ARCore Depth API support for this model.")
                    : tr("Google ARCore 목록에 있으나 이 5G 모델의 Depth API 표기는 없습니다.", "Google lists this 5G model without a Depth API annotation.");
    let tab = "unknown", reason = tr("이 브라우저와 기종 조합의 깊이 API 지원 근거가 부족합니다.", "Depth API support is unverified for this model and browser.");
    const refs = [isApple ? family.value === "iPhone" ? "iPhone" : "iPad" : "devices"];
    if (isApple && agent === "Safari") {
      tab = "unsupported";
      reason = tr("iOS·iPadOS용 Safari는 호환성 표의 27.2 버전까지 WebXR 깊이 감지를 지원하지 않습니다.", "Compatibility data shows no WebXR depth sensing in Safari on iOS and iPadOS through 27.2.");
      refs.push("browsers");
    } else if (isApple && agent !== "other") {
      reason = tr("이 브라우저 빌드의 깊이 API 제공 여부를 확인하지 못했습니다. iOS에서는 배포 지역과 엔진도 확인해야 합니다.", "Depth access is unverified for this browser build. Engine availability on iOS can vary by region.");
      refs.push("engines");
    } else if (!isApple && agent === "Chrome") {
      tab = nativeDepth ? "api" : "unknown";
      reason = nativeDepth ? tr("Android Chrome은 WebXR Depth를 제공합니다. 호환 버전과 보안 연결이 필요합니다. Google Play AR 서비스의 설치·업데이트 상태는 기기에서 확인하세요.", "Android Chrome ships WebXR Depth. A compatible version and secure context are required. Check on the device that Google Play Services for AR is installed and up to date.")
                           : tr("Android Chrome의 API는 문서화됐지만, 이 모델의 Depth API 지원은 미확인입니다.", "Chrome documents the API, but this model’s Depth API support is unverified.");
      refs.push("chrome","requirements");
    } else if (!isApple && agent === "Samsung Internet") {
      reason = tr("호환성 표에는 Samsung Internet 15 이상에서 API 지원으로 표시됩니다. 이 모델과 브라우저 조합의 공식 검증 자료는 미확인입니다.", "Compatibility data lists API support from Samsung Internet 15. Official confirmation for this device/browser combination is unavailable.");
      refs.push("browsers");
    } else if (!isApple && agent === "Firefox") {
      tab = "unsupported";
      reason = tr("Android용 Firefox는 호환성 표에서 WebXR 깊이 감지 미지원입니다.", "Firefox for Android is listed without WebXR depth sensing support.");
      refs.push("browsers");
    }
    function line(tag,value) {const el=document.createElement(tag);el.textContent=value;return el;}
    const links = document.createElement("p");
    for (const [i,key] of refs.entries()) {
      const [label,url]=sources[key], a=line("a",label+" ↗");
      a.href=url; a.target="_blank"; a.rel="noopener noreferrer";
      if(i) links.append(" · ");
      links.append(a);
    }
    $("rangeEvidence").replaceChildren(line("p",hardware),
      line("h3",modeName(false)+" · "+tr(...status[tab])),line("p",reason),
      line("h3",modeName(true)+" · "+tr(...status.unknown)),
      line("p",tr("이 조합으로 홈 화면에서 실행한 PWA의 깊이 API 검증 기록이 없습니다.", "No depth API check is recorded for this combination launched from the home screen.")),links);
  }

  const messages = {
    insecure:["보안 연결이 필요합니다. HTTPS 또는 localhost에서 검사하세요.", "A secure context is required. Check over HTTPS or localhost."],
    unavailable:["미지원 · 이 환경은 필요한 WebXR 기능을 제공하지 않습니다.", "Unsupported · the required WebXR capability is unavailable here."],
    noDepth:["미지원 · 브라우저가 요청한 AR 깊이 세션을 지원하지 않습니다.", "Unsupported · the browser cannot provide the requested AR depth session."],
    denied:["권한 거부 · 깊이 API에 접근할 수 없습니다.", "Permission denied · depth API access was denied."],
    blocked:["접근 차단 · 브라우저 또는 페이지의 권한 정책을 확인하세요.", "Access blocked · check browser permissions and page policy."],
    unknown:["미확인 · 현재 환경의 깊이 API 지원을 확인하지 못했습니다.", "Unverified · depth API access could not be established here."],
    available:["깊이 API 세션 확인 · 피사체 거리 실측은 미검증입니다.", "Depth API session confirmed · subject distance measurement is unverified."],
    measurementUnavailable:["이 환경은 화면 조준점과 CPU 깊이 데이터를 함께 제공하지 않습니다.", "This environment cannot provide an on-screen reticle with CPU depth."],
    measurementError:["거리 측정이 중단됐습니다.", "Distance measurement was interrupted."],
    measurementEnded:["거리 측정을 종료했습니다.", "Distance measurement ended."],
    checking:["AR 실행 환경을 확인하고 있습니다.", "Checking AR availability."],
    ready:["실시간 거리 측정을 시작하거나 깊이 API 접근만 검사할 수 있습니다.", "Start live measurement or check depth API access."],
    requesting:["깊이 API 접근을 확인하고 있습니다.", "Checking access to the depth API."]
  };
  let serial = 0, phase = "", last = null;
  function renderOutcome() {
    outcome.hidden = !last;
    outcome.classList.toggle("range-caution", last?.key === "measurementConfirmed");
    if (last?.key === "measurementConfirmed") {
      const distance = last.meters.toFixed(2) + " m";
      outcome.textContent = tr("추정 거리 " + distance + "\n실제와 다를 수 있습니다.", "Estimate: " + distance + "\nActual distance may differ.");
      return;
    }
    if(last) outcome.textContent = modeName(last.standalone)+" · "+tr(...messages[last.key])+" "+tr("거리를 직접 입력하세요.", "Enter the distance manually.");
  }
  function clearOutcome() {
    last = null;
    outcome.hidden = true;
    outcome.classList.remove("range-caution");
    outcome.textContent = "";
  }
  $("distanceInput").addEventListener("input", clearOutcome);
  const scene = $("rangeScene"), cap = $("rangeCap");
  function sceneControls() {
    const indoor = scene.value === "indoor";
    $("rangeCapField").hidden = !indoor;
    cap.disabled = !indoor;
    const valid = !indoor || cap.validity.valid;
    cap.setAttribute("aria-invalid", String(!valid));
    $("rangeCapError").hidden = valid;
    $("rangeMeasure").disabled = !valid;
    $("rangeSceneHint").textContent = indoor
      ? tr("방 크기에 맞춰 최대 거리를 낮출 수 있습니다.", "Set a shorter limit to suit the room.")
      : scene.value === "outdoor"
        ? tr("실외에서는 두 번 연속 안정된 값만 사용합니다. 최대 5m입니다.", "Outdoors, two stable readings must agree. The limit is 5 m.")
        : tr("거리가 급변하면 자동으로 한 번 더 확인합니다.", "A sudden change triggers an extra check.");
    return valid;
  }
  scene.addEventListener("change", sceneControls);
  cap.addEventListener("input", sceneControls);
  function controls() {
    sceneControls();
    const security = window.isSecureContext ? tr("보안 컨텍스트", "Secure context") : tr("비보안 컨텍스트", "Insecure context");
    $("rangeEnvironment").textContent = [tr("현재 실행 환경", "Current environment"), modeName(isStandalone()),
      reportedBrowser(), security].join(" · ") + (phase ? " — "+tr(...messages[phase]) : "");
    check.hidden = phase === "ready" || phase === "requesting";
    check.disabled = phase === "checking";
    $("rangeMeasure").hidden = phase !== "ready";
    $("rangeMeasure").textContent = tr("실시간 거리 측정", "Measure distance live");
    depth.hidden = !check.hidden;
    depth.disabled = phase === "requesting";
    depth.textContent = tr("깊이 API 접근 확인", "Check depth API access");
  }
  function render() {
    $("rangeCatalogDate").textContent = tr("모델별 지원 근거 · 2026년 12월 12일 기준", "Model evidence · 12 December 2026");
    $("rangeFamilyLabel").textContent = tr("제품군","Family");
    $("rangeModelLabel").textContent = tr("모델","Model");
    $("rangeBrowserLabel").textContent = tr("브라우저","Browser");
    $("rangeLegendTitle").textContent = tr("지원 상태 기준 · 실기기 확인 0건", "Status key · 0 device tests");
    $("rangeLegend").replaceChildren(...Object.values(status).map(pair=>{
      const li=document.createElement("li");li.textContent=tr(...pair);return li;
    }));
    setOptions(family,Object.keys(RANGE_MODELS).map(name=>[name,name]));
    modelsAndBrowsers(); controls(); renderOutcome();
  }
  function finish(key,token) {
    if(token !== serial || !dialog.open)return;
    last={key,standalone:isStandalone()};
    renderOutcome();
    dialog.close("manual");
  }
  function failure(error) {
    if(error?.name === "NotSupportedError")return "noDepth";
    if(error?.name === "NotAllowedError")return "denied";
    if(error?.name === "SecurityError")return "blocked";
    return "unknown";
  }
  family.addEventListener("change",modelsAndBrowsers);
  model.addEventListener("change",evidence);
  browser.addEventListener("change",evidence);
  $("rangeOpen").addEventListener("click",()=>{
    serial++; phase=""; last=null; dialog.returnValue="";
    $("rangeGeneral").checked = true;
    scene.value = "auto";
    cap.value = "5";
    panel.hidden=true; $("rangeDevices").setAttribute("aria-expanded","false");
    controls(); renderOutcome(); dialog.showModal(); dialog.scrollTop=0;
  });
  $("rangeDevices").addEventListener("click",()=>{
    panel.hidden=!panel.hidden; $("rangeDevices").setAttribute("aria-expanded",String(!panel.hidden));
  });
  check.addEventListener("click",async()=>{
    if(phase)return;
    const token=++serial;
    phase="checking"; controls();
    try {
      if(!window.isSecureContext)return finish("insecure",token);
      const policy=document.permissionsPolicy || document.featurePolicy;
      if(policy?.features?.().includes("xr-spatial-tracking") && !policy.allowsFeature("xr-spatial-tracking"))return finish("blocked",token);
      if(!navigator.xr)return finish("unavailable",token);
      if(typeof navigator.xr.isSessionSupported !== "function" || typeof navigator.xr.requestSession !== "function")return finish("unknown",token);
      let timeout;
      let supported;
      try {
        supported = await Promise.race([
          navigator.xr.isSessionSupported("immersive-ar"),
          new Promise(resolve => { timeout = setTimeout(resolve, 5000); })
        ]);
      } finally { clearTimeout(timeout); }
      if(supported !== true)return finish(supported === false ? "unavailable" : "unknown",token);
      if(token!==serial || !dialog.open)return;
      phase="ready"; controls(); depth.focus();
    } catch(error) { finish(failure(error),token); }
  });
  const meter = setupRangeMeter($, tr, (reason, meters) => {
    if (reason === "measurementConfirmed") {
      const input = $("distanceInput");
      input.value = String(meters);
      input.dispatchEvent(new Event("input", {bubbles: true}));
    }
    last = {key: reason, standalone: isStandalone(), meters};
    renderOutcome();
    $("distanceInput").focus({preventScroll: true});
  });
  $("rangeMeasure").addEventListener("click", () => {
    if (phase !== "ready") return;
    if (!sceneControls()) return cap.focus();
    dialog.close("measure");
    meter.start(scene.value, cap.valueAsNumber);
  });
  depth.addEventListener("click",async()=>{
    if(phase!=="ready")return;
    const token=++serial;
    phase="requesting"; controls();
    let key="unknown", session;
    try {
      session=await navigator.xr.requestSession("immersive-ar",{
        requiredFeatures:["depth-sensing"],
        depthSensing:{usagePreference:["cpu-optimized"],dataFormatPreference:["float32","luminance-alpha"]}
      });
      if(session.depthUsage==="cpu-optimized" && ["float32","luminance-alpha"].includes(session.depthDataFormat))key="available";
    } catch(error) { key=failure(error); }
    finally {
      // Even a session granted after cancellation must be released. Never request a frame.
      if(session)try { await session.end(); } catch { key="unknown"; }
    }
    finish(key,token);
  });
  dialog.addEventListener("close",()=>{
    serial++; phase="";
    if (dialog.returnValue === "measure") return;
    (dialog.returnValue==="manual" ? $("distanceInput") : $("rangeOpen")).focus({preventScroll:true});
  });
  window.addEventListener("pagehide",()=>{serial++; if(dialog.open)dialog.close("cancel");});
  return {render, clearOutcome};
}
