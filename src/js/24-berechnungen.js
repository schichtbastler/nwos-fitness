
// =============================================================================
// MATHEMATICAL ENGINE (PDF Section 4: 7 e1RM Formulas, RPE Matrix, INOL, Foster, Banister)
// =============================================================================
const RPE_MAT={
  // RPE -> [1RM, 2RM, 3RM, 4RM, 5RM, 6RM, 7RM, 8RM, 9RM, 10RM] (% of 1RM, Zourdos/Helms)
  10.0:[100,95.5,92.2,89.2,86.3,83.7,81.1,78.6,76.2,73.9],
  9.5:[97.8,93.9,90.7,87.8,85.0,82.4,79.9,77.4,75.1,72.3],
  9.0:[95.5,92.2,89.2,86.3,83.7,81.1,78.6,76.2,73.9,70.7],
  8.5:[93.9,90.7,87.8,85.0,82.4,79.9,77.4,75.1,72.3,69.4],
  8.0:[92.2,89.2,86.3,83.7,81.1,78.6,76.2,73.9,70.7,68.0],
  7.5:[90.7,87.8,85.0,82.4,79.9,77.4,75.1,72.3,69.4,66.7],
  7.0:[89.2,86.3,83.7,81.1,78.6,76.2,73.9,70.7,68.0,65.3],
  6.5:[87.8,85.0,82.4,79.9,77.4,75.1,72.3,69.4,66.7,64.0]
};
const DEADLIFT_IDS=new Set(['kreuz','sumo','khkreuz','rdl','khrdl']);

