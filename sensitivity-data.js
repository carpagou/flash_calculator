/* Box speeds and manufacturer-rated exposure indices. A name identifies each value. */
const FILM_SPEEDS = {
  0.8:"FPP Super Positive", 1.6:"FPP Low ISO Color", 3:"FPP MZ3", 6:"KONO! Donau 6",
  8:"Lomography Fantôme Kino", 10:"Kodachrome Daylight (ASA)", 12:"Film Washi A", 13:"Lomography Babylon Kino", 16:"Kodachrome Type A (ASA)",
  20:"ADOX CMS 20 II", 25:"Rollei RPX 25", 32:"Kodak Panatomic-X",
  40:"Kodachrome 40 Type A", 50:"Fujichrome Velvia 50", 64:"Kodachrome 64",
  80:"Rollei Retro 80S", 100:"Kodak Ektar 100", 125:"Ilford FP4 Plus", 160:"Kodak Portra 160",
  200:"Kodak Gold 200", 250:"Kodak Vision3 250D", 320:"Kodak Tri-X 320",
  400:"Ilford HP5 Plus", 500:"Kodak Vision3 500T", 640:"Kodak Ektachrome 640T",
  800:"Kodak Portra 800", 1000:"Kodak Ektar 1000", 1600:"Fujicolor Natura 1600",
  3000:"Fujifilm FP-3000B", 3200:"Ilford Delta 3200 (EI)", 20000:"Polaroid Type 612 (ASA)"
};
const ISO_THIRDS = [32,40,50,64,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800,16000,20000,25600,32000,40000,51200,64000,80000,102400];
const ISO_WHOLE = [100,200,400,800,1600,3200,6400,12800,25600,51200,102400];
const DIGITAL_SPEEDS = new Map();
function digitalProfiles(ids, min, max, extra = [], steps = ISO_THIRDS) {
  const values = [...new Set([...steps.filter(n => n >= min && n <= max), ...extra])].sort((a,b) => a-b);
  for (const id of ids.split(" ")) DIGITAL_SPEEDS.set(id,{values, min, max});
}
// Extended settings are explicit because the intervals above the native range vary by camera.
digitalProfiles("nikon-d5",100,102400,[50,64,80,128000,160000,204800,409600,819200,1640000,3280000]);
digitalProfiles("nikon-d750",100,12800,[50,64,80,16000,20000,25600,51200]);
digitalProfiles("nikon-d850",64,25600,[32,40,50,32000,40000,51200,102400]);
digitalProfiles("nikon-z6ii",100,51200,[50,64,80,64000,80000,102400,204800]);
digitalProfiles("nikon-z50",100,51200,[102400,204800]);
digitalProfiles("nikon-d7500",100,51200,[50,64,80,64000,80000,102400,204800,409600,819200,1640000]);
digitalProfiles("canon-5d-mark-iv",100,32000,[50,51200,102400]);
digitalProfiles("canon-eos1dx",100,51200,[50,102400,204800]);
digitalProfiles("canon-eos-r",100,40000,[50,51200,102400]);
digitalProfiles("canon-eos-r6",100,102400,[50,204800]);
digitalProfiles("canon-eos-r100",100,12800,[25600]);
digitalProfiles("canon-eos-750d canon-eos-650d",100,12800,[25600],ISO_WHOLE);
digitalProfiles("canon-eos-80d",100,16000,[25600]);
digitalProfiles("sony-a7iii",100,51200,[50,64,80,64000,80000,102400,128000,160000,204800]);
digitalProfiles("sony-zv1",100,12800,[64,80]);
digitalProfiles("nikon-1-j5",160,12800,[160],ISO_WHOLE);
digitalProfiles("fujifilm-xt5",125,12800,[64,80,100,25600,51200]);
digitalProfiles("fujifilm-x100v",160,12800,[80,100,125,25600,51200]);
digitalProfiles("fujifilm-x100f",200,12800,[100,25600,51200]);
digitalProfiles("pentax-q",125,6400);
digitalProfiles("pentax-q10",100,6400);
digitalProfiles("pentax-q7",100,12800);
digitalProfiles("pentax-kx-digital",200,6400,[100,125,160,8000,10000,12800]);
digitalProfiles("ricoh-gr ricoh-gr-ii",100,25600);
digitalProfiles("ricoh-gr-iii",100,102400);
digitalProfiles("olympus-e300",100,400,[800,1600],ISO_WHOLE);
digitalProfiles("olympus-e400 olympus-e420 olympus-e510",100,1600,[],ISO_WHOLE);
digitalProfiles("olympus-e500",100,400,[500,640,800,1000,1250,1600]);
digitalProfiles("olympus-e3 olympus-e30 olympus-e620 samsung-nx11",100,3200);
const DIGITAL_REFERENCE = [...new Set([...DIGITAL_SPEEDS.values()].flatMap(p=>p.values))].sort((a,b)=>a-b);
CAMERA_CATALOG.push({id:"nikon-d5",maker:"Nikon",model:"D5",medium:"digital",category:"SLR",aliases:["니콘 D5"],lens:{type:"interchangeable"},sync:{type:"speed",denominator:250},source:{label:"Nikon D5 specifications",url:"https://www.nikonusa.com/p/d5/1558/overview"},status:"verified"});
