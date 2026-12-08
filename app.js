Attempting to perform the InitializeDefaultDrives operation on the 'FileSystem' provider failed.
(() => {
  const STORAGE = {language:"flashfield-language-v1",cameras:"flashfield-custom-cameras-v1",flashes:"flashfield-custom-flashes-v1",gear:"flashfield-my-gear-v1"};
  const dict = {
    ko:{topLabel:"수동 플래시 계산 도구",eyebrow:"빛을 계산하는 작은 도구",heroTitle:"플래시와 카메라,<br>당신의 조합으로.",heroIntro:"기기 조합을 고르고, ISO와 거리를 입력하면 적정 조리개를 계산합니다. 필름과 디지털 카메라 모두 사용할 수 있어요.",stepLabel:"01 / 계산",calculatorTitle:"장비를 골라보세요",catalogNote:"확인된 사양에는 출처와 조건을 함께 표시합니다.",cameraHeading:"카메라 바디",cameraSubheading:"필름 · 디지털 · RF",cameraSearchPlaceholder:"모델명이나 제조사 검색",allTypes:"전체",addCameraSummary:"내 카메라가 검색되지 않나요? X 동조 최고 속도를 직접 입력해 보세요.",localNoticeShort:"직접 추가한 기기 정보는 이 브라우저에만 저장되며 서버로 전송되지 않습니다. 브라우저 데이터를 지우면 함께 삭제될 수 있어요.",makerLabel:"제조사",modelLabel:"모델명",syncLabel:"최고 동조 속도 (1/초)",cameraTypeLabel:"종류",saveCamera:"내 카메라로 저장",flashHeading:"플래시 / 조명",flashSubheading:"가이드 넘버와 출력 범위",flashSearchPlaceholder:"플래시 모델명 검색",addFlashSummary:"목록에 없는 플래시 직접 입력",gnLabel:"가이드 넘버 (ISO 100)",gnConditionLabel:"GN 측정 조건",gnConditionPlaceholder:"예: 50mm 줌 위치",powerRangeLabel:"최소 출력",powerStepLabel:"출력 조절 간격",unknown:"모름",saveFlash:"내 플래시로 저장",resultLabel:"계산 결과",apertureResultLabel:"권장 조리개",workingDistanceLabel:"선택 조리개에서 거리",adjustedGnLabel:"ISO·출력 반영 GN",step02:"02 / 조건",shootingConditions:"촬영 조건",isoLabel:"필름 / 센서 ISO",powerLabel:"플래시 출력",shutterLabel:"셔터 속도",distanceLabel:"피사체 거리",apertureLabel:"조리개 (거리 계산용)",settingsFootnote:"계산은 플래시를 직접 발광하는 수동 노출 기준입니다. TTL 자동 노출 결과와는 다를 수 있습니다.",syncFootnote:"플래시 동조는 카메라의 X 동조 속도보다 빠르지 않게 설정하세요. HSS는 호환되는 카메라와 플래시 조합에서만 사용할 수 있습니다.",step03:"03 / 내 장비",myGearHeading:"내 장비 메모",myGearSubheading:"내가 가진 기기의 상태를 개인 브라우저에 기록합니다.",privacyHeading:"내가 직접 입력한 정보는 내 기기에 저장돼요",privacyText:"직접 등록한 카메라와 플래시, 장비 메모는 이 브라우저의 저장 공간에 보관됩니다. 계정이나 서버로 보내지 않으며 다른 기기와 자동 동기화되지 않습니다. 브라우저 데이터를 삭제하면 함께 지워질 수 있습니다.",privateBadge:"이 브라우저에만",footerText:"사양은 제조사 자료와 카메라 설명서를 기준으로 정리했습니다. 기기 상태와 플래시 호환성을 촬영 전에 확인하세요.",noCameraResults:"검색 결과가 없습니다. 아래에서 카메라를 직접 등록할 수 있어요.",noFlashResults:"검색 결과가 없습니다. 아래에서 플래시를 직접 등록할 수 있어요.",syncUnknown:"최고 동조속도 확인 필요",syncAll:"셔터 전 속도 동조 (조건 확인)",builtInSync:"내장 플래시만 확인됨",source:"사양 출처",needsConfirmation:"추가 확인 필요",film:"필름",digital:"디지털",camera:"카메라",flash:"플래시",cameraFault:"이 개인 바디는 플래시 동조 고장이 확인되어 있어요. 카탈로그 기준값은 정상 사양이며 실제 촬영 전 수리를 권합니다.",ownedFault:"동조 고장 확인",ownedUnknown:"동조 속도 확인 필요",ownedBuiltIn:"내장 플래시 카메라",useGear:"계산에 사용",removeGear:"내 장비에서 삭제",noGear:"내 장비를 추가하면 여기에 표시됩니다.",powerFull:"최대 발광",powerUnit:"출력",syncTooFast:"셔터가 이 바디의 X 동조보다 빠릅니다. 셔터를 더 느리게 설정하거나 호환 HSS를 확인하세요.",syncUnknownWarn:"이 바디의 최고 X 동조속도를 확인하지 못했습니다. 설명서나 셔터 다이얼을 확인한 뒤 안전한 속도를 선택하세요.",builtinWarn:"이 바디는 내장 플래시 사양만 확인됩니다. 외장 플래시 단자와 동조 지원 여부를 확인하세요.",faultWarn:"개인 장비 메모에 동조 고장이 기록되어 있습니다. 계산값은 정상 바디의 기준 사양이며, 이 바디에서는 동조되지 않을 수 있습니다.",noGn:"선택한 조명은 GN 값을 제공하지 않아 계산할 수 없습니다.",invalidInput:"거리, ISO, 조리개를 확인하세요.",saveFailed:"이 브라우저에 저장하지 못했습니다. 저장 공간 설정을 확인하세요.",flashRange:"출력 범위",step:"조절 간격",condition:"GN 조건",manual:"수동",ttlCapable:"TTL 지원 (수동 발광 가능)",yes:"예",no:"아니요",filmShort:"FILM",digitalShort:"DIGITAL",shutterSecond:"초",at:"에서",forFlash:"전자 플래시"},
    en:{topLabel:"MANUAL FLASH CALCULATOR",eyebrow:"A small tool for measuring light",heroTitle:"Flash and camera,<br>in your own combination.",heroIntro:"Choose your gear, enter ISO and distance, and get a working aperture. Made for film and digital cameras.",stepLabel:"01 / CALCULATE",calculatorTitle:"Choose your gear",catalogNote:"Verified specifications show their source and measurement conditions.",cameraHeading:"Camera body",cameraSubheading:"Film · Digital · Rangefinder",cameraSearchPlaceholder:"Search model or maker",allTypes:"All types",addCameraSummary:"Can't find your camera? Enter its maximum X-sync speed.",localNoticeShort:"Gear you add is saved only in this browser and is not sent to a server. Clearing browser data may erase it.",makerLabel:"Maker",modelLabel:"Model",syncLabel:"Max sync speed (1/x s)",cameraTypeLabel:"Type",saveCamera:"Save to my cameras",flashHeading:"Flash / light",flashSubheading:"Guide number and power range",flashSearchPlaceholder:"Search flash model",addFlashSummary:"Add a flash not listed",gnLabel:"Guide number (ISO 100)",gnConditionLabel:"GN measurement condition",gnConditionPlaceholder:"Example: 50 mm zoom position",powerRangeLabel:"Lowest output",powerStepLabel:"Power adjustment step",unknown:"Unknown",saveFlash:"Save to my flashes",resultLabel:"CALCULATION",apertureResultLabel:"Working aperture",workingDistanceLabel:"Distance at selected aperture",adjustedGnLabel:"GN adjusted for ISO and power",step02:"02 / CONDITIONS",shootingConditions:"Shooting conditions",isoLabel:"Film / sensor ISO",powerLabel:"Flash power",shutterLabel:"Shutter speed",distanceLabel:"Subject distance",apertureLabel:"Aperture (for distance)",settingsFootnote:"This calculation assumes manual exposure with direct flash. TTL exposure may differ.",syncFootnote:"Set shutter speed no faster than the camera's X-sync. HSS requires a compatible camera and flash combination.",step03:"03 / MY GEAR",myGearHeading:"My gear notes",myGearSubheading:"Keep personal equipment notes in this browser.",privacyHeading:"Gear you enter is saved on your device",privacyText:"Cameras, flashes, and notes you add are stored in this browser. They are not sent to an account or server and do not sync to other devices. Clearing browser data may remove them.",privateBadge:"THIS BROWSER ONLY",footerText:"Specifications are based on manufacturer materials and camera manuals. Check gear condition and flash compatibility before shooting.",noCameraResults:"No matching cameras. You can add a camera below.",noFlashResults:"No matching flashes. You can add a flash below.",syncUnknown:"Maximum sync speed needs confirmation",syncAll:"Sync at all shutter speeds (check conditions)",builtInSync:"Built-in flash only listed",source:"Specification source",needsConfirmation:"Needs confirmation",film:"Film",digital:"Digital",camera:"Camera",flash:"Flash",cameraFault:"This personal body has a known flash-sync fault. The catalog value is the normal model specification; repair is recommended before flash use.",ownedFault:"Sync fault noted",ownedUnknown:"Sync speed needs confirmation",ownedBuiltIn:"Built-in flash camera",useGear:"Use in calculator",removeGear:"Remove from my gear",noGear:"Your saved gear will appear here.",powerFull:"Full power",powerUnit:"output",syncTooFast:"The shutter is faster than this body's X-sync. Slow the shutter or check compatible HSS.",syncUnknownWarn:"The maximum X-sync speed for this body is unconfirmed. Check the manual or shutter dial and choose a safe speed.",builtinWarn:"Only the built-in flash specification is listed for this body. Check external-flash connections and sync support.",faultWarn:"Your personal gear note records a sync fault. This calculation uses normal model specifications; this body may not sync.",noGn:"The selected light has no guide number, so it cannot be calculated.",invalidInput:"Check distance, ISO, and aperture.",saveFailed:"Could not save in this browser. Check storage settings.",flashRange:"Power range",step:"Adjustment step",condition:"GN condition",manual:"Manual",ttlCapable:"TTL capable (manual firing supported)",yes:"Yes",no:"No",filmShort:"FILM",digitalShort:"DIGITAL",shutterSecond:"s",at:"at",forFlash:"electronic flash"}
  };
  dict.ko.classicLink = "기존 계산기";
  dict.en.classicLink = "SL03 calculator";
  const $ = (id) => document.getElementById(id);
  const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  let language = read(STORAGE.language, "ko");
  if (!dict[language]) language = "ko";
  let customCameras = read(STORAGE.cameras, []);
  let customFlashes = read(STORAGE.flashes, []);
  const defaultGear = [
    {id:"owned-olympus-35sp",kind:"camera",catalogId:"olympus-35sp",name:"Olympus 35SP",note:{ko:"개인 바디 · 전자 플래시 최고 동조속도 확인 필요",en:"Personal body · electronic-flash sync speed needs confirmation"}},
    {id:"owned-kodak-snapic-a1",kind:"camera",catalogId:"kodak-snapic-a1",name:"Kodak Snapic A1",note:{ko:"내장 플래시 사양 확인",en:"Built-in flash specification listed"}},
    {id:"owned-pentax-mx",kind:"camera",catalogId:"pentax-mx",name:"Pentax MX",note:{ko:"개인 바디의 플래시 동조 고장 확인",en:"Flash-sync fault confirmed on this personal body"},fault:true},
    {id:"owned-ulanzi-sl03",kind:"flash",catalogId:"ulanzi-sl03",name:"Ulanzi SL03",note:{ko:"기존 계산기의 플래시 프리셋",en:"Flash preset from the existing calculator"}},
  ];
  let myGear = read(STORAGE.gear, null);
  if (!Array.isArray(myGear)) { myGear = defaultGear; write(STORAGE.gear, myGear); }
  let selectedCameraId = "nikon-fm2-original";
  let selectedFlashId = "ulanzi-sl03";

  const t = (key) => dict[language][key] ?? key;
  const localized = (value) => typeof value === "object" && value ? (value[language] || value.ko || value.en || "") : (value || "");
  const cameraPool = () => [...CAMERA_CATALOG, ...customCameras];
  const flashPool = () => [...FLASH_CATALOG, ...customFlashes];
  const cameraById = (id) => cameraPool().find((item) => item.id === id);
  const flashById = (id) => flashPool().find((item) => item.id === id);
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const syncLabel = (camera) => {
    if (!camera?.sync) return t("syncUnknown");
    if (camera.sync.type === "speed") return `1/${camera.sync.denominator} s`;
    if (camera.sync.type === "all") return t("syncAll");
    if (camera.sync.type === "built-in") return t("builtInSync");
    return t("syncUnknown");
  };
  const categoryLabel = (value) => {
    const ko = {"Rangefinder":"RF","Compact":"컴팩트","Medium format SLR":"중형 SLR","Mirrorless":"미러리스","Battery strobe":"배터리 스트로브","Speedlight":"카메라 플래시","Built-in flash":"내장 플래시","Flash":"플래시","Camera":"카메라"};
    return language === "ko" ? (ko[value] || value) : value;
  };
  const ownedRecord = (kind, id) => myGear.find((item) => item.kind === kind && (item.catalogId === id || item.id === id));
  const cameraSearchText = (camera) => [camera.maker,camera.model,...(camera.aliases || []),camera.category,camera.medium].join(" ").toLocaleLowerCase();
  const flashSearchText = (flash) => [flash.maker,flash.model,...(flash.aliases || []),flash.category].join(" ").toLocaleLowerCase();

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((el) => { const value = t(el.dataset.i18n); if (value.includes("<br>")) el.innerHTML = value; else el.textContent = value; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $("languageToggle").textContent = language === "ko" ? "EN" : "한글";
    $("languageToggle").setAttribute("aria-label", language === "ko" ? "Switch language to English" : "한국어로 변경");
    renderCameras(); renderFlashes(); renderGear(); updatePowerOptions(); updateResults();
  }

  function renderCameras() {
    const needle = $("cameraSearch").value.trim().toLocaleLowerCase();
    const medium = $("mediumFilter").value;
    const matches = cameraPool().filter((camera) => (medium === "all" || camera.medium === medium) && (!needle || cameraSearchText(camera).includes(needle)));
    $("cameraResults").innerHTML = matches.length ? matches.map((camera) => {
      const owned = ownedRecord("camera", camera.id);
      const sync = camera.sync?.type === "speed" ? `1/${camera.sync.denominator}` : camera.sync?.type === "all" ? "ALL" : "—";
      const type = camera.medium === "digital" ? t("digitalShort") : t("filmShort");
      return `<button class="gear-option" type="button" role="option" aria-selected="${camera.id === selectedCameraId}" data-camera-id="${escapeHtml(camera.id)}"><strong>${escapeHtml(camera.maker)} ${escapeHtml(camera.model)}</strong><small>${type} · ${escapeHtml(categoryLabel(camera.category))}${owned ? " · MY GEAR" : ""}</small><span class="option-sync">${sync}</span></button>`;
    }).join("") : `<p class="empty-results">${t("noCameraResults")}</p>`;
    $("cameraResults").querySelectorAll("[data-camera-id]").forEach((button) => button.addEventListener("click", () => { selectedCameraId = button.dataset.cameraId; renderCameras(); renderCameraDetail(); updateResults(); }));
    renderCameraDetail();
  }

  function renderCameraDetail() {
    const camera = cameraById(selectedCameraId);
    if (!camera) { $("cameraDetail").innerHTML = ""; return; }
    const owned = ownedRecord("camera", camera.id);
    const notes = localized(camera.notes);
    const source = camera.source ? `<a href="${escapeHtml(camera.source.url)}" target="_blank" rel="noopener noreferrer">${t("source")}: ${escapeHtml(camera.source.label)} ↗</a>` : "";
    const status = camera.status === "needs-confirmation" ? `<span class="status-warning">${t("needsConfirmation")}</span> · ` : "";
    const personalNote = owned ? `<p>${escapeHtml(localized(owned.note))}</p>` : "";
    $("cameraDetail").innerHTML = `<strong>${escapeHtml(camera.maker)} ${escapeHtml(camera.model)}</strong> · ${status}${escapeHtml(syncLabel(camera))}<p>${escapeHtml(notes)}</p>${personalNote}<p>${source}</p>`;
  }

  function renderFlashes() {
    const needle = $("flashSearch").value.trim().toLocaleLowerCase();
    const matches = flashPool().filter((flash) => !needle || flashSearchText(flash).includes(needle));
    $("flashResults").innerHTML = matches.length ? matches.map((flash) => {
      const owned = ownedRecord("flash", flash.id);
      const gn = flash.gn ? `GN ${flash.gn}` : "GN —";
      return `<button class="gear-option" type="button" role="option" aria-selected="${flash.id === selectedFlashId}" data-flash-id="${escapeHtml(flash.id)}"><strong>${escapeHtml(flash.maker)} ${escapeHtml(flash.model)}</strong><small>${escapeHtml(categoryLabel(flash.category))}${owned ? " · MY GEAR" : ""}</small><span class="option-sync">${gn}</span></button>`;
    }).join("") : `<p class="empty-results">${t("noFlashResults")}</p>`;
    $("flashResults").querySelectorAll("[data-flash-id]").forEach((button) => button.addEventListener("click", () => { selectedFlashId = button.dataset.flashId; renderFlashes(); updatePowerOptions(); updateFlashDetail(); updateResults(); }));
    updateFlashDetail();
  }

  function renderFlashDetail() {
    const flash = flashById(selectedFlashId);
    if (!flash) { $("flashDetail").innerHTML = ""; return; }
    const condition = localized(flash.gnCondition);
    const power = flash.power || {};
    const range = power.minDenominator ? `1/1 – 1/${power.minDenominator}` : t("powerFull");
    const stepValue = Number(power.stepEv);
    const increment = power.stepEv ? `${Math.abs(stepValue-1/3)<0.01 ? "1/3" : Math.abs(stepValue-1/2)<0.01 ? "1/2" : Number(stepValue.toFixed(2))} EV` : (localized(power.stepText) || t("unknown"));
    const source = flash.source ? `<a href="${escapeHtml(flash.source.url)}" target="_blank" rel="noopener noreferrer">${t("source")}: ${escapeHtml(flash.source.label)} ↗</a>` : "";
    const ttl = flash.ttl ? t("ttlCapable") : t("manual");
    $("flashDetail").innerHTML = `<strong>${escapeHtml(flash.maker)} ${escapeHtml(flash.model)}</strong> · GN ${escapeHtml(flash.gn)} (ISO ${escapeHtml(flash.iso || 100)})<p>${t("condition")}: ${escapeHtml(condition)}</p><p>${t("flashRange")}: ${escapeHtml(range)} · ${t("step")}: ${escapeHtml(String(increment))}</p><p>${escapeHtml(ttl)} · ${source}</p>`;
  }
  function updateFlashDetail() { renderFlashDetail(); }

  function renderGear() {
    if (!myGear.length) { $("myGearList").innerHTML = `<p class="empty-results">${t("noGear")}</p>`; return; }
    $("myGearList").innerHTML = myGear.map((item) => {
      const model = item.kind === "camera" ? cameraById(item.catalogId) : flashById(item.catalogId);
      const name = item.name || (model ? `${model.maker} ${model.model}` : item.catalogId);
      const note = localized(item.note) || (item.fault ? t("ownedFault") : "");
      const kind = item.kind === "camera" ? t("camera") : t("flash");
      return `<article class="my-gear-card"><span class="gear-kind">${kind}</span><strong>${escapeHtml(name)}</strong><p>${escapeHtml(note)}</p><div class="my-gear-actions"><button type="button" data-use-gear="${escapeHtml(item.id)}">${t("useGear")}</button><button type="button" class="remove-gear" data-remove-gear="${escapeHtml(item.id)}">${t("removeGear")}</button></div></article>`;
    }).join("");
    $("myGearList").querySelectorAll("[data-use-gear]").forEach((button) => button.addEventListener("click", () => {
      const record = myGear.find((item) => item.id === button.dataset.useGear); if (!record) return;
      if (record.kind === "camera") { selectedCameraId = record.catalogId; const model = cameraById(selectedCameraId); if (model && model.medium) $("mediumFilter").value = model.medium; renderCameras(); }
      else { selectedFlashId = record.catalogId; renderFlashes(); updatePowerOptions(); }
      updateResults(); window.scrollTo({top:$("calculatorHeading").getBoundingClientRect().top + window.scrollY - 80,behavior:"smooth"});
    }));
    $("myGearList").querySelectorAll("[data-remove-gear]").forEach((button) => button.addEventListener("click", () => {
      const record = myGear.find((item) => item.id === button.dataset.removeGear); if (!record) return;
      myGear = myGear.filter((item) => item.id !== record.id);
      if (record.custom) {
        if (record.kind === "camera") { customCameras = customCameras.filter((item) => item.id !== record.catalogId); write(STORAGE.cameras, customCameras); if (selectedCameraId === record.catalogId) selectedCameraId = CAMERA_CATALOG[0].id; }
        else { customFlashes = customFlashes.filter((item) => item.id !== record.catalogId); write(STORAGE.flashes, customFlashes); if (selectedFlashId === record.catalogId) selectedFlashId = FLASH_CATALOG[0].id; }
      }
      if (!write(STORAGE.gear, myGear)) alert(t("saveFailed"));
      renderGear(); renderCameras(); renderFlashes(); updatePowerOptions(); updateResults();
    }));
  }

  const shutterValues = [8000,6400,5000,4000,3200,2500,2000,1600,1250,1000,800,640,500,400,320,250,200,160,125,100,80,60,50,40,30,25,20,15,13,10,8,6,5,4,3,2,1];
  function fillShutterOptions() {
    const options = shutterValues.map((denominator) => `<option value="${1/denominator}">1/${denominator} s</option>`);
    options.push(`<option value="0.5">1/2 s</option>`,`<option value="0.4">0.4 s</option>`,`<option value="0.3">0.3 s</option>`,`<option value="0.25">1/4 s</option>`,`<option value="0.2">1/5 s</option>`,`<option value="0.125">1/8 s</option>`,`<option value="1">1 s</option>`);
    $("shutterSelect").innerHTML = options.join("");
    $("shutterSelect").value = "0.016666666666666666";
  }

  function updatePowerOptions() {
    const flash = flashById(selectedFlashId);
    const select = $("powerSelect");
    if (!flash || !flash.power || !flash.power.minDenominator) {
      select.innerHTML = `<option value="1">${t("powerFull")}</option>`;
      select.disabled = true;
      return;
    }
    select.disabled = false;
    const maxStops = Math.log2(flash.power.minDenominator);
    const increment = Number(flash.power.stepEv) > 0 ? Number(flash.power.stepEv) : 1;
    const stopValues = [];
    for (let stops = 0; stops < maxStops; stops += increment) stopValues.push(stops);
    if (!stopValues.length || Math.abs(stopValues[stopValues.length-1] - maxStops) > 0.001) stopValues.push(maxStops);
    const options = stopValues.map((stops) => {
      const roundedThirds = Math.round(stops * 3) / 3;
      const fraction = Math.pow(2,-roundedThirds);
      const denominator = 1 / fraction;
      let label;
      if (Math.abs(Math.log2(denominator) - Math.round(Math.log2(denominator))) < 0.001) label = `1/${Math.round(denominator)}`;
      else {
        const fullStops = Math.floor(roundedThirds + 0.001);
        const remainder = roundedThirds - fullStops;
        const adjustment = Math.abs(remainder - 1/3) < 0.03 ? "1/3" : Math.abs(remainder - 2/3) < 0.03 ? "2/3" : `${Math.round(remainder*10)/10}`;
        label = `1/${Math.pow(2,fullStops)} − ${adjustment} EV`;
      }
      return {fraction,label};
    });
    select.innerHTML = options.map((option) => `<option value="${option.fraction}">${option.label} ${t("powerUnit")}</option>`).join("");
    if (!options.some((option) => Math.abs(option.fraction - Number(select.value)) < 0.0001)) select.value = "1";
  }

  const roundAperture = (value) => {
    const rounded = Math.pow(2, Math.round(Math.log2(value) * 3) / 3);
    return `f/${Number(rounded.toFixed(1))}`;
  };
  function updateResults() {
    const camera = cameraById(selectedCameraId);
    const flash = flashById(selectedFlashId);
    const notice = $("syncNotice");
    notice.className = "sync-notice"; notice.textContent = "";
    const iso = Number($("isoInput").value);
    const distance = Number($("distanceInput").value);
    const aperture = Number($("apertureInput").value);
    const powerFraction = Number($("powerSelect").value || 1);
    const gn = Number(flash?.gn || 0);
    if (!flash || !gn || !iso || !distance || !aperture) {
      $("apertureResult").textContent = "f/—";
      $("distanceResult").textContent = "—";
      $("adjustedGn").textContent = "—";
      if (flash && !gn) { notice.textContent = t("noGn"); notice.classList.add("visible","error"); }
      else if (iso <= 0 || distance <= 0 || aperture <= 0) { notice.textContent = t("invalidInput"); notice.classList.add("visible","error"); }
      return;
    }
    const effectiveGn = gn * Math.sqrt(iso / Number(flash.iso || 100)) * Math.sqrt(powerFraction);
    $("apertureResult").textContent = roundAperture(effectiveGn / distance);
    $("distanceResult").textContent = `${(effectiveGn / aperture).toFixed(1)} m`;
    $("adjustedGn").textContent = `${effectiveGn.toFixed(1)} m`;
    const shutterTime = Number($("shutterSelect").value);
    if (camera?.sync?.type === "speed" && shutterTime < 1 / camera.sync.denominator) { notice.textContent = t("syncTooFast"); notice.classList.add("visible","error"); }
    else if (camera?.sync?.type === "unknown" || !camera?.sync) { notice.textContent = t("syncUnknownWarn"); notice.classList.add("visible"); }
    else if (camera?.sync?.type === "built-in") { notice.textContent = t("builtinWarn"); notice.classList.add("visible"); }
    const personalCamera = camera && ownedRecord("camera", camera.id);
    if (personalCamera?.fault) { notice.textContent = `${notice.textContent ? notice.textContent + " " : ""}${t("faultWarn")}`; notice.classList.add("visible","error"); }
  }

  $("languageToggle").addEventListener("click", () => { language = language === "ko" ? "en" : "ko"; write(STORAGE.language, language); applyLanguage(); });
  $("cameraSearch").addEventListener("input", renderCameras);
  $("mediumFilter").addEventListener("change", renderCameras);
  $("flashSearch").addEventListener("input", renderFlashes);
  ["isoInput","distanceInput","apertureInput","shutterSelect"].forEach((id) => $(id).addEventListener("input", updateResults));
  $("powerSelect").addEventListener("change", updateResults);

  $("cameraForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const maker = String(form.get("maker")).trim(); const model = String(form.get("model")).trim(); const denominator = Number(form.get("sync"));
    if (!maker || !model || denominator < 1 || denominator > 8000) return;
    const id = `custom-camera-${Date.now()}`;
    const camera = {id,maker,model,aliases:[],medium:String(form.get("medium")),category:"Camera",shutter:"user-entered",sync:{type:"speed",denominator},notes:{ko:"사용자가 직접 입력한 동조 속도입니다.",en:"User-entered sync speed."},status:"personal"};
    const gear = {id:`owned-${id}`,kind:"camera",catalogId:id,name:`${maker} ${model}`,note:{ko:`개인 입력 · X 동조 1/${denominator}초`,en:`Personal entry · X-sync 1/${denominator} s`},custom:true};
    const oldCameras = customCameras; const oldGear = myGear;
    customCameras = [...customCameras,camera]; myGear = [...myGear,gear];
    if (!write(STORAGE.cameras, customCameras) || !write(STORAGE.gear, myGear)) { customCameras = oldCameras; myGear = oldGear; write(STORAGE.cameras, oldCameras); write(STORAGE.gear, oldGear); alert(t("saveFailed")); return; }
    selectedCameraId = id; $("mediumFilter").value = camera.medium; event.currentTarget.reset(); renderCameras(); renderGear(); updateResults();
  });

  $("flashForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const maker = String(form.get("maker")).trim(); const model = String(form.get("model")).trim(); const gn = Number(form.get("gn"));
    if (!maker || !model || gn <= 0) return;
    const id = `custom-flash-${Date.now()}`; const maxPower = Number(form.get("power")); const step = String(form.get("step"));
    const flash = {id,maker,model,aliases:[],category:"Flash",gn,iso:100,gnCondition:{ko:String(form.get("condition")).trim(),en:String(form.get("condition")).trim()},power:{minDenominator:maxPower,stepEv:step === "unknown" ? null : step === "1/3" ? 1/3 : step === "1/2" ? 1/2 : 1,stepText:step === "unknown" ? {ko:"직접 입력하지 않음",en:"Not specified by user"} : {ko:`${step} EV 간격`,en:`${step} EV steps`}},manualMode:true,ttl:false,status:"personal"};
    const gear = {id:`owned-${id}`,kind:"flash",catalogId:id,name:`${maker} ${model}`,note:{ko:`개인 입력 · GN ${gn} (ISO 100)`,en:`Personal entry · GN ${gn} (ISO 100)`},custom:true};
    const oldFlashes = customFlashes; const oldGear = myGear;
    customFlashes = [...customFlashes,flash]; myGear = [...myGear,gear];
    if (!write(STORAGE.flashes, customFlashes) || !write(STORAGE.gear, myGear)) { customFlashes = oldFlashes; myGear = oldGear; write(STORAGE.flashes, oldFlashes); write(STORAGE.gear, oldGear); alert(t("saveFailed")); return; }
    selectedFlashId = id; event.currentTarget.reset(); renderFlashes(); renderGear(); updatePowerOptions(); updateResults();
  });

  fillShutterOptions();
  applyLanguage();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