const NW_MATH={
  epley(w,r){if(!w||w<=0||!r||r<=0)return 0;return r===1?w:w*(1+r/30)},
  brzycki(w,r){if(!w||w<=0||!r||r<=0)return 0;if(r===1)return w;const d=37-Math.min(35,r);return w*(36/d)},
  wathen(w,r){if(!w||w<=0||!r||r<=0)return 0;return r===1?w:(100*w)/(48.8+53.8*Math.exp(-0.075*r))},
  mayhew(w,r){if(!w||w<=0||!r||r<=0)return 0;return r===1?w:(100*w)/(52.2+41.9*Math.exp(-0.055*r))},
  lander(w,r){if(!w||w<=0||!r||r<=0)return 0;if(r===1)return w;const d=Math.max(10,101.3-2.67123*r);return (100*w)/d},
  lombardi(w,r){if(!w||w<=0||!r||r<=0)return 0;return r===1?w:w*Math.pow(r,0.10)},
  oconner(w,r){if(!w||w<=0||!r||r<=0)return 0;return r===1?w:w*(1+0.025*r)},
  // Standard NWOS Capped e1RM: strictly r <= 10 (raw reps), mean of Epley+Brzycki+Wathen with optional RIR
  std1RM(w,r,rir=0){
    w=+w||0;r=+r||0;rir=Math.max(0,Math.min(5,+rir||0));
    if(w<=0||r<=0||r>10)return 0;
    const re=Math.min(12,r+rir);
    return (this.epley(w,re)+this.brzycki(w,re)+this.wathen(w,re))/3;
  },
  // INOL (Hristov 2005) with safe cap at 95% 1RM so denominator >= 5
  inol(reps,pct1RM){
    if(!reps||reps<=0||!pct1RM||pct1RM<=0)return 0;
    const p=Math.min(95,Math.max(20,pct1RM));
    return reps/(100-p);
  },
  // Fractional / Direct / Total Volume over last N days from shared S.log
  weeklyVolume(days=7,mode='frac'){
    const cut=new Date();cut.setHours(0,0,0,0);cut.setDate(cut.getDate()-(days-1));
    const vol={},sessMax={};
    S.log.forEach(entry=>{
      const d=new Date(entry.date+'T00:00:00');if(d<cut)return;
      const perS={};
      entry.ss.forEach(s=>{
        if(s.tp==='D'||s.tp==='R')return;
        const g=KG[s.ex];if(!g)return;
        for(const m in g.w){
          const wt=g.w[m];
          const add=mode==='direct'?(wt>=1?1:0):(mode==='total'?1:wt);
          if(!add)continue;
          vol[m]=(vol[m]||0)+add;
          perS[m]=(perS[m]||0)+add;
        }
      });
      for(const m in perS){if(perS[m]>(sessMax[m]||0))sessMax[m]=perS[m]}
    });
    return {vol,sessMax};
  },
  // Estimate session TL (AU) from Foster sRPE * durMin (or clean fallback for Classic logs without sRPE)
  sessionTL(e){
    const sRPE=e.sRPE!=null?+e.sRPE:7;
    const dur=e.durMin!=null?+e.durMin:Math.max(20,Math.min(90,e.ss.length*3));
    return {tl:Math.round(sRPE*dur),est:(e.sRPE==null||e.durMin==null),sRPE,dur};
  },
  // Foster 7-Day Monotony & Strain (exact sample SD n-1 matching PDF example [500,500,0,500,500,0,0] -> 1.07 / 2138)
  fosterWeek(){
    const todayD=new Date();todayD.setHours(0,0,0,0);
    const daily=[0,0,0,0,0,0,0],labels=[];
    let estCnt=0;
    for(let i=6;i>=0;i--){
      const d=new Date(todayD);d.setDate(d.getDate()-i);
      const ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      labels.push(ds.slice(5));
      S.log.filter(e=>e.date===ds).forEach(e=>{const o=this.sessionTL(e);daily[6-i]+=o.tl;if(o.est)estCnt++});
    }
    const weekTL=daily.reduce((a,b)=>a+b,0);
    const mean=weekTL/7;
    const sd=Math.sqrt(daily.reduce((a,x)=>a+(x-mean)*(x-mean),0)/6);
    const monotony=sd>0.01?mean/sd:0;
    const strain=weekTL*monotony;
    return {daily,labels,weekTL,mean,sd,monotony,strain,estCnt};
  },
  // Banister Fitness-Fatigue-Readiness Model (tau1=45d, tau2=15d, k1=1, k2=2) over 35 days
  banister(sim=false){
    // Vorlauf ab dem ersten Training, damit die Kurve nicht künstlich bei null beginnt
    let N=35;if(!sim&&S.log.length){const f=S.log.reduce((m,e)=>e.date<m?e.date:m,S.log[0].date);N=Math.max(35,Math.min(200,Math.round((Date.now()-new Date(f+'T00:00:00'))/864e5)+1))}
    const tau1=45,tau2=15,k1=1.0,k2=2.0,e1=Math.exp(-1/tau1),e2=Math.exp(-1/tau2);
    const loads=[],labels=[];
    if(sim){
      // 5-Week Simulation: 4 loading weeks (4x/wk ~500 AU) + Week 5 Active Deload (-50% load -> readiness rebounds!)
      const wk=[500,0,520,0,540,480,0];
      for(let d=0;d<N;d++){
        const w=d>=28?Math.round(wk[d%7]*0.45):wk[d%7];
        loads.push(w);labels.push('T'+(d+1));
      }
    }else{
      const todayD=new Date();todayD.setHours(0,0,0,0);
      const byDay={};S.log.forEach(e=>{byDay[e.date]=(byDay[e.date]||0)+this.sessionTL(e).tl});
      for(let i=N-1;i>=0;i--){
        const d=new Date(todayD);d.setDate(d.getDate()-i);
        const ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
        labels.push(ds.slice(5));
        loads.push(byDay[ds]||0);
      }
    }
    let g=0,h=0;const G=[],H=[],P=[];
    for(let i=0;i<N;i++){
      g=g*e1+loads[i]/100;
      h=h*e2+loads[i]/100;
      G.push(g);H.push(h);P.push(k1*g-k2*h);
    }
    return {loads:loads.slice(-35),labels:labels.slice(-35),G:G.slice(-35),H:H.slice(-35),P:P.slice(-35),curG:G[N-1],curH:H[N-1],curP:P[N-1]};
  },
  // Blind-Spot Detector across last 14 days of S.log (with 1-Click Plan Patch metadata!)
  blindSpots(){
    const cut=new Date();cut.setHours(0,0,0,0);cut.setDate(cut.getDate()-13);
    const recent=S.log.filter(e=>new Date(e.date+'T00:00:00')>=cut);
    const ids=new Set(recent.flatMap(e=>e.ss.map(s=>s.ex)));
    const out=[];
    if(!recent.length)return out;
    // 1) Rectus femoris blind spot (Kubo 2019 / Kinoshita 2026)
    const hasLegComp=['knie','frontknie','presse','beinpresseein','hacksquat','goblet','airsquat','khknie','multipresse'].some(x=>ids.has(x));
    if(hasLegComp&&!ids.has('beinstrecker')){
      out.push({key:'rectus',t:'Rectus femoris Blind Spot',m:'Du trainierst Kniebeugen/Beinpresse, aber keinen isolierten Beinstrecker. Laut MRT-Studien (Kubo 2019; Kinoshita 2026) wächst der zweigelenkige Rectus femoris dabei kaum (+1,1 % vs. +13,2 % beim Beinstrecker).',ex:'beinstrecker',patchLbl:'Beinstrecker in Bein-Tag einbauen'});
    }
    // 2) Seated Hamstrings (Maeo 2021)
    if((ids.has('rdl')||ids.has('kreuz')||ids.has('khrdl'))&&!ids.has('beinbeuger')){
      out.push({key:'ham_seat',t:'Hamstrings in Hüftbeugung',m:'Für maximales Wachstum des Biceps femoris (langer Kopf, +14,4 % vs. +6,5 % liegend, Maeo 2021) lohnt sich sitzendes Beinbeugen zusätzlich zum Hinge-Training.',ex:'beinbeuger',patchLbl:'Sitzenden Beinbeuger einbauen'});
    }
    // 3) Standing vs Seated Calves (Kinoshita 2023)
    if(ids.has('sitzwaden')&&!ids.has('waden')&&!ids.has('wadenstehend')&&!ids.has('khwade')&&!ids.has('wadenein')){
      out.push({key:'calf_stand',t:'Sitzendes vs. Stehendes Wadenheben',m:'Sitzendes Wadenheben zeigte beim Gastrocnemius kein signifikantes Wachstum (+0,6–1,7 %, Kinoshita 2023). Stehendes Wadenheben mit gestrecktem Knie (+9,2–12,4 %) trifft ihn deutlich besser. Beim Soleus gab es keinen klaren Unterschied. Die Studie hatte 14 Untrainierte.',ex:'wadenstehend',patchLbl:'Auf stehendes Wadenheben umstellen'});
    }
    // 4) Overhead Triceps Stretch (Maeo 2023)
    const hasPushTri=['trizeps','kabeltrizeps','pushdownrev','trizepsmasch'].some(x=>ids.has(x));
    if(hasPushTri&&!ids.has('overheadtri')&&!ids.has('lhtrizeps')){
      out.push({key:'tri_oh',t:'Langer Trizepskopf (Überkopf-Dehnung)',m:'Überkopf-Trizepsstrecken steigert das Wachstum des langen Kopfes ~1,5-fach gegenüber Pushdowns (+28,5 % vs. +19,6 %, Maeo 2023).',ex:'overheadtri',patchLbl:'Überkopf-Trizeps einbauen'});
    }
    // 5) LWS stacking: heavy Deadlift + Barbell Row same session (Fenwick 2009)
    const lwsClash=recent.some(e=>{const s=new Set(e.ss.map(x=>x.ex));return (s.has('kreuz')||s.has('sumo'))&&(s.has('langrudern')||s.has('pendlay'))});
    if(lwsClash){
      out.push({key:'lws_row',t:'LWS-Ermüdung am Kreuzheben-Tag',m:'Kreuzheben + freies Langhantelrudern in derselben Einheit summieren starke LWS-Scherkräfte (Fenwick 2009). Brustgestütztes Rudern hält die Stimulus-to-Fatigue-Ratio (SFR) hoch.',ex:'khrudernst',patchLbl:'Langhantelrudern durch brustgestütztes ersetzen'});
    }
    return out;
  },
  // Performance Stagnation & Regression Detector (>= 2 weeks across shared S.log)
  stagnationCheck(){
    const cut=new Date();cut.setHours(0,0,0,0);cut.setDate(cut.getDate()-35);
    const logs=[...S.log].filter(e=>new Date(e.date+'T00:00:00')>=cut&&!e.deload).sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
    const byEx={};
    logs.forEach(e=>{
      const perEx={};
      e.ss.forEach(s=>{
        if(s.tp==='D'||s.tp==='R')return;
        const w=+s.w||0,r=+s.r||0;
        if(w<=0&&r<=0)return;
        const val=w>0?(r<=10?this.std1RM(w,r,s.rir||0):this.epley(w,r)):r;
        const rir=s.rir!=null?+s.rir:null;
        if(!perEx[s.ex]||val>perEx[s.ex].val)perEx[s.ex]={date:e.date,val,isW:w>0,rir};
      });
      for(const id in perEx){if(!byEx[id])byEx[id]=[];byEx[id].push(perEx[id])}
    });
    const items=[];
    for(const id in byEx){
      const arr=byEx[id];
      if(arr.length<3)continue;
      const d0=new Date(arr[0].date+'T00:00:00'),dN=new Date(arr[arr.length-1].date+'T00:00:00');
      const spanDays=Math.round((dN-d0)/864e5);
      if(spanDays<13)continue; // >= ~2 weeks required
      // Letzte 2 Wochen gegen die Zeit davor, damit mehrere Einheiten derselben Woche kein Stillstand sind
      const edge=dN.getTime()-13*864e5,old=arr.filter(x=>new Date(x.date+'T00:00:00').getTime()<=edge),fresh=arr.filter(x=>new Date(x.date+'T00:00:00').getTime()>edge);
      if(!old.length||fresh.length<2)continue;
      const earlyBest=Math.max(...old.map(x=>x.val));
      const recentBest=Math.max(...fresh.map(x=>x.val));
      const lastVal=recentBest;
      if(earlyBest<=0)continue;
      const deltaPct=((recentBest-earlyBest)/earlyBest)*100;
      const dropLast=((lastVal-earlyBest)/earlyBest)*100;
      if(dropLast<=-2.5){
        items.push({id,name:ex(id)?ex(id).n:id,kind:'drop',deltaPct:+dropLast.toFixed(1),spanDays,prev:earlyBest,cur:lastVal,isW:arr[0].isW});
      }else if(deltaPct<=0.4&&arr.length>=3){
        items.push({id,name:ex(id)?ex(id).n:id,kind:'flat',deltaPct:+deltaPct.toFixed(1),spanDays,prev:earlyBest,cur:recentBest,isW:arr[0].isW});
      }
    }
    items.sort((a,b)=>a.deltaPct-b.deltaPct);
    return {items,hasAlert:items.length>0};
  },
  // 10-Second Readiness Check-in Analyzer (Sleep, Joints, Morning Resting HR)
  readinessCheck(){
    const arr=[...(S.readiness||[])].sort((a,b)=>a.date.localeCompare(b.date));
    const td=today(),todayEntry=arr.find(x=>x.date===td)||null;
    const back=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
    const recent=arr.filter(x=>x.date>back(7)&&x.date<=td);
    const rhrs=arr.filter(x=>x.rhr>0&&x.date>=back(28)&&x.date<td).map(x=>x.rhr);
    const baseRhr=rhrs.length?Math.round(rhrs.reduce((a,b)=>a+b,0)/rhrs.length):0;
    const curRhr=todayEntry&&todayEntry.rhr?todayEntry.rhr:0;
    const rhrDelta=(curRhr&&rhrs.length>=3)?curRhr-baseRhr:0;
    const lowSleepDays=recent.filter(x=>x.sleep<=2).length;
    const lowJointDays=recent.filter(x=>x.joints<=2).length;
    const triggers=[];
    if(lowSleepDays>=2)triggers.push(`Gestörter Schlaf (${lowSleepDays} der letzten ${recent.length} Check-ins ≤2/5)`);
    if(lowJointDays>=2||(todayEntry&&todayEntry.joints===1))triggers.push('Anhaltendes Gelenk-/Sehnen-Unbehagen im Check-in (≤2/5)');
    if(rhrDelta>=5)triggers.push(`Erhöhter morgendlicher Ruhepuls (${curRhr} vs. Ø ${baseRhr} bpm · +${rhrDelta} bpm)`);
    let score=null;
    if(todayEntry){
      score=Math.round(((todayEntry.sleep+todayEntry.joints)/10)*100)-(rhrDelta>=5?15:0);
      score=Math.max(10,Math.min(100,score));
    }
    return {todayEntry,recent,baseRhr,curRhr,rhrDelta,score,triggers,hasAlert:triggers.length>0};
  },
  // Überlastung im Vergleich zum eigenen Verlauf statt fester Schwelle; braucht mindestens 4 Wochen Daten (M1)
  overload(){
    if(!S.log.length)return false;
    const first=S.log.reduce((m,e)=>e.date<m?e.date:m,S.log[0].date),t0=new Date();t0.setHours(0,0,0,0);
    if(Math.round((t0-new Date(first+'T00:00:00'))/864e5)<28)return false;
    const b=this.banister(false),avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
    const now=b.curP,before=avg(b.P.slice(-21,-7)),wkBefore=b.loads.slice(-28,-7).reduce((x,y)=>x+y,0)/3,wkNow=b.loads.slice(-7).reduce((x,y)=>x+y,0);
    return wkBefore>0&&wkNow>wkBefore*1.4&&now<before-wkBefore/100*0.3;
  },
  // Reactive Deload Trigger Check (Praxisempfehlung nach Expertenkonsens, Bell 2023)
  deloadStatus(){
    const st=weeksSinceDeload(),f=this.fosterWeek(),over=this.overload();
    const stag=this.stagnationCheck(),rdy=this.readinessCheck();
    const reasons=[],infos=[];
    if(st>=5)reasons.push(`${st} Trainingswochen in Folge (viele Trainer planen alle 5–6 Wochen eine leichtere Woche)`);
    // Monotony und Stagnation sind für Krafttraining nicht als Auslöser bestätigt: nur Information
    if(f.monotony>2.0)infos.push(`Deine Tage sind sehr gleichförmig belastet (Monotony ${f.monotony.toFixed(2).replace('.',',')})`);
    if(over)reasons.push('Deine Belastung liegt deutlich über deinem eigenen Durchschnitt der letzten Wochen');
    if(stag.hasAlert){
      const top=stag.items[0];
      infos.push(`Leistungs-${top.kind==='drop'?'Rückgang':'Stagnation'} über ≥2 Wo. bei ${top.name} (${top.deltaPct>0?'+':''}${top.deltaPct} %)${stag.items.length>1?` (+${stag.items.length-1} weitere)`:''}`);
    }
    rdy.triggers.forEach(t=>reasons.push(t));
    return {recommend:reasons.length>0,strong:over||rdy.triggers.length>0,reasons,infos,streak:st,stag,rdy};
  },
  // Best capped e1RM (r <= 10) for an exercise from S.log
  best1RM(id,days){
    let best=0,bestDate='',bestSet=null,skippedHighRep=0;
    const cut=days?new Date(Date.now()-days*864e5):null;
    S.log.filter(e=>!cut||new Date(e.date+'T23:59:59')>=cut).forEach(e=>e.ss.filter(s=>s.ex===id&&s.tp!=='D'&&s.tp!=='R').forEach(s=>{
      if(s.w>0&&s.r>10){skippedHighRep++;return}
      const rm=this.std1RM(s.w,s.r,s.rir||0);
      if(rm>best){best=rm;bestDate=e.date;bestSet=s}
    }));
    return {rm:best,date:bestDate,set:bestSet,skippedHighRep};
  },
  // Tabellenwert in % 1RM, über 10 Wdh. linear fortgesetzt
  matPct(reps,rir){
    const row=RPE_MAT[Math.max(6.5,Math.min(10,Math.round((10-(+rir||0))*2)/2))]||RPE_MAT[8.0];
    return reps>10?Math.max(0.45,row[9]/100-(reps-10)*0.02):row[Math.max(0,Math.min(9,Math.round(reps)-1))]/100;
  },
  // Eigene Bezugsgröße aus Sätzen mit ähnlicher Wiederholungszahl: gleicht aus, dass die Tabelle nur Mittelwerte kennt
  personalRef(id,reps,rir){
    const want=reps+rir,days=new Set(),v=[];
    S.log.forEach(e=>{if(daysAgo(e.date)>56)return;e.ss.forEach(s=>{
      if(s.ex!==id||s.tp==='D'||s.tp==='R'||!(+s.w>0)||!(+s.r>0)||s.rir==null)return;
      const q=Math.min(3.5,+s.rir||0);
      if(+s.rir>3.5||Math.abs(+s.r+q-want)>2.5)return;
      days.add(e.date);v.push(+s.w/this.matPct(+s.r,q));
    })});
    if(v.length<3||days.size<2)return 0;
    v.sort((a,b)=>b-a);
    return v[Math.floor((v.length-1)*0.25)];
  },
  // Weekly INOL per exercise (last 7 days)
  weeklyInol(){
    const cut=new Date();cut.setHours(0,0,0,0);cut.setDate(cut.getDate()-6);
    const byEx={};
    S.log.filter(e=>new Date(e.date+'T00:00:00')>=cut).forEach(e=>{
      const sessMap={};
      e.ss.forEach(s=>{
        if(!s.w||!s.r||s.tp==='D'||s.tp==='R')return;
        const b=this.best1RM(s.ex).rm||this.epley(s.w,Math.min(12,s.r));
        if(!b)return;
        const pct=Math.min(95,(s.w/b)*100);
        const val=this.inol(s.r,pct);
        if(!byEx[s.ex])byEx[s.ex]={week:0,maxSess:0,sets:0};
        byEx[s.ex].week+=val;byEx[s.ex].sets++;
        sessMap[s.ex]=(sessMap[s.ex]||0)+val;
      });
      for(const k in sessMap){if(sessMap[k]>byEx[k].maxSess)byEx[k].maxSess=sessMap[k]}
    });
    return byEx;
  }
};
