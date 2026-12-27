function act(a,i,j){switch(a){
case 'navTab':{
  if(D&&i!=='plan'&&draftDirty()){askDraft(()=>{D=null;act('navTab',i)});return}
  mainTab=i;sub=null;dashSub=false;fdNav=[];fdDraft=null;dayPick=false;trMenu=false;
  if(i!=='plan'){nwPlanDet=null;wz=null;cat=false;D=null}
  if(i==='tr'&&S2)sessFocusIdx=sessFirstOpenIdx();
  break;
}
case 'planSub':{planSub=i;sub=null;nwPlanDet=null;wz=null;cat=false;break}
case 'progSub':{progSub=i;sub=null;break}
case 'moreSub':{moreSub=i;nwInfoTab=i;sub=null;break}
case 'dashSub':{dashSub=i==='1';window.scrollTo(0,0);break}
case 'dayPick':{dayPick=!dayPick;break}
case 'trMenu':{trMenu=!trMenu;break}
case 'trEdit':{trEdit=!trEdit;break}
case 'trMore':{trMore=!trMore;break}
case 'trFin':{trFin=i==='1';trMenu=false;sessShowAll=false;window.scrollTo(0,0);break}
case 'trWuGo':{if(S2){S2.wuGo=1;if(S2.wu)S2.wu.ani=null;saveAct()}window.scrollTo(0,0);break}
case 'trRir':{
  const e=S2&&S2.ex[+i];if(!e)return;
  const s=e.s.find(x=>!x.d);if(!s)return;
  s.rir=String(s.rir)===String(j)?'':String(j);saveAct();break;
}
case 'dashTog':{dashOpen[i]=!dashOpen[i];break}
case 'fltTog':{fltOpen[i]=!fltOpen[i];break}
case 'fltReset':{
  if(i==='clPlan'){fq.lv='';fq.art='';fq.m='';fq.fav=false;fq.arch=false;fq.pq=''}
  else if(i==='nwPlan'){nwPlanF={goal:'',days:'',equip:'',q:''}}
  else if(i==='nwEx'){nwExF={pat:'',m:'',q:'',safe:'',lat:'',rom:'',g:'',eq:''}}
  toast('Filter zurückgesetzt');break;
}
case 'sessMode':{sessShowAll=(i==='all');trMenu=false;trEdit=false;trMore=false;if(sessShowAll)trFin=false;window.scrollTo(0,0);break}
case 'sessFocus':{
  sessShowAll=false;trEdit=false;trMore=false;trMenu=false;trFin=false;if(S2){S2.ani=null;S2.swp=null;S2.wuGo=1}window.scrollTo(0,0);
  sessFocusIdx=+i||0;break;
}
case 'stepW':{
  const e=S2&&S2.ex[+i];if(!e)return;
  let sj=e.s.findIndex(s=>!s.d);if(sj<0)sj=e.s.length-1;
  const s=e.s[sj];if(!s)return;
  const rx=appMode==='nwos'?nwPrescribe(e.id,e.t,sessCfg(),sj):null;
  const lp=lastPerf(e.id),ps=lp&&lp.sets&&(lp.sets[sj]||lp.sets[lp.sets.length-1]);
  const base=(s.w!==''&&s.w!=null)?+s.w:((rx&&rx.w)||(ps&&+ps.w)||0);
  const nv=Math.max(0,Math.round((base+(+j))*4)/4);
  s.w=String(nv);
  saveAct();break;
}
case 'stepR':{
  const e=S2&&S2.ex[+i];if(!e)return;
  let sj=e.s.findIndex(s=>!s.d);if(sj<0)sj=e.s.length-1;
  const s=e.s[sj];if(!s)return;
  const rx=appMode==='nwos'?nwPrescribe(e.id,e.t,sessCfg(),sj):null;
  const lp=lastPerf(e.id),ps=lp&&lp.sets&&(lp.sets[sj]||lp.sets[lp.sets.length-1]);
  const base=(s.r!==''&&s.r!=null)?+s.r:((rx&&rx.r)||(ps&&+ps.r)||parseInt(e.t)||10);
  const nv=Math.max(1,Math.round(base+(+j)));
  s.r=String(nv);
  saveAct();break;
}
case 'toastUndo':{
  if(typeof undoFn==='function'){const fn=undoFn;undoFn=null;clearTimeout(toastTmr);const el=$('#toast');if(el){el.classList.remove('show');el.classList.remove('has-undo')}fn();render();toast('Wiederhergestellt');}
  return;
}
case 'goGrips':{if(D&&draftDirty()){askDraft(()=>{D=null;act('goGrips')});return}mainTab='plan';planSub='grips';sub=null;nwPlanDet=null;wz=null;cat=false;D=null;break}
case 'gripOpen':{if(GRIP_MAP[i]){gripModal=i;renderGripModal()}return}
case 'gripClose':{gripModal='';renderGripModal();return}
case 'gripPick':{if(GRIP_MAP[i]){gripSel=i;render();window.scrollTo({top:0,behavior:'smooth'})}return}
case 'gripCat':{gripCat=['all','turm','bar'].includes(i)?i:'all';const first=GRIP_DB.find(x=>gripCat==='all'||x.cat===gripCat);if(first&&gripCat!=='all'&&GRIP_MAP[gripSel]&&GRIP_MAP[gripSel].cat!==gripCat)gripSel=first.id;break}
case 'gripSpinTog':{gripSpin=!gripSpin;document.querySelectorAll('[data-a="gripSpinTog"]').forEach(b=>b.classList.toggle('p',gripSpin));return}
case 'gripResetCam':{if(gripR3&&gripR3.resetView)gripR3.resetView();return}
case 'gripGoEx':{
  gripModal='';gripResumedAni=null;renderGripModal();
  if(ex(i)){sub={e:i,from:mainTab};render()}
  return;
}
case 'dlgCancel':{closeDlg();return}
case 'meldAuf':meldOeffnen(i||'');return;
case 'meldArt':meld.art=i==='wunsch'?'wunsch':'fehler';meldOeffnen();return;
case 'meldOhneEx':meldOeffnen('');return;
case 'meldSenden':meldSenden();return;
case 'meldKopie':if(meldPruefen())meldKopieren().then(ok=>toast(ok?'Text kopiert':'Kopieren hat nicht geklappt'));return;
case 'dlgOk':{
  if(dlgState&&dlgState.requireCheck){
    const ck=document.getElementById('dlgChk');
    if(!ck||!ck.checked)return;
  }
  const fn=dlgState&&dlgState.onOk;closeDlg(true);if(typeof fn==='function')fn();return;
}
case 'resetPart':{
  const item=resetPartMeta().find(x=>x.k===i);
  if(!item||!item.has)return;
  openDlg({
    title:`${item.t} zurücksetzen?`,
    text:`Aktuell: ${item.d}. Nur dieser Bereich wird zurückgesetzt – alle anderen Daten bleiben erhalten.`,
    okLabel:'Zurücksetzen',
    danger:true,
    onOk:()=>execResetPart(i)
  });
  return;
}
case 'appReset':{
  const info=`Gelöscht werden: ${S.log.length} Trainings, ${S.cus.length} eigene Pläne, ${S.body.length} Gewichtseinträge sowie alle Notizen, Favoriten, Check-ins, Ernährungsdaten und Einstellungen.`;
  openDlg({
    title:'App wirklich komplett zurücksetzen?',
    text:info+' Dieser Schritt kann nicht rückgängig gemacht werden. Tipp: Erstelle vorher ein JSON-Backup, falls du Daten behalten möchtest.',
    requireCheck:'Ja, alle lokalen Daten unwiderruflich löschen.',
    okLabel:'Jetzt zurücksetzen',
    danger:true,
    onOk:factoryResetApp
  });
  return;
}
case 'mode':{
  const nm=(i==='nwos')?'nwos':'classic';
  if(nm===appMode)return;
  appMode=nm;
  try{localStorage.setItem('fp2_mode',appMode)}catch(x){}
  if(appMode==='classic'&&progSub==='engine')progSub='stat';
  toast(appMode==='nwos'?'Smart-Training aktiv':'Klassische Ansicht aktiv');
  break;
}
case 'nwtab':{
  const map={nw_dash:'today',nw_plan:'plan',nw_tr:'tr',nw_ex:'plan',nw_stat:'prog',nw_info:'more'};
  mainTab=map[i]||'today';sub=null;
  if(i==='nw_plan'){planSub='plans';nwPlanDet=null}
  else if(i==='nw_ex'){planSub='ex';nwPlanDet=null}
  else if(i==='nw_stat'){progSub='engine'}
  else if(i==='nw_info'){moreSub='train'}
  else if(i==='nw_tr'&&S2){sessFocusIdx=sessFirstOpenIdx()}
  break;
}
case 'nwPlanTab':nwPlanTab=i;nwPlanDet=null;break;
case 'nwPlanOpen':nwPlanDet=i;mainTab='plan';planSub='plans';sub=null;break;
case 'nwPlanClose':nwPlanDet=null;break;
case 'nwSetActive':{
  if(S.nw.activePlanId!==i)resetMesoDays();
  S.nw.activePlanId=i;
  const ap=nwAllPlans().find(p=>p.id===i);
  if(ap&&ap.goal&&NW_GOALS[ap.goal])S.nw.goal=ap.goal;
  save();toast('Als aktiven Mesozyklus aktiviert!');break;
}
case 'nwMesoW':{
  S.nw.mesoWeek=Math.max(1,Math.min(6,+i||1));resetMesoDays();nwGenPlan=null;
  S.nw.deload=(S.nw.mesoWeek===6);
  save();toast(`Mesozyklus: Woche ${S.nw.mesoWeek} (${NW_MESO[S.nw.mesoWeek-1].tag})`);break;
}
case 'nwCopyToCus':{
  const src=nwAllPlans().find(p=>p.id===i);if(!src)return;
  const nid='c'+Date.now();
  S.cus.push({id:nid,n:uniqName(src.n),goal:NW_GOALS[src.goal]?NW_GOALS[src.goal].short:(src.goal||'Fitness'),lv:src.lv||2,m:src.m||'Standard',d:src.why||src.d||'',days:src.days.map(d=>({t:d.t,n:d.n||'',ex:d.ex.map(cpRow)}))});
  save();toast('Plan in Klassisch & NWOS gespeichert!');break;
}
case 'nwGuard':{S.nw.guard[i]=!S.nw.guard[i];nwGenPlan=nwGeneratePlan();save();break}
case 'nwGen':{nwGenPlan=nwGeneratePlan();toast('Evidenz-Plan aktualisiert');break}
case 'nwDeloadTog':{
  S.nw.deload=!S.nw.deload;
  if(S.nw.deload)S.nw.mesoWeek=6;else if(S.nw.mesoWeek===6)S.nw.mesoWeek=1;
  resetMesoDays();
  nwGenPlan=nwGeneratePlan();save();
  toast(S.nw.deload?'Aktive Deload-Woche aktiviert (−50 % Sätze, 3–5 RIR)':'Deload-Modus beendet (Woche 1)');break;
}
case 'nwSimTog':{nwSimDeload=!nwSimDeload;break}
case 'nwSavePlan':{
  const g=nwGeneratePlan({...S.nw,deload:false}),nid='c'+Date.now();
  S.cus.push({id:nid,n:uniqName(g.n),goal:NW_GOALS[g.goal]?NW_GOALS[g.goal].short:g.goal,lv:g.lv,m:g.m,d:g.why||g.d,days:g.days.map(d=>({t:d.t,n:d.n||'',ex:d.ex.map(cpRow)}))});
  S.nw.activePlanId=nid;resetMesoDays();save();toast('Plan gespeichert & als Mesozyklus aktiviert!');break;
}
case 'nwStartGen':{
  // Immer vom vollen Plan ausgehen, die Entlastung wird genau einmal beim Start abgezogen (M9)
  startNw(nwGeneratePlan({...S.nw,deload:false}),+i,S.nw.goal);return;
}
case 'nwStartPlan':{
  const p=nwAllPlans().find(x=>x.id===i);
  if(!p){toast('Dieser Plan wurde nicht gefunden.');return}
  startNw(p,+j,(p.goal&&NW_GOALS[p.goal])?p.goal:S.nw.goal);return;
}
case 'nwFillRx':{
  const e=S2&&S2.ex[+i];if(!e)return;
  const fr=nwMkSets(e.id,e.t,e.s.length,sessCfg());
  e.s.forEach((s,k)=>{if(!s.d&&s.tp!=='D'&&s.tp!=='R'){const q=fr[k]||fr[fr.length-1];if(q.w)s.w=q.w;if(q.r)s.r=q.r;if(q.rir)s.rir=q.rir}});
  saveAct();toast('Zielwerte übernommen');break;
}
case 'nwWuTog':{
  nwOpenWu[i]=!nwOpenWu[i];
  if(nwOpenWu[i]){startTimer(60);toast('Aufwärmsatz erledigt · 60 s Pause')}
  break;
}
case 'nwAddExTog':{nwAddOpen=!nwAddOpen;nwAddQ='';break}
case 'nwAddExDo':{
  if(!S2||!ex(i))return;
  const G=NW_GOALS[sessCfg().goal],rx=nwPrescribe(i,G.defReps,sessCfg());
  S2.ex.push({id:i,t:G.defReps,note:'',ss:'',s:Array.from({length:2},()=>({w:rx.w?String(rx.w):'',r:String(rx.r||12),rir:S.nw.exp==='erfahren'?String(rx.rir):'',d:0}))});
  nwAddOpen=false;nwAddQ='';saveAct();toast(`${ex(i).n} hinzugefügt`);break;
}
case 'nwFin':{if(!finishSess('nwos'))return;mainTab='today';break}
case 'tab':{
  const map={plans:'plan',ex:'plan',tr:'tr',log:'prog',stat:'prog',body:'prog'};
  mainTab=map[i]||'today';sub=null;
  if(i==='plans'){planSub='plans';wz=null;cat=false}
  else if(i==='ex'){planSub='ex'}
  else if(i==='log'){progSub='log'}
  else if(i==='stat'){progSub='stat'}
  else if(i==='body'){progSub='body'}
  break;
}
case 'open':sub={p:i};mainTab='plan';planSub='plans';break;
case 'exo':{
  fehlerBild={};
  if(mainTab==='plan'&&planSub==='ex')uxLast=i;
  sub={e:i,from:mainTab,p:sub&&sub.p,y:sub&&sub.e?sub.y:window.scrollY};render();window.scrollTo(0,0);return;
}
case 'uxNav':{fehlerBild={};if(sub&&sub.e){sub.e=i;uxLast=i;render();window.scrollTo(0,0)}return}
case 'uxG':{nwExF.g=i;render();const c=document.querySelector('#uxChips .on');if(c)c.scrollIntoView({block:'nearest',inline:'center'});return}
case 'exAll':{mainTab='plan';planSub='ex';sub=null;nwPlanDet=null;wz=null;cat=false;dashSub=false;uxLast='';render();window.scrollTo(0,0);return}
case 'back':{
  if(D){
    if(draftDirty()){askDraft(()=>{D=null;render()});return}
    D=null;break;
  }
  const sv=sub;sub=null;
  if(sv&&sv.e&&sv.from){
    mainTab=sv.from;if(sv.p)sub={p:sv.p};
    render();
    if(mainTab==='plan'&&planSub==='ex'&&!sub){uxZurueck(sv.y);requestAnimationFrame(()=>{if(!sub)uxZurueck(sv.y)})}else window.scrollTo(0,sv.y||0);
    return;
  }
  break;
}
case 'nwAutoApply':{
  const e=S2&&S2.ex[+i],nw=String(j);if(!e||!+nw)return;
  let cnt=0;
  e.s.forEach(s=>{if(!s.d&&(!s.tp||s.tp==='W')){s.w=nw;cnt++}});
  saveAct();toast(`Offene Sätze auf ${nw} kg angepasst (${cnt}×)`);break;
}
case 'setType':{
  const e=S2&&S2.ex[+i],s=e&&e.s[+j];if(!s)return;
  const cur=(s.tp==='D'||s.tp==='R')?s.tp:'W';
  const nxt=cur==='W'?'D':(cur==='D'?'R':'W');
  s.tp=nxt;
  if(nxt==='D'&&+j>0){
    const prevW=+e.s[+j-1].w||0;
    if(prevW>0&&(!s.w||+s.w===prevW)){
      const dw=prevW<20?Math.max(2,Math.round(prevW*0.75*2)/2):Math.max(5,Math.round((prevW*0.75)/2.5)*2.5);
      s.w=String(dw);
    }
    toast('Drop-Set (−25 % Last) · separat von e1RM & INOL');
  }else if(nxt==='R'){
    if(+j>0&&!s.w&&e.s[+j-1].w)s.w=e.s[+j-1].w;
    toast('Rest-Pause (15–20 s Pause) · separat von e1RM & INOL');
  }else{
    toast('Regulärer Arbeitssatz');
  }
  saveAct();break;
}
case 'addSpec':{
  const e=S2&&S2.ex[+i];if(!e)return;
  const tp=(j==='D'||j==='R')?j:'D';
  const last=e.s[e.s.length-1];
  const prevW=last&&+last.w?+last.w:0;
  let newW=last?last.w:'';
  if(tp==='D'&&prevW>0){
    const dw=prevW<20?Math.max(2,Math.round(prevW*0.75*2)/2):Math.max(5,Math.round((prevW*0.75)/2.5)*2.5);
    newW=String(dw);
  }
  e.s.push({w:newW,r:last?last.r:'',rir:'0',tp,d:0});
  saveAct();toast(tp==='D'?'Drop-Set hinzugefügt (−25 % Last)':'Rest-Pause-Satz hinzugefügt (20 s Pause)');break;
}
case 'pltOpen':{
  const ei=+i,sj=+j,e=S2&&S2.ex[ei];if(!e)return;
  if(pltOpen&&pltOpen.i===ei&&pltOpen.j===sj){pltOpen=null;break}
  const s=e.s[sj]||e.s[0];
  const rx=nwPrescribe(e.id,e.t,sessCfg(),sj);
  const w=(s&&+s.w)?+s.w:(rx.w||60);
  pltOpen={i:ei,j:sj,w,bar:defaultBarFor(e.id)};break;
}
case 'pltOpenW':{
  const ei=+i,w=+j,e=S2&&S2.ex[ei];if(!e)return;
  pltOpen={i:ei,j:-1,w,bar:defaultBarFor(e.id)};break;
}
case 'pltClose':pltOpen=null;break;
case 'pltBar':{
  const b=+i;if(![10,15,20].includes(b))return;
  if(pltOpen)pltOpen.bar=b;
  if(b!==10){S.nw.plates.bar=b;save()}
  break;
}
case 'pltTog':{
  const p=+i;if(!ALL_PLATES.includes(p))return;
  const arr=S.nw.plates.avail;
  const idx=arr.indexOf(p);
  if(idx>=0){if(arr.length>1)arr.splice(idx,1)}else arr.push(p);
  arr.sort((a,b)=>b-a);save();break;
}
case 'noteTog':{
  noteOpen[i]=!noteOpen[i];break;
}
case 'wakeTog':{
  S.nw.wakeLock=!S.nw.wakeLock;save();syncWakeLock();
  toast(S.nw.wakeLock?'Display-Wachhalter während des Trainings aktiv':'Display-Wachhalter deaktiviert');break;
}
case 'fav':tg(S.fav,i);save();break;
case 'favE':tg(S.favE,i);save();break;
case 'arch':tg(S.arch,i);save();break;
case 'wz':wz={s:1,lv:0,n:0,a:''};break;
case 'cat':cat=!cat;break;
case 'ani':fehlerBild={};if(S2.wu)S2.wu.ani=null;S2.ani=S2.ani===+i?null:+i;break;
case 'wuDone':{
  if(!S2||!S2.wu||!S2.wu.items[+i])return;
  const it=S2.wu.items[+i];it.d=it.d?0:1;
  if(S2.wu.items.every(x=>x.d)){S2.wu.open=false;S2.wu.ani=null;toast('Optimales Aufwärmen komplett!')}
  saveAct();break;
}
case 'wuAll':{
  if(!S2||!S2.wu)return;
  S2.wu.items.forEach(x=>{x.d=1});S2.wu.open=false;S2.wu.ani=null;saveAct();toast('Aufwärmen komplett abgehakt!');break;
}
case 'wuFold':{
  if(!S2||!S2.wu)return;
  S2.wu.open=S2.wu.open===false?true:false;
  if(!S2.wu.open)S2.wu.ani=null;
  saveAct();break;
}
case 'wuAni':{
  if(!S2||!S2.wu)return;
  S2.ani=null;S2.wu.ani=S2.wu.ani===+i?null:+i;break;
}
case 'wuDrop':{
  if(!S2||!S2.wu)return;
  S2.wu=null;saveAct();toast('Aufwärmen ausgeblendet');break;
}
case 'wuAddNow':{
  if(!S2)return;
  const wu=buildOptimalWarmup({ex:S2.ex.map(e=>[e.id,e.s.length,e.t])},null);
  if(wu.skip||!wu.items.length){toast('Für diese Einheit ist kein extra Kraft-Aufwärmen nötig');return}
  S2.wu={label:wu.label,mins:wu.mins,open:true,ani:null,items:wu.items.map(x=>({...x,d:0}))};
  saveAct();toast(`${wu.label} hinzugefügt`);break;
}
case 'anip':aniP=!aniP;{const b=document.querySelector('[data-a="anip"]');if(b)b.textContent=aniP?'Weiter':'Pause'}return;
case 'anispin':aniSpin=!aniSpin;{const b=document.querySelector('[data-a="anispin"]');if(b)b.classList.toggle('p',aniSpin)}return;
case 'anizeig':if(aniSpin){aniSpin=false;const b=document.querySelector('[data-a="anispin"]');if(b)b.classList.remove('p')}if(r3&&r3.zeigMuskel&&aniCur)r3.zeigMuskel(muskelBild(ex(aniCur)).p[0]);return;
case 'catm':fq.m=i;cat=false;break;
case 'wzl':wz.lv=+i;wz.s=2;break;
case 'wzn':wz.n=+i;wz.s=3;break;
case 'wza':wz.a=i;wz.s=4;break;
case 'wzback':if(wz.s===1)wz=null;else wz.s--;break;
case 'wzend':wz=null;break;
case 'new':esq='';D={isNew:1,id:'c'+Date.now(),n:'',goal:'',lv:1,days:[{t:'Tag 1',ex:[]}]};D0=JSON.stringify(D);break;
case 'edit':{const src=S.cus.find(p=>p.id===i);if(!src)return;esq='';D=JSON.parse(JSON.stringify(src));D0=JSON.stringify(D);break}
case 'del':{
  const idx=S.cus.findIndex(p=>p.id===i);if(idx<0)return;
  const rem=S.cus.splice(idx,1)[0],wasFav=S.fav.includes(i);
  S.fav=S.fav.filter(x=>x!==i);save();
  toast('Plan gelöscht',()=>{S.cus.splice(idx,0,rem);if(wasFav&&!S.fav.includes(i))S.fav.push(i);save()});
  break;
}
case 'ax':D.days[i].ex.push([E[0].id,3,'10']);break;
case 'rx':D.days[i].ex.splice(j,1);fixPairs(D.days[i]);break;
case 'rd':D.days.splice(i,1);break;
case 'ad':{let n=D.days.length+1;while(D.days.some(d=>d.t.trim()==='Tag '+n))n++;D.days.push({t:'Tag '+n,ex:[]});break}
case 'sv':if(!D.n.trim()){toast('Bitte einen Plannamen eingeben.');return}if(!D.days.some(d=>d.ex.length)){toast('Bitte mindestens eine Übung hinzufügen.');return}{const badR=D.days.flatMap(d=>d.ex.map(r=>[d,r])).find(([d,r])=>!(Number.isInteger(+r[1])&&+r[1]>=1&&+r[1]<=20));if(badR){toast(`Bitte 1 bis 20 Sätze eintragen (${badR[0].t}: ${ex(badR[1][0]).n}).`);return}}D.days.forEach(d=>d.ex.forEach(r=>{r[1]=+r[1]}));D.days=D.days.filter(d=>d.ex.length);{const k=S.cus.findIndex(p=>p.id===D.id);delete D.isNew;k<0?S.cus.push(D):S.cus[k]=D;save();D=null;toast('Plan gespeichert')}break;
case 'start':{
  const p=all().find(x=>x.id===i),d=p&&p.days[j];
  if(!d||!d.ex.length){toast('Dieser Tag enthält keine Übungen.');return}
  const runCl=()=>{
    const wu=S.nw.autoWarmup?buildOptimalWarmup(d,p):{skip:true};
    S2={pn:p.n,dn:d.t,pid:p.id,di:+j,startedAt:Date.now(),mode:'classic',wu:!wu.skip?{label:wu.label,mins:wu.mins,open:true,ani:null,items:wu.items.map(x=>({...x,d:0}))}:null,ex:d.ex.map(r=>({id:r[0],t:r[2],s:Array.from({length:setN(r[1])},(_,k)=>{const tg=repTargets(r[2]);return {w:'',r:isTimeT(r[2])?'':(tg?tg[Math.min(k,tg.length-1)]:parseInt(r[2])||''),rir:'',d:0}})}))};
    sessFocusIdx=0;sessShowAll=false;stopTimer();saveAct();syncWakeLock();mainTab='tr';sub=null;render();toast(`Start: ${d.t}`);
  };
  if(S2&&S2.ex.some(e=>e.s.some(x=>x.d))){openDlg({title:'Laufendes Training ersetzen?',text:'Es läuft noch ein Training mit erledigten Sätzen. Möchtest du es verwerfen und neu starten?',okLabel:'Neu starten',danger:true,onOk:runCl});return}
  runCl();return;
}
case 'nwPatchBs':{nwPatchBlindSpot(i);break}
case 'chkSet':{chkDraft[i]=+j||3;break}
case 'chkTog':{
  chkOpen=!chkOpen;
  const td=NW_MATH.readinessCheck().todayEntry;
  if(chkOpen&&td)chkDraft={sleep:td.sleep,joints:td.joints,rhr:td.rhr||''};
  break;
}
case 'chkSave':{
  const doSave=()=>{
    const td=today(),rhrVal=+chkDraft.rhr;
    const entry={date:td,sleep:Math.max(1,Math.min(5,+chkDraft.sleep||3)),joints:Math.max(1,Math.min(5,+chkDraft.joints||4)),rhr:(rhrVal>=30&&rhrVal<=140)?Math.round(rhrVal):0};
    if(!Array.isArray(S.readiness))S.readiness=[];
    const idx=S.readiness.findIndex(x=>x.date===td);
    if(idx>=0)S.readiness[idx]=entry;else S.readiness.push(entry);
    chkOpen=false;save();render();toast('Check-in gespeichert');
  };
  if(!S.nw.healthConsent){
    openDlg({title:'Lokale Speicherung (DSGVO)',text:'Schlaf-, Gelenk- und Ruhepuls-Daten werden ausschließlich lokal auf diesem Gerät gespeichert. Einwilligen und Check-in speichern?',okLabel:'Einwilligen & speichern',onOk:()=>{grantConsent();doSave()}});
    return;
  }
  doSave();return;
}
case 'fosterConfirm':{
  const ps=S.nw.pendingSrpe;if(!ps){S.nw.pendingSrpe=null;break}
  const lg=S.log.find(x=>x.id===ps.logId);
  if(lg){lg.sRPE=+ps.sRPE||7;if(!lg.durMin)lg.durMin=+ps.durMin||45}
  if(postSummary&&postSummary.logId===ps.logId){postSummary.sRPE=+ps.sRPE||7;postSummary.tl=Math.round((+ps.sRPE||7)*(+ps.durMin||45))}
  S.nw.pendingSrpe=null;save();toast('Foster sRPE bestätigt & gespeichert');break;
}
case 'fosterDismiss':{S.nw.pendingSrpe=null;save();break}
case 'postClose':{postSummary=null;break}
case 'mesoRepTog':{mesoRepOpen=!mesoRepOpen;mesoRepSel=null;break}
case 'mesoRepOpen':{mesoRepOpen=true;mesoRepSel=(S.nw.mesoHistory||[]).slice(-1)[0]||null;dashOpen.meso=true;postSummary=null;appMode='nwos';mainTab='today';dashSub=true;break}
case 'mesoReset':{
  openDlg({title:'Neuen 6-Wochen-Zyklus starten?',text:'Der aktuelle Mesozyklus wird im Verlauf archiviert und die neue Runde startet ab Woche 1.',okLabel:'Neu starten',onOk:()=>{
    archiveMeso();
    resetMesoDays();S.nw.mesoWeek=1;S.nw.mesoStart=today();S.nw.mesoStartTs=Date.now();S.nw.deload=false;mesoRepOpen=false;mesoRepSel=null;
    save();render();toast('Neuer 6-Wochen-Mesozyklus gestartet (Woche 1)');
  }});
  return;
}
case 'done':{
  const exIt=S2.ex[i],s=exIt.s[j],nxtS=exIt.s[+j+1];
  s.d=!s.d;
  if(s.d){
    const lp=lastPerf(exIt.id),ps=lp&&lp.sets&&(lp.sets[j]||lp.sets[lp.sets.length-1]);
    const rx=appMode==='nwos'?nwPrescribe(exIt.id,exIt.t,sessCfg(),+j):null;
    if((s.w===''||s.w==null)){const fw=(rx&&rx.w)||(ps&&ps.w)||'';if(fw)s.w=String(fw)}
    if((s.r===''||s.r==null)){const fr=(rx&&rx.r)||(ps&&ps.r)||(!/Sek|Min|\d\s*m$/.test(exIt.t)?parseInt(exIt.t)||'':'');if(fr)s.r=String(fr)}
    if(appMode==='nwos'&&S.nw.exp==='erfahren'&&(s.rir===''||s.rir==null)&&rx)s.rir=String(rx.rir);
    if(nxtS&&!nxtS.d&&nxtS.tp==='D'){toast('Drop-Set → Gewicht senken & direkt weiter')}
    else if(nxtS&&!nxtS.d&&nxtS.tp==='R'){startTimer(20);toast('Rest-Pause · 20 s Kurzpause')}
    else if(appMode==='nwos'){const rt=nwRestFor(exIt,+i);if(rt>0)startTimer(rt);else toast('Supersatz → Direkt weiter mit Partner-Übung')}
    else startTimer(pause);
    if(!sessShowAll&&exIt.s.every(x=>x.d)){
      const nxtEx=S2.ex.findIndex((exX,idx)=>idx>+i&&exX.s.some(x=>!x.d));
      trEdit=false;trMore=false;S2.ani=null;S2.swp=null;
      if(nxtEx>=0)sessFocusIdx=nxtEx;
      else{const anyOpen=S2.ex.findIndex(exX=>exX.s.some(x=>!x.d));if(anyOpen>=0)sessFocusIdx=anyOpen}
    }
  }
  saveAct();break;
}
case 'expWkCsv':expWeeklyCsv();return;
case 'goBody':{mainTab='prog';progSub='body';sub=null;break}
case 'nutrAutoP':{S.nutr.protG=0;save();toast('Protein-Faktor auf Automatik gesetzt');break}
case 'nutrSyncBody':{
  const lw=bwAt(today());
  if(lw>0)S.nutr.kg=lw;
  if(+S.h>=120&&+S.h<=230)S.nutr.h=+S.h;
  save();toast('Aktuelle Körperdaten übernommen');break;
}
case 'rmrCmpTog':{rmrCmpOpen=!rmrCmpOpen;break}
case 'nutrCalApply':{
  const d=+i||0;if(!d||(S.nutr.calTs&&Date.now()<+S.nutr.calTs+14*864e5))return;
  S.nutr.calTs=Date.now();
  S.nutr.calAdj=Math.max(-800,Math.min(800,(+S.nutr.calAdj||0)+d));
  save();toast(`TDEE empirisch angepasst (${S.nutr.calAdj>0?'+':''}${S.nutr.calAdj} kcal)`);break;
}
case 'nutrCalReset':{S.nutr.calAdj=0;S.nutr.calTs=0;save();toast('Empirische Kalibrierung zurückgesetzt');break}
case 'nwInfoTab':{nwInfoTab=['train','safety','nutr','gloss'].includes(i)?i:'train';break}
case 'goSafety':{
  mainTab='more';moreSub='safety';nwInfoTab='safety';sub=null;
  render();
  setTimeout(()=>{const el=document.getElementById('safetyDomCard');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},40);
  return;
}
case 'goGloss':{
  mainTab='more';moreSub='gloss';nwInfoTab='gloss';sub=null;glFocusId='';break;
}
case 'glOpen':{
  glModal=GL_MAP[i]?i:'';renderGlossModal();return;
}
case 'glClose':{
  glModal='';renderGlossModal();return;
}
case 'glJump':{
  const gid=GL_MAP[i]?i:'';
  glModal='';renderGlossModal();
  mainTab='more';moreSub='gloss';nwInfoTab='gloss';sub=null;glQ='';glCat='all';glLetter='';glFocusId=gid;
  render();
  if(gid)setTimeout(()=>{const el=document.getElementById('gl_'+gid);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})},40);
  return;
}
case 'glCat':{glCat=GL_CATS[i]?i:'all';glLetter='';glFocusId='';break}
case 'glLet':{glLetter=String(i||'');glFocusId='';break}

