
// =============================================================================
// KALORIEN-, PROTEIN-, BALLASTSTOFF- & EA-RECHNER (Evidenz-Leitfaden 2026)
// =============================================================================
const NUTR_GOALS={
  cut_fast:{n:'Abnehmen · Zügig (−20 %, max. −500 bis −650 kcal)',short:'Zügig abnehmen',deltaPct:-0.20,deltaCap:-650,deltaMin:-500,pBw:[2.1,2.7,2.3],pFfm:[2.5,3.1,2.7],fat:0.7,pace:[-1.0,-0.7],paceTxt:'−0,7 bis −1,0 % KG/Wo. (schlank max. −0,7 %)',fibMode:'cut',note:'Hohe Ballaststoffdichte (≥14,6 g/1.000 kcal) & 7–8 h Schlaf schützen vor Hunger und Muskelverlust.'},
  cut_mod:{n:'Abnehmen · Evidenz-Standard (−15 %, ≤500 kcal)',short:'Abnehmen (Cut)',deltaPct:-0.15,deltaCap:-500,deltaMin:-350,pBw:[2.0,2.5,2.2],pFfm:[2.3,2.9,2.5],fat:0.75,pace:[-0.8,-0.5],paceTxt:'−0,5 bis −0,8 % KG/Wo. (Garthe 2011: optimal ~0,7 %)',fibMode:'cut',note:'Defizit ≤500 kcal/Tag schützt fettfreie Masse und Kraft optimal (Murphy & Koehler 2022).'},
  cut_mild:{n:'Sanft abnehmen (−10 %, ca. −300 kcal)',short:'Sanft abnehmen',deltaPct:-0.10,deltaCap:-350,deltaMin:-250,pBw:[1.9,2.3,2.1],pFfm:[2.2,2.7,2.4],fat:0.8,pace:[-0.55,-0.3],paceTxt:'−0,3 bis −0,55 % KG/Wo.',fibMode:'cut',note:'Ideal für bereits schlanke Kraftsportler oder hohe Trainingsvolumina mit minimalem Kraftverlust.'},
  recomp:{n:'Body Recomposition / Gewicht halten (−5 % bis ±0 %)',short:'Body Recomposition',delta:0,pBw:[1.8,2.4,2.0],pFfm:[2.1,2.6,2.3],fat:0.85,pace:[-0.4,0.1],paceTxt:'−0,4 bis 0 % KG/Wo. (Kraft & Taillenumfang messen)',fibMode:'recomp',note:'Gleichzeitiger Fettabbau & Muskelaufbau — besonders wirksam bei Einsteigern, Wiedereinsteigern oder höherem KFA.'},
  bulk_lean:{n:'Lean Bulk · Fortgeschritten (+7,5 %, ca. +150–300 kcal)',short:'Lean Bulk',deltaPct:0.075,deltaCap:320,deltaMin:150,pBw:[1.6,2.2,1.8],pFfm:[1.9,2.4,2.1],fat:0.9,pace:[0.2,0.35],paceTxt:'+0,25 % KG/Wo. (~0,8 kg/Monat bei 80 kg)',fibMode:'bulk',note:'Kontrollierter Überschuss minimiert Fettansatz (Helms 2023). Bei Völlegefühl nicht noch mehr Ballaststoffe essen.'},
  bulk_std:{n:'Muskelaufbau · Einsteiger/Hardgainer (+12,5 %, ca. +300–450 kcal)',short:'Muskelaufbau',deltaPct:0.125,deltaCap:480,deltaMin:300,pBw:[1.6,2.2,1.8],pFfm:[1.9,2.4,2.1],fat:0.95,pace:[0.3,0.5],paceTxt:'+0,25 bis +0,5 % KG/Wo. (Einsteiger/Aufbau)',fibMode:'bulk',note:'Größerer Aufbau-Korridor für hohes Wachstumspotenzial; bei schnellerer Zunahme um 150–250 kcal drosseln.'}
};
const NUTR_ACTS=[
  [1.2,'1,20 · Ausschließlich sitzend / kaum Bewegung (DGE)'],
  [1.375,'1,38 · Büro/Sitzend + leichte Bewegung (1–2× Sport)'],
  [1.55,'1,55 · Büro + 3–5× Krafttraining/Wo. (konservativer Start ★)'],
  [1.725,'1,73 · Sitzend/gehend + 4–5× Training (DGE ~1,7–1,8)'],
  [1.9,'1,90 · Überwiegend gehend/stehend + Training (DGE ~1,9–2,0)'],
  [2.1,'2,10 · Körperlich sehr aktive Arbeit + Training (DGE 2,1–2,2)']
];
const NUTR_SPREADS={
  mild:{n:'Sanft (~12 % Differenz)',pct:0.12,fatShift:0.94},
  std:{n:'Standard (~20 % Differenz)',pct:0.20,fatShift:0.88},
  high:{n:'Deutlich (~28 % Differenz)',pct:0.28,fatShift:0.82}
};
const NUTR_DIETS={
  omni:{n:'Mischkost (Omnivor)',mult:1.0,minMeal:25,tip:''},
  veg:{n:'Vegetarisch (+8 % Protein-Puffer)',mult:1.08,minMeal:30,tip:'Milchprodukte (Magerquark/Skyr), Eier & Soja decken Leucin zuverlässig. Eisen, B12 & Kreatin (3–5 g/Tag) im Blick behalten.'},
  vegan:{n:'Vegan (+15 % Protein-Puffer)',mult:1.15,minMeal:35,tip:'Pflanzliches Protein +10–20 % ansetzen & 30–45 g/Mahlzeit für die Leucin-Schwelle (Soja/Tofu/Tempeh + Erbse-Reis 70:30). Vitamin B12 zwingend supplementieren; Calcium, Eisen, Zink (Phytat) & Kreatin (3–5 g) beachten.'}
};
const NUTR_RMR_MODES={
  auto:'Automatik (nach Körpertyp & KFA ★)',
  cunningham:'Cunningham (1980 · FFM · Athleten)',
  tenhaaf_ffm:'Ten Haaf (2014 · FFM · Athleten)',
  tenhaaf:'Ten Haaf (2014 · Gewicht · 18–35 J.)',
  katch:'Katch-McArdle (FFM · konservativ)',
  mifflin:'Mifflin-St Jeor (1990 · Standard)'
};

