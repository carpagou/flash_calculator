(() => {
  const STORAGE = {language:"flashfield-language-v1",cameras:"flashfield-custom-cameras-v1",flashes:"flashfield-custom-flashes-v1",gear:"flashfield-my-gear-v1",gnOverrides:"flashfield-gn-overrides-v1",lensProfiles:"flashfield-lens-profiles-v1"};
  const dict = {
    ko:{topLabel:"수동 플래시 계산 도구",eyebrow:"빛을 계산하는 작은 도구",heroTitle:"플래시와 카메라,<br>당신의 조합으로.",heroIntro:"기기 조합을 고르고, ISO와 거리를 입력하면 적정 조리개를 계산합니다. 필름과 디지털 카메라 모두 사용할 수 있어요.",stepLabel:"01 / 계산",calculatorTitle:"장비를 골라보세요",catalogNote:"확인된 사양에는 출처와 조건을 함께 표시합니다.",cameraHeading:"카메라 바디",cameraSubheading:"필름 · 디지털 · RF",cameraSearchPlaceholder:"모델명이나 제조사 검색",allTypes:"전체",addCameraSummary:"내 카메라가 검색되지 않나요? X 동조 최고 속도를 직접 입력해 보세요.",localNoticeShort:"직접 추가한 기기 정보는 이 브라우저에만 저장되며 서버로 전송되지 않습니다. 브라우저 데이터를 지우면 함께 삭제될 수 있어요.",makerLabel:"제조사",modelLabel:"모델명",syncLabel:"최고 동조 속도 (1/초)",cameraTypeLabel:"종류",saveCamera:"내 카메라로 저장",flashHeading:"플래시 / 조명",flashSubheading:"가이드 넘버와 출력 범위",flashSearchPlaceholder:"플래시 모델명 검색",addFlashSummary:"목록에 없는 플래시 직접 입력",gnLabel:"가이드 넘버 (ISO 100)",gnConditionLabel:"GN 측정 조건",gnConditionPlaceholder:"예: 50mm 줌 위치",powerRangeLabel:"최소 출력",powerStepLabel:"출력 조절 간격",unknown:"모름",saveFlash:"내 플래시로 저장",resultLabel:"계산 결과",apertureResultLabel:"권장 조리개",workingDistanceLabel:"선택 조리개에서 거리",adjustedGnLabel:"ISO·출력 반영 GN",step02:"02 / 조건",shootingConditions:"촬영 조건",isoLabel:"필름 / 센서 ISO",powerLabel:"플래시 출력",shutterLabel:"셔터 속도",distanceLabel:"피사체 거리",apertureLabel:"조리개 (거리 계산용)",settingsFootnote:"계산은 플래시를 직접 발광하는 수동 노출 기준입니다. TTL 자동 노출 결과와는 다를 수 있습니다.",syncFootnote:"플래시 동조는 카메라의 X 동조 속도보다 빠르지 않게 설정하세요. HSS는 호환되는 카메라와 플래시 조합에서만 사용할 수 있습니다.",step03:"03 / 내 장비",myGearHeading:"내 장비 메모",myGearSubheading:"기기 옆 체크를 눌러 내 장비로 추가하고 메모를 남기세요.",privacyHeading:"내가 직접 입력한 정보는 내 기기에 저장돼요",privacyText:"직접 등록한 카메라와 플래시, 장비 메모는 이 브라우저의 저장 공간에 보관됩니다. 계정이나 서버로 보내지 않으며 다른 기기와 자동 동기화되지 않습니다. 브라우저 데이터를 삭제하면 함께 지워질 수 있습니다.",privateBadge:"이 브라우저에만",footerText:"사양은 제조사 자료와 카메라 설명서를 기준으로 정리했습니다. 기기 상태와 플래시 호환성을 촬영 전에 확인하세요.",noCameraResults:"검색 결과가 없습니다. 아래에서 카메라를 직접 등록할 수 있어요.",noFlashResults:"검색 결과가 없습니다. 아래에서 플래시를 직접 등록할 수 있어요.",syncUnknown:"최고 동조속도 확인 필요",syncAll:"셔터 전 속도 동조 (조건 확인)",builtInSync:"내장 플래시만 확인됨",source:"사양 출처",needsConfirmation:"추가 확인 필요",film:"필름",digital:"디지털",camera:"카메라",flash:"플래시",cameraFault:"이 개인 바디는 플래시 동조 고장이 확인되어 있어요. 카탈로그 기준값은 정상 사양이며 실제 촬영 전 수리를 권합니다.",ownedFault:"동조 고장 확인",ownedUnknown:"동조 속도 확인 필요",ownedBuiltIn:"내장 플래시 카메라",useGear:"계산에 사용",removeGear:"내 장비에서 삭제",noGear:"내 장비를 추가하면 여기에 표시됩니다.",powerFull:"최대 발광",powerUnit:"출력",syncTooFast:"셔터가 이 바디의 X 동조보다 빠릅니다. 셔터를 더 느리게 설정하거나 호환 HSS를 확인하세요.",syncUnknownWarn:"이 바디의 최고 X 동조속도를 확인하지 못했습니다. 설명서나 셔터 다이얼을 확인한 뒤 안전한 속도를 선택하세요.",builtinWarn:"이 바디는 내장 플래시 사양만 확인됩니다. 외장 플래시 단자와 동조 지원 여부를 확인하세요.",faultWarn:"개인 장비 메모에 동조 고장이 기록되어 있습니다. 계산값은 정상 바디의 기준 사양이며, 이 바디에서는 동조되지 않을 수 있습니다.",noGn:"선택한 조명은 GN 값을 제공하지 않아 계산할 수 없습니다.",invalidInput:"거리, ISO, 조리개를 확인하세요.",saveFailed:"이 브라우저에 저장하지 못했습니다. 저장 공간 설정을 확인하세요.",flashRange:"출력 범위",step:"조절 간격",condition:"GN 조건",manual:"수동",ttlCapable:"TTL 지원 (수동 발광 가능)",yes:"예",no:"아니요",filmShort:"FILM",digitalShort:"DIGITAL",shutterSecond:"초",at:"에서",forFlash:"전자 플래시"},
    en:{topLabel:"MANUAL FLASH CALCULATOR",eyebrow:"A small tool for measuring light",heroTitle:"Flash and camera,<br>in your own combination.",heroIntro:"Choose your gear, enter ISO and distance, and get a working aperture. Made for film and digital cameras.",stepLabel:"01 / CALCULATE",calculatorTitle:"Choose your gear",catalogNote:"Verified specifications show their source and measurement conditions.",cameraHeading:"Camera body",cameraSubheading:"Film · Digital · Rangefinder",cameraSearchPlaceholder:"Search model or maker",allTypes:"All types",addCameraSummary:"Can't find your camera? Enter its maximum X-sync speed.",localNoticeShort:"Gear you add is saved only in this browser and is not sent to a server. Clearing browser data may erase it.",makerLabel:"Maker",modelLabel:"Model",syncLabel:"Max sync speed (1/x s)",cameraTypeLabel:"Type",saveCamera:"Save to my cameras",flashHeading:"Flash / light",flashSubheading:"Guide number and power range",flashSearchPlaceholder:"Search flash model",addFlashSummary:"Add a flash not listed",gnLabel:"Guide number (ISO 100)",gnConditionLabel:"GN measurement condition",gnConditionPlaceholder:"Example: 50 mm zoom position",powerRangeLabel:"Lowest output",powerStepLabel:"Power adjustment step",unknown:"Unknown",saveFlash:"Save to my flashes",resultLabel:"CALCULATION",apertureResultLabel:"Working aperture",workingDistanceLabel:"Distance at selected aperture",adjustedGnLabel:"GN adjusted for ISO and power",step02:"02 / CONDITIONS",shootingConditions:"Shooting conditions",isoLabel:"Film / sensor ISO",powerLabel:"Flash power",shutterLabel:"Shutter speed",distanceLabel:"Subject distance",apertureLabel:"Aperture (for distance)",settingsFootnote:"This calculation assumes manual exposure with direct flash. TTL exposure may differ.",syncFootnote:"Set shutter speed no faster than the camera's X-sync. HSS requires a compatible camera and flash combination.",step03:"03 / MY GEAR",myGearHeading:"My gear notes",myGearSubheading:"Use the check next to a device to add it to My Gear and leave a note.",privacyHeading:"Gear you enter is saved on your device",privacyText:"Cameras, flashes, and notes you add are stored in this browser. They are not sent to an account or server and do not sync to other devices. Clearing browser data may remove them.",privateBadge:"THIS BROWSER ONLY",footerText:"Specifications are based on manufacturer materials and camera manuals. Check gear condition and flash compatibility before shooting.",noCameraResults:"No matching cameras. You can add a camera below.",noFlashResults:"No matching flashes. You can add a flash below.",syncUnknown:"Maximum sync speed needs confirmation",syncAll:"Sync at all shutter speeds (check conditions)",builtInSync:"Built-in flash only listed",source:"Specification source",needsConfirmation:"Needs confirmation",film:"Film",digital:"Digital",camera:"Camera",flash:"Flash",cameraFault:"This personal body has a known flash-sync fault. The catalog value is the normal model specification; repair is recommended before flash use.",ownedFault:"Sync fault noted",ownedUnknown:"Sync speed needs confirmation",ownedBuiltIn:"Built-in flash camera",useGear:"Use in calculator",removeGear:"Remove from my gear",noGear:"Your saved gear will appear here.",powerFull:"Full power",powerUnit:"output",syncTooFast:"The shutter is faster than this body's X-sync. Slow the shutter or check compatible HSS.",syncUnknownWarn:"The maximum X-sync speed for this body is unconfirmed. Check the manual or shutter dial and choose a safe speed.",builtinWarn:"Only the built-in flash specification is listed for this body. Check external-flash connections and sync support.",faultWarn:"Your personal gear note records a sync fault. This calculation uses normal model specifications; this body may not sync.",noGn:"The selected light has no guide number, so it cannot be calculated.",invalidInput:"Check distance, ISO, and aperture.",saveFailed:"Could not save in this browser. Check storage settings.",flashRange:"Power range",step:"Adjustment step",condition:"GN condition",manual:"Manual",ttlCapable:"TTL capable (manual firing supported)",yes:"Yes",no:"No",filmShort:"FILM",digitalShort:"DIGITAL",shutterSecond:"s",at:"at",forFlash:"electronic flash"}
  };
  Object.assign(dict.ko,{calcModeLabel:"계산 방식",modeDistancePower:"거리 → 필요한 출력",modePowerDistance:"출력 → 촬영 거리",modeIsoReverse:"디지털 ISO 역산",lensTypeLabel:"렌즈 방식",interchangeableLens:"교환식",fixedLens:"고정식",lensMaxLabel:"렌즈 최대 개방 조리개 (최소 f-number)",lensHint:"교환식 렌즈는 현재 장착 렌즈의 개방 조리개를 입력하세요.",lensFixedHint:"고정 렌즈 사양에 따른 최대 개방 조리개입니다.",lensNoSpecHint:"고정 렌즈의 최대 개방값이 확인되지 않아 제한하지 않습니다.",lensMinimumError:"입력 조리개가 렌즈의 최대 개방보다 넓습니다. f-number를 높이거나 렌즈 정보를 확인하세요.",gnOverrideLabel:"계산용 GN (ISO 100)",gnOverrideHint:"비워 두면 카탈로그 GN을 사용합니다. 카탈로그에 GN이 없으면 직접 입력하세요.",lightLossLabel:"광원 손실 보정 (EV)",recommendedPower:"권장 플래시 출력",distanceAtPower:"선택 출력의 적정 거리",maximumDistance:"계산된 촬영 거리",apertureAtDistance:"계산 조리개",calculatedISO:"계산 ISO",nearestISO:"가까운 설정 ISO",needDigital:"ISO 역산은 디지털 바디에서 사용할 수 있습니다.",myGearBadge:"내 장비",addToMyGear:"내 장비에 추가",removeFromMyGear:"내 장비에서 제거",notePlaceholder:"이 기기의 상태나 메모를 입력하세요",exportData:"내 데이터 내보내기",importData:"백업 가져오기",backupDone:"내 장비 데이터를 가져왔습니다.",backupInvalid:"백업 파일을 읽을 수 없습니다. Flash / Field JSON인지 확인하세요.",noGn:"카탈로그 GN이 없습니다. 실제 GN을 입력해 계산하세요.",apertureTooWide:"입력한 조리개가 렌즈의 최대 개방보다 넓습니다."});
  Object.assign(dict.ko,{insufficientPower:"최대 출력으로도 광량이 부족합니다.",minimumPowerWarning:"최저 출력에서도 밝을 수 있습니다. 거리를 늘리거나 조리개를 조이세요."});
  Object.assign(dict.en,{insufficientPower:"The flash cannot provide enough light at full power.",minimumPowerWarning:"The minimum flash output may still be too bright. Increase distance or close down the aperture."});
  Object.assign(dict.ko,{mobileGearTab:"장비 선택",mobileCalculateTab:"계산하기"});
  Object.assign(dict.en,{mobileGearTab:"Choose gear",mobileCalculateTab:"Calculate"});
  Object.assign(dict.en,{calcModeLabel:"Calculation mode",modeDistancePower:"Distance → required power",modePowerDistance:"Power → shooting distance",modeIsoReverse:"Reverse-calculate digital ISO",lensTypeLabel:"Lens type",interchangeableLens:"Interchangeable",fixedLens:"Fixed lens",lensMaxLabel:"Lens widest aperture (minimum f-number)",lensHint:"Enter the widest aperture of the lens currently mounted.",lensFixedHint:"Maximum aperture is based on the fixed-lens specification.",lensNoSpecHint:"The fixed lens's maximum aperture is unconfirmed, so no limit is applied.",lensMinimumError:"The entered aperture is wider than this lens allows. Increase the f-number or check the lens information.",gnOverrideLabel:"Working guide number (ISO 100)",gnOverrideHint:"Leave blank to use the catalog GN. Enter a measured value if no catalog GN is available.",lightLossLabel:"Light-loss compensation (EV)",recommendedPower:"Recommended flash power",distanceAtPower:"Working distance at selected power",maximumDistance:"Calculated shooting distance",apertureAtDistance:"Calculated aperture",calculatedISO:"Calculated ISO",nearestISO:"Nearest standard ISO",needDigital:"ISO reverse calculation is available for digital bodies.",myGearBadge:"MY GEAR",addToMyGear:"Add to my gear",removeFromMyGear:"Remove from my gear",notePlaceholder:"Add a condition note",exportData:"Export my data",importData:"Import backup",backupDone:"Your personal gear data has been imported.",backupInvalid:"Could not read this backup. Choose a Flash / Field JSON file.",noGn:"No catalog GN is available. Enter a measured GN to calculate."});
  Object.assign(dict.ko,{minimumFocusLabel:"최소 초점 거리",focusDistanceUnknown:"최소 초점 거리가 확인되지 않아 거리 제한을 적용하지 않습니다.",interchangeableFocusHint:"교환식 렌즈는 장착 렌즈의 최소 초점거리를 확인하세요.",minimumFocusError:"입력한 거리가 렌즈의 최소 초점거리보다 짧습니다.",fixedMinFocusLabel:"고정 렌즈 최소 초점거리 (m)"});
  Object.assign(dict.en,{minimumFocusLabel:"Minimum focusing distance",focusDistanceUnknown:"Minimum focusing distance is unconfirmed, so no distance limit is applied.",interchangeableFocusHint:"For interchangeable-lens cameras, check the mounted lens's minimum focus distance.",minimumFocusError:"The subject is closer than this lens can focus.",fixedMinFocusLabel:"Fixed-lens minimum focus distance (m)"});
  Object.assign(dict.ko,{lensSpecLabel:"렌즈 사양",exactApertureLabel:"계산값",roundedApertureLabel:"표준 조리개",roundingDifferenceLabel:"반올림 차이",darker:"어두워짐",brighter:"밝아짐",builtinOutputNote:"내장 플래시는 카메라가 발광량을 제어합니다. 계산은 GN 전출력 기준입니다.",builtinNoGnNote:"내장 플래시 GN이 목록에 없어 계산용 GN을 직접 입력해 주세요."});
  Object.assign(dict.en,{lensSpecLabel:"Lens",exactApertureLabel:"Calculated",roundedApertureLabel:"Rounded aperture",roundingDifferenceLabel:"Rounding difference",darker:"darker",brighter:"brighter",builtinOutputNote:"The camera controls built-in flash output. Calculation uses its full-output guide number.",builtinNoGnNote:"No catalog GN is available for this built-in flash. Enter a working GN to calculate."});
  const $ = (id) => document.getElementById(id);
  const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  let language = read(STORAGE.language, "ko");
  if (!dict[language]) language = "ko";
  let customCameras = read(STORAGE.cameras, []);
  let customFlashes = read(STORAGE.flashes, []);
  let gnOverrides = read(STORAGE.gnOverrides, {});
  let lensProfiles = read(STORAGE.lensProfiles, {});
  let myGear = read(STORAGE.gear, null);
  const bundledSampleGearIds = new Set(["owned-olympus-35sp","owned-kodak-snapic-a1","owned-pentax-mx","owned-ulanzi-sl03"]);
  if (!Array.isArray(myGear)) { myGear = []; write(STORAGE.gear, myGear); }
  else if (myGear.some((item) => bundledSampleGearIds.has(item?.id))) { myGear = myGear.filter((item) => !bundledSampleGearIds.has(item?.id)); write(STORAGE.gear, myGear); }
  let selectedCameraId = "nikon-fm2-original";
  let selectedFlashId = "ulanzi-sl03";

  const t = (key) => dict[language][key] ?? key;
  const localized = (value) => typeof value === "object" && value ? (value[language] || value.ko || value.en || "") : (value || "");
  const cameraPool = () => [...CAMERA_CATALOG, ...customCameras];
  const flashPool = () => [...FLASH_CATALOG, ...customFlashes];
  const cameraById = (id) => cameraPool().find((item) => item.id === id);
  const flashById = (id) => flashPool().find((item) => item.id === id);

  const toys = new Map(TOY_CAMERAS.map(item => [item.id,item]));
  // The main camera lookup also handles gear saved from the photo picker.
  for (const item of TOY_CAMERAS) {
    if (CAMERA_CATALOG.some(camera => camera.id === item.id)) continue;
    CAMERA_CATALOG.push({id:item.id, maker:item.maker, model:item.model, aliases:[item.alias || ""],
      medium:"film", category:"Compact", lens:{type:"fixed",maxAperture:item.f,apertureFixed:true,minFocusDistanceM:item.focus},
      sync:{type:item.noFlash ? "unknown" : "built-in"}, source:{label:item.maker,url:item.source}});
  }
  let previousRegular = selectedCameraId, previousToy = "kodak-snapic-a1";
  let toyAperture;
  let filmIso = 100, digitalIso = 100, rollChanged = false;
  const inEnglish = (ko,en) => language === "ko" ? ko : en;
  const toy = () => toys.get(selectedCameraId);
  const catalogTab = () => Boolean(toy());
  function currentIsoChoices(camera, item) {
    if (item && item.iso && !rollChanged) return item.boxEi || [item.iso];
    if (camera?.medium === "digital") return DIGITAL_SPEEDS.get(camera.id)?.values || DIGITAL_REFERENCE;
    return Object.keys(FILM_SPEEDS).map(Number).filter(n=>!item || (n!==3000 && n!==20000)).sort((a,b)=>a-b);
  }
  function refreshIso(preferred) {
    const camera = cameraById(selectedCameraId), item = toy(), select = $("isoInput");
    const digital = camera?.medium === "digital", profile = DIGITAL_SPEEDS.get(camera?.id);
    const values = currentIsoChoices(camera,item);
    const locked = Boolean(item?.iso && !rollChanged);
    const value = preferred ?? (locked ? item.iso : digital ? digitalIso : filmIso);
    select.replaceChildren(...values.map(n => {
      let label = "ISO " + n;
      if (digital && profile && (n < profile.min || n > profile.max)) label += inEnglish(" · 확장"," · extended");
      if (!digital && !locked && FILM_SPEEDS[n]) label += " · " + FILM_SPEEDS[n];
      return new Option(label,String(n));
    }));
    select.value = String(values.includes(value) ? value : values.reduce((a,b)=>Math.abs(Math.log2(b/value)) < Math.abs(Math.log2(a/value)) ? b : a));
    select.disabled = locked && values.length === 1;
    $("reloadField").hidden = !item?.reload;
    $("reloaded").checked = rollChanged;
    $("isoHint").textContent = locked ? (item.boxEi ? inEnglish("장전 필름에 표기된 노출 지수(EI)","Rated exposure indices of the preloaded film") : inEnglish("출고 시 장전된 필름 감도","Speed of the factory-loaded film")) : digital ? (profile ? inEnglish("이 카메라의 사진 촬영 감도 · 확장값 포함","Still-photo settings for this camera, including extensions") : inEnglish("여러 바디에서 확인한 감도입니다. 내 바디에 있는 값을 고르세요.","Reference values from several cameras. Choose a setting available on yours.")) : inEnglish("장전한 필름의 포장 감도 또는 표기 EI를 고르세요.","Choose the box speed or rated EI of the loaded film.");
  }
  function toyDistance(item, iso) {
    if (item.hotshoe) return [inEnglish("내장 플래시 없음","No built-in flash"),inEnglish("이 모델은 핫슈에 외장 플래시를 장착할 수 있습니다.","This model accepts an external flash on its hot shoe.")];
    if (item.noFlash) return [inEnglish("자연광 촬영","Daylight only"),inEnglish("내장 플래시가 없어 플래시 도달 거리가 없습니다.","This camera has no built-in flash.")];
    const stated = item.range || item.ranges?.[iso];
    let bounds = stated, explanation = inEnglish("내장 플래시를 켰을 때의 권장 거리입니다.","Recommended subject distance with the built-in flash on.");
    if (stated && item.fieldTest) explanation=inEnglish("촬영 리뷰에서 확인한 근접 초점 한계와 대략적인 플래시 도달 거리입니다.","Approximate range from a shooting review, bounded by the closest focusing distance and observed flash reach.");
    if (item.observed) { bounds=item.observed; explanation=inEnglish("촬영 리뷰에서 피사체가 잘 나온 대략적인 거리입니다. 필름 감도와 주변광에 따라 달라집니다.","Approximate working distances reported in a field test. Results depend on film speed and ambient light."); }
    if (item.manualRange) { bounds=item.manualRange; explanation=inEnglish("제품 자료에 표기된 권장 거리입니다. 감도별 범위는 따로 표기하지 않았습니다.","Range given in the product documentation. It does not specify separate ranges by ISO."); }
    if (!bounds && item.maxRange) return [inEnglish("최대 ","Up to ")+item.maxRange+" m",inEnglish("자료에 표기된 최대 도달 거리입니다. 근거리 한계는 미공개입니다.","Published maximum flash reach. The near limit is unspecified.")];
    if (!bounds && item.gn) {
      const nominal = item.gn * Math.sqrt(iso/100) / (toyAperture || item.f);
      bounds = [Math.max(item.focus || 0, nominal/Math.SQRT2),nominal*Math.SQRT2];
      if (bounds[1] < bounds[0]) return [inEnglish("권장 거리 없음","No suitable distance"),inEnglish("이 필름에서는 계산 범위가 렌즈의 최소 초점거리보다 가깝습니다.","The estimated range falls inside the minimum focusing distance.")];
      explanation = inEnglish("직사 플래시에서 계산 노출의 ±1 EV 이내인 예상 거리입니다.","Estimated direct-flash range within ±1 EV of the nominal exposure.");
    }
    if (!bounds && item.ranges && !item.autoFlash) {
      const anchor = Object.keys(item.ranges).map(Number).reduce((a,b)=>Math.abs(Math.log2(a/iso))<Math.abs(Math.log2(b/iso))?a:b);
      bounds = item.ranges[anchor].map(n=>n*Math.sqrt(iso/anchor));
      bounds[0] = Math.max(item.focus || 0,bounds[0]);
      if (bounds[1] <= bounds[0]) return [inEnglish("권장 거리 없음","No suitable distance"),inEnglish("초점을 맞출 수 있는 거리에서 플래시 광량이 부족합니다.","The flash falls short at the closest focusing distance.")];
      explanation = inEnglish("ISO "+anchor+" 권장 거리를 고정 출력과 필름 감도에 맞춰 환산한 예상값입니다.","Estimate scaled from the published ISO "+anchor+" range, assuming fixed flash output.");
    }
    if (!bounds) return [inEnglish("거리 미확인","Range unavailable"),inEnglish("이 기종의 권장 거리와 가이드 넘버를 확인할 수 없습니다.","No verified recommended distance or guide number is available for this model.")];
    const distance = n => n < 1 ? Math.round(n*100)+" cm" : Number(n.toFixed(2))+" m";
    return [distance(bounds[0])+" – "+distance(bounds[1]),explanation];
  }
  function updateToy(item) {
    $("toyResult").firstElementChild.textContent = item.externalKit ? inEnglish("동봉 플래시 촬영 거리","Included flash distance") : t("flashRange");
    const values = toyDistance(item, Number($("isoInput").value));
    $("toyRange").textContent = values[0];
    $("toyRangeNote").textContent = values[1];
    const missing = inEnglish("고정 · 수치 미확인","Fixed · value unconfirmed");
    const data = [[inEnglish("카메라","Camera"),item.maker+" "+item.model],
      [inEnglish("조리개","Aperture"),item.f ? "f/"+item.f : missing],
      [inEnglish("셔터","Shutter"),item.sh ? "1/"+item.sh+" s" : missing]];
    $("toySpecs").replaceChildren(...data.map(([label,value])=>{
      const row=document.createElement("p"), key=document.createElement("span"), detail=document.createElement("strong");
      key.textContent=label; detail.textContent=value; row.append(key,detail); return row;
    }));
    if (item.apertures) {
      const row=$("toySpecs").children[1], choice=document.createElement("select");
      choice.setAttribute("aria-label",inEnglish("촬영 조리개","Shooting aperture"));
      choice.replaceChildren(...item.apertures.map(n=>new Option("f/"+n,String(n)))); choice.value=String(toyAperture || item.f);
      choice.onchange=()=>{toyAperture=Number(choice.value); const [distance,note]=toyDistance(item,Number($("isoInput").value)); $("toyRange").textContent=distance; $("toyRangeNote").textContent=note;}; row.lastElementChild.replaceWith(choice);
    }
    if (item.normalShutter) $("toySpecs").append(inEnglish("일반 셔터(N) 기준","Normal shutter (N)"));
    if (item.flashMode) $("toySpecs").append(inEnglish("플래시 ON · 일반 셔터 기준","Flash on · normal shutter mode"));
  }
  function syncPicker() {
    const active = catalogTab();
    $("calculatorGrid").classList.toggle("toy-mode",active);
    $("regularTab").setAttribute("aria-pressed",String(!active));
    $("toyTab").setAttribute("aria-pressed",String(active));
    $("mediumFilter").hidden=active;
    $("toyResult").hidden=!active;
    $("toySpecs").hidden=!active;
  }

  function selectCamera(id, setMediumFilter=false) {
    const previousCamera = cameraById(selectedCameraId);
    const previousBuiltinFlashId = previousCamera?.internalFlash?.flashId;
    if (toy()) previousToy = selectedCameraId; else previousRegular = selectedCameraId;
    const changed = selectedCameraId !== id;
    if (changed) { rollChanged = false; toyAperture=toys.get(id)?.f; }
    selectedCameraId = id;
    syncPicker();
    refreshIso(changed && toy() ? toy().iso || toy().defaultIso || filmIso : (changed ? undefined : Number($("isoInput").value) || undefined));
    const camera = cameraById(id);
    if (setMediumFilter && camera?.medium) $("mediumFilter").value = camera.medium;
    const nextBuiltinFlashId = camera?.internalFlash?.flashId;
    if (nextBuiltinFlashId) selectedFlashId = nextBuiltinFlashId;
    else if (previousBuiltinFlashId && selectedFlashId === previousBuiltinFlashId) selectedFlashId = "ulanzi-sl03";
    renderCameras(); renderFlashes(); updatePowerOptions(); fillShutterOptions(); updateLensControl(); updateResults();
  }
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const syncLabel = (camera) => {
    if (!camera?.sync) return t("syncUnknown");
    if (camera.sync.type === "speed") return `1/${camera.sync.denominator} s`;
    if (camera.sync.type === "all") return t("syncAll");
    if (camera.sync.type === "built-in") return t("builtInSync");
    return t("syncUnknown");
  };
  const categoryLabel = (value) => {
    const ko = {"Rangefinder":"RF","Compact":"컴팩트","Medium format SLR":"중형 SLR","Mirrorless":"미러리스","Battery strobe":"배터리 스트로브","Speedlight":"카메라 플래시","Compact manual flash":"소형 수동 플래시","Compact TTL flash":"소형 TTL 플래시","Compact auto flash":"소형 자동 플래시","Retro manual flash":"레트로 수동 플래시","Pentax dedicated flash":"펜탁스 전용 플래시","Built-in flash":"내장 플래시","Flash":"플래시","Camera":"카메라"};
    return language === "ko" ? (ko[value] || value) : value;
  };
  const ownedRecord = (kind, id) => myGear.find((item) => item.kind === kind && (item.catalogId === id || item.id === id));
  const cameraSearchText = (camera) => [camera.maker,camera.model,...(camera.aliases || []),camera.category,camera.medium].join(" ").toLocaleLowerCase();
  const flashSearchText = (flash) => [flash.maker,flash.model,...(flash.aliases || []),flash.category].join(" ").toLocaleLowerCase();
  const catalogGn = (flash) => { const override = Number(gnOverrides[flash?.id]); return override > 0 ? override : Number(flash?.gn || 0); };
  function toggleOwned(kind, id, checked) {
    const existing = ownedRecord(kind,id);
    if (checked && !existing) myGear.push({id:`owned-${kind}-${id}`,kind,catalogId:id,name:"",note:{ko:"",en:""}});
    if (!checked && existing) myGear = myGear.filter((item) => item.id !== existing.id);
    if (!write(STORAGE.gear,myGear)) { alert(t("saveFailed")); return; }
    renderCameras(); renderFlashes(); renderGear(); updateResults();
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((el) => { const value = t(el.dataset.i18n); if (value.includes("<br>")) el.innerHTML = value; else el.textContent = value; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $("languageToggle").textContent = language === "ko" ? "EN" : "한글";
    $("languageToggle").setAttribute("aria-label", language === "ko" ? "Switch language to English" : "한국어로 변경");
    syncPicker(); refreshIso(Number($("isoInput").value) || undefined);
    renderCameras(); renderFlashes(); renderGear(); updatePowerOptions(); updateResults();
  }

  function renderCameras() {
    const needle = $("cameraSearch").value.trim().toLocaleLowerCase();
    const medium = $("mediumFilter").value;
    const matches = cameraPool().filter((camera) => (catalogTab() ? toys.has(camera.id) : !toys.has(camera.id) || Boolean(needle)) && (catalogTab() || medium === "all" || camera.medium === medium) && (!needle || cameraSearchText(camera).includes(needle)));
    $("cameraResults").innerHTML = matches.length ? matches.map((camera) => {
      const owned = ownedRecord("camera", camera.id);
      const sync = camera.sync?.type === "speed" ? `1/${camera.sync.denominator}` : camera.sync?.type === "all" ? "ALL" : "—";
      const type = camera.medium === "digital" ? t("digitalShort") : t("filmShort");
      const checked = owned ? "checked" : "";
      if (catalogTab()) {
        const item = toys.get(camera.id), col = item.picture % 5, row = Math.floor(item.picture / 5), rows = Math.ceil(TOY_CAMERAS.length / 5);
        return `<div class="photo-cell"><button class="photo-option" type="button" role="option" aria-selected="${camera.id === selectedCameraId}" data-camera-id="${item.id}"><span class="product-photo" style="background-size:500% ${rows*100}%;background-position:${col*25}% ${row*100/(rows-1)}%"></span><strong>${escapeHtml(item.maker)} ${escapeHtml(item.model)}</strong></button><label class="photo-save"><input type="checkbox" data-own-camera="${item.id}" aria-label="${t("addToMyGear")}" ${checked}> ${t("myGearBadge")}</label></div>`;
      }
      return `<div class="gear-option-row"><button class="gear-option" type="button" role="option" aria-selected="${camera.id === selectedCameraId}" data-camera-id="${escapeHtml(camera.id)}"><strong>${escapeHtml(camera.maker)} ${escapeHtml(camera.model)}</strong><small>${type} · ${escapeHtml(categoryLabel(camera.category))}</small><span class="option-sync">${sync}</span></button><label class="gear-save-toggle ${owned ? "is-owned" : ""}" title="${owned ? t("removeFromMyGear") : t("addToMyGear")}"><input type="checkbox" data-own-camera="${escapeHtml(camera.id)}" aria-label="${owned ? t("removeFromMyGear") : t("addToMyGear")}" ${checked}><span>${owned ? "✓" : "+"}</span></label></div>`;
    }).join("") : `<p class="empty-results">${t("noCameraResults")}</p>`;
    $("cameraResults").querySelectorAll("[data-camera-id]").forEach((button) => button.addEventListener("click", () => selectCamera(button.dataset.cameraId)));
    $("cameraResults").querySelectorAll("[data-own-camera]").forEach((input) => input.addEventListener("change", () => toggleOwned("camera",input.dataset.ownCamera,input.checked)));
    renderCameraDetail();
  }

  function renderCameraDetail() {
    const camera = cameraById(selectedCameraId);
    if (!camera) { $("cameraDetail").innerHTML = ""; return; }
    const owned = ownedRecord("camera", camera.id);
    const item = toy();
    if (item) {
      const source = (url,label) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
      $("cameraDetail").innerHTML = `<strong>${escapeHtml(item.maker)} ${escapeHtml(item.model)}</strong><p>${source(item.source,inEnglish("제품 정보","Product information"))} · ${source(item.photoCredit,inEnglish("사진 출처","Photo credit"))} ${item.spec ? " · "+source(item.spec,inEnglish("셔터·조리개","Shutter / aperture")) : ""} ${item.guide ? " · "+source(item.guide,inEnglish("촬영 사양","Shooting guide")) : ""}</p>`;
      return;
    }
    const notes = localized(camera.notes);
    const source = camera.source ? `<a href="${escapeHtml(camera.source.url)}" target="_blank" rel="noopener noreferrer">${t("source")}: ${escapeHtml(camera.source.label)} ↗</a>` : "";
    const status = camera.status === "needs-confirmation" ? `<span class="status-warning">${t("needsConfirmation")}</span> · ` : "";
    const personalNote = owned ? `<p>${escapeHtml(localized(owned.note))}</p>` : "";
    const lensSpec = camera.lens?.spec ? `<p>${t("lensSpecLabel")}: ${escapeHtml(localized(camera.lens.spec))}</p>` : "";
    const minimumFocus = camera.lens?.type === "fixed" && Number(camera.lens.minFocusDistanceM) > 0 ? `<p>${t("minimumFocusLabel")}: ${Number(camera.lens.minFocusDistanceM).toFixed(2)} m${localized(camera.lens.focusNote) ? ` · ${escapeHtml(localized(camera.lens.focusNote))}` : ""}</p>` : "";
    const focusSource = camera.lens?.focusSource ? `<p><a href="${escapeHtml(camera.lens.focusSource.url)}" target="_blank" rel="noopener noreferrer">${t("source")}: ${escapeHtml(camera.lens.focusSource.label)} ↗</a></p>` : "";
    const builtInFlash = camera.internalFlash ? flashById(camera.internalFlash.flashId) : null;
    const builtInNote = builtInFlash ? `<p>${t("flash")}: ${escapeHtml(builtInFlash.model)} · ${builtInFlash.gn ? `GN ${escapeHtml(builtInFlash.gn)} (ISO ${escapeHtml(builtInFlash.iso || 100)})` : t("builtinNoGnNote")}</p>` : "";
    $("cameraDetail").innerHTML = `<strong>${escapeHtml(camera.maker)} ${escapeHtml(camera.model)}</strong> · ${status}${escapeHtml(syncLabel(camera))}<p>${escapeHtml(notes)}</p>${lensSpec}${personalNote}${builtInNote}${minimumFocus}${focusSource}<p>${source}</p>`;
    fillShutterOptions(); updateLensControl();
  }

  function updateLensControl() {
    const camera = cameraById(selectedCameraId);
    const input = $("lensMaxInput");
    if (!camera || !input) return;
    const lens = camera.lens || {type:"interchangeable"};
    const fixedValue = lens.type === "fixed" ? (Number(lens.maxAperture) || 0) : 0;
    const savedValue = Number(lensProfiles[camera.id]?.maxAperture || lens.maxAperture) || 0;
    const value = lens.type === "fixed" && fixedValue ? fixedValue : savedValue;
    input.value = value || "";
    input.readOnly = lens.type === "fixed" && fixedValue > 0;
    $("lensHint").textContent = lens.type === "fixed" ? (fixedValue ? t("lensFixedHint") : t("lensNoSpecHint")) : t("lensHint");
    const workingAperture = $("apertureInput");
    const fixedAperture = lens.apertureFixed && fixedValue ? fixedValue : 0;
    workingAperture.disabled = Boolean(toy());
    workingAperture.readOnly = fixedAperture > 0;
    workingAperture.min = value || 0.7;
    if (fixedAperture) workingAperture.value = fixedAperture;
    else if (fixedValue && Number(workingAperture.value) < fixedValue) workingAperture.value = fixedValue;
    const distanceInput = $("distanceInput");
    const minimumFocus = lens.type === "fixed" ? (Number(lens.minFocusDistanceM) || 0) : 0;
    distanceInput.min = minimumFocus || 0.1;
    distanceInput.step = minimumFocus ? 0.01 : 0.1;
    if (minimumFocus && Number(distanceInput.value) < minimumFocus) distanceInput.value = minimumFocus.toFixed(2);
    const focusNote = localized(lens.focusNote);
    $("distanceHint").textContent = lens.type !== "fixed" ? t("interchangeableFocusHint") : minimumFocus ? `${t("minimumFocusLabel")}: ${minimumFocus.toFixed(2)} m${focusNote ? ` · ${focusNote}` : ""}` : t("focusDistanceUnknown");
  }

  function renderFlashes() {
    const needle = $("flashSearch").value.trim().toLocaleLowerCase();
    const matches = flashPool().filter((flash) => !needle || flashSearchText(flash).includes(needle));
    $("flashResults").innerHTML = matches.length ? matches.map((flash) => {
      const owned = ownedRecord("flash", flash.id);
      const gn = flash.gn ? `GN ${flash.gn}` : "GN —";
      const checked = owned ? "checked" : "";
      return `<div class="gear-option-row"><button class="gear-option" type="button" role="option" aria-selected="${flash.id === selectedFlashId}" data-flash-id="${escapeHtml(flash.id)}"><strong>${escapeHtml(flash.maker)} ${escapeHtml(flash.model)}</strong><small>${escapeHtml(categoryLabel(flash.category))}</small><span class="option-sync">${gn}</span></button><label class="gear-save-toggle ${owned ? "is-owned" : ""}" title="${owned ? t("removeFromMyGear") : t("addToMyGear")}"><input type="checkbox" data-own-flash="${escapeHtml(flash.id)}" aria-label="${owned ? t("removeFromMyGear") : t("addToMyGear")}" ${checked}><span>${owned ? "✓" : "+"}</span></label></div>`;
    }).join("") : `<p class="empty-results">${t("noFlashResults")}</p>`;
    $("flashResults").querySelectorAll("[data-flash-id]").forEach((button) => button.addEventListener("click", () => { selectedFlashId = button.dataset.flashId; renderFlashes(); updatePowerOptions(); updateFlashDetail(); updateResults(); }));
    $("flashResults").querySelectorAll("[data-own-flash]").forEach((input) => input.addEventListener("change", () => toggleOwned("flash",input.dataset.ownFlash,input.checked)));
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
    const ttl = flash.builtinCameraId ? t("builtinOutputNote") : flash.ttl ? t("ttlCapable") : t("manual");
    const gn = flash.gn ? `GN ${flash.gn}` : "GN —";
    const conditionText = condition || (flash.builtinCameraId && !flash.gn ? t("builtinNoGnNote") : "");
    $("flashDetail").innerHTML = `<strong>${escapeHtml(flash.maker)} ${escapeHtml(flash.model)}</strong> · ${gn} (ISO ${escapeHtml(flash.iso || 100)})<p>${t("condition")}: ${escapeHtml(conditionText)}</p><p>${t("flashRange")}: ${escapeHtml(range)} · ${t("step")}: ${escapeHtml(String(increment))}</p><p>${escapeHtml(ttl)} · ${source}</p>`;
    const override = gnOverrides[flash.id]; $("gnInput").value = override ?? (flash.gn || "");
  }
  function updateFlashDetail() { renderFlashDetail(); }

  function renderGear() {
    if (!myGear.length) { $("myGearList").innerHTML = `<p class="empty-results">${t("noGear")}</p>`; return; }
    $("myGearList").innerHTML = myGear.map((item) => {
      const model = item.kind === "camera" ? cameraById(item.catalogId) : flashById(item.catalogId);
      const name = item.name || (model ? `${model.maker} ${model.model}` : item.catalogId);
      const note = localized(item.note) || (item.fault ? t("ownedFault") : "");
      const kind = item.kind === "camera" ? t("camera") : t("flash");
      return `<article class="my-gear-card"><span class="gear-kind">${kind}</span><strong>${escapeHtml(name)}</strong><textarea data-gear-note="${escapeHtml(item.id)}" aria-label="${t("notePlaceholder")}" placeholder="${t("notePlaceholder")}">${escapeHtml(note)}</textarea><div class="my-gear-actions"><button type="button" data-use-gear="${escapeHtml(item.id)}">${t("useGear")}</button><button type="button" class="remove-gear" data-remove-gear="${escapeHtml(item.id)}">${t("removeGear")}</button></div></article>`;
    }).join("");
    $("myGearList").querySelectorAll("[data-use-gear]").forEach((button) => button.addEventListener("click", () => {
      const record = myGear.find((item) => item.id === button.dataset.useGear); if (!record) return;
      if (record.kind === "camera") { selectCamera(record.catalogId,true); }
      else { selectedFlashId = record.catalogId; renderFlashes(); updatePowerOptions(); }
      updateResults(); window.scrollTo({top:$("calculatorHeading").getBoundingClientRect().top + window.scrollY - 80,behavior:"smooth"});
    }));
    $("myGearList").querySelectorAll("[data-gear-note]").forEach((area) => area.addEventListener("change", () => {
      const item = myGear.find((entry) => entry.id === area.dataset.gearNote); if (!item) return;
      item.note = {...(typeof item.note === "object" && item.note ? item.note : {}),[language]:area.value.trim()};
      if (!write(STORAGE.gear,myGear)) alert(t("saveFailed"));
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
    const select = $("shutterSelect");
    if (!select) return;
    const previous = Number(select.value) || 1/60;
    const camera = cameraById(selectedCameraId);
    const fixed = toy();
    select.disabled = Boolean(fixed);
    if (fixed) { select.replaceChildren(new Option(fixed.sh ? "1/"+fixed.sh+" s" : "—",fixed.sh ? String(1/fixed.sh) : "")); return; }
    const syncLimit = camera?.sync?.type === "speed" ? 1 / Number(camera.sync.denominator) : 0;
    const allowed = shutterValues.filter((denominator) => !syncLimit || 1/denominator >= syncLimit - 1e-9);
    select.innerHTML = allowed.map((denominator) => `<option value="${1/denominator}">${denominator === 1 ? "1 s" : `1/${denominator} s`}</option>`).join("");
    const stillAllowed = allowed.some((denominator) => Math.abs(1/denominator - previous) < 1e-8);
    select.value = String(stillAllowed ? previous : syncLimit || 1/60);
    if (!select.value) select.selectedIndex = 0;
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
    const previous = Number(select.value) || 1;
    const maxStops = Math.log2(flash.power.minDenominator);
    const stopValues = [];
    const addSegment = (start,end,increment) => { for(let stops=start;stops<end-1e-6;stops+=increment) stopValues.push(stops); stopValues.push(end); };
    if (Array.isArray(flash.power.segments) && flash.power.segments.length) flash.power.segments.forEach(([start,end,step])=>addSegment(Number(start),Number(end),Number(step)));
    else if (Number(flash.power.levels)>1) addSegment(0,maxStops,maxStops/(Number(flash.power.levels)-1));
    else if (Number(flash.power.stepEv)>0) addSegment(0,maxStops,Number(flash.power.stepEv));
    else stopValues.push(0,maxStops);
    const uniqueStops=[...new Set(stopValues.map((value)=>Number(Math.min(maxStops,value).toFixed(5))))].sort((a,b)=>a-b);
    const options = uniqueStops.map((stops) => {
      const fraction = Math.pow(2,-stops);
      const wholeStops = Math.floor(stops + 1e-7);
      const remainder = stops - wholeStops;
      let label;
      if (remainder < 0.015) label = `1/${Math.pow(2,wholeStops)}`;
      else {
        const adjustment = Math.abs(remainder-1/3)<0.025 ? "1/3" : Math.abs(remainder-2/3)<0.025 ? "2/3" : `${remainder.toFixed(1)}`;
        label = `1/${Math.pow(2,wholeStops)} − ${adjustment} EV`;
      }
      return {fraction,label};
    });
    select.innerHTML = options.map((option) => `<option value="${option.fraction}">${option.label} ${t("powerUnit")}</option>`).join("");
    if (!options.some((option) => Math.abs(option.fraction - previous) < 0.0001)) select.value = "1";
  }

  const roundedApertureValue = (value) => Number.isFinite(value) && value > 0 ? Math.pow(2, Math.round(Math.log2(value) * 3) / 3) : NaN;
  const roundAperture = (value) => {
    const rounded = roundedApertureValue(value);
    return Number.isFinite(rounded) ? `f/${Number(rounded.toFixed(1))}` : "f/—";
  };
  const aperturePrecisionText = (exact) => {
    const rounded = roundedApertureValue(exact);
    if (!Number.isFinite(rounded)) return "";
    const differenceEv = 2 * Math.log2(rounded / exact);
    const difference = Math.abs(differenceEv);
    const suffix = difference < 0.005 ? "0.00 EV" : `${difference.toFixed(2)} EV ${t(differenceEv > 0 ? "darker" : "brighter")}`;
    return `${t("exactApertureLabel")} f/${exact.toFixed(2)} · ${t("roundedApertureLabel")} f/${Number(rounded.toFixed(1))} · ${t("roundingDifferenceLabel")} ${suffix}`;
  };
  const nearest = (target,list) => list.reduce((best,value)=>Math.abs(Math.log2(value/target))<Math.abs(Math.log2(best/target))?value:best,list[0]);
  const nearestPowerOption = (target) => [...$("powerSelect").options].map((option)=>Number(option.value)).reduce((best,value)=>Math.abs(Math.log2(value/target))<Math.abs(Math.log2(best/target))?value:best,1);
  function neededPowerBelowMinimum(flash,aperture,distance,baseGn,iso,isoBase) {
    const minPower = flash?.power?.minDenominator ? 1/Number(flash.power.minDenominator) : 1;
    const needed = Math.pow(aperture*distance/(baseGn*Math.sqrt(iso/isoBase)),2);
    return needed < minPower;
  }
  function updateModeUI() {
    const camera = cameraById(selectedCameraId);
    const isoOption = [...$("calculationMode").options].find((option)=>option.value === "iso-reverse");
    isoOption.disabled = camera?.medium !== "digital";
    if ($("calculationMode").value === "iso-reverse" && isoOption.disabled) $("calculationMode").value = "distance-power";
    const mode = $("calculationMode").value;
    $("isoField").classList.toggle("hidden",mode === "iso-reverse");
    $("powerField").classList.toggle("hidden",mode === "distance-power");
  }
  function setMobileView(view) {
    const grid = $("calculatorGrid");
    const selected = view === "calculate" ? "calculate" : "gear";
    grid.dataset.mobileView = selected;
    document.body.dataset.mobileView = selected;
    $("mobileGearTab").setAttribute("aria-pressed",String(selected === "gear"));
    $("mobileCalculateTab").setAttribute("aria-pressed",String(selected === "calculate"));
    if (window.matchMedia("(max-width: 620px)").matches) $("calculatorHeading").scrollIntoView({behavior:"smooth",block:"start"});
  }
  function updateResults() {
    updateModeUI();
    if (toy()) { updateToy(toy()); return; }
    const camera = cameraById(selectedCameraId);
    const flash = flashById(selectedFlashId);
    const notice = $("syncNotice");
    $("precisionNote").textContent = "";
    notice.className = "sync-notice"; notice.textContent = "";
    const mode = $("calculationMode").value;
    const isoInput = Number($("isoInput").value);
    const distance = Number($("distanceInput").value);
    const aperture = Number($("apertureInput").value);
    const powerFraction = Number($("powerSelect").value || 1);
    const isoReverse = mode === "iso-reverse";
    const iso = isoReverse ? 100 : isoInput;
    const gn = Number($("gnInput").value) || catalogGn(flash);
    const lossEv = Math.max(0,Number($("lightLossInput").value) || 0);
    const lightFactor = Math.pow(2,-lossEv/2);
    const lens = camera?.lens || {type:"interchangeable"};
    const minimumFocus = lens.type === "fixed" ? (Number(lens.minFocusDistanceM) || 0) : 0;
    const maxOpen = lens.type === "fixed" && Number(lens.maxAperture) ? Number(lens.maxAperture) : Number(lensProfiles[camera?.id]?.maxAperture || lens.maxAperture || 0);
    $("apertureResult").textContent = $("distanceResult").textContent = $("adjustedGn").textContent = "—";
    if (!flash || !gn || (!isoReverse && !iso) || !distance || !aperture) {
      $("apertureResult").textContent = "—"; $("distanceResult").textContent = "—"; $("adjustedGn").textContent = "—";
      if (flash && !gn) { notice.textContent = t("noGn"); notice.classList.add("visible","error"); }
      else if (iso <= 0 || distance <= 0 || aperture <= 0) { notice.textContent = t("invalidInput"); notice.classList.add("visible","error"); }
      return;
    }
    if (minimumFocus && distance < minimumFocus - 0.0001) { notice.textContent = t("minimumFocusError"); notice.classList.add("visible","error"); return; }
    if (maxOpen && aperture < maxOpen - 0.01) { notice.textContent = t("lensMinimumError"); notice.classList.add("visible","error"); return; }
    const baseGn = gn * lightFactor;
    const isoBase = Number(flash.iso || 100);
    let actualIso = iso;
    let effectiveGn = 0;
    if (mode === "distance-power") {
      const fullGn = baseGn * Math.sqrt(iso / isoBase);
      const needed = Math.pow(aperture * distance / fullGn,2);
      const chosen = nearestPowerOption(Math.min(1,Math.max(1/Math.pow(2,Math.log2(Number(flash.power?.minDenominator||1))),needed)));
      effectiveGn = fullGn * Math.sqrt(chosen);
      $("apertureResult").textContent = [...$("powerSelect").options].find((option)=>Math.abs(Number(option.value)-chosen)<0.0001)?.textContent || "1/1";
      $("apertureResultLabel").textContent = t("recommendedPower");
      $("distanceResultLabel").textContent = t("distanceAtPower");
      $("distanceResult").textContent = `${(effectiveGn/aperture).toFixed(2)} m`;
      $("adjustedGn").textContent = `${effectiveGn.toFixed(1)} m · ${needed>1 ? "over range" : `${(Math.log2(chosen/Math.max(needed,1e-9))).toFixed(2)} EV`}`;
      const delta = Math.log2(chosen / needed);
      $("precisionNote").textContent = inEnglish("계산 출력 ","Calculated output ") + (needed * 100).toLocaleString(language,{maximumSignificantDigits:4}) + "% · " + (delta > 0 ? "+" : "") + delta.toFixed(2) + " EV";
      if (needed > 1) { notice.textContent = t("insufficientPower"); notice.classList.add("visible","error"); }
    } else if (mode === "power-distance") {
      effectiveGn = baseGn * Math.sqrt(iso / isoBase) * Math.sqrt(powerFraction);
      $("apertureResult").textContent = `${(effectiveGn/aperture).toFixed(2)} m`;
      $("apertureResultLabel").textContent = t("maximumDistance");
      $("distanceResultLabel").textContent = t("apertureAtDistance");
      const exactAperture = effectiveGn/distance;
      $("distanceResult").textContent = roundAperture(exactAperture);
      $("precisionNote").textContent = aperturePrecisionText(exactAperture);
      $("adjustedGn").textContent = `${effectiveGn.toFixed(1)} m`;
    } else {
      const exactIso = isoBase * Math.pow(aperture * distance / (baseGn * Math.sqrt(powerFraction)),2);
      actualIso = currentIsoChoices(camera).reduce((a,b) => Math.abs(Math.log2(b/exactIso)) < Math.abs(Math.log2(a/exactIso)) ? b : a);
      effectiveGn = baseGn * Math.sqrt(actualIso / isoBase) * Math.sqrt(powerFraction);
      $("apertureResult").textContent = `ISO ${Math.round(exactIso)}`;
      $("apertureResultLabel").textContent = t("calculatedISO");
      $("distanceResultLabel").textContent = t("nearestISO");
      const exactAperture = effectiveGn/distance;
      $("distanceResult").textContent = `ISO ${Math.round(actualIso)} · ${roundAperture(exactAperture)}`;
      $("precisionNote").textContent = aperturePrecisionText(exactAperture);
      $("adjustedGn").textContent = `${effectiveGn.toFixed(1)} m · ${Math.log2(actualIso/exactIso).toFixed(2)} EV`;
    }
    if (isoReverse && camera?.medium !== "digital") { notice.textContent = t("needDigital"); notice.classList.add("visible","error"); }
    if (mode === "distance-power" && neededPowerBelowMinimum(flash,aperture,distance,baseGn,iso,isoBase)) { notice.textContent = t("minimumPowerWarning"); notice.classList.add("visible"); }
    const shutterTime = Number($("shutterSelect").value);
    if (camera?.sync?.type === "speed" && shutterTime < 1 / camera.sync.denominator) { notice.textContent = t("syncTooFast"); notice.classList.add("visible","error"); }
    else if (camera?.sync?.type === "unknown" || !camera?.sync) { notice.textContent = t("syncUnknownWarn"); notice.classList.add("visible"); }
    else if (camera?.sync?.type === "built-in") { notice.textContent = t("builtinWarn"); notice.classList.add("visible"); }
    const personalCamera = camera && ownedRecord("camera", camera.id);
    if (personalCamera?.fault) { notice.textContent = `${notice.textContent ? notice.textContent + " " : ""}${t("faultWarn")}`; notice.classList.add("visible","error"); }
  }

  function exportPersonalData() {
    const payload={format:"flash-field-personal-data",version:1,exportedAt:new Date().toISOString(),language,customCameras,customFlashes,myGear,gnOverrides,lensProfiles};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob); const link=document.createElement("a");
    link.href=url; link.download=`flash-field-backup-${new Date().toISOString().slice(0,10)}.json`; link.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function mergeRecords(current,incoming,keyOf=(item)=>item.id) {
    const values=new Map();
    [...(Array.isArray(current)?current:[]),...(Array.isArray(incoming)?incoming:[])].forEach((item)=>{if(item&&typeof item==="object"){const key=keyOf(item);if(key)values.set(key,item);}});
    return [...values.values()];
  }
  async function importPersonalData(file) {
    if(!file)return;
    try {
      const payload=JSON.parse(await file.text());
      if(payload?.format!=="flash-field-personal-data"||payload.version!==1)throw new Error("format");
      const previous={customCameras,customFlashes,myGear,gnOverrides,lensProfiles,language};
      customCameras=mergeRecords(customCameras,payload.customCameras);
      customFlashes=mergeRecords(customFlashes,payload.customFlashes);
      myGear=mergeRecords(myGear,payload.myGear,(item)=>`${item.kind}:${item.catalogId||item.id}`);
      gnOverrides={...gnOverrides,...(payload.gnOverrides&&typeof payload.gnOverrides==="object"?payload.gnOverrides:{})};
      lensProfiles={...lensProfiles,...(payload.lensProfiles&&typeof payload.lensProfiles==="object"?payload.lensProfiles:{})};
      if(dict[payload.language])language=payload.language;
      const ok=write(STORAGE.cameras,customCameras)&&write(STORAGE.flashes,customFlashes)&&write(STORAGE.gear,myGear)&&write(STORAGE.gnOverrides,gnOverrides)&&write(STORAGE.lensProfiles,lensProfiles)&&write(STORAGE.language,language);
      if(!ok){({customCameras,customFlashes,myGear,gnOverrides,lensProfiles,language}=previous);throw new Error("storage");}
      applyLanguage(); fillShutterOptions(); updateLensControl(); alert(t("backupDone"));
    } catch { alert(t("backupInvalid")); }
  }

  Object.assign(dict.ko,{regularCameras:"일반 카메라",toyCameras:"일회용 / 토이 카메라",flashRange:"내장 플래시 촬영 거리",reloaded:"필름을 새로 장전했어요",installApp:"앱 설치"});
  Object.assign(dict.en,{regularCameras:"General cameras",toyCameras:"Single-use / toy",flashRange:"Built-in flash distance",reloaded:"I loaded a new roll",installApp:"Install app"});
  $("toyTab").onclick = () => { if (!toy()) { $("cameraSearch").value=""; selectCamera(previousToy); } };
  $("regularTab").onclick = () => { if (toy()) { $("cameraSearch").value=""; selectCamera(previousRegular,true); } };
  $("reloaded").onchange = () => { rollChanged=$("reloaded").checked; refreshIso(rollChanged ? filmIso : toy().iso); updateResults(); };
  $("isoInput").addEventListener("change",()=>{ if (cameraById(selectedCameraId)?.medium === "digital") digitalIso=Number($("isoInput").value); else if (!toy()?.iso || rollChanged) filmIso=Number($("isoInput").value); updateResults(); });
  $("languageToggle").addEventListener("click", () => { language = language === "ko" ? "en" : "ko"; write(STORAGE.language, language); applyLanguage(); });
  $("mobileGearTab").addEventListener("click",()=>setMobileView("gear"));
  $("mobileCalculateTab").addEventListener("click",()=>setMobileView("calculate"));
  $("cameraSearch").addEventListener("input", renderCameras);
  $("mediumFilter").addEventListener("change", renderCameras);
  $("flashSearch").addEventListener("input", renderFlashes);
  ["calculationMode","isoInput","distanceInput","apertureInput","shutterSelect","lightLossInput"].forEach((id) => $(id).addEventListener("input", updateResults));
  $("calculationMode").addEventListener("change",updateResults);
  $("powerSelect").addEventListener("change", updateResults);
  $("gnInput").addEventListener("input",()=>{const value=Number($("gnInput").value);if(value>0)gnOverrides[selectedFlashId]=value;else delete gnOverrides[selectedFlashId];write(STORAGE.gnOverrides,gnOverrides);updateResults();});
  $("lensMaxInput").addEventListener("change",()=>{const value=Number($("lensMaxInput").value);if(value>0)lensProfiles[selectedCameraId]={maxAperture:value};else delete lensProfiles[selectedCameraId];write(STORAGE.lensProfiles,lensProfiles);updateResults();});
  $("exportData").addEventListener("click",exportPersonalData);
  $("importFile").addEventListener("change",(event)=>{importPersonalData(event.currentTarget.files?.[0]);event.currentTarget.value="";});

  $("cameraForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const maker = String(form.get("maker")).trim(); const model = String(form.get("model")).trim(); const denominator = Number(form.get("sync"));
    if (!maker || !model || denominator < 1 || denominator > 8000) return;
    const id = `custom-camera-${Date.now()}`;
    const lensType=String(form.get("lensType"))==="fixed"?"fixed":"interchangeable"; const lensMax=Number(form.get("fixedMaxAperture")); const minFocus=Number(form.get("fixedMinFocusDistance"));
    const camera = {id,maker,model,aliases:[],medium:String(form.get("medium")),category:"Camera",lens:{type:lensType,maxAperture:lensMax>0?lensMax:null,minFocusDistanceM:lensType==="fixed"&&minFocus>0?minFocus:null},shutter:"user-entered",sync:{type:"speed",denominator},notes:{ko:"사용자가 직접 입력한 동조 속도입니다.",en:"User-entered sync speed."},status:"personal"};
    const gear = {id:`owned-${id}`,kind:"camera",catalogId:id,name:`${maker} ${model}`,note:{ko:`개인 입력 · X 동조 1/${denominator}초`,en:`Personal entry · X-sync 1/${denominator} s`},custom:true};
    const oldCameras = customCameras; const oldGear = myGear;
    customCameras = [...customCameras,camera]; myGear = [...myGear,gear];
    if (!write(STORAGE.cameras, customCameras) || !write(STORAGE.gear, myGear)) { customCameras = oldCameras; myGear = oldGear; write(STORAGE.cameras, oldCameras); write(STORAGE.gear, oldGear); alert(t("saveFailed")); return; }
    event.currentTarget.reset(); selectCamera(id,true); renderGear();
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
  let installPrompt;
  const install = $("installApp"), hint = $("installHelp");
  const standalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  install.hidden = standalone();
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt=event; hint.hidden=true; });
  window.addEventListener("appinstalled", () => { installPrompt=null; install.hidden=true; hint.hidden=true; });
  install.onclick = async () => {
    if (installPrompt) { const prompt=installPrompt; installPrompt=null; await prompt.prompt(); await prompt.userChoice; return; }
    hint.hidden=!hint.hidden;
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
    hint.textContent=ios ? inEnglish("Safari 공유 메뉴에서 ‘홈 화면에 추가’를 선택하세요.","In Safari, open Share and choose Add to Home Screen.") : inEnglish("Chrome 메뉴에서 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요. 이전 버전이 열려 있다면 새로고침하세요.","In Chrome, open the menu and choose Install app or Add to Home screen. Refresh if an older version is open.");
  };
  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(error=>console.warn("Offline registration failed",error));
  }
})();
