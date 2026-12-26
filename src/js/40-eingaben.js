document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;e.preventDefault();act(t.dataset.a,t.dataset.i,+t.dataset.j)});
const RF=['flv','ffav','fpq','farch','esq','fart','fm','statEx','logq','nw_goal','nw_exp','nw_days','nw_equip','nw_focus','nw_exp_m','nw_dup','nw_deload','nw_mauto','auto_wu','no_abbr','ob_wu','ob_nutr','ob_sex','ob_age','ob_h','ob_kg','ob_consent','foster_rpe','nw_km','nw_volm','nw_breath','nw_consent','nw_srpe','nw_dur','nwx_q','nwx_pat','nwx_m','nwx_safe','nwx_rom','nwx_lat','nwx_eq','nwp_q','nwp_goal','gl_q','nwp_days','nwp_equip','nw_addq','plt_w','nw_relex','nutr_sex','nutr_age','nutr_h','nutr_kg','nutr_bf','nutr_act','nutr_goal','nutr_pg','nutr_meals','nutr_cyc','nutr_td','nutr_sp','nutr_diet','nutr_rmr','nwc_w','nwc_r','nwc_rir','log_srpe','log_dur'];
document.addEventListener('change',e=>{const t=e.target,f=t.dataset.f;if(!f)return;const i=t.dataset.i,j=t.dataset.j,v=t.type==='checkbox'?t.checked:t.value;
if(f==='flv')fq.lv=v;else if(f==='fpq')fq.pq=v;else if(f==='ffav')fq.fav=v;else if(f==='fart')fq.art=v;else if(f==='fm')fq.m=v;else if(f==='farch')fq.arch=v;else if(f==='esq')esq=v;else if(f==='statEx')statEx=v;else if(f==='logq')logq=v;
else if(f==='nw_goal'){S.nw.goal=v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nw_exp'){S.nw.exp=v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nw_days'){S.nw.days=+v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nw_equip'){S.nw.equip=v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nw_focus'){S.nw.focus=v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nwp_q')nwPlanF.q=v;else if(f==='gl_q'){glQ=v;glFocusId=''}else if(f==='nwp_goal')nwPlanF.goal=v;else if(f==='nwp_days')nwPlanF.days=v;else if(f==='nwp_equip')nwPlanF.equip=v
else if(f==='nw_addq')nwAddQ=v
else if(f==='plt_w'){if(pltOpen)pltOpen.w=Math.max(0,Math.min(1000,+String(v).replace(',','.')||0))}
else if(f==='ex_note'){if(!S.notes)S.notes={};const val=String(v).trim().slice(0,220);if(val)S.notes[i]=val;else delete S.notes[i];save();return}
else if(f==='nw_exp_m'){S.nw.express=v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nw_dup'){S.nw.dup=v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nw_deload'){S.nw.deload=v;nwGenPlan=nwGeneratePlan();save()}
else if(f==='nw_mauto'){S.nw.mesoAuto=v;save()}
else if(f==='auto_wu'){S.nw.autoWarmup=!!v;save();toast(v?'Optimales Aufwärmen aktiviert':'Aufwärmen bei Planstart deaktiviert')}
else if(f==='no_abbr'){S.nw.noAbbr=!!v;save();toast(v?'Abkürzungen werden ausgeschrieben':'Abkürzungen in Fachsprache erlaubt')}
else if(f==='ob_wu'){if(obDraft){obDraft.autoWarmup=!!v;renderOnbModal()}return}
else if(f==='ob_nutr'){if(obDraft){obDraft.useNutr=!!v;renderOnbModal()}return}
else if(f==='ob_sex'){if(obDraft){obDraft.sex=v}return}
else if(f==='ob_age'){if(obDraft){obDraft.age=v}return}
else if(f==='ob_h'){if(obDraft){obDraft.h=v}return}
else if(f==='ob_kg'){if(obDraft){obDraft.kg=v}return}
else if(f==='ob_consent'){if(obDraft){obDraft.consent=!!v}return}
else if(f==='chk_rhr'){chkDraft.rhr=v;return}
else if(f==='foster_rpe'){if(S.nw.pendingSrpe){S.nw.pendingSrpe.sRPE=+v;save()}}
else if(f==='nw_km'){S.nw.hybridKm=+v;save()}
else if(f==='nw_volm'){S.nw.volMode=v;save()}
else if(f==='nw_breath'){S.nw.breath=v;save()}
else if(f==='nw_consent'){
  if(v){grantConsent();save();toast('Einwilligung (DSGVO Art. 9) gespeichert')}
  else{
    const has=S.body.length||S.h||S.nutr.kg||S.nutr.h||S.nutr.bf||S.readiness.length||S.food.log.length||Object.keys(S.food.hist).length;
    const off=()=>{
      S.nw.healthConsent=false;S.nw.consentTs=0;S.body=[];S.h='';S.readiness=[];S.food.log=[];S.food.hist={};nutrTmp={};
      const d=NUTR_DEF();['sex','age','h','kg','bf','calAdj','calTs'].forEach(k=>{S.nutr[k]=d[k]});
      chkDraft={sleep:4,joints:4,rhr:''};save();render();toast('Einwilligung widerrufen, Körperdaten gelöscht');
    };
    if(!has){off();return}
    openDlg({title:'Einwilligung widerrufen?',text:'Dabei werden Körpergewicht, Größe, deine Angaben im Ernährungsrechner, das Ernährungstagebuch und alle Check-ins von diesem Gerät gelöscht. Deine Trainings und Pläne bleiben. Das lässt sich nicht rückgängig machen.',okLabel:'Löschen',cancelLabel:'Abbrechen',danger:true,onOk:off,onCancel:()=>render()});
    return;
  }
}
else if(f==='nw_srpe'&&S2){S2.sRPE=+v;saveAct()}
else if(f==='nw_dur'&&S2){S2.durMin=Math.max(5,Math.min(240,+v||45));S2.durManual=true;saveAct()}
else if(f==='nw_wu'){nwOpenWu[i]=v;return}
else if(f==='nw_ramp'){nwRampDone[i]=v;return}
else if(f==='nwx_q')nwExF.q=v;else if(f==='nwx_pat')nwExF.pat=v;else if(f==='nwx_m')nwExF.m=v;else if(f==='nwx_safe')nwExF.safe=v;else if(f==='nwx_rom')nwExF.rom=v;else if(f==='nwx_lat')nwExF.lat=v;else if(f==='nwx_eq')nwExF.eq=v;
else if(f==='nw_relex')nwRelEx=v;
else if(f==='nutr_sex'){setNutr('sex',v);save()}
else if(f==='nutr_age'){setNutr('age',Math.max(14,Math.min(95,Math.round(+v||25))));save()}
else if(f==='nutr_h'){setNutr('h',okH(v)?+v:'');if(S.nw.healthConsent&&okH(v))S.h=+v;save()}
else if(f==='nutr_kg'){setNutr('kg',okKg(v)?+v:'');save()}
else if(f==='nutr_bf'){setNutr('bf',(v!==''&&isFinite(+v)&&+v>=4&&+v<=60)?+v:'');save()}
else if(f==='nutr_act'){S.nutr.act=+v||1.55;save()}
else if(f==='nutr_goal'){S.nutr.goal=v;save()}
else if(f==='nutr_pg'){S.nutr.protG=+Number(v).toFixed(1);save()}
else if(f==='nutr_meals'){S.nutr.meals=+v||4;save()}
else if(f==='nutr_cyc'){S.nutr.cycle=v;save()}
else if(f==='nutr_td'){S.nutr.trainDays=+v||0;save()}
else if(f==='nutr_sp'){S.nutr.cycleSpread=v;save()}
else if(f==='nutr_diet'){S.nutr.diet=v;save()}
else if(f==='nutr_rmr'){S.nutr.rmrMode=v;save()}else if(f==='nwc_w')nwCalc.w=+v||0;else if(f==='nwc_r')nwCalc.r=+v||1;else if(f==='nwc_rir')nwCalc.rir=+v||0;
else if(f==='log_srpe'){const lg=S.log.find(x=>x.id==i);if(lg){lg.sRPE=v===''?undefined:+v;save()}}
else if(f==='log_dur'){const lg=S.log.find(x=>x.id==i);if(lg){lg.durMin=v===''?undefined:+v;save()}}
else if(f==='pause'){if(appMode==='nwos'&&S2){S2.rest=+v||0;saveAct();render()}else{pause=+v||60;saveAct()}}else if(f==='anis')aniS=+v;else if(f==='aniv'){aniV=v;if(aniCur)startAni(aniCur)}else if(f==='anilin'){aniLines=v;if(r3&&r3.setLines)r3.setLines(v)}else if(f==='animu'){aniMUon=v;{const z=document.getElementById('aniSt');if(z)z.style.display=v?'none':''}if(aniCur)startAni(aniCur)}else if(f==='anig'){aniGuides=v;if(aniCur)startAni(aniCur)}else if(f==='anist'){aniStyle=v==='anat'?'anat':'sport';if(aniCur)startAni(aniCur)}else if(f==='sw'){S2.ex[i].s[j].w=v;saveAct();if(appMode==='nwos')schedLive()}else if(f==='sr'){S2.ex[i].s[j].r=v;saveAct();if(appMode==='nwos')schedLive()}else if(f==='srir'){S2.ex[i].s[j].rir=v;saveAct();if(appMode==='nwos')schedLive()}
else if(f==='imp'){imp(t.files[0]);t.value='';return}
else if(f==='n'||f==='goal')D[f]=v;else if(f==='lv')D.lv=+v;else if(f==='t')D.days[i].t=v;else if(f[0]==='x'){const r=D.days[i].ex[j];r[+f[1]]=v;if(f==='x0'&&r[3])r[3]=''}
if(RF.includes(f)){if(t.tagName==='INPUT'&&/^(number|text|search)$/.test(t.type))deferRender();else render()}});
document.addEventListener('input',e=>{const t=e.target,f=t.dataset.f;if((f==='sw'||f==='sr'||f==='srir')&&S2){S2.ex[t.dataset.i].s[t.dataset.j][f==='sw'?'w':(f==='sr'?'r':'rir')]=t.value;if(f==='sw'&&pltOpen&&pltOpen.i==t.dataset.i&&pltOpen.j==t.dataset.j)pltOpen.w=+t.value||0;saveAct()}else if(f==='ex_note'){if(!S.notes)S.notes={};const id=t.dataset.i,val=t.value.trim().slice(0,220);if(val)S.notes[id]=val;else delete S.notes[id];save()}else if(f==='chk_rhr'){chkDraft.rhr=t.value}else if(f==='ob_age'||f==='ob_h'||f==='ob_kg'){if(obDraft)obDraft[f.slice(3)]=t.value}
else if(f==='nutr_age'||f==='nutr_h'||f==='nutr_kg'||f==='nutr_bf'||f==='nutr_pg'){
  const v=t.value;
  if(f==='nutr_age')setNutr('age',+v||25);
  else if(f==='nutr_h'){setNutr('h',+v||'');if(S.nw.healthConsent&&okH(v))S.h=+v}
  else if(f==='nutr_kg')setNutr('kg',+v||'');
  else if(f==='nutr_bf')setNutr('bf',v===''?'':(+v||''));
  else if(f==='nutr_pg')S.nutr.protG=+Number(v).toFixed(1);
  save();
  const out=document.getElementById('nutrOut');
  if(out){out.innerHTML=nutrOutHtml(calcNutrition());applyLangDom(out);wrapTables(out)}
}else if(f==='nwx_q'){nwExF.q=t.value;uxFill()
}else if(f==='logq'||f==='nwp_q'||f==='nw_addq'||f==='gl_q'){if(f==='logq')logq=t.value;else if(f==='nwp_q')nwPlanF.q=t.value;else if(f==='gl_q'){glQ=t.value;glFocusId=''}else nwAddQ=t.value;const pos=t.selectionStart;render();const el=document.querySelector('[data-f="'+f+'"]');if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(x){}}}});