// Ohne Einwilligung bleiben Körperangaben nur im Arbeitsspeicher (M15)
let nutrTmp={};
function setNutr(k,v){if(S.nw.healthConsent)S.nutr[k]=v;else nutrTmp[k]=v}
function grantConsent(){
  S.nw.healthConsent=true;S.nw.consentTs=Date.now();
  if(okH(nutrTmp.h))S.h=+nutrTmp.h;
  S.nutr=cleanNutr({...S.nutr,...nutrTmp});nutrTmp={};
}
function nutrOutHtml(res){
  const hint=!S.nw.healthConsent&&Object.keys(nutrTmp).length?'<div class="nw-safe" style="margin-top:8px">Deine Angaben werden nur berechnet und nicht gespeichert.<div class="r"><button type="button" class="b s" data-a="nutrConsent">Einwilligen und speichern</button></div></div>':'';
  return hint+nutrResultHtml(res);
}
function nutrEffective(){
  const u={...(S.nutr||NUTR_DEF()),...(S.nw.healthConsent?{}:nutrTmp)};
  const latestBw=bwAt(today());
  const h=(+u.h>=120&&+u.h<=230)?+u.h:((+S.h>=120&&+S.h<=230)?+S.h:0);
  const kg=(+u.kg>=30&&+u.kg<=250)?+u.kg:(latestBw>0?latestBw:0);
  const planDays=(typeof nwGetActivePlan==='function'&&nwGetActivePlan()&&nwGetActivePlan().days)?nwGetActivePlan().days.length:(S.nw&&S.nw.days)||4;
  const effTrainDays=(+u.trainDays>=2&&+u.trainDays<=6)?+u.trainDays:Math.max(2,Math.min(6,planDays));
  return {...u,h,kg,effTrainDays,planDays:Math.max(2,Math.min(6,planDays))};
}

