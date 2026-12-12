(() => {
  const STORAGE = {language:"flashfield-language-v1",cameras:"flashfield-custom-cameras-v1",flashes:"flashfield-custom-flashes-v1",gear:"flashfield-my-gear-v1",gnOverrides:"flashfield-gn-overrides-v1",lensProfiles:"flashfield-lens-profiles-v1"};
  const dict = {
    ko:{topLabel:"수동 플래시 계산 도구",eyebrow:"빛을 계산하는 작은 도구",heroTitle:"플래시 촬영 계산기",heroIntro:"플래시를 고르면 거리와 조리개에 맞는 출력을 확인할 수 있어요. 출력을 정해 두었다면 촬영 거리나 ISO를 계산하세요.",stepLabel:"01 / 계산",calculatorTitle:"촬영 모드",catalogNote:"확인된 사양에는 출처와 조건을 함께 표시합니다.",cameraHeading:"카메라 바디",cameraSubheading:"필름 · 디지털 · RF",cameraSearchPlaceholder:"모델명이나 제조사 검색",allTypes:"전체",addCameraSummary:"내 카메라가 검색되지 않나요? X 동조 최고 속도를 직접 입력해 보세요.",localNoticeShort:"직접 추가한 기기 정보는 이 브라우저에만 저장되며 서버로 전송되지 않습니다. 브라우저 데이터를 지우면 함께 삭제될 수 있어요.",makerLabel:"제조사",modelLabel:"모델명",syncLabel:"최고 동조 속도 (1/초)",cameraTypeLabel:"종류",saveCamera:"내 카메라로 저장",flashHeading:"플래시 / 조명",flashSubheading:"가이드 넘버와 출력 범위",flashSearchPlaceholder:"플래시 모델명 검색",addFlashSummary:"목록에 없는 플래시 직접 입력",gnLabel:"가이드 넘버 (ISO 100)",gnConditionLabel:"GN 측정 조건",gnConditionPlaceholder:"예: 50mm 줌 위치",powerRangeLabel:"최소 출력",powerStepLabel:"출력 조절 간격",unknown:"모름",saveFlash:"내 플래시로 저장",resultLabel:"계산 결과",apertureResultLabel:"권장 조리개",workingDistanceLabel:"선택 조리개에서 거리",adjustedGnLabel:"ISO·출력 반영 GN",step02:"02 / 조건",shootingConditions:"촬영 조건",isoLabel:"필름 / 센서 ISO",powerLabel:"플래시 출력",shutterLabel:"셔터 속도",distanceLabel:"피사체 거리",apertureLabel:"조리개 (거리 계산용)",settingsFootnote:"계산은 플래시를 직접 발광하는 수동 노출 기준입니다. TTL 자동 노출 결과와는 다를 수 있습니다.",syncFootnote:"플래시 동조는 카메라의 X 동조 속도보다 빠르지 않게 설정하세요. HSS는 호환되는 카메라와 플래시 조합에서만 사용할 수 있습니다.",step03:"03 / 내 장비",myGearHeading:"내 장비 메모",myGearSubheading:"기기 옆 체크를 눌러 내 장비로 추가하고 메모를 남기세요.",privacyHeading:"내가 직접 입력한 정보는 내 기기에 저장돼요",privacyText:"직접 등록한 카메라와 플래시, 장비 메모는 이 브라우저의 저장 공간에 보관됩니다. 계정이나 서버로 보내지 않으며 다른 기기와 자동 동기화되지 않습니다. 브라우저 데이터를 삭제하면 함께 지워질 수 있습니다.",privateBadge:"이 브라우저에만",footerText:"사양은 제조사 자료와 카메라 설명서를 기준으로 정리했습니다. 기기 상태와 플래시 호환성을 촬영 전에 확인하세요.",noCameraResults:"검색 결과가 없습니다. 아래에서 카메라를 직접 등록할 수 있어요.",noFlashResults:"검색 결과가 없습니다. 아래에서 플래시를 직접 등록할 수 있어요.",syncUnknown:"최고 동조속도 확인 필요",syncAll:"셔터 전 속도 동조 (조건 확인)",builtInSync:"내장 플래시만 확인됨",source:"사양 출처",needsConfirmation:"추가 확인 필요",film:"필름",digital:"디지털",camera:"카메라",flash:"플래시",cameraFault:"이 개인 바디는 플래시 동조 고장이 확인되어 있어요. 카탈로그 기준값은 정상 사양이며 실제 촬영 전 수리를 권합니다.",ownedFault:"동조 고장 확인",ownedUnknown:"동조 속도 확인 필요",ownedBuiltIn:"내장 플래시 카메라",useGear:"계산에 사용",removeGear:"내 장비에서 삭제",noGear:"내 장비를 추가하면 여기에 표시됩니다.",powerFull:"최대 발광",powerUnit:"출력",syncTooFast:"셔터가 이 바디의 X 동조보다 빠릅니다. 셔터를 더 느리게 설정하거나 호환 HSS를 확인하세요.",syncUnknownWarn:"이 바디의 최고 X 동조속도를 확인하지 못했습니다. 설명서나 셔터 다이얼을 확인한 뒤 안전한 속도를 선택하세요.",builtinWarn:"이 바디는 내장 플래시 사양만 확인됩니다. 외장 플래시 단자와 동조 지원 여부를 확인하세요.",faultWarn:"개인 장비 메모에 동조 고장이 기록되어 있습니다. 계산값은 정상 바디의 기준 사양이며, 이 바디에서는 동조되지 않을 수 있습니다.",noGn:"선택한 조명은 GN 값을 제공하지 않아 계산할 수 없습니다.",invalidInput:"거리, ISO, 조리개를 확인하세요.",saveFailed:"이 브라우저에 저장하지 못했습니다. 저장 공간 설정을 확인하세요.",flashRange:"출력 범위",step:"조절 간격",condition:"GN 조건",manual:"수동",ttlCapable:"TTL 지원 (수동 발광 가능)",yes:"예",no:"아니요",filmShort:"FILM",digitalShort:"DIGITAL",shutterSecond:"초",at:"에서",forFlash:"전자 플래시"},
    en:{topLabel:"MANUAL FLASH CALCULATOR",eyebrow:"A small tool for measuring light",heroTitle:"Flash exposure calculator",heroIntro:"Choose your flash to find the power for your distance and aperture. If you already know the power, calculate the working distance or ISO.",stepLabel:"01 / CALCULATE",calculatorTitle:"Shooting mode",catalogNote:"Verified specifications show their source and measurement conditions.",cameraHeading:"Camera body",cameraSubheading:"Film · Digital · Rangefinder",cameraSearchPlaceholder:"Search model or maker",allTypes:"All types",addCameraSummary:"Can't find your camera? Enter its maximum X-sync speed.",localNoticeShort:"Gear you add is saved only in this browser and is not sent to a server. Clearing browser data may erase it.",makerLabel:"Maker",modelLabel:"Model",syncLabel:"Max sync speed (1/x s)",cameraTypeLabel:"Type",saveCamera:"Save to my cameras",flashHeading:"Flash / light",flashSubheading:"Guide number and power range",flashSearchPlaceholder:"Search flash model",addFlashSummary:"Add a flash not listed",gnLabel:"Guide number (ISO 100)",gnConditionLabel:"GN measurement condition",gnConditionPlaceholder:"Example: 50 mm zoom position",powerRangeLabel:"Lowest output",powerStepLabel:"Power adjustment step",unknown:"Unknown",saveFlash:"Save to my flashes",resultLabel:"CALCULATION",apertureResultLabel:"Working aperture",workingDistanceLabel:"Distance at selected aperture",adjustedGnLabel:"GN adjusted for ISO and power",step02:"02 / CONDITIONS",shootingConditions:"Shooting conditions",isoLabel:"Film / sensor ISO",powerLabel:"Flash power",shutterLabel:"Shutter speed",distanceLabel:"Subject distance",apertureLabel:"Aperture (for distance)",settingsFootnote:"This calculation assumes manual exposure with direct flash. TTL exposure may differ.",syncFootnote:"Set shutter speed no faster than the camera's X-sync. HSS requires a compatible camera and flash combination.",step03:"03 / MY GEAR",myGearHeading:"My gear notes",myGearSubheading:"Use the check next to a device to add it to My Gear and leave a note.",privacyHeading:"Gear you enter is saved on your device",privacyText:"Cameras, flashes, and notes you add are stored in this browser. They are not sent to an account or server and do not sync to other devices. Clearing browser data may remove them.",privateBadge:"THIS BROWSER ONLY",footerText:"Specifications are based on manufacturer materials and camera manuals. Check gear condition and flash compatibility before shooting.",noCameraResults:"No matching cameras. You can add a camera below.",noFlashResults:"No matching flashes. You can add a flash below.",syncUnknown:"Maximum sync speed needs confirmation",syncAll:"Sync at all shutter speeds (check conditions)",builtInSync:"Built-in flash only listed",source:"Specification source",needsConfirmation:"Needs confirmation",film:"Film",digital:"Digital",camera:"Camera",flash:"Flash",cameraFault:"This personal body has a known flash-sync fault. The catalog value is the normal model specification; repair is recommended before flash use.",ownedFault:"Sync fault noted",ownedUnknown:"Sync speed needs confirmation",ownedBuiltIn:"Built-in flash camera",useGear:"Use in calculator",removeGear:"Remove from my gear",noGear:"Your saved gear will appear here.",powerFull:"Full power",powerUnit:"output",syncTooFast:"The shutter is faster than this body's X-sync. Slow the shutter or check compatible HSS.",syncUnknownWarn:"The maximum X-sync speed for this body is unconfirmed. Check the manual or shutter dial and choose a safe speed.",builtinWarn:"Only the built-in flash specification is listed for this body. Check external-flash connections and sync support.",faultWarn:"Your personal gear note records a sync fault. This calculation uses normal model specifications; this body may not sync.",noGn:"The selected light has no guide number, so it cannot be calculated.",invalidInput:"Check distance, ISO, and aperture.",saveFailed:"Could not save in this browser. Check storage settings.",flashRange:"Power range",step:"Adjustment step",condition:"GN condition",manual:"Manual",ttlCapable:"TTL capable (manual firing supported)",yes:"Yes",no:"No",filmShort:"FILM",digitalShort:"DIGITAL",shutterSecond:"s",at:"at",forFlash:"electronic flash"}
  };
  Object.assign(dict.ko,{calcModeLabel:"계산 방식",modeDistancePower:"거리 → 필요한 출력",modePowerDistance:"출력 → 촬영 거리",modeIsoReverse:"ISO 역산",lensTypeLabel:"렌즈 방식",interchangeableLens:"교환식",fixedLens:"고정식",lensMaxLabel:"렌즈 최대 개방 조리개 (최소 f-number)",lensHint:"교환식 렌즈는 현재 장착 렌즈의 개방 조리개를 입력하세요.",lensFixedHint:"고정 렌즈 사양에 따른 최대 개방 조리개입니다.",lensNoSpecHint:"고정 렌즈의 최대 개방값이 확인되지 않아 제한하지 않습니다.",lensMinimumError:"입력 조리개가 렌즈의 최대 개방보다 넓습니다. f-number를 높이거나 렌즈 정보를 확인하세요.",gnOverrideLabel:"계산용 GN (ISO 100)",gnOverrideHint:"비워 두면 카탈로그 GN을 사용합니다. 카탈로그에 GN이 없으면 직접 입력하세요.",lightLossLabel:"광원 손실 보정 (EV)",recommendedPower:"권장 플래시 출력",distanceAtPower:"선택 출력의 적정 거리",maximumDistance:"계산된 촬영 거리",apertureAtDistance:"계산 조리개",calculatedISO:"계산 ISO",nearestISO:"가까운 설정 ISO",needDigital:"ISO 역산은 디지털 바디에서 사용할 수 있습니다.",myGearBadge:"내 장비",addToMyGear:"내 장비에 추가",removeFromMyGear:"내 장비에서 제거",notePlaceholder:"이 기기의 상태나 메모를 입력하세요",exportData:"내 데이터 내보내기",importData:"백업 가져오기",backupDone:"내 장비 데이터를 가져왔습니다.",backupInvalid:"백업 파일을 읽을 수 없습니다. Flash / Field JSON인지 확인하세요.",noGn:"카탈로그 GN이 없습니다. 실제 GN을 입력해 계산하세요.",apertureTooWide:"입력한 조리개가 렌즈의 최대 개방보다 넓습니다."});
  Object.assign(dict.ko,{insufficientPower:"최대 출력으로도 광량이 부족합니다.",minimumPowerWarning:"최저 출력에서도 밝을 수 있습니다. 거리를 늘리거나 조리개를 조이세요."});
  Object.assign(dict.en,{insufficientPower:"The flash cannot provide enough light at full power.",minimumPowerWarning:"The minimum flash output may still be too bright. Increase distance or close down the aperture."});
  Object.assign(dict.ko,{mobileGearTab:"장비 선택",mobileCalculateTab:"계산하기"});
  Object.assign(dict.en,{mobileGearTab:"Choose gear",mobileCalculateTab:"Calculate"});
  Object.assign(dict.en,{calcModeLabel:"Calculation mode",modeDistancePower:"Distance → required power",modePowerDistance:"Power → shooting distance",modeIsoReverse:"Calculate ISO",lensTypeLabel:"Lens type",interchangeableLens:"Interchangeable",fixedLens:"Fixed lens",lensMaxLabel:"Lens widest aperture (minimum f-number)",lensHint:"Enter the widest aperture of the lens currently mounted.",lensFixedHint:"Maximum aperture is based on the fixed-lens specification.",lensNoSpecHint:"The fixed lens's maximum aperture is unconfirmed, so no limit is applied.",lensMinimumError:"The entered aperture is wider than this lens allows. Increase the f-number or check the lens information.",gnOverrideLabel:"Working guide number (ISO 100)",gnOverrideHint:"Leave blank to use the catalog GN. Enter a measured value if no catalog GN is available.",lightLossLabel:"Light-loss compensation (EV)",recommendedPower:"Recommended flash power",distanceAtPower:"Working distance at selected power",maximumDistance:"Calculated shooting distance",apertureAtDistance:"Calculated aperture",calculatedISO:"Calculated ISO",nearestISO:"Nearest standard ISO",needDigital:"ISO reverse calculation is available for digital bodies.",myGearBadge:"MY GEAR",addToMyGear:"Add to my gear",removeFromMyGear:"Remove from my gear",notePlaceholder:"Add a condition note",exportData:"Export my data",importData:"Import backup",backupDone:"Your personal gear data has been imported.",backupInvalid:"Could not read this backup. Choose a Flash / Field JSON file.",noGn:"No catalog GN is available. Enter a measured GN to calculate."});
  Object.assign(dict.ko,{minimumFocusLabel:"최소 초점 거리",focusDistanceUnknown:"최소 초점 거리가 확인되지 않아 거리 제한을 적용하지 않습니다.",interchangeableFocusHint:"교환식 렌즈는 장착 렌즈의 최소 초점거리를 확인하세요.",minimumFocusError:"입력한 거리가 렌즈의 최소 초점거리보다 짧습니다.",fixedMinFocusLabel:"고정 렌즈 최소 초점거리 (m)"});
  Object.assign(dict.en,{minimumFocusLabel:"Minimum focusing distance",focusDistanceUnknown:"Minimum focusing distance is unconfirmed, so no distance limit is applied.",interchangeableFocusHint:"For interchangeable-lens cameras, check the mounted lens's minimum focus distance.",minimumFocusError:"The subject is closer than this lens can focus.",fixedMinFocusLabel:"Fixed-lens minimum focus distance (m)"});
  Object.assign(dict.ko,{lensSpecLabel:"렌즈 사양",exactApertureLabel:"계산값",roundedApertureLabel:"표준 조리개",roundingDifferenceLabel:"반올림 차이",darker:"어두워짐",brighter:"밝아짐",builtinOutputNote:"내장 플래시는 카메라가 발광량을 제어합니다. 계산은 GN 전출력 기준입니다.",builtinNoGnNote:"내장 플래시 GN이 목록에 없어 계산용 GN을 직접 입력해 주세요."});
  Object.assign(dict.en,{lensSpecLabel:"Lens",exactApertureLabel:"Calculated",roundedApertureLabel:"Rounded aperture",roundingDifferenceLabel:"Rounding difference",darker:"darker",brighter:"brighter",builtinOutputNote:"The camera controls built-in flash output. Calculation uses its full-output guide number.",builtinNoGnNote:"No catalog GN is available for this built-in flash. Enter a working GN to calculate."});
  Object.assign(dict.ko, {
    shutterAdvanced:"고급 설정 · 셔터와 촬영 환경", unspecified:"미지정",
    maxSyncLabel:"최대 동조속도 (분모만 입력)", shutterTypeLabel:"셔터 방식",
    focalPlane:"기계식 포컬플레인 셔터", leafShutter:"렌즈 셔터", firstCurtain:"전자 선막 셔터",
    electronicShutter:"전자 셔터", otherShutter:"기타", shootingMediumLabel:"촬영 환경",
    shutterTypeHint:"이 셔터 방식의 최대 동조속도는 카메라 설명서에서 확인하세요.",
    electronicHint:"전자 셔터에서 플래시를 사용할 수 있는지, 해당 모드의 동조속도는 얼마인지 카메라 설명서에서 확인하세요.",
    firstCurtainHint:"전자 선막을 켰을 때의 플래시 사용 조건과 동조속도를 카메라 설명서에서 확인하세요.",
    normalSyncHint:"계산값은 정상 동조에서의 수동 직사광 기준입니다. HSS 광량이나 노출 시간이 플래시 발광 시간보다 짧을 때의 광량은 계산하지 않습니다.",
    badSyncLimit:"최대 동조속도의 분모에 1 이상의 정수를 입력하세요. 1/125초라면 125입니다.",
    aboveSyncLimit:"선택한 셔터가 입력한 최대 동조속도보다 빠릅니다. 정상 동조로 촬영하려면 셔터를 늦추세요. 아래 값은 HSS 노출을 예측하지 않습니다.",
    filmMediumHint:"장전한 필름의 ISO로 촬영하세요. 역산 ISO는 참고값입니다. 노출은 조리개·출력·거리로 조정하세요.",
    digitalMediumHint:"역산한 ISO를 카메라에서 설정할 수 있는지 확인하세요. Auto ISO를 사용하면 실제 촬영 ISO가 달라질 수 있습니다.",
    loadedFilmIso:"장전 필름 ISO", referenceIso:"역산 ISO (필름 촬영 참고값)", loadedFilmAperture:"장전 필름 ISO에서의 조리개",
    applyIso:"계산기에 ISO {iso} 적용"
  });
  Object.assign(dict.en, {
    shutterAdvanced:"Advanced settings · Shutter and shooting medium", unspecified:"Unspecified",
    maxSyncLabel:"Maximum sync speed (denominator of 1/x s)", shutterTypeLabel:"Shutter type",
    focalPlane:"Mechanical focal-plane shutter", leafShutter:"Leaf shutter", firstCurtain:"Electronic first-curtain shutter",
    electronicShutter:"Electronic shutter", otherShutter:"Other", shootingMediumLabel:"Shooting medium",
    shutterTypeHint:"Check your camera manual for the maximum sync speed with this shutter type.",
    electronicHint:"Check your camera manual for flash availability and the sync speed in electronic shutter mode.",
    firstCurtainHint:"Check your camera manual for flash restrictions and sync speed with electronic first curtain enabled.",
    normalSyncHint:"Results assume direct manual flash at normal sync. HSS output and exposures shorter than the flash duration are outside this calculation.",
    badSyncLimit:"Enter a whole number of 1 or greater for the sync-speed denominator. For 1/125 s, enter 125.",
    aboveSyncLimit:"The selected shutter speed exceeds your maximum sync speed. Use a slower shutter for normal sync. The results below do not predict HSS exposure.",
    filmMediumHint:"Use the ISO of the loaded film. Treat the calculated ISO as a reference and adjust aperture, flash power or distance.",
    digitalMediumHint:"Check that your camera offers the calculated ISO. With Auto ISO, the actual shooting ISO may differ.",
    loadedFilmIso:"Loaded film ISO", referenceIso:"Calculated ISO (film reference)", loadedFilmAperture:"Aperture at loaded film ISO",
    applyIso:"Apply ISO {iso} to calculator"
  });
  Object.assign(dict.ko, {
    ratedGn:"제품 표기 GN (전출력)", gnUnit:"GN 거리 단위", gnIso:"GN 기준 ISO", gn100Label:"계산용 GN (ISO 100 · m)",
    powerProfileLabel:"본체의 출력 간격 설정", factory:"기본 · 전출력에서 절반까지 1 EV", mixed:"혼합 · 1/3 EV와 1/2 EV",
    knownEnds:"중간 간격 미확인 · 전출력과 지정한 최저 출력만 사용", atInputs:"입력 거리·조리개에서",
    invalidExposure:"거리·조리개·GN의 입력 범위를 확인하세요. 손실은 0~8 EV입니다.", manualRange:"수동 출력 범위",
    outsideApertures:"표준 조리개 표시 범위 밖"
  });
  Object.assign(dict.en, {
    ratedGn:"Rated guide number (full power)", gnUnit:"Guide number unit", gnIso:"Rated GN ISO", gn100Label:"Working GN (ISO 100 · m)",
    powerProfileLabel:"Power increment setting on the flash", factory:"Factory · one stop from full to half", mixed:"Mixed · 1/3 EV and 1/2 EV",
    knownEnds:"Unknown increment · using full power and the specified minimum only", atInputs:"At entered distance and aperture",
    invalidExposure:"Check the distance, aperture and GN limits. Loss must be between 0 and 8 EV.", manualRange:"Manual power range",
    outsideApertures:"Outside the displayed aperture scale"
  });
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
  // A null camera is the external-flash mode. Body limits only apply to a selected camera.
  let selectedCameraId = null;
  let selectedFlashId = "ulanzi-sl03";
  let externalSettings;

  const t = (key) => dict[language][key] ?? key;
  const localized = (value) => typeof value === "object" && value ? (value[language] || value.ko || value.en || "") : (value || "");
  const cameraPool = () => [...CAMERA_CATALOG, ...customCameras];
  const flashPool = () => [...FLASH_CATALOG, ...customFlashes];
  const cameraById = (id) => cameraPool().find((item) => item.id === id);
  const flashById = (id) => flashPool().find((item) => item.id === id);

  function linkedFlash(camera) {
    if (!camera?.internalFlash?.flashId) return null;
    const flash = FLASH_CATALOG.find(item => item.id === camera.internalFlash.flashId);
    return flash?.builtinCameraId === camera.id ? flash : null;
  }

  const toys = new Map(TOY_CAMERAS.filter(item => !item.noFlash && item.flashRange).map(item => [item.id,item]));
  // The main camera lookup also handles gear saved from the photo picker.
  for (const item of TOY_CAMERAS) {
    if (CAMERA_CATALOG.some(camera => camera.id === item.id)) continue;
    CAMERA_CATALOG.push({id:item.id, maker:item.maker, model:item.model, aliases:[item.alias || ""],
      medium:"film", category:"Compact", lens:{type:"fixed",maxAperture:item.f,apertureFixed:true,minFocusDistanceM:item.focus},
      sync:{type:item.noFlash ? "unknown" : "built-in"}, source:{label:item.maker,url:item.source}});
  }
  let previousRegular = "nikon-z50", previousToy = "kodak-snapic-a1";
  const toyFilm = new Map(); // The loaded roll belongs to this camera for this session.
  let toyAperture;
  let filmIso = 100, digitalIso = 100, rollChanged = false;
  const inEnglish = (ko,en) => language === "ko" ? ko : en;
  const toy = () => toys.get(selectedCameraId);
  const externalIsoChoices = [...new Set([...Object.keys(FILM_SPEEDS).map(Number), ...DIGITAL_REFERENCE])].sort((a,b) => a-b);
  function currentIsoChoices(camera, item) {
    if (!camera) return externalIsoChoices;
    if (item && item.iso && !rollChanged) return [item.iso];
    if (camera?.medium === "digital") return DIGITAL_SPEEDS.get(camera.id)?.values || DIGITAL_REFERENCE;
    return Object.keys(FILM_SPEEDS).map(Number).filter(n=>!item || (n!==3000 && n!==20000)).sort((a,b)=>a-b);
  }
  function refreshIso(preferred) {
    const camera = cameraById(selectedCameraId), item = toy(), select = $("isoInput");
    const digital = camera?.medium === "digital", profile = DIGITAL_SPEEDS.get(camera?.id);
    const values = currentIsoChoices(camera,item);
    const locked = Boolean(item?.iso && !rollChanged);
    const value = preferred ?? (!camera ? 100 : locked ? item.iso : digital ? digitalIso : filmIso);
    select.replaceChildren(...values.map(n => new Option(String(n), String(n))));
    select.value = String(values.includes(value) ? value : values.reduce((a,b)=>Math.abs(Math.log2(b/value)) < Math.abs(Math.log2(a/value)) ? b : a));
    select.disabled = locked;
    $("reloadField").hidden = !item?.reload;
    $("reloaded").disabled = !item?.reload;
    $("reloaded").checked = rollChanged;
    if (!camera) {
      $("isoHint").textContent = inEnglish("촬영에 사용할 ISO를 선택하세요.", "Choose the ISO you will use for the shot.");
      return;
    }
    $("isoHint").textContent = locked ? inEnglish("출고 시 장전된 필름 감도","Speed of the factory-loaded film") : digital ? (profile ? inEnglish("이 카메라의 사진 촬영 감도 · 확장값 포함","Still-photo settings for this camera, including extensions") : inEnglish("여러 바디에서 확인한 감도입니다. 내 바디에 있는 값을 고르세요.","Reference values from several cameras. Choose a setting available on yours.")) : inEnglish("장전한 필름의 포장 감도 또는 표기 EI를 고르세요.","Choose the box speed or rated EI of the loaded film.");
  }
  function toyDistance(item, iso) {
    const {bounds, byIso, max, reference} = item.flashRange;
    const distance = n => n < 1 ? Math.round(n * 100) + " cm" : n + " m";
    const interval = pair => pair.map(distance).join(" – ");
    if (max) return [inEnglish("최대 ", "Up to ") + distance(max),
      inEnglish("자료에 표기된 플래시 도달 한계입니다.", "Maximum flash reach stated in the product documentation.")];
    if (byIso && !byIso[iso]) {
      const known = Object.entries(byIso).map(([speed,pair]) => "ISO " + speed + " · " + interval(pair));
      return [inEnglish("ISO " + iso + " 거리 미확인", "Range unverified at ISO " + iso), known.join(" / ")];
    }
    const note = reference ? inEnglish("총판이 해당 필름 감도에 제시한 참고 거리입니다.", "Distributor reference distance for this film speed.")
      : byIso ? inEnglish("선택한 필름 감도에서의 플래시 촬영 거리입니다.", "Documented flash distance for the selected film speed.")
      : item.iso ? inEnglish("출고 필름으로 플래시를 켰을 때의 권장 거리입니다.", "Recommended flash distance with the factory-loaded film.")
      : inEnglish("제품 자료의 권장 거리입니다. 감도별 범위는 별도로 표기되지 않았습니다.", "The product guide gives this range without separate values by film speed.");
    return [interval(byIso ? byIso[iso] : bounds), note];
  }
  function updateToy(item) {
    $("toyResult").firstElementChild.textContent = item.externalKit ? inEnglish("동봉 플래시 촬영 거리","Included flash distance") : t("flashRange");
    const values = toyDistance(item, Number($("isoInput").value));
    $("toyRange").textContent = values[0];
    $("toyRangeNote").textContent = values[1];
    $("toyRangeSource").href = item.guide || item.source;
    $("toyRangeSource").textContent = inEnglish("플래시 거리 출처", "Flash distance source") + " ↗";
    const missing = inEnglish("고정 · 수치 미확인","Fixed · value unconfirmed");
    const data = [[inEnglish("카메라","Camera"),item.maker+" "+item.model],
      [inEnglish("조리개","Aperture"),item.f ? "f/"+item.f : missing],
      [inEnglish("셔터","Shutter"),item.sh ? "1/"+item.sh+" s" : missing]];
    if (item.focus) data.push([inEnglish("렌즈 최소 초점거리", "Minimum focusing distance"), item.focus + " m"]);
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
    const external = selectedCameraId === null;
    const isToy = Boolean(toy());
    $("calculatorGrid").classList.toggle("toy-mode", isToy);
    $("externalTab").setAttribute("aria-pressed", String(external));
    $("regularTab").setAttribute("aria-pressed", String(!external && !isToy));
    $("toyTab").setAttribute("aria-pressed", String(isToy));
    $("cameraPicker").hidden = external;
    $("flashPicker").hidden = isToy || !selectedFlashId;
    $("flashSearch").parentElement.hidden = !external;
    $("flashForm").closest("details").hidden = !external;
    $("flashStep").textContent = external ? "A" : "B";
    $("lensField").hidden = external;
    $("shutterField").hidden = external;
    $("shutterAdvanced").hidden = !external;
    $("syncFootnote").textContent = t(external ? "normalSyncHint" : "syncFootnote");
    $("mediumFilter").hidden = isToy;
    $("toyResult").hidden = !isToy;
    $("toySpecs").hidden = !isToy;
  }

  function selectCamera(id, setMediumFilter=false) {
    const camera = cameraById(id);
    if (id !== null && (!camera || (!toys.has(id) && !linkedFlash(camera)))) return;
    if (selectedCameraId === null && camera) {
      externalSettings = {
        flashId: selectedFlashId, iso: Number($("isoInput").value), power: $("powerSelect").value,
        mode: $("calculationMode").value, distance: $("distanceInput").value,
        aperture: $("apertureInput").value, loss: $("lightLossInput").value
      };
    }
    const changed = selectedCameraId !== id;
    const savedRoll = toyFilm.get(id);
    if (changed) {
      rangeSupport.clearOutcome();
      rollChanged = Boolean(savedRoll?.reloaded && toys.get(id)?.reload);
      toyAperture = toys.get(id)?.f;
    }
    selectedCameraId = id;
    if (toy()) previousToy = id;
    else if (camera) previousRegular = id;
    const restore = id === null && changed ? externalSettings : null;
    if (camera) {
      selectedFlashId = linkedFlash(camera)?.id || null;
    } else if (restore) {
      selectedFlashId = flashById(restore.flashId) ? restore.flashId : "ulanzi-sl03";
      $("calculationMode").value = restore.mode;
      $("distanceInput").value = restore.distance;
      $("apertureInput").value = restore.aperture;
      $("lightLossInput").value = restore.loss;
    }
    syncPicker();
    let preferredIso = changed ? undefined : Number($("isoInput").value);
    if (changed && toy()) {
      preferredIso = toy().iso && !rollChanged ? toy().iso : savedRoll?.iso || toy().defaultIso || filmIso;
    }
    refreshIso(restore?.iso ?? preferredIso);
    if (setMediumFilter && camera?.medium) $("mediumFilter").value = camera.medium;
    renderCameras(); renderFlashes(); updatePowerOptions();
    if (restore && [...$("powerSelect").options].some(option => option.value === restore.power)) $("powerSelect").value = restore.power;
    fillShutterOptions(); updateLensControl(); updateResults();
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
  const inMeters = (gn, unit) => unit === "ft" ? gn * 0.3048 : gn;
  function catalogGn100(flash) {
    const rating = Number(flash?.gn);
    const referenceIso = Number(flash?.iso ?? 100);
    return rating > 0 && referenceIso > 0 ? inMeters(rating, flash.gnUnit) * Math.sqrt(100/referenceIso) : 0;
  }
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
    rangeSupport.render();
    renderOfflineStatus();
    if (!$("installHelp").hidden) renderInstallHelp();
    syncPicker(); refreshIso(Number($("isoInput").value) || undefined);
    renderCameras(); renderFlashes(); renderGear(); updatePowerOptions(); updateLensControl(); updateResults();
  }

  function renderCameras() {
    if (selectedCameraId === null) return;
    const needle = $("cameraSearch").value.trim().toLocaleLowerCase();
    const medium = $("mediumFilter").value;
    const isToy = Boolean(toy());
    const matches = cameraPool().filter((camera) => (isToy ? toys.has(camera.id) : !toys.has(camera.id) && linkedFlash(camera)) && (isToy || medium === "all" || camera.medium === medium) && (!needle || cameraSearchText(camera).includes(needle)));
    $("cameraResults").innerHTML = matches.length ? matches.map((camera) => {
      const owned = ownedRecord("camera", camera.id);
      const sync = camera.sync?.type === "speed" ? `1/${camera.sync.denominator}` : camera.sync?.type === "all" ? "ALL" : "—";
      const type = camera.medium === "digital" ? t("digitalShort") : t("filmShort");
      const checked = owned ? "checked" : "";
      if (isToy) {
        const item = toys.get(camera.id);
        const {columns, rows} = TOY_PHOTO_GRID;
        const col = item.picture % columns, row = Math.floor(item.picture / columns);
        return `<div class="photo-cell"><button class="photo-option" type="button" role="option" aria-selected="${camera.id === selectedCameraId}" data-camera-id="${item.id}"><span class="product-photo" style="background-size:${columns*100}% ${rows*100}%;background-position:${col*100/(columns-1)}% ${row*100/(rows-1)}%"></span><strong>${escapeHtml(item.maker)} ${escapeHtml(item.model)}</strong></button><label class="photo-save"><input type="checkbox" data-own-camera="${item.id}" aria-label="${t("addToMyGear")}" ${checked}> ${t("myGearBadge")}</label></div>`;
      }
      return `<div class="gear-option-row"><button class="gear-option" type="button" role="option" aria-selected="${camera.id === selectedCameraId}" data-camera-id="${escapeHtml(camera.id)}"><strong>${escapeHtml(camera.maker)} ${escapeHtml(camera.model)}</strong><small>${type} · ${escapeHtml(categoryLabel(camera.category))}</small><span class="option-sync">${sync}</span></button><label class="gear-save-toggle ${owned ? "is-owned" : ""}" title="${owned ? t("removeFromMyGear") : t("addToMyGear")}"><input type="checkbox" data-own-camera="${escapeHtml(camera.id)}" aria-label="${owned ? t("removeFromMyGear") : t("addToMyGear")}" ${checked}><span>${owned ? "✓" : "+"}</span></label></div>`;
    }).join("") : `<p class="empty-results">${isToy ? inEnglish("일치하는 일회용·토이 카메라가 없습니다.", "No matching single-use or toy camera.") : inEnglish("일치하는 내장 플래시 카메라가 없습니다.", "No matching camera with a built-in flash.")}</p>`;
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
      $("cameraDetail").innerHTML = `<strong>${escapeHtml(item.maker)} ${escapeHtml(item.model)}</strong><p>${source(item.source,inEnglish("제품 정보","Product information"))} · ${source(item.photoCredit,inEnglish("사진 출처","Photo credit"))} ${item.spec ? " · "+source(item.spec,inEnglish("셔터·조리개","Shutter / aperture")) : ""} ${item.guide ? " · "+source(item.guide,inEnglish("플래시 거리 출처","Flash distance source")) : ""}</p>`;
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
  }

  function updateLensControl() {
    const camera = cameraById(selectedCameraId);
    const input = $("lensMaxInput");
    const lens = camera?.lens || {};
    const fixedValue = lens.type === "fixed" ? (Number(lens.maxAperture) || 0) : 0;
    const savedValue = camera ? Number(lensProfiles[camera.id]?.maxAperture || lens.maxAperture) || 0 : 0;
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
    if (minimumFocus && Number(distanceInput.value) < minimumFocus) distanceInput.value = minimumFocus.toFixed(2);
    const focusNote = localized(lens.focusNote);
    $("distanceHint").textContent = !camera ? inEnglish("플래시에서 피사체까지의 거리", "Distance from flash to subject") : lens.type !== "fixed" ? t("interchangeableFocusHint") : minimumFocus ? `${t("minimumFocusLabel")}: ${minimumFocus.toFixed(2)} m${focusNote ? ` · ${focusNote}` : ""}` : t("focusDistanceUnknown");
  }

  function renderFlashes() {
    const needle = $("flashSearch").value.trim().toLocaleLowerCase();
    const matches = flashPool().filter((flash) => selectedCameraId !== null
      ? flash.id === selectedFlashId
      : !flash.builtinCameraId && (!needle || flashSearchText(flash).includes(needle)));
    $("flashResults").innerHTML = matches.length ? matches.map((flash) => {
      const owned = ownedRecord("flash", flash.id);
      const gn = flash.gn ? `GN ${Number(flash.gn)}${flash.gnUnit === "ft" ? " ft" : ""}` : "GN —";
      const checked = owned ? "checked" : "";
      return `<div class="gear-option-row"><button class="gear-option" type="button" role="option" aria-selected="${flash.id === selectedFlashId}" data-flash-id="${escapeHtml(flash.id)}"><strong>${escapeHtml(flash.maker)} ${escapeHtml(flash.model)}</strong><small>${escapeHtml(categoryLabel(flash.category))}</small><span class="option-sync">${gn}</span></button><label class="gear-save-toggle ${owned ? "is-owned" : ""}" title="${owned ? t("removeFromMyGear") : t("addToMyGear")}"><input type="checkbox" data-own-flash="${escapeHtml(flash.id)}" aria-label="${owned ? t("removeFromMyGear") : t("addToMyGear")}" ${checked}><span>${owned ? "✓" : "+"}</span></label></div>`;
    }).join("") : `<p class="empty-results">${t("noFlashResults")}</p>`;
    $("flashResults").querySelectorAll("[data-flash-id]").forEach((button) => button.addEventListener("click", () => { selectedFlashId = button.dataset.flashId; renderFlashes(); updatePowerOptions(); updateFlashDetail(); updateResults(); }));
    $("flashResults").querySelectorAll("[data-own-flash]").forEach((input) => input.addEventListener("change", () => toggleOwned("flash",input.dataset.ownFlash,input.checked)));
    updateFlashDetail();
  }

  function builtinControlLabel(flash) {
    if (flash.manualMode && flash.power) return inEnglish("수동 출력 지원", "Manual output supported");
    if (flash.manualMode) return inEnglish("수동 지원 · 출력 단계 미확인", "Manual mode · power levels unverified");
    if (flash.manualMode === false) return inEnglish("자동 조광 전용", "Automatic output only");
    return inEnglish("조광 사양 미확인", "Flash control unverified");
  }

  function renderFlashDetail() {
    const flash = flashById(selectedFlashId);
    if (!flash) { $("flashDetail").textContent = ""; $("gnInput").value = ""; return; }
    const condition = localized(flash.gnCondition);
    const power = flash.power || {};
    const range = power.minDenominator ? `1/1 – 1/${power.minDenominator}` : t("powerFull");
    const stepValue = Number(power.stepEv);
    const unknownSteps = power.minDenominator > 1 && !stepValue && !power.segments?.length;
    const stepLabel = stepValue === 1/3 ? "1/3" : stepValue === 1/2 ? "1/2" : String(stepValue);
    const increment = unknownSteps ? t("knownEnds") : localized(power.stepText) || (stepValue > 0 ? stepLabel + " EV" : "—");
    const source = flash.source ? `<a href="${escapeHtml(flash.source.url)}" target="_blank" rel="noopener noreferrer">${t("source")}: ${escapeHtml(flash.source.label)} ↗</a>` : "";
    if (flash.builtinCameraId && !toy()) {
      const levels = power.denominators?.map(n => "1/" + n).join(" · ");
      const powerText = levels || (power.minDenominator ? range + " · " + stepLabel + " EV" : "");
      const reference = flash.referenceUrl ? ` · <a href="${escapeHtml(flash.referenceUrl)}" target="_blank" rel="noopener noreferrer">${inEnglish("추가 자료", "Additional reference")} ↗</a>` : "";
      const details = [condition, localized(flash.referenceNote), powerText, power.partial ? inEnglish("자료에서 확인한 출력만 표시합니다.", "Only documented output settings are listed.") : ""].filter(Boolean);
      $("flashDetail").innerHTML = `<strong>${escapeHtml(builtinControlLabel(flash))}</strong>${details.map(line => "<p>"+escapeHtml(line)+"</p>").join("")}<p>${source}${reference}</p>`;
      $("gnInput").placeholder = String(catalogGn100(flash) || "—");
      $("gnInput").value = gnOverrides[flash.id] ?? "";
      return;
    }
    const ttl = flash.ttl ? t("ttlCapable") : t("manual");
    const gn = flash.gn ? `GN ${Number(flash.gn)} ${flash.gnUnit === "ft" ? "ft" : "m"}` : "GN —";
    const conditionText = condition || (flash.builtinCameraId && !flash.gn ? t("builtinNoGnNote") : "");
    $("flashDetail").innerHTML = `<strong>${escapeHtml(flash.maker)} ${escapeHtml(flash.model)}</strong> · ${gn} (ISO ${escapeHtml(flash.iso || 100)})<p>${t("condition")}: ${escapeHtml(conditionText)}</p><p>${t("manualRange")}: ${escapeHtml(range)} · ${t("step")}: ${escapeHtml(String(increment))}</p><p>${escapeHtml(ttl)} · ${source}</p>`;
    const normalized = catalogGn100(flash);
    $("gnInput").placeholder = normalized > 0 ? String(Number(normalized.toPrecision(6))) : "—";
    $("gnInput").value = gnOverrides[flash.id] ?? "";
  }
  function updateFlashDetail() { renderFlashDetail(); }

  function renderGear() {
    if (!myGear.length) { $("myGearList").innerHTML = `<p class="empty-results">${t("noGear")}</p>`; return; }
    $("myGearList").innerHTML = myGear.map((item) => {
      const model = item.kind === "camera" ? cameraById(item.catalogId) : flashById(item.catalogId);
      const name = item.name || (model ? `${model.maker} ${model.model}` : item.catalogId);
      const note = localized(item.note) || (item.fault ? t("ownedFault") : "");
      const kind = item.kind === "camera" ? t("camera") : t("flash");
      const canUse = item.kind === "camera" ? toys.has(model?.id) || linkedFlash(model) : Boolean(model);
      return `<article class="my-gear-card"><span class="gear-kind">${kind}</span><strong>${escapeHtml(name)}</strong><textarea data-gear-note="${escapeHtml(item.id)}" aria-label="${t("notePlaceholder")}" placeholder="${t("notePlaceholder")}">${escapeHtml(note)}</textarea><div class="my-gear-actions">${canUse ? `<button type="button" data-use-gear="${escapeHtml(item.id)}">${t("useGear")}</button>` : ""}<button type="button" class="remove-gear" data-remove-gear="${escapeHtml(item.id)}">${t("removeGear")}</button></div></article>`;
    }).join("");
    $("myGearList").querySelectorAll("[data-use-gear]").forEach((button) => button.addEventListener("click", () => {
      const record = myGear.find((item) => item.id === button.dataset.useGear); if (!record) return;
      $("cameraSearch").value = "";
      $("flashSearch").value = "";
      if (record.kind === "camera") { selectCamera(record.catalogId,true); }
      else {
        const flash = flashById(record.catalogId);
        if (!flash) return;
        if (flash.builtinCameraId) selectCamera(flash.builtinCameraId, true);
        else {
          if (selectedCameraId !== null) selectCamera(null);
          selectedFlashId = flash.id;
          renderFlashes(); updatePowerOptions();
        }
      }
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
        if (record.kind === "camera") {
          customCameras = customCameras.filter((item) => item.id !== record.catalogId);
          write(STORAGE.cameras, customCameras);
          if (previousRegular === record.catalogId) previousRegular = "nikon-z50";
          if (selectedCameraId === record.catalogId) selectCamera(previousRegular, true);
        }
        else { customFlashes = customFlashes.filter((item) => item.id !== record.catalogId); write(STORAGE.flashes, customFlashes); if (selectedFlashId === record.catalogId) selectedFlashId = FLASH_CATALOG[0].id; }
      }
      if (!write(STORAGE.gear, myGear)) alert(t("saveFailed"));
      renderGear(); renderCameras(); renderFlashes(); updatePowerOptions(); updateResults();
    }));
  }

  const shutterValues = [8000,6400,5000,4000,3200,2500,2000,1600,1250,1000,800,640,500,400,320,250,200,160,125,100,80,60,50,40,30,25,20,15,13,10,8,6,5,4,3,2,1];
  const shutterLabel = denominator => denominator === 1 ? "1 s" : `1/${denominator} s`;
  $("externalShutter").append(...shutterValues.map(n => new Option(shutterLabel(n), String(n))));
  function fillShutterOptions() {
    const select = $("shutterSelect");
    if (selectedCameraId === null) {
      select.replaceChildren();
      select.disabled = true;
      return;
    }
    const previous = Number(select.value) || 1/60;
    const camera = cameraById(selectedCameraId);
    const fixed = toy();
    select.disabled = Boolean(fixed);
    if (fixed) { select.replaceChildren(new Option(fixed.sh ? "1/"+fixed.sh+" s" : "—",fixed.sh ? String(1/fixed.sh) : "")); return; }
    const syncLimit = camera?.sync?.type === "speed" ? 1 / Number(camera.sync.denominator) : 0;
    const allowed = shutterValues.filter((denominator) => !syncLimit || 1/denominator >= syncLimit - 1e-9);
    select.replaceChildren(...allowed.map(n => new Option(shutterLabel(n), String(1/n))));
    const stillAllowed = allowed.some((denominator) => Math.abs(1/denominator - previous) < 1e-8);
    select.value = String(stillAllowed ? previous : syncLimit || 1/60);
    if (!select.value) select.selectedIndex = 0;
  }

  const flashProfiles = new Map();
  function supportedPowerStops(power, profile) {
    const last = Math.log2(Number(power?.minDenominator));
    if (!Number.isFinite(last) || last <= 0 || last > 9) return [0];
    const increment = profile === "third" ? 1/3 : profile === "half" ? 1/2 : Number(power.stepEv);
    const segments = increment > 0 ? [[0,last,increment]] : Array.isArray(power.segments) ? power.segments : [];
    const stops = new Set([0,last]);
    for (const segment of segments) {
      if (!Array.isArray(segment) || !segment.every(Number.isFinite)) continue;
      const [start,end,step] = segment;
      if (!(start >= 0 && end <= last && end >= start && step >= 0.1)) continue;
      for (let i=0; start + i*step < end - 1e-9; i++) {
        stops.add(Number((start + i*step).toFixed(10)));
      }
      stops.add(end);
    }
    return [...stops].sort((a,b) => a-b);
  }
  function powerLabel(stops) {
    const whole = Math.ceil(stops);
    const extra = whole - stops;
    const base = `1/${2 ** whole}`;
    if (!extra) return base;
    const ev = Math.abs(extra - 1/3) < 1e-8 ? "1/3" : Math.abs(extra - 2/3) < 1e-8 ? "2/3" : Number(extra.toFixed(2));
    return `${base} + ${ev} EV`;
  }
  function updatePowerOptions() {
    const flash = flashById(selectedFlashId);
    const power = flash?.power;
    const select = $("powerSelect");
    const profiles = Array.isArray(power?.profiles) ? power.profiles : [];
    const profile = flashProfiles.get(selectedFlashId) || profiles[0];
    const profileLabels = {mixed:t("mixed"),factory:t("factory"),third:"1/3 EV",half:"1/2 EV"};
    $("powerProfileField").hidden = !profiles.length;
    $("powerProfile").replaceChildren(...profiles.map(key => new Option(profileLabels[key],key)));
    if (profile) $("powerProfile").value = profile;

    const previous = Number(select.value) || 1;
    if (flash?.builtinCameraId && (!flash.manualMode || !power)) {
      select.replaceChildren();
      select.disabled = true;
      return;
    }
    const stops = supportedPowerStops(power, profile);
    const fractions = power?.denominators ? power.denominators.map(n => 1/n) : stops.map(value => 2 ** -value);
    const labels = power?.denominators ? power.denominators.map(n => "1/"+n) : stops.map(powerLabel);
    select.replaceChildren(...labels.map((label,i) => new Option(label+" "+t("powerUnit"), String(fractions[i]))));
    select.value = String(nearest(previous,fractions));
    select.disabled = fractions.length === 1;
  }

  // Nominal f-numbers on a one-third-stop dial. Use the displayed setting for its EV error.
  const apertureMarks = [0.7,0.8,0.9,1,1.1,1.2,1.4,1.6,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22,25,29,32,36,40,45,51,57,64,72,80,90,101,114,128];
  const nearest = (target,list) => list.reduce((best,value)=>Math.abs(Math.log2(best/target))<Math.abs(Math.log2(value/target))?best:value);
  const roundedApertureValue = value => value >= apertureMarks[0] && value <= apertureMarks.at(-1) ? nearest(value, apertureMarks) : NaN;
  const roundAperture = value => {
    const rounded = roundedApertureValue(value);
    return Number.isFinite(rounded) ? `f/${rounded}` : "—";
  };
  function signedEv(ev) {
    if (Math.abs(ev) < 0.005) return "0.00 EV";
    return `${ev > 0 ? "+" : ""}${ev.toFixed(2)} EV`;
  }
  // Show only the limitations that apply to the current result. Numeric results
  // and manufacturer ranges stay separate from the explanatory text.
  function toyCautions(item, add) {
    const iso = Number($("isoInput").value);
    const {byIso, max, reference} = item.flashRange;
    const unknown = byIso && !byIso[iso];
    if (unknown) {
      add("ISO " + iso + "의 촬영 거리는 확인되지 않았습니다. 다른 ISO의 거리를 그대로 적용하지 마세요.",
          "No range is verified for ISO " + iso + ". Do not use the distances listed for other speeds.");
    } else if (!item.iso && !byIso) {
      add("ISO별 거리 자료가 없어 감도를 바꿔도 표시 거리는 같습니다. 실제 도달 거리는 달라질 수 있습니다.",
          "No range by ISO is available. Changing ISO leaves the displayed distance unchanged, but actual reach can vary.");
    } else if (item.iso && !rollChanged) {
      add("출고 필름 ISO " + item.iso + " 기준입니다. 다른 필름에는 이 거리가 맞지 않을 수 있습니다.",
          "Based on the original ISO " + item.iso + " film. Other film speeds may need a different distance.");
    } else if (reference) {
      add("총판이 제시한 ISO " + iso + " 참고 범위입니다. 장전한 필름 감도를 확인하세요.",
          "This is the distributor’s range for ISO " + iso + ". Check the speed of the loaded film.");
    } else {
      add("장전한 필름이 ISO " + iso + "인지 확인하세요. 감도가 다르면 적정 거리가 달라집니다.",
          "Check that ISO " + iso + " film is loaded. A different speed changes the working distance.");
    }
    if (max) add("최대 도달 거리만 알려져 있습니다. 가까운 피사체는 너무 밝게 찍힐 수 있습니다.",
                 "Only the maximum reach is documented. Nearby subjects may be overexposed.");
    if (item.apertures) add("표시 거리는 조리개를 바꿔도 그대로입니다. 선택한 조리개와 동봉 플래시의 거리표를 대조하세요.",
                            "The displayed range does not adjust for aperture. Check the included flash chart for your chosen f-number.");
    add("필름 상태와 주변광, 피사체의 반사율에 따라 밝기가 달라집니다. 플래시 충전을 확인하세요.",
        "Film condition, ambient light and subject reflectivity affect brightness. Wait for the flash to charge.");
    return unknown;
  }

  function manualCautions(camera, flash, add) {
    const override = $("gnInput").value !== "";
    const hasLoss = Number($("lightLossInput").value) > 0;
    if (override) add("직접 입력한 GN을 사용합니다. ISO 100·미터 기준으로 환산한 값인지 확인하세요.",
                      "Using your GN. Check that it is in meters at ISO 100.");
    if (camera) {
      if (flash?.power?.partial) add("자료에서 확인된 출력 단계만 표시합니다. 카메라의 실제 설정을 확인하세요.",
                                     "Only documented power levels are listed. Check the setting on the camera.");
      add("내장 플래시의 수동 발광 기준입니다. 자동 조광에서는 피사체 반사율에 따라 출력이 달라집니다.",
          "Assumes manual built-in flash. Automatic metering adjusts output to subject reflectivity.");
      add("근거리에서는 렌즈나 후드가 빛을 가릴 수 있습니다. 주변광도 노출에 영향을 줍니다.",
          "The lens or hood may block the flash at close range. Ambient light also affects exposure.");
    } else {
      add("플래시 줌과 리플렉터에 따라 GN이 달라집니다. 플래시에서 피사체까지의 거리를 사용하세요.",
          "Flash zoom and reflectors affect GN. Measure from the flash to the subject.");
      add(hasLoss
          ? "입력한 광량 손실만 반영합니다. 바운스·디퓨저의 실제 손실과 다를 수 있습니다."
          : "바운스·디퓨저 사용 시 광량이 줄 수 있습니다. 손실을 확인해 EV를 보정하세요.",
          hasLoss
          ? "Only the entered light loss is applied. Actual bounce or diffuser loss may differ."
          : "Bounce and diffusers can reduce output. Check the loss and adjust EV.");
      add("수동 직사광 기준입니다. 주변광, TTL 자동 조광, 고속 동조(HSS)는 반영하지 않습니다.",
          "Assumes direct manual flash. Ambient light, TTL metering and high-speed sync (HSS) are excluded.");
      const type = $("shutterType").value;
      if (type === "electronic" || type === "efcs") add(t(type === "electronic" ? "electronicHint" : "firstCurtainHint"));
      if ($("externalShutter").value && !$("maxSyncDenominator").value) {
        add("카메라의 최대 동조속도를 입력해야 선택한 셔터 속도를 검사할 수 있습니다.",
            "Enter the camera’s maximum sync speed to check your shutter speed.");
      }
    }
    const power = flash?.power;
    if (power?.profiles?.length) {
      add("출력 간격 설정을 플래시 본체와 맞추세요. 간격이 다르면 권장 출력을 선택하지 못할 수 있습니다.",
          "Match the power step setting to the flash. Otherwise the recommended level may be unavailable.");
    }
    if (camera && hasLoss) {
      add("입력한 광량 손실만 반영합니다. 실제 빛이 가려지는 정도와 다를 수 있습니다.",
          "Only the entered light loss is applied. Actual light obstruction may differ.");
    }
    if (power?.minDenominator > 1 && !power.stepEv && !power.segments?.length && !power.denominators) {
      add("중간 출력 단계가 미확인이라 최대·최소 출력만 사용합니다.",
          "Intermediate levels are unverified. Only maximum and minimum power are used.");
    }
    const medium = camera?.medium || externalMedium();
    if (medium === "film") {
      add("장전한 필름의 ISO와 상태를 확인하세요. ISO 역산값은 참고용입니다.",
          "Check the speed and condition of the loaded film. A calculated ISO is for reference only.");
    } else if (medium === "digital") {
      add("자동 ISO를 켜면 촬영 감도가 달라질 수 있습니다. 카메라의 실제 ISO를 확인하세요.",
          "Auto ISO may change sensitivity. Check the actual ISO on the camera.");
    } else if ($("calculationMode").value === "iso-reverse") {
      add("가까운 ISO는 목록에서 고른 값입니다. 카메라 또는 장전한 필름과 맞는지 확인하세요.",
          "The nearest ISO comes from the list. Check it against your camera or loaded film.");
    }
  }

  function renderCautions(camera, flash, referenceOnly) {
    const item = toy();
    const notes = [];
    const add = (ko, en) => notes.push(en === undefined ? ko : inEnglish(ko, en));
    let title;
    if (item) {
      const unknown = toyCautions(item, add);
      title = unknown ? inEnglish("주의 · 선택한 ISO의 거리 미확인", "Caution · Range unknown at this ISO")
                      : inEnglish("주의 · 촬영 거리는 참고값입니다", "Caution · Flash range is a guide");
    } else if (referenceOnly) {
      title = inEnglish("주의 · 내장 플래시 참고 사양", "Caution · Built-in flash reference");
      if (flash.manualMode === false) {
        add("자동 조광 전용입니다. 주변광과 피사체 반사율에 따라 실제 출력이 달라집니다.",
            "Automatic output only. Ambient light and subject reflectivity can change flash output.");
      } else {
        add(flash.manualMode ? "수동 출력 단계가 확인되지 않아 적정 거리와 출력을 계산하지 않습니다."
                             : "조광 방식이 확인되지 않아 적정 거리와 출력을 계산하지 않습니다.",
            flash.manualMode ? "Manual power levels are unverified. No working distance or power is calculated."
                             : "Flash control is unverified. No working distance or power is calculated.");
      }
      add("표기된 GN과 거리 자료는 해당 감도와 촬영 조건에서만 참고하세요.",
          "Use the listed GN and any distance guidance only at the stated ISO and shooting conditions.");
    } else {
      title = inEnglish("주의 · 실제 노출은 달라질 수 있습니다", "Caution · Actual exposure may vary");
      manualCautions(camera, flash, add);
    }
    const heading = $("cautionTitle"), list = $("cautionList");
    if (heading.textContent === title && list.children.length === notes.length &&
        notes.every((note, i) => list.children[i].textContent === note)) return;
    heading.textContent = title;
    list.replaceChildren(...notes.map(note => {
      const li = document.createElement("li");
      li.textContent = note;
      return li;
    }));
  }

  function exposureDifference(label, ev) {
    if (Math.abs(ev) < 0.005) return "";
    const effect = ev > 0 ? inEnglish("밝아짐", "brighter") : inEnglish("어두워짐", "darker");
    return label + " " + signedEv(ev) + " (" + effect + ")";
  }

  function showPrecision(text, differences) {
    const note = $("precisionNote");
    const changes = differences.filter(Boolean);
    note.textContent = text;
    if (changes.length) {
      const mark = document.createElement("strong");
      mark.textContent = changes.join(" · ");
      note.append(mark);
    }
  }

  function showAperturePrecision(exact, extra, maxOpen) {
    const rounded = roundedApertureValue(exact);
    const details = [t("exactApertureLabel") + " f/" + exact.toFixed(2)];
    const changes = [];
    if (extra.outside) changes.push(inEnglish("계산 ISO가 선택 가능한 감도 범위를 벗어납니다.",
                                             "Calculated ISO is outside the available range."));
    if (Number.isFinite(rounded)) {
      details.push(t("roundedApertureLabel") + " f/" + rounded);
      const ev = 2 * Math.log2(exact / rounded);
      const difference = exposureDifference(t("roundingDifferenceLabel"), ev);
      if (difference) changes.push(difference);
      else details.push(t("roundingDifferenceLabel") + " " + signedEv(ev));
    } else changes.push(t("outsideApertures"));
    if (maxOpen && (exact < maxOpen - 0.01 || rounded < maxOpen - 0.01)) {
      changes.push(inEnglish("렌즈의 최대 개방 f/" + maxOpen + "보다 넓은 조리개가 필요합니다.",
                             "The required aperture is wider than the lens maximum of f/" + maxOpen + "."));
    }
    const other = exposureDifference(extra.label, extra.ev);
    if (other) changes.push(other);
    else details.push(extra.label + " " + signedEv(extra.ev));
    showPrecision(details.join(" · "), changes);
  }

  function updateExternalShutter() {
    const notice = $("shutterNotice");
    if (selectedCameraId !== null) {
      notice.hidden = true;
      return;
    }
    const limit = $("maxSyncDenominator");
    const denominator = Number($("externalShutter").value);
    const type = $("shutterType").value;
    const hintKey = type === "electronic" ? "electronicHint" : type === "efcs" ? "firstCurtainHint" : "shutterTypeHint";
    $("shutterTypeHint").textContent = t(hintKey);
    limit.setAttribute("aria-invalid", String(!limit.validity.valid));
    const tooFast = denominator > limit.valueAsNumber;
    const message = !limit.validity.valid ? t("badSyncLimit") : tooFast ? t("aboveSyncLimit") : "";
    notice.textContent = message;
    notice.hidden = !message;
  }
  const externalMedium = () => selectedCameraId === null ? $("shootingMedium").value : "";
  function updateModeUI() {
    const camera = cameraById(selectedCameraId);
    const isoOption = [...$("calculationMode").options].find((option)=>option.value === "iso-reverse");
    isoOption.disabled = Boolean(camera && camera.medium !== "digital");
    if ($("calculationMode").value === "iso-reverse" && isoOption.disabled) $("calculationMode").value = "distance-power";
    const flash = linkedFlash(camera);
    const recommend = $("calculationMode").querySelector('[value="distance-power"]');
    recommend.disabled = Boolean(flash?.power?.partial);
    if (recommend.disabled && $("calculationMode").value === recommend.value) $("calculationMode").value = "power-distance";
    const mode = $("calculationMode").value;
    const medium = externalMedium();
    $("isoField").hidden = !toy() && mode === "iso-reverse" && medium !== "film";
    document.querySelector('label[for="isoInput"]').textContent = t(medium === "film" ? "loadedFilmIso" : "isoLabel");
    $("mediumHint").hidden = !medium;
    $("mediumHint").textContent = medium ? t(medium === "film" ? "filmMediumHint" : "digitalMediumHint") : "";
    $("powerField").hidden = mode === "distance-power";
    $("gnOverrideField").hidden = !selectedFlashId;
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
    updateExternalShutter();
    const applyIso = $("useCalculatedIso");
    applyIso.hidden = true;
    const body = cameraById(selectedCameraId);
    const linked = linkedFlash(body);
    const referenceOnly = Boolean(!toy() && linked && !(linked.manualMode && linked.power));
    $("calculatorGrid").classList.toggle("builtin-reference", referenceOnly);
    $("builtinReference").hidden = !referenceOnly;
    renderCautions(body, linked || flashById(selectedFlashId), referenceOnly);
    $("precisionNote").textContent = "";
    const notice = $("syncNotice");
    notice.className = "sync-notice";
    notice.textContent = "";
    if (referenceOnly) {
      $("shutterField").hidden = !linked.manualMode || body.sync?.type !== "speed";
      $("referenceTitle").textContent = builtinControlLabel(linked);
      $("referenceBody").textContent = body.maker + " " + body.model;
      $("referenceGn").textContent = localized(linked.gnCondition);
      $("referenceRange").textContent = localized(linked.referenceNote) || (linked.manualMode
        ? inEnglish("출력 단계를 확인하기 전에는 거리와 출력을 계산하지 않습니다.", "Distance and power calculations require documented output levels.")
        : inEnglish("등록된 유효 거리 자료가 없습니다.", "No working range is recorded for this body."));
      $("referenceLink").href = linked.referenceUrl || linked.source.url;
      $("referenceLink").textContent = inEnglish("제조사 자료", "Manufacturer reference") + " ↗";
      for (const id of ["apertureResult","distanceResult","adjustedGn"]) $(id).textContent = "—";
      if (ownedRecord("camera", body.id)?.fault) { notice.textContent = t("faultWarn"); notice.classList.add("visible","error"); }
      return;
    }
    if (toy()) { updateToy(toy()); return; }
    const camera = cameraById(selectedCameraId);
    const flash = flashById(selectedFlashId);
    const mode = $("calculationMode").value;
    const isoInput = Number($("isoInput").value);
    const distance = Number($("distanceInput").value);
    const aperture = Number($("apertureInput").value);
    const powerFraction = Number($("powerSelect").value || 1);
    const isoReverse = mode === "iso-reverse";
    const iso = isoReverse ? 100 : isoInput;
    const gnField = $("gnInput");
    const gn100 = gnField.value === "" ? catalogGn100(flash) : gnField.valueAsNumber;
    const lossField = $("lightLossInput");
    const lossEv = Number(lossField.value);
    const lens = camera?.lens || {type:"interchangeable"};
    const minimumFocus = lens.type === "fixed" ? (Number(lens.minFocusDistanceM) || 0) : 0;
    const maxOpen = lens.type === "fixed" && Number(lens.maxAperture) ? Number(lens.maxAperture) : Number((camera && lensProfiles[camera.id]?.maxAperture) || lens.maxAperture || 0);
    $("apertureResult").textContent = $("distanceResult").textContent = $("adjustedGn").textContent = "—";
    if (!flash || !Number.isFinite(gn100) || gn100 <= 0 || gnField.validity.badInput || gnField.validity.rangeUnderflow ||
        !(iso > 0 && distance > 0 && aperture > 0 && lossEv >= 0 && lossEv <= 8) || lossField.validity.badInput ||
        (!minimumFocus && $("distanceInput").validity.rangeUnderflow) || $("distanceInput").validity.rangeOverflow ||
        (!maxOpen && $("apertureInput").validity.rangeUnderflow) || $("apertureInput").validity.rangeOverflow) {
      if (camera && !flash) { notice.textContent = inEnglish("이 바디에 연결된 내장 플래시 사양이 없습니다.", "No built-in flash specification is linked to this body."); notice.classList.add("visible"); }
      else { notice.textContent = t(gn100 === 0 && !gnField.value && !gnField.validity.badInput ? "noGn" : "invalidExposure"); notice.classList.add("visible","error"); }
      return;
    }
    if (minimumFocus && distance < minimumFocus - 0.0001) { notice.textContent = t("minimumFocusError"); notice.classList.add("visible","error"); return; }
    if (maxOpen && aperture < maxOpen - 0.01) { notice.textContent = t("lensMinimumError"); notice.classList.add("visible","error"); return; }
    const baseGn = gn100 * 2 ** (-lossEv / 2);
    const fullGn = baseGn * Math.sqrt(iso / 100);
    let actualIso = iso;
    let effectiveGn = 0;
    const needed = Math.pow(aperture * distance / fullGn, 2);
    if (!Number.isFinite(needed * 100 / powerFraction) || needed <= 0) {
      notice.textContent = t("invalidExposure");
      notice.classList.add("visible","error");
      return;
    }
    if (mode === "distance-power") {
      const options = [...$("powerSelect").options];
      const fractions = options.map(option => Number(option.value));
      const chosen = nearest(needed, fractions);
      effectiveGn = fullGn * Math.sqrt(chosen);
      $("apertureResult").textContent = options[fractions.indexOf(chosen)].textContent;
      $("apertureResultLabel").textContent = t("recommendedPower");
      $("distanceResultLabel").textContent = t("distanceAtPower");
      $("distanceResult").textContent = `${(effectiveGn/aperture).toFixed(2)} m`;
      $("adjustedGn").textContent = `${effectiveGn.toFixed(1)} m`;
      const delta = Math.log2(chosen / needed);
      const target = inEnglish("계산 출력 ", "Calculated output ") + (needed * 100).toLocaleString(language, {maximumSignificantDigits:4}) + "%";
      const difference = exposureDifference(inEnglish("표시 출력 사용 시", "At the displayed power"), delta);
      showPrecision(difference ? target : target + " · " + signedEv(delta), [difference]);
      if (needed > 1 + 1e-10) { notice.textContent = t("insufficientPower"); notice.classList.add("visible","error"); }
      else if (needed < fractions.at(-1) * (1 - 1e-10)) { notice.textContent = t("minimumPowerWarning"); notice.classList.add("visible"); }
    } else if (mode === "power-distance") {
      effectiveGn = fullGn * Math.sqrt(powerFraction);
      $("apertureResult").textContent = `${(effectiveGn/aperture).toFixed(2)} m`;
      $("apertureResultLabel").textContent = t("maximumDistance");
      $("distanceResultLabel").textContent = t("apertureAtDistance");
      const exactAperture = effectiveGn/distance;
      $("distanceResult").textContent = roundAperture(exactAperture);
      const exposureEv = 2 * Math.log2(exactAperture / aperture);
      showAperturePrecision(exactAperture, {label: t("atInputs"), ev: exposureEv}, maxOpen);
      $("adjustedGn").textContent = `${effectiveGn.toFixed(1)} m`;
    } else {
      const exactIso = 100 * Math.pow(aperture * distance / (baseGn * Math.sqrt(powerFraction)),2);
      const film = externalMedium() === "film";
      const choices = film ? null : currentIsoChoices(camera);
      actualIso = film ? isoInput : nearest(exactIso, choices);
      effectiveGn = baseGn * Math.sqrt(actualIso / 100) * Math.sqrt(powerFraction);
      $("apertureResult").textContent = `ISO ${exactIso < 10 ? Number(exactIso.toPrecision(3)) : Math.round(exactIso)}`;
      $("apertureResultLabel").textContent = t(film ? "referenceIso" : "calculatedISO");
      $("distanceResultLabel").textContent = t(film ? "loadedFilmAperture" : "nearestISO");
      const exactAperture = effectiveGn/distance;
      $("distanceResult").textContent = `ISO ${actualIso} · ${roundAperture(exactAperture)}`;
      const isoEv = Math.log2(actualIso / exactIso);
      const label = inEnglish("입력 조리개에서 ISO " + actualIso + " 사용 시", "At ISO " + actualIso + " and the entered aperture");
      const outside = !film && (exactIso < Math.min(...choices) * (1 - 1e-10) || exactIso > Math.max(...choices) * (1 + 1e-10));
      showAperturePrecision(exactAperture, {label, ev: isoEv, outside}, maxOpen);
      $("adjustedGn").textContent = `${effectiveGn.toFixed(1)} m · ${isoEv.toFixed(2)} EV`;
      if (externalMedium() === "digital" && Number.isFinite(exactIso)) {
        applyIso.value = String(actualIso);
        applyIso.textContent = t("applyIso").replace("{iso}", applyIso.value);
        applyIso.hidden = false;
      }
    }
    if (!camera) return;
    const shutterTime = Number($("shutterSelect").value);
    const syncType = camera.sync?.type;
    const tooFast = syncType === "speed" && shutterTime < 1 / camera.sync.denominator;
    const syncWarning = tooFast ? "syncTooFast" : syncType === "built-in" ? "builtinWarn" : (!syncType || syncType === "unknown") ? "syncUnknownWarn" : "";
    if (syncWarning) {
      notice.textContent = [notice.textContent, t(syncWarning)].filter(Boolean).join(" ");
      notice.classList.add("visible");
      if (tooFast) notice.classList.add("error");
    }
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
  function validateBackup(payload) {
    const record = value => value && typeof value === "object" && !Array.isArray(value);
    const named = item => record(item) && typeof item.id === "string" && item.id.trim();
    const equipment = item => named(item) && typeof item.model === "string" &&
      typeof item.maker === "string" && (!item.aliases || Array.isArray(item.aliases));
    const gear = item => named(item) && ["camera", "flash"].includes(item.kind);
    const flash = item => equipment(item) &&
      (!item.power?.denominators || Array.isArray(item.power.denominators)) &&
      (!item.power?.profiles || Array.isArray(item.power.profiles));
    if (payload?.format !== "flash-field-personal-data" || payload.version !== 1) return false;
    for (const [key, valid] of [["customCameras", equipment], ["customFlashes", flash], ["myGear", gear]]) {
      if (key in payload && (!Array.isArray(payload[key]) || !payload[key].every(valid))) return false;
    }
    return (!("gnOverrides" in payload) || record(payload.gnOverrides)) &&
      (!("lensProfiles" in payload) || record(payload.lensProfiles));
  }

  function saveImportedData(data) {
    // localStorage writes are independent. Restore the original strings on a partial failure.
    const changed = [];
    try {
      for (const [name, value] of Object.entries(data)) {
        const key = STORAGE[name];
        const before = localStorage.getItem(key);
        const after = JSON.stringify(value);
        if (after === before) continue;
        localStorage.setItem(key, after);
        changed.push({key, before});
      }
      return true;
    } catch {
      for (const {key, before} of changed.reverse()) {
        if (before === null) localStorage.removeItem(key);
        else localStorage.setItem(key, before);
      }
      return false;
    }
  }

  async function importPersonalData(file) {
    if (!file) return;
    let payload;
    try {
      payload = JSON.parse(await file.text());
      if (!validateBackup(payload)) throw new Error("format");
    } catch {
      alert(t("backupInvalid"));
      return;
    }
    const data = {
      cameras: mergeRecords(customCameras, payload.customCameras),
      flashes: mergeRecords(customFlashes, payload.customFlashes),
      gear: mergeRecords(myGear, payload.myGear, item => `${item.kind}:${item.catalogId || item.id}`),
      gnOverrides: {...gnOverrides, ...payload.gnOverrides},
      lensProfiles: {...lensProfiles, ...payload.lensProfiles},
      language: Object.hasOwn(dict, payload.language) ? payload.language : language
    };
    if (!saveImportedData(data)) {
      alert(t("saveFailed"));
      return;
    }
    ({cameras: customCameras, flashes: customFlashes, gear: myGear, gnOverrides, lensProfiles, language} = data);
    applyLanguage();
    fillShutterOptions();
    alert(t("backupDone"));
  }

  Object.assign(dict.ko,{externalMode:"외장 플래시",builtinMode:"내장 플래시",toyCameras:"일회용 / 토이 카메라",flashRange:"내장 플래시 촬영 거리",reloaded:"필름을 새로 장전했어요",installApp:"앱 설치"});
  Object.assign(dict.en,{externalMode:"External flash",builtinMode:"Built-in flash",toyCameras:"Single-use / toy",flashRange:"Built-in flash distance",reloaded:"I loaded a new roll",installApp:"Install app"});
  Object.assign(dict.ko, {
    rangeOpen: "거리계",
    rangeDevices: "지원 기기 목록",
    rangeTitle: "거리계 사용 동의",
    rangeAvailability: "권장 측정 범위는 0.5~5m입니다. 이 범위 안에서만 거리를 확정할 수 있습니다. 그 밖의 거리는 직접 입력하세요.",
    rangePermissions: "동의하면 브라우저의 AR 기능을 확인합니다. 깊이 API 검사나 실시간 측정을 선택하면 카메라·센서 권한을 요청할 수 있습니다. 실시간 측정은 기기에서 깊이 데이터를 읽습니다.",
    rangePrivacy: "앱은 영상과 센서 데이터를 기기 안에서 처리합니다. 영상·사진·센서 데이터·거리값을 서버로 보내거나 사진·영상 파일을 저장하지 않습니다.",
    rangeShutter: "‘측정 안정’은 거리값이 일정하다는 뜻입니다. 셔터를 누르면 계산기에 입력되고 취소하면 기존 거리가 유지됩니다.",
    rangeCaution: "주의 · 측정값이 실제 거리와 다를 수 있습니다.",
    rangeAccuracy: "숫자가 안정돼도 오차가 클 수 있습니다. 특히 무늬 없는 벽, 어두운 곳, 유리·반사면, 움직이는 피사체에 주의하세요.",
    rangeTechnique: "먼저 0.5~1m 앞의 무늬가 있는 물체를 비추며 휴대폰을 좌우로 10~20cm 천천히 옮기세요. 준비가 끝나면 플래시 위치에서 피사체를 조준하세요.",
    rangeLiveWarning: "주의 · 실제 거리와 다를 수 있습니다",
    rangeCancel: "취소",
    rangeModeLabel: "측정 방식",
    rangeGeneral: "일반",
    rangeSceneLabel: "촬영 환경",
    rangeAuto: "자동",
    rangeIndoor: "실내",
    rangeOutdoor: "실외",
    rangeCapLabel: "실내 최대 거리 (m)",
    rangeCapError: "0.5~5m 사이에서 소수 둘째 자리까지 입력하세요.",
    rangeProgressLabel: "공간 인식 진행률",
    rangePortrait: "인물",
    rangeModeHint: "일반은 중앙의 물체를, 인물은 몸통과 양옆 배경의 거리 차이까지 확인합니다.",
    rangeAgree: "동의하고 환경 검사"
  });
  Object.assign(dict.en, {
    rangeOpen: "Rangefinder",
    rangeDevices: "Supported devices",
    rangeTitle: "Rangefinder consent",
    rangeAvailability: "The recommended range is 0.5–5 m. Only readings in this range can be confirmed. Enter other distances manually.",
    rangePermissions: "After you agree, the app checks browser AR capability. Checking depth access or starting live measurement may prompt for camera and sensor access. Live measurement reads depth on your device.",
    rangePrivacy: "The app will process camera frames and sensor data on your device. It will not send images, video, sensor data or distances to a server, or save photo or video files.",
    rangeShutter: "Stable means the readings agree. Use the shutter to apply the estimate or cancel to keep your previous distance.",
    rangeCaution: "Caution · The distance may be inaccurate.",
    rangeAccuracy: "Even a steady reading can be far off. Watch for plain walls, low light, glass, reflective surfaces and moving subjects.",
    rangeTechnique: "Start with a textured object 0.5–1 m away and slowly move the phone 10–20 cm sideways. When ready, aim at your subject from the flash position.",
    rangeLiveWarning: "Caution · Distance may be inaccurate",
    rangeCancel: "Cancel",
    rangeModeLabel: "Measurement mode",
    rangeGeneral: "General",
    rangeSceneLabel: "Shooting environment",
    rangeAuto: "Auto",
    rangeIndoor: "Indoor",
    rangeOutdoor: "Outdoor",
    rangeCapLabel: "Indoor limit (m)",
    rangeCapError: "Enter 0.5–5 m with up to two decimal places.",
    rangeProgressLabel: "Space scan progress",
    rangePortrait: "Portrait",
    rangeModeHint: "General measures the center. Portrait also checks the distance to the background on both sides of the torso.",
    rangeAgree: "Agree and check environment"
  });
  const rangeSupport = setupRangeSupport($, inEnglish);

  function switchToCamera(id) {
    if (id === selectedCameraId) return;
    $("cameraSearch").value = "";
    if (id && !toys.has(id)) $("mediumFilter").value = "all";
    selectCamera(id);
    setMobileView("gear");
  }
  $("externalTab").onclick = () => switchToCamera(null);
  $("regularTab").onclick = () => switchToCamera(previousRegular);
  $("toyTab").onclick = () => switchToCamera(previousToy);
  $("reloaded").onchange = () => {
    const item = toy();
    if (!item?.reload) return;
    rollChanged = $("reloaded").checked;
    const iso = toyFilm.get(item.id)?.iso || item.iso;
    toyFilm.set(item.id,{iso,reloaded:rollChanged});
    refreshIso(rollChanged ? iso : item.iso);
    updateResults();
  };
  $("isoInput").addEventListener("change", () => {
    const iso = Number($("isoInput").value);
    const item = toy();
    if (item && (!item.iso || rollChanged)) toyFilm.set(item.id,{iso,reloaded:rollChanged});
    else if (cameraById(selectedCameraId)?.medium === "digital") digitalIso = iso;
    else if (selectedCameraId && !item) filmIso = iso;
    updateResults();
  });
  $("languageToggle").addEventListener("click", () => { language = language === "ko" ? "en" : "ko"; write(STORAGE.language, language); applyLanguage(); });
  $("mobileGearTab").addEventListener("click",()=>setMobileView("gear"));
  $("mobileCalculateTab").addEventListener("click",()=>setMobileView("calculate"));
  $("cameraSearch").addEventListener("input", renderCameras);
  $("mediumFilter").addEventListener("change", renderCameras);
  $("flashSearch").addEventListener("input", renderFlashes);
  ["calculationMode","isoInput","distanceInput","apertureInput","shutterSelect","lightLossInput"].forEach((id) => $(id).addEventListener("input", updateResults));
  $("calculationMode").addEventListener("change",updateResults);
  $("powerSelect").addEventListener("change", updateResults);
  $("powerProfile").addEventListener("change", () => {
    flashProfiles.set(selectedFlashId, $("powerProfile").value);
    updatePowerOptions(); updateResults();
  });
  $("maxSyncDenominator").addEventListener("input", updateResults);
  for (const id of ["externalShutter","shutterType"]) $(id).addEventListener("change", updateResults);
  $("shootingMedium").addEventListener("change", updateResults);
  $("useCalculatedIso").onclick = () => {
    $("isoInput").value = $("useCalculatedIso").value;
    $("calculationMode").value = "power-distance";
    updateResults();
    $("isoInput").focus();
  };
  $("gnInput").addEventListener("input", event => {
    const field = event.currentTarget;
    if (field.validity.valid && (field.value === "" || field.valueAsNumber > 0)) {
      if (field.value === "") delete gnOverrides[selectedFlashId];
      else gnOverrides[selectedFlashId] = field.valueAsNumber;
      write(STORAGE.gnOverrides,gnOverrides);
    }
    updateResults();
  });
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
    event.currentTarget.reset(); renderGear();
  });

  $("flashForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const maker = String(form.get("maker")).trim(); const model = String(form.get("model")).trim();
    const rating = Number(form.get("gn")), unit = form.get("gnUnit"), iso = Number(form.get("gnIso"));
    const gn = inMeters(rating,unit);
    if (!maker || !model || !(gn > 0 && iso > 0)) return;
    const id = `custom-flash-${Date.now()}`; const maxPower = Number(form.get("power")); const step = String(form.get("step"));
    const stepEv = {"1/3":1/3,"1/2":1/2,"1":1,"0.1":0.1}[step] ?? null;
    const condition = String(form.get("condition")).trim();
    const ratingText = `GN ${rating} ${unit} (ISO ${iso})`;
    const flash = {
      id,maker,model,aliases:[],category:"Flash",gn,iso,
      gnCondition:{ko:`${ratingText} · ${condition}`,en:`${ratingText} · ${condition}`},
      power:{minDenominator:maxPower,stepEv},manualMode:true,ttl:false,status:"personal"
    };
    const gear = {id:`owned-${id}`,kind:"flash",catalogId:id,name:`${maker} ${model}`,note:{ko:`개인 입력 · ${ratingText}`,en:`Personal entry · ${ratingText}`},custom:true};
    const oldFlashes = customFlashes; const oldGear = myGear;
    customFlashes = [...customFlashes,flash]; myGear = [...myGear,gear];
    if (!write(STORAGE.flashes, customFlashes) || !write(STORAGE.gear, myGear)) { customFlashes = oldFlashes; myGear = oldGear; write(STORAGE.flashes, oldFlashes); write(STORAGE.gear, oldGear); alert(t("saveFailed")); return; }
    selectedFlashId = id; event.currentTarget.reset(); renderFlashes(); renderGear(); updatePowerOptions(); updateResults();
  });

  const offlineVersion = new URL(document.currentScript.src).searchParams.get("v");
  const offlineMessages = {
    checking: ["오프라인 파일 확인 중…", "Checking offline files…"],
    saving: ["오프라인 파일 저장 중…", "Saving offline files…"],
    ready: ["오프라인 사용 가능", "Offline ready"],
    missing: ["오프라인 파일이 부족합니다. 인터넷에 연결하면 다시 저장합니다.", "Offline files are missing. Reconnect to restore them."],
    failed: ["오프라인 저장 실패. 인터넷 연결과 저장 공간을 확인하세요.", "Couldn’t save offline files. Check your connection and available storage."],
    unsupported: ["이 환경에서는 오프라인 저장을 지원하지 않습니다.", "Offline storage is unavailable in this browser."]
  };
  let offlineState = "checking";

  function renderOfflineStatus() {
    $("offlinePanel").dataset.state = offlineState;
    const message = inEnglish(...offlineMessages[offlineState]);
    if ($("offlineStatus").textContent !== message) $("offlineStatus").textContent = message;
    $("offlineRetry").textContent = inEnglish("다시 시도", "Retry");
    $("offlineRetry").hidden = !["failed", "missing"].includes(offlineState);
  }

  function setOfflineState(state) {
    if (state === offlineState) return;
    offlineState = state;
    renderOfflineStatus();
  }

  function monitorOfflineFiles() {
    if (!window.isSecureContext || !navigator.serviceWorker) {
      setOfflineState("unsupported");
      return;
    }
    const service = navigator.serviceWorker;
    let currentCheck;
    function check(register = false, restart = false) {
      if (currentCheck && !restart) return;
      currentCheck?.abort();
      const run = currentCheck = new AbortController();
      const {signal} = run;
      const online = navigator.onLine !== false;
      const finish = state => {
        if (signal.aborted) return;
        run.abort();
        currentCheck = null;
        setOfflineState(state);
      };
      const fail = () => finish(navigator.onLine === false ? "missing" : "failed");
      const timeout = setTimeout(fail, 30000);
      signal.addEventListener("abort", () => clearTimeout(timeout));
      if (offlineState !== "ready" || register) setOfflineState("checking");

      // Wait for activation to finish. Other software may clear caches during activation.
      function inspect(worker) {
        if (signal.aborted) return;
        if (!worker || worker.state === "redundant") return fail();
        if (worker.state !== "activated") {
          setOfflineState("saving");
          worker.addEventListener("statechange", () => inspect(worker), {once:true, signal});
          return;
        }
        if (worker !== service.controller) return fail();
        const channel = new MessageChannel();
        signal.addEventListener("abort", () => channel.port1.close());
        channel.port1.onmessage = ({data}) => {
          if (signal.aborted) return;
          if (data?.version !== offlineVersion) return fail();
          if (data.state === "saving") setOfflineState("saving");
          else if (["ready", "missing", "failed"].includes(data.state)) finish(data.state);
          else fail();
        };
        channel.port1.onmessageerror = fail;
        try {
          worker.postMessage({type:"flash-field-offline", online}, [channel.port2]);
        } catch { fail(); }
      }
      if (online && (register || !service.controller)) {
        service.register("./sw.js", {updateViaCache:"none"}).then(registration => {
          inspect(registration.installing || registration.waiting || registration.active);
        }).catch(() => service.controller ? inspect(service.controller) : fail());
      } else {
        inspect(service.controller);
      }
    }

    const resume = () => {
      if (!document.hidden && $("rangeView").hidden) check(offlineState === "failed");
    };
    $("offlineRetry").addEventListener("click", () => check(true));
    service.addEventListener("controllerchange", () => check(false, true));
    window.addEventListener("online", () => check(true, true));
    window.addEventListener("offline", () => check(false, true));
    window.addEventListener("focus", resume);
    window.addEventListener("pageshow", event => { if (event.persisted) resume(); });
    document.addEventListener("visibilitychange", resume);
    // Check for eviction without polling the network or disturbing live measurement.
    setInterval(() => { if (offlineState === "ready") resume(); }, 60000);
    check(true);
  }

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
    if (!hint.hidden) renderInstallHelp();
  };
  function renderInstallHelp() {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
    hint.textContent=ios ? inEnglish("Safari 공유 메뉴에서 ‘홈 화면에 추가’를 선택하세요.","In Safari, open Share and choose Add to Home Screen.") : inEnglish("Chrome 메뉴에서 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요. 이전 버전이 열려 있다면 새로고침하세요.","In Chrome, open the menu and choose Install app or Add to Home screen. Refresh if an older version is open.");
  }
  monitorOfflineFiles();
})();