case 'fibSort':{fibSort=['port','100g','si'].includes(i)?i:'port';break}
case 'goNutrGuide':{mainTab='more';moreSub='nutr';nwInfoTab='nutr';sub=null;break}
case 'nutrDayTog':{cockpitDay=nutrTodayIsTrain()?'rest':'train';break}
case 'fd':{if(foodAct(i))return;break}
case 'fehlerW':{const [id,k]=i.split(':');fehlerBild=k&&FE[k]?{id,k}:{};break}
case 'griffW':{
  const v=GRIFF_FAM.flat().find(v=>v.ex+':'+(v.k||'')===i);if(!v)return;
  fehlerBild={};
  if(v.k){S.grf={...S.grf,[v.ex]:v.k};save()}
  if(sub&&sub.e&&sub.e!==v.ex){sub.e=v.ex;if(uxOffen())uxLast=v.ex}
  break;
}
case 'descMode':S.nw.descMode=i==='focus'?'focus':'steps';save();break;
case 'goNutr':{
  fdNav=[];
  mainTab='prog';progSub='body';sub=null;
  render();
  setTimeout(()=>{const el=document.getElementById('nutrCard');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},40);
  return;
}
case 'nwRelPick':{nwRelEx=i;break}
case 'updLaden':{location.reload();return}
case 'updSpaeter':{updWeg=updNeu;break}
case 'updCheck':{
  updWeg='';toast('Suche nach einer neuen Version …');
  updSuchen(true).then(r=>{
    render();
    toast(r==='neu'?(S2?`Version ${updNeu} ist da. Du kannst sie nach dem Training laden.`:`Version ${updNeu} ist da. Tippe oben auf „Jetzt laden“.`):r==='aktuell'?'Du hast die neueste Version':r==='aus'?'Die Suche geht nur in der installierten App oder im Browser über das Internet':'Keine Verbindung. Versuch es später noch einmal.');
    if(r==='neu'&&!S2)window.scrollTo(0,0);
  });
  return;
}
case 'langTog':{
  S.nw.langLevel=isNormalLang()?'fach':'normal';
  save();
  if(glModal)renderGlossModal();if(obOpen)renderOnbModal();
  toast(isNormalLang()?'Normale Sprache aktiv (ohne Abkürzungen)':'Fachsprache aktiv');
  break;
}
case 'obOpen':{
  obDraft=obInitDraft();obStep=1;obOpen=true;renderOnbModal();return;
}
case 'obSkip':{
  obOpen=false;obDraft=null;S.nw.onboarded=true;save();renderOnbModal();toast('Einleitung übersprungen — du kannst alles frei selbst wählen.');break;
}
case 'obNext':{
  if(obStep<5)obStep++;
  renderOnbModal();
  const sh=document.querySelector('#onbModal .ob-sheet');if(sh)sh.scrollTop=0;
  return;
}
case 'obPrev':{
  if(obStep>1)obStep--;
  renderOnbModal();
  const sh=document.querySelector('#onbModal .ob-sheet');if(sh)sh.scrollTop=0;
  return;
}
case 'obSet':{
  if(!obDraft||!i)return;
  const [k,val]=String(i).split(':');
  if(k==='days')obDraft.days=Math.max(2,Math.min(6,+val||3));
  else if(k)obDraft[k]=val;
  if(k!=='targetMode')obDraft.pickIdx=0;
  renderOnbModal();return;
}
case 'obGuard':{
  if(!obDraft||!obDraft.guard||!i)return;
  obDraft.guard[i]=!obDraft.guard[i];obDraft.pickIdx=0;
  renderOnbModal();return;
}
case 'obPick':{
  if(!obDraft)return;
  obDraft.pickIdx=+i||0;renderOnbModal();return;
}
case 'obApply':{
  obApplySelection();break;
}
case 'setLang':{
  S.nw.langLevel=(i==='fach')?'fach':'normal';
  save();
  if(glModal)renderGlossModal();if(obOpen)renderOnbModal();
  toast(isNormalLang()?'Normale Sprache aktiv (ohne Abkürzungen)':'Fachsprache aktiv');
  break;
}
case 'theme':{const nt=curTheme==='dark'?'light':'dark';applyTheme(nt);try{localStorage.setItem('fp2_theme',nt)}catch(x){}if(aniCur&&r3)startAni(aniCur);if(gripModal)startGrip3D('gripModStage',gripModal);else if(mainTab==='plan'&&planSub==='grips'&&document.getElementById('gripGalStage'))startGrip3D('gripGalStage',gripSel);return}
case 'logTog':openLog[i]=!openLog[i];break;
case 'pickEx':statEx=i;break;
case 'addset':{const arr=S2.ex[i].s,last=arr[arr.length-1];arr.push({w:last?last.w:'',r:last?last.r:'',rir:last&&last.rir!=null?last.rir:'',d:0});saveAct();break}
case 'rmset':{
  if(S2&&S2.ex[i]&&S2.ex[i].s.length>1){
    const rem=S2.ex[i].s.splice(j,1)[0];saveAct();
    toast('Satz entfernt',()=>{if(S2&&S2.ex[i]){S2.ex[i].s.splice(j,0,rem);saveAct()}});
  }
  break;
}
case 'copyLast':{const e=S2.ex[i],lp=lastPerf(e.id);if(lp&&lp.sets.length){e.s.forEach((s,k)=>{const ps=lp.sets[k]||lp.sets[lp.sets.length-1];if(ps){if(ps.w)s.w=String(ps.w);if(ps.r)s.r=String(ps.r)}});saveAct();toast('Letzte Werte übernommen')}break}
case 'swapOpen':S2.swp=S2.swp===+i?null:+i;break;
case 'swapDo':{
  const k=+j,e=S2&&S2.ex[k];if(!e||!ex(i))return;
  if(e.id===i){S2.swp=null;break}
  const done=e.s.filter(s=>s.d),open=e.s.filter(s=>!s.d);
  if(!open.length){S2.swp=null;toast('Alle Sätze dieser Übung sind schon erledigt.');break}
  const orig=e.origId||e.id,prev=S2.ex[k-1];
  const mk=n=>appMode==='nwos'?nwMkSets(i,e.t,n,sessCfg()):Array.from({length:n},(_,q)=>{const tg=repTargets(e.t);return {w:'',r:isTimeT(e.t)?'':(tg?tg[Math.min(done.length+q,tg.length-1)]:parseInt(e.t)||''),rir:'',d:0}});
  if(!done.length&&prev&&prev.id===i&&prev.splitOf===orig){ // zurück zur Übung mit schon erledigten Sätzen
    prev.s.push(...mk(open.length));delete prev.splitOf;S2.ex.splice(k,1);sessFocusIdx=k-1;
  }else{
    const ne={id:i,t:e.t,note:'',ss:e.ss||'',s:mk(open.length)};
    if(i!==orig)ne.origId=orig;
    if(done.length){e.s=done;e.splitOf=orig;S2.ex.splice(k+1,0,ne);sessFocusIdx=k+1}
    else{S2.ex[k]=ne;sessFocusIdx=k}
  }
  S2.swp=null;S2.ani=null;pltOpen=null;noteOpen={};nwOpenWu={};saveAct();
  toast(done.length?`Getauscht. ${done.length===1?'1 erledigter Satz bleibt':done.length+' erledigte Sätze bleiben'} bei ${ex(e.id).n}.`:'Übung getauscht');break;
}
case 'tadj':{initAudio();if(tmEnd){const nt=tmEnd+(+i)*1000;if(nt<=Date.now())stopTimer();else{tmEnd=nt;if(left+(+i)>tmDur)tmDur=left+(+i);saveAct();syncTimer()}}return}
case 'cancel':{
  openDlg({title:'Training abbrechen?',text:'Alle nicht gespeicherten Sätze dieser Einheit gehen verloren.',okLabel:'Verwerfen',danger:true,onOk:()=>{S2=null;pltOpen=null;stopTimer();syncWakeLock();render();toast('Training verworfen')}});
  return;
}
case 'skip':stopTimer();return;
case 'fin':{if(!finishSess('classic'))return;mainTab='prog';progSub='log';break}
case 'dlog':{
  const idx=S.log.findIndex(x=>x.id==i);if(idx<0)return;
  const rem=S.log.splice(idx,1)[0];delete openLog[i];save();
  toast('Training gelöscht',()=>{S.log.splice(idx,0,rem);save()});
  break;
}
case 'addb':{
  const val=q=>{const el=$(q),v=String(el.value).trim().replace(',','.');return el.validity&&el.validity.badInput?NaN:(v===''?0:+v)};
  const kg=val('#bk'),h=val('#bh');
  if(!kg&&kg===0){toast('Bitte ein Gewicht eingeben.');return}
  if(!okKg(kg)){toast('Bitte ein Gewicht zwischen 30 und 250 kg eingeben.');return}
  if(h!==0&&!okH(h)){toast('Bitte eine Größe zwischen 120 und 230 cm eingeben.');return}
  const doAdd=()=>{if(h){S.h=h;S.nutr.h=h}const old=S.body.find(b=>b.date===today());if(old)old.kg=kg;else S.body.push({id:Date.now(),date:today(),kg});S.nutr.kg=kg;save();render();toast('Körperdaten gespeichert & Rechner aktualisiert')};
  if(!S.nw.healthConsent){
    openDlg({title:'Lokale Speicherung (DSGVO)',text:'Körperdaten werden ausschließlich lokal auf diesem Gerät gespeichert. Einwilligen und speichern?',okLabel:'Einwilligen & speichern',onOk:()=>{grantConsent();doAdd()}});
    return;
  }
  doAdd();return;
}
case 'db':{
  const idx=S.body.findIndex(x=>x.id==i);if(idx<0)return;
  const rem=S.body.splice(idx,1)[0];save();
  toast('Gewichtseintrag gelöscht',()=>{S.body.splice(idx,0,rem);save()});
  break;
}
case 'bkSnooze':{const b=getBk();b.snoozeUntil=Date.now()+7*864e5;setBk(b);toast('Erinnerung für 7 Tage pausiert');break}
case 'exp':exp();return;
case 'saveRetry':{if(save()){saveAct();toast('Alles gespeichert')}else toast('Speichern klappt noch nicht. Lade bitte ein Backup herunter.');return}
case 'rawExp':{dlFile('fitness-planer-rohdaten-'+today()+'.txt',new Blob([loadErrRaw||''],{type:'text/plain'}));return}
case 'loadErrOk':{
  const go=()=>{loadErrRaw=null;saveBlocked=false;showNotice();render()};
  if(!saveBlocked){go();return}
  openDlg({title:'Neu anfangen?',text:'Der alte, nicht lesbare Stand wird beim nächsten Speichern überschrieben. Lade vorher die Rohdaten herunter.',okLabel:'Neu anfangen',danger:true,onOk:go});return;
}
case 'nutrConsent':{grantConsent();save();toast('Angaben gespeichert');break}
case 'expCsv':expCsv();return}
render()}