function calcNutrition(raw){
  const u=raw||nutrEffective();
  let G=NUTR_GOALS[u.goal]||NUTR_GOALS.cut_mod;
  const dietCfg=NUTR_DIETS[u.diet]||NUTR_DIETS.omni;
  const h=+u.h||0,kg=+u.kg||0,age=Math.max(14,Math.min(95,+u.age||25));
  if(h<120||kg<30)return {ready:false,u,G,dietCfg};

  const bmi=kg/((h/100)**2);
  // Kein Kaloriendefizit für Minderjährige und bei Untergewicht (M13)
  const lock=age<18?'minor':(bmi<18.5&&((G.deltaPct||0)<0||G.delta===0||(+u.calAdj||0)<0)?'under':'');
  if(lock)G={...NUTR_GOALS.recomp,n:'Gewicht halten',short:'Gewicht halten',pace:[0,0],paceTxt:'Gewicht halten',note:''};
  const hasBf=(u.bf!==''&&u.bf!=null&&isFinite(+u.bf)&&+u.bf>=4&&+u.bf<=60);
  const ffmExact=hasBf?+(kg*(1-(+u.bf)/100)).toFixed(1):0;
  // Boer FFM estimate only for EA orientation when KFA is omitted
  const boerM=0.407*kg+0.267*h-19.2,boerW=0.252*kg+0.473*h-48.3;
  const boerRaw=u.sex==='m'?boerM:(u.sex==='w'?boerW:(boerM+boerW)/2);
  const ffmEst=+Math.max(kg*0.52,Math.min(kg*0.90,boerRaw)).toFixed(1);
  const ffmForEa=hasBf?ffmExact:ffmEst;

  // All 5 RMR Equations from the Guide
  const sexOff=u.sex==='m'?5:(u.sex==='w'?-161:-78);
  const sexBin=u.sex==='m'?1:(u.sex==='w'?0:0.5);
  const rmrs={
    mifflin:Math.round(10*kg+6.25*h-5*age+sexOff),
    tenhaaf:Math.round(11.936*kg+587.728*(h/100)-8.129*age+191.027*sexBin+29.279),
    katch:hasBf?Math.round(370+21.6*ffmExact):0,
    cunningham:hasBf?Math.round(500+22*ffmExact):0,
    tenhaaf_ffm:hasBf?Math.round(484.264+22.771*ffmExact):0
  };

  // Smart Auto-Selection per Guide Rules
  const isHighBf=hasBf?(u.sex==='w'?+u.bf>32:+u.bf>25):(bmi>=27);
  const isAthlete=!isHighBf&&((S.nw&&S.nw.exp==='erfahren')||(hasBf&&(u.sex==='w'?+u.bf<=26:+u.bf<=18)));
  let autoKey='mifflin',autoWhy='Standardformel ohne KFA (Mifflin-St Jeor)';
  if(isAthlete){
    if(hasBf){autoKey='tenhaaf_ffm';autoWhy='Schlanke/trainierte Kraftsportler mit KFA (Ten Haaf war bei Sportlern am genauesten, O’Neill 2023)'}
    else if(age>=18&&age<=35){autoKey='tenhaaf';autoWhy='Trainierte 18–35 J. ohne KFA (80,2 % Trefferquote ±10 %)'}
    else{autoKey='mifflin';autoWhy='Ohne KFA ab >35 Jahren konservativ über Mifflin-St Jeor'}
  }else{
    if(hasBf){autoKey='katch';autoWhy='Konservative FFM-Formel bei höherem KFA / Einstieg'}
    else{autoKey='mifflin';autoWhy='Verlässlicher Standard bei Einstieg / höherem KFA ohne KFA-Wert'}
  }
  let usedKey=(u.rmrMode&&u.rmrMode!=='auto')?u.rmrMode:autoKey;
  if((usedKey==='cunningham'||usedKey==='tenhaaf_ffm'||usedKey==='katch')&&!hasBf)usedKey=autoKey;
  const bmr=rmrs[usedKey]||rmrs.mifflin;
  const formulaNames={cunningham:'Cunningham (1980)',tenhaaf_ffm:'Ten Haaf FFM (2014)',tenhaaf:'Ten Haaf (2014)',katch:'Katch-McArdle',mifflin:'Mifflin-St Jeor'};
  const formula=formulaNames[usedKey]||'Mifflin-St Jeor';

  const act=+u.act||1.55;
  const calAdj=lock==='minor'?0:lock?Math.max(0,+u.calAdj||0):+u.calAdj||0;
  const tdeeRaw=Math.round(bmr*act);
  const tdee=Math.max(1200,tdeeRaw+calAdj);
  let delta=G.delta!=null?G.delta:Math.round(tdee*G.deltaPct);
  if(G.deltaPct!=null){
    if(G.deltaPct<0)delta=Math.max(G.deltaCap,Math.min(G.deltaMin,delta));
    else delta=Math.min(G.deltaCap,Math.max(G.deltaMin,delta));
  }
  let targetKcal=Math.round((tdee+delta)/10)*10;

  const minSafe=u.sex==='w'?1200:1500;
  const warnings=[];
  if(lock==='minor')warnings.push('Diese Formeln sind für Erwachsene gemacht. Unter 18 Jahren zeigt die App deshalb nur eine grobe Orientierung zum Gewichthalten und kein Abnehm- oder Aufbauziel. Gute Ansprechpartner sind deine Kinder- oder Hausarztpraxis oder eine Ernährungsfachkraft.');
  if(lock==='under')warnings.push(`Dein BMI liegt bei ${bmi.toFixed(1).replace('.',',')} und damit im Bereich Untergewicht (unter 18,5). Die App rechnet deshalb kein Kaloriendefizit. Sprich am besten mit deiner Hausarztpraxis darüber, was für dich passt.`);
  if(targetKcal<minSafe){
    warnings.push(`Untergrenze erreicht: Unter ${minSafe} kcal/Tag steigt das Risiko für Nährstoffmangel & Muskelabbau — Wert wurde zur Orientierung auf ${minSafe} kcal angehoben.`);
    targetKcal=minSafe;
    delta=targetKcal-tdee;
  }

  // Protein Reference Weight (prevents overweight/obesity trap from BMI > 25–27)
  let refW=kg,refLabel=`Körpergewicht (${String(kg).replace('.',',')} kg)`,pRange=G.pBw,clinHint='';
  if(hasBf){
    refW=ffmExact;refLabel=`fettfreie Masse (${String(ffmExact).replace('.',',')} kg FFM)`;pRange=G.pFfm;
  }else if(bmi>=27||(bmi>25&&S.nw&&S.nw.exp==='einsteiger')){
    refW=Math.max(50,Math.round(25*((h/100)**2)));
    refLabel=`Normalgewicht bei BMI 25 (${refW} kg statt ${kg} kg · BMI ${bmi.toFixed(1)})`;
    pRange=G.pBw;
    if(bmi>=30)clinHint=`Klinische Untergrenze bei BMI ≥30: ${Math.round(kg*1.2)}–${Math.round(kg*1.6)} g/Tag (1,2–1,6 g/kg Ist-Gewicht).`;
  }

  const baseAutoF=+(pRange[2]*dietCfg.mult).toFixed(2);
  const pFactor=u.protG>0?+u.protG:+Math.min(hasBf?3.2:2.8,baseAutoF).toFixed(1);
  const protMin=Math.round(refW*pRange[0]*(u.diet==='vegan'?1.10:1.0));
  const protMax=Math.round(refW*pRange[1]*(u.diet==='vegan'?1.10:1.0));
  const protG=Math.round(refW*pFactor);
  const protKcal=protG*4;
  // Rund 1,6 g/kg reichen im Mittel für Muskelaufbau (Morton 2018), bei hohem BMI auf Normalgewicht bezogen
  const protEnough=Math.round((bmi>=27?25*((h/100)**2):kg)*1.6);

  // Fat: 20–30 En% corridor, minimum 0.6 g/kg (hormonal floor, Whittaker & Wu 2021)
  let fatG=Math.max(40,Math.round(refW*G.fat));
  const fatMinG=Math.max(35,Math.round((targetKcal*0.20)/9));
  const fatMaxG=Math.round((targetKcal*0.32)/9);
  if(fatG<fatMinG)fatG=fatMinG;
  if(fatG>fatMaxG)fatG=fatMaxG;
  const fatKcal=fatG*9;

  const carbKcal=Math.max(0,targetKcal-protKcal-fatKcal);
  const carbG=Math.round(carbKcal/4);
  const totMacroKcal=Math.max(1,protKcal+fatKcal+carbKcal);
  const protPct=Math.round((protKcal/totMacroKcal)*100);
  const fatPct=Math.round((fatKcal/totMacroKcal)*100);
  const carbPct=Math.max(0,100-protPct-fatPct);

  // Evidence-based Macro Guardrails from Guide
  if(protG/kg>3.4){
    warnings.push(`Sehr viel Protein (${(protG/kg).toFixed(1).replace('.',',')} g/kg): Über 3,4 g/kg am Tag kann bei Männern das Testosteron sinken (Whittaker 2022, wenige kleine Studien). Ein Zusatznutzen für den Muskelaufbau ist so weit oben nicht belegt.`);
  }
  if(fatG/refW<0.6){
    warnings.push(`Fett-Minimum unterschritten (${(fatG/refW).toFixed(2).replace('.',',')} g/kg < 0,6 g/kg): Mindestens 20 En% (~0,6–0,8 g/kg) schützen Hormonhaushalt und fettlösliche Vitamine.`);
  }

  // Energy Availability (EA = (kcal - net EEE) / FFM) — IOC REDs Consensus 2023
  const nT=u.effTrainDays||4,nR=7-nT;
  const strengthSessNet=Math.round(kg*3.8); // Compendium 2024: ~3.5–4.5 MET net (~175–350 kcal/h)
  const runWeekNet=Math.round(((S.nw&&S.nw.hybridKm)||0)*kg*0.85);
  const eeeDay=Math.round((nT*strengthSessNet+runWeekNet)/7);
  const ea=+((targetKcal-eeeDay)/Math.max(25,ffmForEa)).toFixed(1);
  const eaCrit=u.sex==='m'?25:30;
  const eaStatus=ea<eaCrit?'crit':(ea<30?'warn':(ea<45?'diet':'ok'));
  if(ea<eaCrit){
    warnings.push(`Deine verfügbare Energie ist rechnerisch niedrig: ${String(ea).replace('.',',')} kcal/kg FFM/Tag (Orientierungswert ${eaCrit}${!hasBf?', FFM geschätzt':''}). Das ist eine grobe Schätzung und keine Diagnose, eine feste Grenze gibt es nicht (IOC 2023). Ein kleineres Defizit ist sinnvoll. Bist du oft müde, krank oder verletzt${u.sex==='m'?'':' oder bleibt deine Periode aus'}, lass das bitte ärztlich abklären.`);
  }else if(ea<33&&(carbG/kg)<3.0){
    warnings.push(`Niedrige EA (${String(ea).replace('.',',')} kcal/kg FFM) kombiniert mit <3 g/kg Kohlenhydraten (${(carbG/kg).toFixed(1).replace('.',',')} g/kg) ist auf Dauer eher knapp. Iss etwas mehr, vor allem Kohlenhydrate rund ums Training.`);
  }

  // Fiber Target (DGE >=30 g; Cut high density >=14.6 g/1000 kcal; Bulk capped 30-45 g)
  let fibTarget=30,fibMin=30,fibMax=45,fibTip='';
  if(G.fibMode==='cut'){
    fibTarget=Math.max(30,Math.min(45,Math.round((targetKcal/1000)*15.5)));
    fibMin=30;fibMax=45;
    fibTip='Hohe Ballaststoffdichte (≥14,6 g/1.000 kcal) für maximale Sättigung (Kartoffeln, Hülsenfrüchte, Beeren, Gemüse).';
  }else if(G.fibMode==='recomp'){
    fibTarget=Math.max(30,Math.min(42,Math.round((targetKcal/1000)*14.8)));
    fibMin=30;fibMax=45;
    fibTip='Mind. 30 g/Tag (~14–16 g/1.000 kcal) für Sättigung & Darmgesundheit.';
  }else{
    fibTarget=Math.max(30,Math.min(40,Math.round((targetKcal/1000)*11.5)));
    fibMin=30;fibMax=45;
    fibTip='Mindestens 30 g am Tag. Mehr ist in Ordnung, wenn du es verträgst. Bei Völlegefühl oder Blähungen lieber auf leicht Verdauliches ausweichen (Reis, Pasta, Trockenobst).';
  }
  const fibDensity=+(fibTarget/(targetKcal/1000)).toFixed(1);

  // Fluid & AIS-A Supplement Doses
  const waterMin=+(kg*0.030).toFixed(1),waterMax=+(kg*0.035).toFixed(1);
  const preWaterMin=Math.round(kg*5/50)*50,preWaterMax=Math.round(kg*10/50)*50;
  const caffMax=Math.min(200,Math.floor(kg*3/10)*10); // EFSA 2015: bis 200 mg (3 mg/kg) auf einmal, 400 mg pro Tag

  // Age >= 60 Anabolic Resistance & Meal Protein Distribution
  const meals=[3,4,5].includes(+u.meals)?+u.meals:4;
  const seniorMinMeal=age>=60?Math.max(35,Math.round(refW*0.40)):0;
  const mealProt=Math.round(protG/meals);
  const mealKcal=Math.round(targetKcal/meals);

  // Weekly % Tempo Range in kg/week
  const paceKgLo=+((kg*G.pace[0])/100).toFixed(2);
  const paceKgHi=+((kg*G.pace[1])/100).toFixed(2);

  // Carb Cycling (exact weekly average!)
  const spCfg=NUTR_SPREADS[u.cycleSpread]||NUTR_SPREADS.std;
  let cycle=null;
  if(u.cycle&&!lock&&nT>=1&&nR>=1){
    const rawDiff=Math.round((targetKcal*spCfg.pct)/10)*10;
    const minRestFloor=Math.max(minSafe,protKcal+fatMinG*9+160);
    let rKcal=Math.round((targetKcal-(nT/7)*rawDiff)/10)*10;
    let clamped=false;
    if(rKcal<minRestFloor&&targetKcal>minRestFloor){rKcal=Math.ceil(minRestFloor/10)*10;clamped=true}
    else if(targetKcal<=minRestFloor){rKcal=targetKcal;clamped=true}
    const tKcal=Math.round(((7*targetKcal-nR*rKcal)/nT)/10)*10;
    let tFat=Math.max(Math.max(35,Math.round(fatMinG*0.85)),Math.round(fatG*spCfg.fatShift));
    let rFat=Math.round((7*fatG-nT*tFat)/nR);
    const maxRFat=Math.max(35,Math.floor((rKcal-protKcal-160)/9));
    if(rFat>maxRFat){rFat=maxRFat;tFat=Math.max(35,Math.round((7*fatG-nR*rFat)/nT))}
    const tCarb=Math.max(0,Math.round((tKcal-protKcal-tFat*9)/4));
    const rCarb=Math.max(0,Math.round((rKcal-protKcal-rFat*9)/4));
    const avgKcal=Math.round((nT*tKcal+nR*rKcal)/7);
    const avgCarb=Math.round((nT*tCarb+nR*rCarb)/7);
    const avgFat=Math.round((nT*tFat+nR*rFat)/7);
    cycle={
      nT,nR,clamped,
      t:{kcal:tKcal,diff:tKcal-targetKcal,p:protG,c:tCarb,cDiff:tCarb-carbG,f:tFat,mealKcal:Math.round(tKcal/meals),mealCarb:Math.round(tCarb/meals)},
      r:{kcal:rKcal,diff:rKcal-targetKcal,p:protG,c:rCarb,cDiff:rCarb-carbG,f:rFat,mealKcal:Math.round(rKcal/meals),mealCarb:Math.round(rCarb/meals)},
      avg:{kcal:avgKcal,p:protG,c:avgCarb,f:avgFat}
    };
  }

  return {
    ready:true,lock,u,G,dietCfg,h,kg,age,bmi,hasBf,ffmExact,ffmForEa,rmrs,usedKey,autoKey,autoWhy,formula,
    bmr,tdeeRaw,tdee,calAdj,delta,targetKcal,
    refW,refLabel,clinHint,pFactor,protMin,protMax,protG,protKcal,protEnough,fatG,fatKcal,carbG,carbKcal,
    protPct,fatPct,carbPct,meals,mealProt,mealKcal,seniorMinMeal,
    eeeDay,strengthSessNet,ea,eaCrit,eaStatus,
    fibTarget,fibMin,fibMax,fibDensity,fibTip,
    waterMin,waterMax,preWaterMin,preWaterMax,caffMax,
    paceKgLo,paceKgHi,warnings,cycle
  };
}

// Empirical 14-21 Day Median Calibration over S.body
function nutrCalibration(res){
  const list=[...(S.body||[])].filter(b=>b&&b.date&&isFinite(+b.kg)).sort((a,b)=>a.date.localeCompare(b.date));
  const now=new Date();now.setHours(0,0,0,0);
  const inWin=(dLo,dHi)=>list.filter(b=>{
    const diff=Math.round((now-new Date(b.date+'T00:00:00'))/864e5);
    return diff>=dLo&&diff<=dHi;
  }).map(b=>+b.kg);
  const med=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y),m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2};
  const w0=inWin(0,6),w1=inWin(7,13),w2=inWin(14,20);
  const m0=med(w0),m1=med(w1),m2=med(w2);
  const baseMed=w2.length>=2?m2:(w1.length>=2?m1:0);
  const weeksSpan=w2.length>=2?2:(w1.length>=2?1:0);
  if(w0.length<2||!baseMed){
    return {ready:false,cnt0:w0.length,cnt1:w1.length,cnt2:w2.length,m0};
  }
  const wkKg=+((m0-baseMed)/weeksSpan).toFixed(2);
  const wkPct=+((wkKg/baseMed)*100).toFixed(2);
  const [lo,hi]=res.G.pace;
  let recAdj=0,status='ok',msg=`Dein 7-Tage-Median liegt bei ${String(wkKg>0?'+':'')}${String(wkKg).replace('.',',')} kg/Wo. (${wkPct>0?'+':''}${String(wkPct).replace('.',',')} %) — genau im Zielkorridor (${res.G.paceTxt}).`;
  if(wkPct<lo-0.15){
    recAdj=wkPct<lo-0.45?250:150;status='adj';
    msg=`Dein Wochentrend (${wkPct>0?'+':''}${String(wkPct).replace('.',',')} %/Wo.) fällt stärker / steigt langsamer als geplant → Empfehlung: <b>+${recAdj} kcal/Tag</b> nachjustieren.`;
  }else if(wkPct>hi+0.15){
    recAdj=wkPct>hi+0.45?-250:-150;status='adj';
    msg=`Dein Wochentrend (${wkPct>0?'+':''}${String(wkPct).replace('.',',')} %/Wo.) liegt über dem Zielkorridor → Empfehlung: <b>${recAdj} kcal/Tag</b> über KH/Fett nachjustieren (Protein konstant halten).`;
  }
  const nextTs=(+S.nutr.calTs||0)+14*864e5;
  if(res.lock){recAdj=0;status='ok';msg='Dein Gewichtsverlauf dient hier nur zur Orientierung.'}
  else if(recAdj&&S.nutr.calTs&&Date.now()<nextTs){recAdj=0;status='wait';msg=`Zuletzt angepasst am ${new Date(+S.nutr.calTs).toLocaleDateString('de-DE')}. Dein Körper braucht etwas Zeit, die nächste Prüfung ist ab ${new Date(nextTs).toLocaleDateString('de-DE')} möglich.`}
  return {ready:true,cnt0:w0.length,weeksSpan,m0:+m0.toFixed(1),baseMed:+baseMed.toFixed(1),wkKg,wkPct,recAdj,status,msg};
}

function nutrTodayIsTrain(){
  if(cockpitDay==='train')return true;
  if(cockpitDay==='rest')return false;
  if(S2)return true;
  const td=today();
  return S.log.some(e=>e.date===td);
}

function nutrResultHtml(res){
  if(!res.ready){
    return `<div class="nw-safe" style="margin-top:8px">Gib oben einfach <b>Größe (cm)</b> und <b>Gewicht (kg)</b> ein — die App berechnet sofort deinen Kalorien-, Protein-, Ballaststoff- und Flüssigkeitsbedarf.</div>`;
  }
  const fde=n=>String(n).replace('.',',');
  const dTxt=res.delta===0?'Erhaltungskalorien':`${res.delta>0?'+':''}${res.delta} kcal zum Gesamtumsatz`;
  const eaCls=(res.eaStatus==='crit'||res.eaStatus==='warn')?'warn':'ok';
  const eaBadge=res.eaStatus==='crit'?'<span class="st-dot warn"></span>Energie eher knapp':(res.eaStatus==='warn'?'<span class="st-dot warn"></span>Energie etwas knapp':(res.eaStatus==='diet'?'<span class="st-dot ok"></span>Diät-Fenster (30–45)':'<span class="st-dot ok"></span>Optimal (≥45)'));

  const rmrRows=[
    ['Cunningham (1980 · FFM)',res.rmrs.cunningham,'Athleten mit KFA (im Mittel passend)',res.usedKey==='cunningham'],
    ['Ten Haaf FFM (2014)',res.rmrs.tenhaaf_ffm,'Sportler mit KFA (Automatik)',res.usedKey==='tenhaaf_ffm'],
    ['Ten Haaf Gewicht (2014)',res.rmrs.tenhaaf,'Sportler 18–35 J. (80,2 % Treffer ±10 %)',res.usedKey==='tenhaaf'],
    ['Katch-McArdle (FFM)',res.rmrs.katch,'Konservativ bei höherem KFA / Einstieg',res.usedKey==='katch'],
    ['Mifflin-St Jeor (1990)',res.rmrs.mifflin,'Standardformel ohne KFA',res.usedKey==='mifflin']
  ].filter(r=>r[1]>0).map(r=>`<tr${r[3]?' style="font-weight:700;background:var(--accent-bg,#E6EEFB)"':''}><td>${r[0]}${r[3]?' ★':''}</td><td><b>${r[1]} kcal</b></td><td class="m" style="font-size:11.5px">${r[2]}</td></tr>`).join('');

  const cal=nutrCalibration(res);
  const calHtml=cal.ready
    ?`<div class="cal-box">
        <div class="r sp" style="margin:0"><b>Empirische Kalibrierung (${cal.weeksSpan} Wo. · 7-Tage-Median)</b>${res.calAdj?`<button class="b s" style="min-height:24px;padding:1px 7px;font-size:11px" data-a="nutrCalReset">Reset (${res.calAdj>0?'+':''}${res.calAdj})</button>`:''}</div>
        <div class="m" style="margin-top:3px;font-size:12px">Median vorher: <b>${fde(cal.baseMed)} kg</b> → aktuell (${cal.cnt0} Wiegungen): <b>${fde(cal.m0)} kg</b></div>
        <div style="margin-top:4px">${cal.msg}</div>
        ${cal.recAdj?`<div class="r" style="margin-top:6px"><button class="b s p" data-a="nutrCalApply" data-i="${cal.recAdj}">${cal.recAdj>0?'+':''}${cal.recAdj} kcal anwenden</button></div>`:''}
      </div>`
    :`<div class="cal-box">
        <div class="r sp" style="margin:0"><b>14–21-Tage-Kalibrierung (7-Tage-Median)</b>${res.calAdj?`<button class="b s" style="min-height:24px;padding:1px 7px;font-size:11px" data-a="nutrCalReset">Reset (${res.calAdj>0?'+':''}${res.calAdj})</button>`:`<span class="tag" style="margin:0">${cal.cnt0}/4 Wiegungen diese Wo.</span>`}</div>
        <div class="m" style="margin-top:3px;font-size:12px">Formeln streuen um ±10 % (Smartwatches oft ±15–25 %). Wiege dich 4–5×/Wo. morgens nüchtern im Tab <b>Körper</b> — ab 2 Wochen vergleicht die App automatisch deine 7-Tage-Mediane und schlägt ±150–250 kcal vor.</div>
      </div>`;

  const cycHtml=res.cycle?`
    <div class="cyc-grid">
      <div class="cyc-card tr">
        <div class="cyc-hd"><span>Trainingstag</span><span class="nw-pill" style="margin:0">${res.cycle.nT}× / Wo.</span></div>
        <div class="cyc-kcal">${res.cycle.t.kcal.toLocaleString('de-DE')} kcal</div>
        <div class="m" style="font-size:11.5px">${res.cycle.t.diff>=0?'+':''}${res.cycle.t.diff} kcal zum Ø · Glykogen-Fokus</div>
        <div class="cyc-m"><span>Protein</span><b style="color:#1E78FF">${res.cycle.t.p} g</b></div>
        <div class="cyc-m"><span>Kohlenhydrate</span><b style="color:#0EA5A4">${res.cycle.t.c} g (${res.cycle.t.cDiff>=0?'+':''}${res.cycle.t.cDiff} g)</b></div>
        <div class="cyc-m"><span>Fett</span><b style="color:#D97706">${res.cycle.t.f} g</b></div>
        <div class="m" style="font-size:11px;margin-top:4px">Pro Mahlzeit (${res.meals}×): ~${res.cycle.t.mealKcal} kcal · ${res.mealProt} g P · ${res.cycle.t.mealCarb} g KH</div>
      </div>
      <div class="cyc-card re">
        <div class="cyc-hd"><span>Ruhetag</span><span class="tag" style="margin:0">${res.cycle.nR}× / Wo.</span></div>
        <div class="cyc-kcal">${res.cycle.r.kcal.toLocaleString('de-DE')} kcal</div>
        <div class="m" style="font-size:11.5px">${res.cycle.r.diff>=0?'+':''}${res.cycle.r.diff} kcal zum Ø · Sättigungs-Fokus</div>
        <div class="cyc-m"><span>Protein</span><b style="color:#1E78FF">${res.cycle.r.p} g (gleich!)</b></div>
        <div class="cyc-m"><span>Kohlenhydrate</span><b style="color:#0EA5A4">${res.cycle.r.c} g (${res.cycle.r.cDiff>=0?'+':''}${res.cycle.r.cDiff} g)</b></div>
        <div class="cyc-m"><span>Fett</span><b style="color:#D97706">${res.cycle.r.f} g</b></div>
        <div class="m" style="font-size:11px;margin-top:4px">Pro Mahlzeit (${res.meals}×): ~${res.cycle.r.mealKcal} kcal · ${res.mealProt} g P · ${res.cycle.r.mealCarb} g KH</div>
      </div>
    </div>
    <div class="m" style="font-size:12px;margin-top:6px">
      <b>✓ Exakter Wochen-Durchschnitt (${res.cycle.nT}T + ${res.cycle.nR}R):</b> ${res.cycle.avg.kcal.toLocaleString('de-DE')} kcal/Tag · ${res.cycle.avg.p} g P · ${res.cycle.avg.c} g KH · ${res.cycle.avg.f} g Fett${res.cycle.clamped?' · <i>Ruhetag-Untergrenze automatisch geschützt</i>':''}.
    </div>`:'';

  return `<div class="nutr-hero">
    <p class="nutr-say">Für dein Ziel <b>${X(res.G.short)}</b> solltest du im Schnitt täglich ca. <b>${res.targetKcal.toLocaleString('de-DE')} kcal</b> und <b>${res.protG} g Protein</b> <span class="m">(Spanne: ${res.protMin}–${res.protMax} g)</span> aufnehmen${res.cycle?` — aufgeteilt in <b>${res.cycle.t.kcal.toLocaleString('de-DE')} kcal</b> am Trainingstag und <b>${res.cycle.r.kcal.toLocaleString('de-DE')} kcal</b> am Ruhetag`:''}.</p>
    <div class="kpi-grid" style="margin-top:4px">
      <div class="kpi"><div class="v">${res.targetKcal.toLocaleString('de-DE')}</div><div class="k">Ø kcal / Tag</div></div>
      <div class="kpi"><div class="v">${res.protG} g</div><div class="k">Protein (${fde(res.pFactor.toFixed(1))} g/kg)</div></div>
      <div class="kpi"><div class="v">${res.tdee.toLocaleString('de-DE')}</div><div class="k">TDEE${res.calAdj?` (${res.calAdj>0?'+':''}${res.calAdj})`:''}${qBtn('tdee')}</div></div>
    </div>
    <div class="macro-bar" role="img" aria-label="Makronährstoffverteilung">
      <div class="macro-p" style="width:${res.protPct}%" title="Protein ${res.protPct}%"></div>
      <div class="macro-c" style="width:${res.carbPct}%" title="Kohlenhydrate ${res.carbPct}%"></div>
      <div class="macro-f" style="width:${res.fatPct}%" title="Fett ${res.fatPct}%"></div>
    </div>
    <div class="macro-leg">
      <div class="macro-box"><div class="v" style="color:#1E78FF">${res.protG} g</div><div class="k">Ø Protein (${res.protPct} %)</div></div>
      <div class="macro-box"><div class="v" style="color:#0EA5A4">${res.carbG} g</div><div class="k">Ø Kohlenhydr. (${res.carbPct} %)</div></div>
      <div class="macro-box"><div class="v" style="color:#D97706">${res.fatG} g</div><div class="k">Ø Fett (${res.fatPct} %)</div></div>
    </div>

    <div class="ea-strip ${eaCls}">
      <span><b>Energieverfügbarkeit (EA)${qBtn('ea_reds')}:</b> ${fde(res.ea)} kcal/kg FFM/Tag <span class="m">(Ø Trainings-Netto ~${res.eeeDay} kcal/Tag · ${res.hasBf?`FFM ${fde(res.ffmExact)} kg`:`FFM ~${fde(res.ffmForEa)} kg geschätzt`})</span></span>
      <b>${eaBadge}</b>
    </div>

    <div class="nutr-ext">
      <div class="nutr-ext-box"><span class="m">Ballaststoffe${qBtn('ballast')}</span><b>${res.fibTarget} g/Tag (${res.fibMin}–${res.fibMax} g)</b><span class="m" style="font-size:11px">${fde(res.fibDensity)} g / 1.000 kcal · 1–3 h Pre-WO arm</span></div>
      <div class="nutr-ext-box"><span class="m">Flüssigkeit (DGE)</span><b>${fde(res.waterMin)}–${fde(res.waterMax)} L/Tag</b><span class="m" style="font-size:11px">Pre-WO (2–4 h): ${res.preWaterMin}–${res.preWaterMax} ml</span></div>
      <div class="nutr-ext-box"><span class="m">AIS Gruppe A${qBtn('ais')}</span>${res.lock==='minor'?'<b>Nicht unter 18</b><span class="m" style="font-size:11px">Nur nach ärztlicher Rücksprache</span>':`<b>Kreatin 3–5 g/Tag</b><span class="m" style="font-size:11px">Koffein optional: bis ${res.caffMax} mg vor dem Training, höchstens 400 mg am Tag aus allen Quellen. Über 100 mg: mindestens 12 Stunden vor dem Schlaf</span>`}</div>
    </div>

    ${cycHtml}

    <div class="m" style="font-size:12.5px;margin-top:8px">
      <b>Ruheumsatz (RMR)${qBtn('rmr')}:</b> ${res.bmr.toLocaleString('de-DE')} kcal via <b>${res.formula}</b> <button class="b s" style="min-height:22px;padding:1px 7px;font-size:11px;margin-left:4px" data-a="rmrCmpTog">${rmrCmpOpen?'Vergleich ausblenden':'Formeln vergleichen'}</button><br>
      <b>Energiebilanz &amp; Zieltempo:</b> ${dTxt} · <b>${res.G.paceTxt}</b> (${res.paceKgLo>0?'+':''}${fde(res.paceKgLo)} bis ${res.paceKgHi>0?'+':''}${fde(res.paceKgHi)} kg/Wo.${res.G.fibMode==='cut'?' · Startwochen durch Glykogen/Wasser schneller':''})<br>
      <b>Protein-Basis:</b> ${res.refLabel}${res.clinHint?' · '+res.clinHint:''} · <span style="opacity:.88">Kollagen (DIAAS ≈ 0) nicht anrechnen.</span><br>
      <b>Wie viel reicht?</b> Für Muskelaufbau genügen den meisten rund 1,6 g/kg am Tag, bei dir etwa <b>${res.protEnough} g</b> (Morton 2018).${res.protG>res.protEnough+5?' Mehr ist ein Puffer mit kleinem Zusatznutzen'+(res.delta<0?', im Kaloriendefizit eher sinnvoll':'')+'.':''}<br>
      <b>Ballaststoff-Strategie:</b> ${res.fibTip}
      ${res.seniorMinMeal?`<br><b>Alters-Hinweis (≥60 J. · Anabole Resistenz):</b> Pro Hauptmahlzeit gezielt <b>≥${res.seniorMinMeal} g hochwertiges Protein</b> (~0,40 g/kg; ~3 g Leucin) anpeilen (Moore 2015).`:''}
      ${res.dietCfg.tip?`<br><b>${res.dietCfg.n.split(' ')[0]}:</b> ${res.dietCfg.tip}`:''}
    </div>
    ${rmrCmpOpen?`<table class="nw-tbl" style="margin-top:6px"><tr><th>RMR-Formel</th><th>Wert</th><th>Eignung</th></tr>${rmrRows}</table>`:''}
    ${calHtml}
    ${res.warnings.map(w=>`<div class="nw-warn" style="margin-top:6px">${X(w)}</div>`).join('')}
    <div class="r" style="margin-top:8px"><button class="b s" data-a="goNutrGuide">Ballaststoff-, Mikronährstoff- &amp; Supplement-Guide öffnen</button><button class="b s" data-a="goEiweiss">Eiweißarten vergleichen</button></div>
  </div>`;
}

function nutrCalcCard(){
  const u=nutrEffective();
  const res=calcNutrition(u);
  const latestBw=bwAt(today());
  const canSync=(latestBw>0&&+u.kg!==latestBw)||(+S.h>=120&&+u.h!==+S.h);
  const actHint=u.planDays?`Aktiver Plan: ${u.planDays} Trainingstage/Wo.`:'';
  return `<div class="c" id="nutrCard">
    <div class="r sp" style="margin:0"><h3>Kalorien-, Protein- &amp; Ballaststoffrechner</h3><span class="nw-pill">Evidenz 2026</span></div>
    <p class="m" style="margin:3px 0 6px;font-size:12.5px">Ten Haaf / Cunningham / Katch-McArdle / Mifflin-St Jeor + Energieverfügbarkeit, Ballaststoffe &amp; 14-Tage-Kalibrierung.</p>
    <div class="nw-warn" id="kidneyNote" style="margin:0 0 8px"><b>Nierenerkrankung?</b> Dann gelten die Proteinwerte dieses Rechners nicht für dich. Zu viel Protein kann kranke Nieren zusätzlich belasten. Lass deine Menge bitte ärztlich festlegen und kläre auch Kreatin vorher ab.</div>
    <div class="nutr-grid3">
      <div><label class="nutr-lbl">Geschlecht</label><select class="nutr-fld" data-f="nutr_sex"><option value="m" ${u.sex==='m'?'selected':''}>Männlich</option><option value="w" ${u.sex==='w'?'selected':''}>Weiblich</option><option value="d" ${u.sex==='d'?'selected':''}>Divers</option></select></div>
      <div><label class="nutr-lbl">Alter (Jahre)</label><input class="nutr-fld" type="number" inputmode="numeric" min="14" max="95" value="${u.age||''}" placeholder="z. B. 25" data-f="nutr_age"></div>
      <div><label class="nutr-lbl">Größe (cm)</label><input class="nutr-fld" type="number" inputmode="numeric" min="120" max="230" value="${u.h||''}" placeholder="z. B. 180" data-f="nutr_h"></div>
      <div><label class="nutr-lbl">Gewicht (kg)</label><input class="nutr-fld" type="number" inputmode="decimal" step="0.1" min="30" max="250" value="${u.kg||''}" placeholder="z. B. 80" data-f="nutr_kg"></div>
      <div><label class="nutr-lbl">KFA %${qBtn('kfa')}</label><input class="nutr-fld" type="number" inputmode="decimal" step="0.5" min="4" max="60" value="${u.bf!==''?u.bf:''}" placeholder="z. B. 15" data-f="nutr_bf"></div>
      <div><label class="nutr-lbl">Mahlzeiten / Tag</label><select class="nutr-fld" data-f="nutr_meals">${[3,4,5].map(m=>`<option value="${m}" ${u.meals===m?'selected':''}>${m} Mahlzeiten</option>`).join('')}</select></div>
    </div>
    <div class="nutr-grid2">
      <div><label class="nutr-lbl">Ernährungsform</label><select class="nutr-fld" data-f="nutr_diet">${Object.entries(NUTR_DIETS).map(([k,d])=>`<option value="${k}" ${u.diet===k?'selected':''}>${d.n}</option>`).join('')}</select></div>
      <div><label class="nutr-lbl">Ruheumsatz-Formel</label><select class="nutr-fld" data-f="nutr_rmr">${Object.entries(NUTR_RMR_MODES).map(([k,lbl])=>`<option value="${k}" ${u.rmrMode===k?'selected':''}>${lbl}</option>`).join('')}</select></div>
    </div>
    <div style="margin-top:8px"><label class="nutr-lbl">Aktivitätslevel · PAL${qBtn('pal')} (Alltag + Sport${actHint?' · '+actHint:''})</label><select class="nutr-fld" data-f="nutr_act">${NUTR_ACTS.map(([v,lbl])=>`<option value="${v}" ${+u.act===v?'selected':''}>${lbl}</option>`).join('')}</select></div>
    <div style="margin-top:8px"><label class="nutr-lbl">Dein Ziel</label><select class="nutr-fld" data-f="nutr_goal">${Object.entries(NUTR_GOALS).map(([k,g])=>`<option value="${k}" ${u.goal===k?'selected':''}>${g.n}</option>`).join('')}</select></div>
    <div class="r sp" style="margin-top:8px">
      <label class="m" style="font-size:12.5px">Protein-Faktor: <b style="color:var(--ink)">${u.protG>0?String(u.protG.toFixed(1)).replace('.',',')+' g/kg (manuell)':'Auto ('+String((res.ready?res.pFactor:2.1).toFixed(1)).replace('.',',')+' g/kg)'}</b></label>
      <div style="display:flex;align-items:center;gap:6px">
        <input type="range" min="1.4" max="3.1" step="0.1" value="${u.protG>0?u.protG:(res.ready?res.pFactor:2.1)}" data-f="nutr_pg" style="width:116px;padding:0;border:0">
        ${u.protG>0?'<button class="b s" style="min-height:26px;padding:2px 7px;font-size:11.5px" data-a="nutrAutoP">Auto</button>':''}
      </div>
    </div>
    <div style="margin-top:10px;padding-top:9px;border-top:1px solid var(--line)">
      <div class="r sp" style="margin:0">
        <label class="tog"><input type="checkbox" data-f="nutr_cyc" ${u.cycle?'checked':''}><span class="tog-sw"></span><span><b>Trainingstag vs. Ruhetag</b> (Carb Cycling)${qBtn('carbcyc')}</span></label>
      </div>
      <p class="m" style="margin:4px 0 0;font-size:12px">Reine Geschmackssache: Ein Vorteil gegenüber gleichmäßigem Essen ist nicht belegt (Henselmans 2022).</p>
      ${u.cycle?`<div class="nutr-grid2">
        <div><label class="nutr-lbl">Trainingstage / Woche</label><select class="nutr-fld" data-f="nutr_td"><option value="0" ${+u.trainDays===0?'selected':''}>Auto vom Plan (${u.planDays}×)</option>${[2,3,4,5,6].map(n=>`<option value="${n}" ${+u.trainDays===n?'selected':''}>${n} Trainingstage / ${7-n} Ruhetage</option>`).join('')}</select></div>
        <div><label class="nutr-lbl">Carb-Cycling-Stärke</label><select class="nutr-fld" data-f="nutr_sp">${Object.entries(NUTR_SPREADS).map(([k,s])=>`<option value="${k}" ${u.cycleSpread===k?'selected':''}>${s.n}</option>`).join('')}</select></div>
      </div>`:''}
    </div>
    ${canSync?`<div class="r" style="margin-top:8px"><button class="b s" data-a="nutrSyncBody">↻ Werte aus Körperdaten übernehmen (${latestBw?latestBw+' kg':''}${latestBw&&S.h?' · ':''}${S.h?S.h+' cm':''})</button></div>`:''}
    <div id="nutrOut">${nutrOutHtml(res)}</div>
  </div>`;
}

function vBody(){const b=[...S.body].sort((a,c)=>a.date.localeCompare(c.date)),L=b[b.length-1];let info='',ch='';
const gdprNote=!S.nw.healthConsent?`<div class="nw-warn" style="margin:0 0 10px"><b>DSGVO Art. 9 Hinweis:</b> Körperdaten gelten als Gesundheitsdaten. Reines Trainings-Logging funktioniert komplett ohne diese Angaben. <label style="display:flex;align-items:center;gap:6px;margin-top:6px"><input type="checkbox" data-f="nw_consent"><span>Ich willige ausdrücklich in die lokale Speicherung meiner Körperdaten auf diesem Gerät ein (jederzeit widerrufbar).</span></label></div>`:'';
if(L&&S.h){const q=L.kg/((S.h/100)**2);info=`<div class="c"><span class="m">BMI${qBtn('bmi')}</span><div class="big">${q.toFixed(1)}</div><span class="m">${q<18.5?'Untergewicht':q<25?'Normalgewicht':q<30?'Übergewicht':'Adipositas'} (Richtwert, ersetzt keine ärztliche Einschätzung)</span></div>`}
if(b.length>1){const k=b.map(x=>x.kg),lo=Math.min(...k),hi=Math.max(...k),sp=hi-lo||1;ch=`<svg viewBox="0 0 300 100" class="mm" role="img" aria-label="Gewichtsverlauf"><polyline fill="none" stroke="var(--blue)" stroke-width="2.5" points="${b.map((x,i)=>`${10+i*(280/(b.length-1))},${90-(x.kg-lo)/sp*80}`).join(' ')}"/></svg><div class="m">${lo} bis ${hi} kg</div>`}
return `<h2>Körperdaten</h2>${gdprNote}<div class="c"><div class="r"><input class="n" type="number" inputmode="decimal" step="0.1" min="30" max="250" id="bk" placeholder="kg" aria-label="Gewicht"><input class="n" type="number" inputmode="numeric" min="120" max="230" id="bh" placeholder="Größe cm" value="${S.h||''}" aria-label="Größe"><button class="b p" data-a="addb">Speichern</button></div></div>${info}${nutrCalcCard()}<div class="c"><h3>Gewichtsverlauf</h3>${ch||'<span class="m">Trage mindestens zwei Gewichte ein, um den Verlauf zu sehen.</span>'}</div>`+[...b].reverse().map(x=>`<div class="c r sp" style="margin-top:0"><span>${X(x.date)} · <b>${X(x.kg)} kg</b></span><button class="b s" data-a="db" data-i="${X(x.id)}" aria-label="Löschen">×</button></div>`).join('')}
