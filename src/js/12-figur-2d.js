const PAT={
sq:{a:'ankle',t:[2,.5,1.5,.5],l:['Runter','Hoch'],A:{ua:90,fa:90},B:{t:35,ua:90,fa:90,th:80,sh:-30}},
hg:{a:'ankle',p:'w',t:[2,.5,1.5,.5],l:['Runter','Hoch'],A:{},B:{t:75,th:12,sh:-4}},
lg:{a:'ankle',p:'w',t:[2,.5,1.5,.5],l:['Runter','Hoch'],A:{th:22,sh:22,th2:-22,sh2:-22},B:{th:80,sh:0,th2:-25,sh2:-100}},
bp:{a:'hip',b:'flat',p:'w',t:[2,.5,1,.5],l:['Senken','Drücken'],A:{t:-90,ua:180,fa:180,th:140,sh:20},B:{t:-90,ua:60,fa:180,th:140,sh:20}},
pu:{a:'ankle',ax:40,t:[2,.5,1,.5],l:['Runter','Hoch'],A:{t:65,th:-65,sh:-65},B:{t:81,ua:-65,fa:70,th:-81,sh:-81}},
ohp:{a:'ankle',p:'w',t:[1,.5,2,.5],l:['Drücken','Senken'],A:{ua:10,fa:180},B:{ua:180,fa:180}},
curl:{a:'ankle',p:'w',t:[1,.5,2,.5],l:['Hoch','Runter'],A:{},B:{fa:150}},
tri:{a:'ankle',p:'h',t:[1,.5,2,.5],l:['Drücken','Zurück'],A:{fa:90},B:{}},
lat:{a:'hip',b:'seat',p:'h',t:[1.5,.5,2,.5],l:['Ziehen','Zurück'],A:{t:-8,ua:180,fa:180,th:90},B:{t:-8,ua:20,fa:170,th:90}},
pull:{a:'wrist',wy:12,p:'b',t:[1.5,.5,2,.5],l:['Hoch','Runter'],A:{ua:180,fa:180},B:{ua:30,fa:180}},
row:{a:'hip',b:'seat',p:'f',t:[1.5,.5,2,.5],l:['Ziehen','Zurück'],A:{ua:90,fa:90,th:80,sh:5},B:{ua:-35,fa:75,th:80,sh:5}},
brow:{a:'ankle',p:'w',t:[1.5,.5,2,.5],l:['Ziehen','Senken'],A:{t:70,th:15,sh:-5},B:{t:70,ua:-70,th:15,sh:-5}},
raise:{a:'ankle',p:'w',t:[1.5,.5,2,.5],l:['Heben','Senken'],A:{},B:{ua:90,fa:90}},
crunch:{a:'hip',hy:118,b:'flat',t:[1.5,.5,2,.5],l:['Hoch','Runter'],A:{t:-90,ua:-100,fa:-100,th:140,sh:20},B:{t:-58,ua:-70,fa:-70,th:140,sh:20}},
scrunch:{a:'hip',b:'seat',t:[1.5,.5,2,.5],l:['Einrollen','Zurück'],A:{ua:20,fa:100,th:90},B:{t:40,ua:20,fa:100,th:90}},
hold:{a:'ankle',ax:40,t:[.5,20,.5,0],l:['Aufbauen','Lösen'],A:{t:78,fa:90,th:-78,sh:-78},B:{t:78,fa:90,th:-78,sh:-78}},
bridge:{a:'ankle',t:[1,1,1.5,.5],l:['Heben','Senken'],A:{t:-90,ua:90,fa:90,th:130,sh:15},B:{t:-115,ua:75,fa:75,th:100,sh:15}},
lpress:{a:'hip',hy:100,b:'seat',nf:1,t:[1.5,.5,2,.5],l:['Drücken','Zurück'],A:{t:-55,ua:30,fa:60,th:150,sh:80},B:{t:-55,ua:30,fa:60,th:115,sh:115}},
lext:{a:'hip',b:'seat',t:[1,.5,2,.5],l:['Strecken','Senken'],A:{ua:30,fa:60,th:90,sh:0},B:{ua:30,fa:60,th:90,sh:90}},
lcurl:{a:'hip',b:'seat',t:[1,.5,2,.5],l:['Beugen','Strecken'],A:{ua:30,fa:60,th:90,sh:85},B:{ua:30,fa:60,th:90,sh:-5}},
calf:{a:'ankle',p:'w',t:[1,1,2,.5],l:['Hoch','Runter'],A:{},B:{dy:-12}}};
Object.assign(PAT,{
dip:{a:'wrist',wy:88,p:'b',t:[2,.5,1.5,.5],l:['Runter','Hoch'],A:{t:12,th:-8,sh:-50},B:{t:22,ua:-45,fa:40,th:-12,sh:-55}},
fp:{a:'ankle',p:'f',t:[1.5,.5,2,.5],l:['Ziehen','Zurück'],A:{ua:90,fa:90},B:{ua:-90,fa:130}},
shrug:{a:'ankle',p:'w',t:[1,1,2,.5],l:['Hoch','Runter'],A:{},B:{sy:6}},
kick:{a:'ankle',p:'w',t:[1,.5,2,.5],l:['Strecken','Zurück'],A:{t:70,ua:-75,fa:0,th:15,sh:-5},B:{t:70,ua:-75,fa:-75,th:15,sh:-5}},
skull:{a:'hip',b:'flat',p:'w',t:[2,.5,1,.5],l:['Senken','Strecken'],A:{t:-90,ua:180,fa:180,th:140,sh:20},B:{t:-90,ua:180,fa:250,th:140,sh:20}},
otri:{a:'ankle',p:'w',t:[1,.5,2,.5],l:['Strecken','Senken'],A:{ua:180,fa:-30},B:{ua:180,fa:-180}},
po:{a:'ankle',p:'h',t:[1.5,.5,2,.5],l:['Ziehen','Zurück'],A:{t:10,ua:150,fa:150},B:{t:10,ua:10,fa:10}},
lraise:{a:'hip',hy:118,b:'flat',t:[1.5,.5,2,.5],l:['Heben','Senken'],A:{t:-90,ua:90,fa:90,th:90,sh:90},B:{t:-90,ua:90,fa:90,th:175,sh:175}},
hlr:{a:'wrist',p:'b',t:[1.5,.5,2,.5],l:['Heben','Senken'],A:{ua:180,fa:180},B:{ua:180,fa:180,th:90,sh:90}},
swing:{a:'ankle',p:'w',t:[.8,.2,.8,.2],l:['Schwingen','Zurück'],A:{t:65,ua:-25,fa:-25,th:15,sh:-5},B:{ua:90,fa:90}},
wsit:{a:'ankle',t:[1,20,1,0],l:['Absenken','Aufstehen'],A:{th:90},B:{th:90}},
bext:{a:'hip',hy:96,t:[1,.5,2,.5],l:['Aufrichten','Senken'],A:{t:115,ua:80,fa:100,th:-65,sh:-65},B:{t:65,ua:80,fa:100,th:-65,sh:-65}},
lkick:{a:'ankle',t:[1,.5,2,.5],l:['Heben','Senken'],A:{ua:90,fa:90},B:{ua:90,fa:90,th2:-45,sh2:-45}}});
Object.assign(PAT,{
dead:{a:'hip',hy:118,b:'flat',t:[2,.5,2,.5],l:['Strecken','Zurück'],A:{t:-90,ua:180,fa:180,th:180,sh:90,th2:180,sh2:90},B:{t:-90,ua:270,fa:270,th:100,sh:100,th2:180,sh2:90}},
vup:{a:'hip',hy:118,b:'flat',t:[1.2,.3,1.5,.5],l:['Hoch','Runter'],A:{t:-90,ua:270,fa:270,th:95,sh:95},B:{t:-25,ua:120,fa:120,th:140,sh:140}},
hollow:{a:'hip',hy:118,b:'flat',t:[.8,20,.8,0],l:['Anspannen','Lösen'],A:{t:-70,ua:250,fa:250,th:105,sh:105},B:{t:-70,ua:250,fa:250,th:105,sh:105}},
sit:{a:'hip',hy:118,b:'flat',t:[1.5,.5,2,.5],l:['Hoch','Runter'],A:{t:-90,ua:-110,fa:-70,th:140,sh:20},B:{t:0,ua:60,fa:90,th:140,sh:20}},
rcrunch:{a:'hip',hy:118,b:'flat',t:[1.2,.5,2,.5],l:['Heben','Senken'],A:{t:-90,ua:90,fa:90,th:150,sh:90},B:{t:-90,ua:90,fa:90,th:175,sh:130,dy:-6}},
bicycle:{a:'hip',hy:118,b:'flat',t:[1,0,1,0],l:['Links','Rechts'],A:{t:-65,ua:-140,fa:-80,th:170,sh:110,th2:100,sh2:100},B:{t:-65,ua:-140,fa:-80,th:100,sh:100,th2:170,sh2:110}},
mc:{a:'wrist',wx:118,wy:110,fl:1,t:[.5,0,.5,0],l:['Links','Rechts'],A:{t:65,th:-65,sh:-65,th2:95,sh2:-30},B:{t:65,th:95,sh:-30,th2:-65,sh2:-65}},
sup:{a:'hip',hy:118,b:'floor',t:[1,1,1.5,.5],l:['Heben','Senken'],A:{t:90,ua:90,fa:90,th:-90,sh:-90},B:{t:78,ua:105,fa:105,th:-102,sh:-102}},
bird:{a:'hip',hy:92,b:'quad',t:[1.5,1,1.5,.5],l:['Strecken','Zurück'],A:{t:90,th:0,sh:-90,th2:0,sh2:-90},B:{t:90,ua:90,fa:90,th:-90,sh:-90,th2:0,sh2:-90}},
sr:{v:'f',p:'w',t:[1.5,.5,2,.5],l:['Heben','Senken'],A:{ua:5,fa:5},B:{ua:88,fa:88}},
hab:{v:'f',t:[1,.5,2,.5],l:['Öffnen','Schließen'],A:{lg:3},B:{lg:26}},
hadd:{v:'f',t:[1,.5,2,.5],l:['Schließen','Öffnen'],A:{lg:26},B:{lg:3}},
sleg:{v:'f',t:[1,.5,2,.5],l:['Heben','Senken'],A:{lg1:3},B:{lg1:35}}});
const sit=k=>({...PAT[k],a:'hip',b:'seat',A:{...PAT[k].A,th:90,sh:0},B:{...PAT[k].B,th:90,sh:0}});
PAT.ohps=sit('ohp');PAT.curls=sit('curl');PAT.raises=sit('raise');
Object.assign(PAT,{
fly:{v:'f',p:'w',c:0,l:['Schließen','Öffnen'],A:{ua:85,fa:85},B:{ua:30,fa:-100}},
pa:{v:'f',c:0,l:['Auseinanderziehen','Zurück'],A:{ua:30,fa:-100},B:{ua:85,fa:85}},
er:{v:'f',c:0,l:['Drehen','Zurück'],A:{fa:-80},B:{fa:60}},
ir:{v:'f',c:0,l:['Drehen','Zurück'],A:{fa:60},B:{fa:-80}},
rt:{v:'f',p:'w',t:[.8,0,.8,0],l:['Links','Rechts'],A:{tw:-30},B:{tw:30}},
sb:{v:'f',p:'w',c:0,l:['Neigen','Aufrichten'],A:{ln:0},B:{ln:25}},
dpo:{a:'hip',b:'flat',p:'w',c:1,l:['Senken','Heben'],A:{t:-90,ua:180,fa:180,th:140,sh:20},B:{t:-90,ua:255,fa:255,th:140,sh:20}},
cpress:{a:'ankle',c:0,l:['Drücken','Zurück'],A:{ua:-80,fa:85},B:{ua:90,fa:90}},
wc:{a:'hip',b:'seat',c:0,l:['Beugen','Strecken'],A:{ua:10,fa:90,th:90,hd:40},B:{ua:10,fa:90,th:90,hd:150}},
walk:{a:'hip',hy:90,fy:150,p:'w',t:[.6,0,.6,0],l:['Schritt','Schritt'],A:{th:22,sh:12,th2:-22,sh2:-22},B:{th:-22,sh:-22,th2:22,sh2:12}},
hang:{a:'wrist',p:'b',t:[.5,20,.5,0],l:['Greifen','Lösen'],A:{ua:180,fa:180},B:{ua:180,fa:180},fx:'ST',sc:1},
scap:{a:'wrist',p:'b',c:0,l:['Hoch','Runter'],A:{ua:180,fa:180},B:{ua:180,fa:180,dy:-6},fx:'T',sc:1},
iw:{a:'ankle',ax:40,t:[1.5,.5,1.5,.5],l:['Vorlaufen','Zurücklaufen'],A:{},B:{t:65,th:-65,sh:-65}},
tap:{a:'ankle',ax:40,t:[.8,.2,.8,.2],l:['Antippen','Zurück'],A:{t:65,th:-65,sh:-65},B:{t:65,th:-65,sh:-65,ua:70,fa:150}},
splus:{a:'ankle',ax:40,c:0,l:['Hochschieben','Zurück'],A:{t:65,th:-65,sh:-65},B:{t:65,th:-65,sh:-65,sy:5}},
upd:{a:'ankle',ax:40,t:[.8,.2,.8,.2],l:['Hochdrücken','Absenken'],A:{t:78,fa:90,th:-78,sh:-78},B:{t:65,th:-65,sh:-65}},
rr:{a:'ankle',ax:40,p:'w',c:0,l:['Rudern','Senken'],A:{t:65,th:-65,sh:-65},B:{t:65,ua:-70,th:-65,sh:-65}},
roll:{a:'ankle',ax:40,c:1,l:['Ausrollen','Zurück'],A:{t:30,ua:20,fa:20,th:-10,sh:-90},B:{t:85,ua:95,fa:95,th:-70,sh:-90}},
nord:{a:'ankle',ax:40,c:1,l:['Absenken','Hochkommen'],A:{ua:20,fa:20,sh:-90},B:{t:80,ua:100,fa:100,th:-75,sh:-90}},
tga:{a:'hip',hy:118,b:'flat',p:'w',c:0,l:['Aufstehen','Zurück'],A:{t:-90,ua:180,fa:180,th:140,sh:20},B:{ua:180,fa:180,th:140,sh:20}},
tt:{a:'hip',hy:118,b:'flat',c:0,l:['Hoch','Runter'],A:{t:-90,ua:-100,fa:-100,th:180,sh:180},B:{t:-55,ua:170,fa:170,th:180,sh:180}},
flut:{a:'hip',hy:118,b:'flat',t:[.5,0,.5,0],l:['Links','Rechts'],A:{t:-90,ua:90,fa:90,th:100,sh:100,th2:118,sh2:118},B:{t:-90,ua:90,fa:90,th:118,sh:118,th2:100,sh2:100}},
vs:{a:'hip',hy:118,b:'flat',t:[.8,20,.8,0],l:['Anspannen','Lösen'],A:{t:-30,ua:90,fa:90,th:130,sh:130},B:{t:-30,ua:90,fa:90,th:130,sh:130}},
tuck:{a:'hip',hy:118,b:'floor',c:0,l:['Einziehen','Strecken'],A:{t:-30,ua:90,fa:90,th:115,sh:115},B:{t:-5,ua:90,fa:90,th:150,sh:60}},
step:{a:'ankle',ay:118,b:'box',c:0,l:['Hochsteigen','Absteigen'],A:{th:60,th2:-5,sh2:-5},B:{th2:60,sh2:-10}},
jsq:{a:'ankle',t:[.5,.1,.5,.4],l:['Abspringen','Landen'],A:{t:35,ua:50,fa:50,th:80,sh:-30},B:{ua:130,fa:130,dy:-10}},
dsq:{...PAT.sq,A:PAT.sq.B,t:[.5,20,.5,0],l:['Absenken','Aufstehen'],c:null},
ps:{a:'ankle',c:1,l:['Absenken','Aufstehen'],A:{ua:90,fa:90},B:{t:30,ua:90,fa:90,th:100,sh:-40,th2:85,sh2:85}},
sbridge:{...PAT.bridge,A:{...PAT.bridge.A,th2:100,sh2:100},B:{...PAT.bridge.B,th2:100,sh2:100}},
donk:{a:'hip',hy:92,b:'quad',c:0,l:['Heben','Senken'],A:{t:90,th:0,sh:-90,th2:0,sh2:-90},B:{t:90,th:-115,sh:-115,th2:0,sh2:-90}},
bcurl:{a:'hip',hy:100,c:0,l:['Beugen','Strecken'],A:{t:-110,ua:60,fa:60,th:105,sh:105},B:{t:-110,ua:60,fa:60,th:105,sh:10}},
srdl:{a:'ankle',p:'w',c:1,l:['Absenken','Aufrichten'],A:{},B:{t:80,th:5,sh:-5,th2:-80,sh2:-80}},
clean:{a:'ankle',p:'w',t:[.7,.3,.9,.3],l:['Hochziehen','Ablassen'],A:{t:65,ua:-25,fa:-25,th:15,sh:-5},B:{ua:15,fa:170}},
snatch:{a:'ankle',p:'w',t:[.8,.3,1.2,.3],l:['Reißen','Ablassen'],A:{t:65,ua:-25,fa:-25,th:15,sh:-5},B:{ua:180,fa:180}},
hpull:{a:'ankle',p:'w',t:[.8,.2,1.2,.3],l:['Hochziehen','Ablassen'],A:{t:65,ua:-25,fa:-25,th:15,sh:-5},B:{ua:90,fa:20}},
thr:{a:'ankle',p:'w',c:0,l:['Aufstehen und drücken','Absenken'],A:{t:30,ua:10,fa:180,th:80,sh:-30},B:{ua:180,fa:180}},
rope:{a:'ankle',t:[.5,0,.5,0],l:['Oben','Unten'],A:{t:20,ua:30,fa:30,th:40,sh:-20},B:{t:20,ua:80,fa:80,th:40,sh:-20}},
sled:{a:'hip',hy:106,fy:152,t:[.6,0,.6,0],l:['Schritt','Schritt'],A:{t:55,ua:95,fa:95,th:-55,sh:-55,th2:80,sh2:-20},B:{t:55,ua:95,fa:95,th:80,sh:-20,th2:-55,sh2:-55}},
arow:{a:'wrist',wx:125,wy:76,p:'b',c:0,l:['Hochziehen','Ablassen'],A:{t:75,ua:180,fa:180,th:-75,sh:-75},B:{t:68,ua:140,fa:170,th:-68,sh:-68},fx:'T',sc:1},
cobra:{a:'hip',hy:118,b:'floor',c:0,l:['Aufrichten','Senken'],A:{t:88,ua:-30,fa:60,th:-90,sh:-90},B:{t:55,th:-90,sh:-90}},
urow:{a:'ankle',p:'w',c:0,l:['Hochziehen','Ablassen'],A:{},B:{ua:80,fa:15}},
rfly:{a:'hip',b:'seat',c:0,l:['Öffnen','Zurück'],A:{ua:90,fa:90,th:90},B:{ua:88,fa:88,th:90}},
wang:{v:'f',c:0,l:['Hochschieben','Zurück'],A:{ua:76,fa:172},B:{ua:158,fa:176}},
// Aufwärmen und Mobilität (mob): fließend, ohne Heben und Ablassen
jack:{v:'f',mob:1,t:[.5,.05,.5,.05],l:['Auseinander','Zusammen'],A:{ua:8,fa:8,lg:2},B:{ua:166,fa:166,lg:20}},
cat:{a:'hip',hy:92,b:'quad',mob:1,t:[2,.6,2,.6],l:['Rücken rund','Durchhängen'],A:{t:70,th:0,sh:-90},B:{t:84,th:0,sh:-90}},
lrot:{a:'hip',hy:126,fy:152,mob:1,t:[2,1,2,.6],l:['Aufdrehen','Ellbogen zum Fuß'],A:{t:66,ua:10,fa:60,th:100,sh:0,th2:-65,sh2:-72},B:{t:54,ua:178,fa:178,th:100,sh:0,th2:-65,sh2:-72}},
trot:{a:'hip',hy:92,b:'quad',mob:1,t:[1.8,.8,1.8,.5],l:['Aufdrehen','Zurückdrehen'],A:{t:76,ua:30,fa:120,th:0,sh:-90},B:{t:76,ua:170,fa:60,th:0,sh:-90}},
armk:{v:'f',mob:1,lin:1,t:[1.1,0,1.1,0],l:['Kreisen','Kreisen'],A:{ua:100,fa:100},B:{ua:76,fa:76}},
schk:{a:'ankle',mob:1,lin:1,t:[1.6,0,1.6,0],l:['Hoch und zurück','Runter und vor'],A:{},B:{sy:5}},
pend:{a:'hip',hy:87,fy:152,mob:1,t:[.9,.05,.9,.05],l:['Vor','Zurück'],A:{ua:15,fa:60,th:0,sh:0,th2:-30,sh2:-54},B:{ua:15,fa:60,th:0,sh:0,th2:58,sh2:50}}});
PAT.sqb={...PAT.sq,A:{...PAT.sq.A,ua:-60,fa:120},B:{...PAT.sq.B,ua:-60,fa:120}};
const MET={sq:{c:1,fx:'ZT',gx:1},hg:{c:1,fx:'KT'},lg:{c:1,fx:'ZT',gx:1},bp:{c:1,fx:'HS',sc:1},pu:{c:1,fx:'T'},ohp:{c:0,fx:'HT'},curl:{c:0,fx:'EST'},tri:{c:0,fx:'ES'},lat:{c:0,fx:'HT',sc:1},pull:{c:0,fx:'T',sc:1},row:{c:0,fx:'HT',sc:1},brow:{c:0,fx:'HT',sc:1},raise:{c:0,fx:'ET'},crunch:{c:0,fx:'H'},scrunch:{c:0,fx:'H'},bridge:{c:0,fx:'Z'},lpress:{c:0,fx:'H',gx:2},lext:{c:0,fx:'HK'},lcurl:{c:0,fx:'HK'},calf:{c:0,fx:'KT'},dip:{c:1,fx:'T',sc:1},fp:{c:0,fx:'ST',sc:1},shrug:{c:0,fx:'ET'},kick:{c:0,fx:'EST'},skull:{c:1,fx:'ES'},otri:{c:0,fx:'ES'},po:{c:0,fx:'T'},lraise:{c:0,fx:'T'},hlr:{c:0,fx:'T',sc:1},vup:{c:0},sit:{c:0,fx:'H'},rcrunch:{c:0},sup:{c:0},bird:{c:0,fx:'T'},sr:{c:0,fx:'E'},hab:{c:0},hadd:{c:0},sleg:{c:0},lkick:{c:0,fx:'T'},dead:{c:0,fx:'T'},hold:{fx:'T'},sqb:{c:1,fx:'ZT',gx:1},dsq:{fx:'ZT',gx:1},ps:{fx:'ZT',gx:1},step:{fx:'ZT'},srdl:{fx:'KT'},thr:{fx:'ZT'},urow:{fx:'T'},cpress:{fx:'T'},rfly:{fx:'HT',sc:1},rr:{fx:'T'},nord:{fx:'K'},roll:{fx:'K'}};
Object.keys(PAT).forEach(k=>{PAT[k].k=k;Object.assign(PAT[k],MET[k]||(k.endsWith('s')&&MET[k.slice(0,-1)])||{})});
const MET2={fly:{fx:'TS',sc:1},bext:{c:0,fx:'HT'},wc:{fx:'E'},rt:{fx:'HT'},bicycle:{fx:'H'},mc:{fx:'ST'},hab:{fx:'H'},sup:{fx:'H'},jsq:{fx:'T',gx:1},wsit:{fx:'TZ',gx:1},sleg:{fx:'HT'},sbridge:{c:0,fx:'Z'},donk:{fx:'ST'},vup:{fx:'H'},hollow:{fx:'HT'},swing:{fx:'T'},dpo:{fx:'HS',sc:1},walk:{fx:'ST'},tap:{fx:'T'},iw:{fx:'T'},flut:{fx:'H'},tt:{fx:'H'},sb:{fx:'Z'},tga:{fx:'T'},pa:{fx:'T',sc:1},snatch:{fx:'T'},clean:{fx:'T'},rope:{fx:'T'},sled:{fx:'T'},vs:{fx:'HT'},er:{fx:'E'},ir:{fx:'E'},hadd:{fx:'H'},bcurl:{fx:'S'},hpull:{fx:'T'},rcrunch:{fx:'S'},upd:{fx:'T'},tuck:{fx:'H'},wang:{fx:'T'},splus:{fx:'T'},cobra:{fx:'H'},step:{gx:1},thr:{gx:1}};
Object.keys(MET2).forEach(k=>PAT[k]&&Object.assign(PAT[k],MET2[k]));


const ANI={'hampelmann':'jack','katzekuh':'cat','ausfallrot':'lrot','thoraxrot':'trot','armkreisen':'armk','schulterkreisen':'schk','beinpendel':'pend','bank':'bp','liege':'pu','latzug':'lat','rudern':'row','klimm':'pull','kreuz':'hg','schulter':'ohp','seit':'sr','curl':'curl','trizeps':'tri','knie':'sqb','presse':'lpress','aus':'lg','waden':'calf','hueft':'bridge','plank':'hold','crunch':'crunch','schraeg':'bp','khbank':'bp','brustpresse':'bp','khrudern':'brow','langrudern':'brow','tbar':'brow','latuntergriff':'lat','frontheben':'raise','arnold':'ohps','lhschulter':'ohp','hammer':'curl','langcurl':'curl','konzcurl':'curls','engbank':'bp','kabelcrunch':'scrunch','frontknie':'sqb','goblet':'sq','bulgar':'lg','rdl':'hg','beinstrecker':'lext','beinbeuger':'lcurl','sitzwaden':'calf','hipthrust':'bridge','sumo':'hg','knieliege':'pu','diamant':'pu','inclinepush':'pu','declinepush':'pu','airsquat':'sq','ausfallrueck':'lg','situp':'sit','wadenein':'calf','khkreuz':'hg','kbpress':'ohp','khknie':'sq','khlunge':'lg','khschraeg':'bp','zottman':'curl','inclinecurl':'curls','khvorg':'brow','floorpress':'bp','goodmorning':'hg','sumosq':'sq','khseit':'sr','khsitz':'ohps','khsplit':'lg','khhueft':'bridge','khwade':'calf','khrdl':'hg','khalt':'curl','khrudernst':'brow','lhlunge':'lg','pendlay':'brow','revcurl':'curl','zercher':'sq','lhdecline':'bp','lhmilitary':'ohp','kbrudern':'brow','bandrudern':'row','bandcurl':'curl','ballcrunch':'crunch','bauchpresse':'scrunch','schraegcrunch':'crunch','klimmbreit':'pull','klimmeng':'pull','latzugeng':'lat','seilrudern':'row','einarmkabel':'lat','kbrudernbeide':'brow','multipresse':'sq','hacksquat':'sq','beinpresseein':'lpress','beinbeugerstehend':'lcurl','wadenpresse':'calf','wadenstehend':'calf','minibandsq':'sq','minibruecke':'bridge','slingkniebeuge':'sq','slingausfall':'lg','multibank':'bp','schraegmasch':'bp','ballliege':'pu','slingliege':'pu','schulterpresse':'ohps','seithebenkabel':'sr','kbdoppel':'ohp','frontkabel':'raise','scottcurl':'curls','kabelcurl':'curl','pushdownrev':'tri','trizepsmasch':'tri','szcurl':'curl','ballkniebeuge':'sq','ballbruecke':'bridge','ballplank':'hold','ballbank':'bp','khcurlsitz':'curls','khdrueckenein':'ohp','khbankeng':'bp','lhrudernunter':'brow','lhoverhead':'sq','lhfrontheben':'raise','lhhipbridge':'bridge','lhfloor':'bp','kbausfall':'lg','kbfloorpress':'bp','sandbagkniebeuge':'sq','sandbaggm':'hg','sandbagpress':'ohp','wandliege':'pu','negklimm':'pull','frogpump':'bridge','ytband':'sr','bandschulter':'ohp','kabelhammer':'curl','kabeltrizeps':'tri','dips':'dip','pullover':'po','rstrecker':'bext','facepull':'fp','shrugs':'shrug','stirndruecken':'skull','kickback':'kick','overheadtri':'otri','beinhebenhang':'hlr','beinhebenliegend':'lraise','kabelkick':'lkick','wandsitz':'wsit','kbswing':'swing','lhshrug':'shrug','kbswing1':'swing','rueckenmasch':'bext','lhtrizeps':'otri','slingdips':'dip','slingfacepull':'fp','kabelshrug':'shrug','vorgebeugtheben':'sr','bicycle':'bicycle','mountain':'mc','abduktor':'hab','superman':'sup','birddog':'bird','deadbug':'dead','vup':'vup','hollow':'hollow','adduktormasch':'hadd','kabelabduktion':'sleg','reverscrunch':'rcrunch','butterflysit':'sit','standseit':'sleg','ruderm':'row','kabelunten':'raise','kabelcross':'cpress','kabelbrust':'cpress','bandpress':'cpress','pallof':'cpress','fliegende':'fly','khfliege':'fly','kabelfly':'fly','butterfly':'fly','khpullover':'dpo','khtriz':'skull','archer':'pu','spiderman':'pu','pike':'pu','bandpull':'pa','handcurl':'wc','handgelenkbeug':'wc','fingerextens':'wc','bauernwalk':'walk','kbcarry':'walk','sandbagtrag':'walk','slingcurlarm':'curl','slingtrizeps':'tri','griffhang':'hang','schulterblattzug':'scap','seitplank':'hold','seitstuetzhub':'hold','copenhagen':'hold','ballseitstuetz':'hold','stuetzhueft':'hold','bodysaw':'hold','russian':'rt','holzfaeller':'rt','kabelholz':'rt','khseitbeuge':'sb','kbwindmill':'sb','inchworm':'iw','sprawl':'iw','schulterklopf':'tap','serratus':'splus','stuetzauf':'upd','khrenegade':'rr','bear':'mc','plankjack':'mc','kneeup':'mc','slingknie':'mc','ballpike':'mc','bauchroller':'roll','lhabrollen':'roll','ballrollout':'roll','nordic':'nord','tga':'tga','negcrunch':'crunch','seitcrunch':'crunch','toetouch':'tt','schraegbeinheben':'lraise','slingbeinheben':'lraise','windshield':'lraise','flutter':'flut','beinkreisen':'flut','vsitz':'vs','tuckup':'tuck','seitbeinheben':'sleg','fire':'sleg','clamshell':'sleg','seitausfall':'sleg','kosaken':'sleg','skater':'sleg','seitschritt':'sleg','bandwalk':'hab','kabeladd':'hadd','stepup':'step','khstepseit':'step','sprungknie':'jsq','tuckjump':'jsq','frosch':'jsq','box':'jsq','pistol':'ps','einbeinhueft':'sbridge','glutemarsch':'bridge','curtsy':'lg','jumplunge':'lg','einbeinrdl':'srdl','khkreuzein':'srdl','khthruster':'thr','thruster':'thr','wallball':'thr','manmaker':'thr','slingcurl':'bcurl','ballbeincurl':'bcurl','donkey':'donk','wadenhuepf':'calf','tiefehocke':'dsq','hockwechsel':'sq','kbsnatch':'snatch','kbcleanpress':'clean','kbclean':'clean','cleanpress':'clean','sandbagclean':'clean','kbhighpull':'hpull','battle':'rope','schlitten':'sled','krebsgang':'bridge','reverseplank':'bridge','australian':'arow','ruderschlinge':'arow','schwimmer':'sup','supermandiag':'sup','bauchlagearme':'sup','ballheben':'sup','ballstrecker':'bext','kobra':'cobra','aussenrot':'er','aussenrotkh':'er','bandaussen':'er','bandinnen':'ir','aufrechtrudern':'urow','revfly':'rfly','wandengel':'wang','bankdip':'dip'};
let aniRaf=0,aniK=0,aniLast=0,aniP=false,aniS=1,aniLines=true,aniGuides=false,aniSpin=false,aniStyle='sport';
const ease=x=>(1-Math.cos(Math.PI*x))/2;
const easeBio=(x,k)=>{const u=Math.max(0,Math.min(1,x)),s=u*u*u*(u*(u*6-15)+10);return k==='kon'?1-Math.pow(1-s,1.38):k==='exz'?Math.pow(s,1.12):s};
function stopAni(){if(aniRaf&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(aniRaf);aniRaf=0;if(r3){try{r3.dispose()}catch(x){}r3=null}}
const LN=(a,b,c,wd=6)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`;
const CI=(p,r,f,x='')=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${f}" ${x}/>`;
let aniWT='';
const NOH=new Set('bridge sbridge bcurl pull hang scap arow dead vup hollow tt crunch sit flut vs tuck sup cobra bird donk hold upd iw tap splus mc hab hadd sleg lkick wsit dip lraise hlr rcrunch pu'.split(' '));
function imp2(J,P,gh){if(gh||!aniWT||NOH.has(P.k))return '';const w=J.w||J,x=w[0],y=w[1],D='#2b3440',S='#b8c0cc';
if(aniWT==='db'||aniWT==='db1')return CI(w,6.8,D)+CI(w,5,'#3d4856')+CI(w,2.3,S);
if(aniWT==='bb')return CI(w,11.5,'#1b1f26')+CI(w,8.5,'#2b3440')+CI(w,3.2,S);
if(aniWT==='sz')return CI(w,7.8,'#1b1f26')+CI(w,2.6,S);
if(aniWT==='kb')return CI([x,y+3],6.4,D)+`<path d="M${(x-3.6).toFixed(1)} ${(y-0.5).toFixed(1)} q3.6 -9 7.2 0" fill="none" stroke="${D}" stroke-width="2.3"/>`;
if(aniWT==='ball')return CI(w,8.6,'#8b5e3c')+CI(w,6,'#a9774f');return ''}
const ZERO=P=>JSON.stringify(P.A)===JSON.stringify(P.B);
const tempo=P=>P.c==null?P.t:P.c?[3,.5,1,.5]:[1,.5,3,.5];
function jt(P,e){const R=Math.PI/180,kz=P.k==='rfly'?1-.85*e:1/* Arme gehen zur Seite: von der Seite gesehen werden sie kürzer */,L={t:41,u:23*kz,f:21*kz,h:31,s:31},A=P.A,B=P.B,v=(k,d=0)=>{const a=A[k]??d,b=B[k]??d;return a+(b-a)*e},
t=v('t'),ua=v('ua'),fa=v('fa'),th=v('th'),sh=v('sh'),th2=v('th2',th),sh2=v('sh2',sh),dy=v('dy'),sy=v('sy'),sn=x=>Math.sin(x*R),cs=x=>Math.cos(x*R),
S=[L.t*sn(t),-L.t*cs(t)-sy],Hd=[S[0]+11*sn(t),S[1]-11*cs(t)],E=[S[0]+L.u*sn(ua),S[1]+L.u*cs(ua)],W=[E[0]+L.f*sn(fa),E[1]+L.f*cs(fa)],
K=[L.h*sn(th),L.h*cs(th)],Z=[K[0]+L.s*sn(sh),K[1]+L.s*cs(sh)],K2=[L.h*sn(th2),L.h*cs(th2)],Z2=[K2[0]+L.s*sn(sh2),K2[1]+L.s*cs(sh2)],
hd=A.hd!=null?v('hd'):null,Hn=hd==null?null:[W[0]+9*sn(hd),W[1]+9*cs(hd)],o=P.a==='ankle'?[(P.ax||100)-Z[0],(P.ay||148)-Z[1]]:P.a==='wrist'?[(P.wx||100)-W[0],(P.wy||10)-W[1]]:[96,P.hy||104],q=p=>[p[0]+o[0],p[1]+o[1]+dy];
return {hn:Hn?q(Hn):null,H:q([0,0]),s:q(S),h:q(Hd),el:q(E),w:q(W),k1:q(K),z1:q(Z),k2:q(K2),z2:q(Z2)}}
function body(J,P,gh,G){const D=gh||'#0F1B2D',Bl=gh||'#1E78FF',Gy=gh||'#8FA0B8';
let g=LN(J.H,J.k2,Gy)+LN(J.k2,J.z2,Gy)+LN(J.H,J.k1,D)+LN(J.k1,J.z1,D)+LN(J.z1,[J.z1[0]+9,J.z1[1]],D,4)+LN(J.H,J.s,D,8)+LN(J.s,J.el,Bl)+LN(J.el,J.w,Bl)+CI(J.h,7,D);
if(J.hn)g+=LN(J.w,J.hn,Bl,5);
g+=imp2(J,P,gh);
if(!gh&&G&&G.k)g+=CI(J.w,4.5,'#fff','stroke="#1E78FF" stroke-width="1.5"')+`<text x="${J.w[0].toFixed(1)}" y="${(J.w[1]+2.3).toFixed(1)}" font-size="6" font-weight="700" text-anchor="middle" fill="#1E78FF">${G.k}</text>`;
return g}
function draw(P,e,G){const J=jt(P,e),H=J.H,w=J.w;let g='';
const fy=P.fy!=null?P.fy:P.nf?null:P.fl?w[1]+5:P.a==='wrist'?null:P.a==='ankle'?152:P.b==='flat'?H[1]+15:P.b==='seat'?H[1]+36:P.b==='floor'?H[1]+9:P.b==='quad'?H[1]+34:null;
if(fy!=null)g+=LN([10,fy],[190,fy],'#CBD3DD',3);
if(P.b==='box')g+=`<rect x="${(J.z1[0]-22).toFixed(1)}" y="${(J.z1[1]+3).toFixed(1)}" width="44" height="${(152-J.z1[1]-3).toFixed(1)}" rx="3" fill="#CBD3DD"/>`;
if(P.b==='flat')g+=`<rect x="20" y="${(H[1]+8).toFixed(1)}" width="104" height="7" rx="3" fill="#CBD3DD"/>`;
if(P.b==='seat')g+=`<rect x="66" y="${(H[1]+8).toFixed(1)}" width="44" height="7" rx="3" fill="#CBD3DD"/><rect x="80" y="${(H[1]-60).toFixed(1)}" width="5" height="68" rx="2" fill="#CBD3DD"/>`;
if(P.p==='h')g+=LN(w,[w[0],8],'#9AA6B5',2)+CI([w[0],8],4,'#9AA6B5');
if(P.p==='f')g+=LN(w,[w[0]+50,w[1]],'#9AA6B5',2);
if(P.p==='b')g+=LN([w[0]-20,w[1]],[w[0]+20,w[1]],'#0F1B2D',3);
if(aniLines&&!ZERO(P)){g+=`<g opacity=".16">${body(jt(P,0),P,'#5F6B7A')}</g><g opacity=".2">${body(jt(P,1),P,'#1E78FF')}</g>`;
g+=`<polyline points="${[...Array(11)].map((_,i)=>{const q=jt(P,i/10).w;return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ')}" fill="none" stroke="#9D5CFF" stroke-width="1.8" stroke-dasharray="3 3"/>`}
g+=body(J,P,null,G);
if(aniLines){const m={E:J.el,S:J.s,H:J.H,K:J.k1,Z:J.z1},fx=P.fx||'';
for(const c of fx)if(m[c])g+=CI(m[c],6,'none','stroke="#9D5CFF" stroke-width="2"');
if(fx.includes('T'))g+=LN(J.H,[J.h[0]+(J.h[0]-H[0])*.1,J.h[1]+(J.h[1]-H[1])*.1],'#9D5CFF',1.5).replace('stroke-linecap','stroke-dasharray="3 2" stroke-linecap');
g+=CI([(H[0]+J.s[0])/2,(H[1]+J.s[1])/2],8,'none','stroke="#1E78FF" stroke-width="1.5" stroke-dasharray="2 2"');
if(P.sc){const s=J.s,b=[s[0]-8,s[1]+6];g+=LN(s,b,'#1E78FF',2)+CI(b,2.2,'#1E78FF')}}
return `<svg viewBox="0 -8 200 170" class="mm" role="img" aria-label="Bewegungsanimation">${g}</svg>`}
function bodyF(P,e,gh){const R=Math.PI/180,A=P.A,B=P.B,v=(k,d=0)=>{const a=A[k]??d,b=B[k]??d;return a+(b-a)*e},ua=v('ua'),fa=v('fa'),lg=v('lg'),l1=v('lg1'),L=v('ln'),tw=A.tw!=null?v('tw'):null,sn=x=>Math.sin(x*R),cs=x=>Math.cos(x*R),D=gh||'#0F1B2D',Bl=gh||'#1E78FF',ox=54*sn(L),oy=54*(1-cs(L));let g='';
[[-1,A.lg1!=null?3:lg],[1,A.lg1!=null?l1:lg]].forEach(([d,a])=>{const hx=100+d*9,k=[hx+d*31*sn(a),92+31*cs(a)],z=[hx+d*62*sn(a),92+62*cs(a)];g+=LN([hx,92],k,D)+LN(k,z,D)});
g+=LN([100,92],[100+ox,38+oy],D,8)+LN([82+ox,40+oy],[118+ox,40+oy],D,6)+CI([100+ox,26+oy],7,D);
[-1,1].forEach(d=>{const sx=100+ox+d*18,sy=40+oy;if(tw!=null){const W=[100+tw,62];g+=LN([sx,sy],W,Bl);g+=imp2(W,P,gh);return}const E=[sx+d*23*sn(ua),sy+23*cs(ua)],W=[E[0]+d*21*sn(fa),E[1]+21*cs(fa)];g+=LN([sx,sy],E,Bl)+LN(E,W,Bl);g+=imp2(W,P,gh)});
return g}
function fxF(P,e){const R=Math.PI/180,A=P.A,B=P.B,v=(k,d=0)=>{const a=A[k]??d,b=B[k]??d;return a+(b-a)*e},ua=v('ua'),lg=v('lg'),l1=v('lg1'),L=v('ln'),tw=A.tw!=null,sn=x=>Math.sin(x*R),cs=x=>Math.cos(x*R),ox=54*sn(L),oy=54*(1-cs(L)),fx=P.fx||'',O='stroke="#9D5CFF" stroke-width="2"';
let g=CI([100+ox/2,65+oy/2],9,'none','stroke="#1E78FF" stroke-width="1.5" stroke-dasharray="2 2"');
if(fx.includes('T'))g+=LN([100,92],[100+ox*1.1,30+oy],'#9D5CFF',1.5).replace('stroke-linecap','stroke-dasharray="3 2" stroke-linecap');
[-1,1].forEach(d=>{const sx=100+ox+d*18,sy=40+oy;if(fx.includes('S'))g+=CI([sx,sy],6,'none',O);if(fx.includes('E')&&!tw)g+=CI([sx+d*23*sn(ua),sy+23*cs(ua)],6,'none',O);if(fx.includes('H'))g+=CI([100+d*9,92],6,'none',O);
if(fx.includes('Z')){const a=d<0?(A.lg1!=null?3:lg):(A.lg1!=null?l1:lg);g+=CI([100+d*9+d*62*sn(a),92+62*cs(a)],6,'none',O)}});return g}
function drawF(P,e,G){return `<svg viewBox="0 -8 200 170" class="mm" role="img" aria-label="Bewegungsanimation">${LN([10,154],[190,154],'#CBD3DD',3)}${aniLines?`<g opacity=".16">${bodyF(P,0,'#5F6B7A')}</g><g opacity=".2">${bodyF(P,1,'#1E78FF')}</g>`:''}${bodyF(P,e)}${aniLines?fxF(P,e):''}</svg>`}
function axis(P,e,G){const d=P.gx===2?1-e:e,sw=(G&&G.sw)||24;let g='';
for(const s of[-1,1]){const hx=100+s*14,ax=100+s*sw,kx=ax-s*4*(1-d);g+=LN([ax,6],[ax,66],'#CBD3DD',1.5).replace('stroke-linecap','stroke-dasharray="3 2" stroke-linecap')+LN([hx,8],[kx,36],'#0F1B2D',5)+LN([kx,36],[ax,64],'#0F1B2D',5)+LN([ax,64],[ax+s*9,60],'#1E78FF',3)+CI([kx,36],3.5,'#fff','stroke="#9D5CFF" stroke-width="2"')}
return `<svg viewBox="0 0 200 84" class="mm" role="img" aria-label="Frontansicht Gelenkachse">${g}<text x="100" y="80" font-size="7" text-anchor="middle" fill="#5F6B7A">Frontansicht: Knie zeigen über die Fußspitzen (blau)</text></svg>`}
const PG={urow:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},cpress:{g:'Neutralgriff'},fly:{g:'Neutralgriff'},rfly:{g:'Neutralgriff'},clean:{g:'Neutralgriff'},thr:{g:'Obergriff',w:'schulterbreit',s:'schulterbreit'},arow:{g:'Obergriff',w:'schulterbreit'},dpo:{g:'Neutralgriff'},wc:{g:'Untergriff'},step:{s:'hüftbreit'},jsq:{s:'schulterbreit'},ps:{s:'hüftbreit'},dsq:{s:'schulterbreit'},sq:{s:'schulterbreit'},hg:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},lg:{s:'hüftbreit, große Schrittlänge'},bp:{g:'Obergriff',w:'etwas breiter als schulterbreit'},pu:{g:'Handflächen am Boden',w:'etwas breiter als schulterbreit'},ohp:{g:'Obergriff',w:'etwas breiter als schulterbreit',s:'hüftbreit'},curl:{g:'Untergriff',w:'schulterbreit',s:'hüftbreit'},tri:{g:'Obergriff',w:'eng',s:'hüftbreit'},lat:{g:'Obergriff',w:'breit'},pull:{g:'Obergriff',w:'etwas breiter als schulterbreit'},row:{g:'Neutralgriff',w:'schulterbreit'},brow:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},raise:{g:'Neutralgriff',s:'hüftbreit'},fp:{g:'Neutralgriff',w:'schulterbreit',s:'hüftbreit'},shrug:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},kick:{g:'Neutralgriff'},skull:{g:'Obergriff',w:'schulterbreit'},otri:{g:'Neutralgriff'},po:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},dip:{g:'Neutralgriff',w:'schulterbreit'},hlr:{g:'Obergriff',w:'schulterbreit'},swing:{g:'Obergriff',s:'etwas breiter als schulterbreit'},sr:{g:'Neutralgriff',s:'hüftbreit'},hab:{s:'hüftbreit'},lpress:{s:'schulterbreit'},calf:{s:'hüftbreit'},lkick:{s:'hüftbreit'},lraise:{},bridge:{s:'hüftbreit'}};
const GOV={knie:{g:'Obergriff',w:'eng (knapp außerhalb der Schultern)',s:'schulterbreit'},aus:{g:'Neutralgriff',s:'hüftbreit'},kabelcrunch:{g:'Neutralgriff (Seilenden neben dem Kopf)'},frontknie:{g:'Frontgriff (Stange auf den vorderen Schultern, Ellbogen hoch)',w:'schulterbreit',s:'schulterbreit'},goblet:{g:'Neutralgriff (Hantel senkrecht vor der Brust)',s:'schulterbreit'},bulgar:{g:'Neutralgriff'},stepup:{g:'Neutralgriff',s:'hüftbreit'},hipthrust:{g:'Obergriff (Stange auf der Hüfte halten)',w:'breit'},kabelkick:{g:'Hände stützen am Gerät'},khknie:{g:'Neutralgriff',s:'schulterbreit'},khlunge:{g:'Neutralgriff'},holzfaeller:{g:'Neutralgriff (beide Hände am Hantelkopf)',s:'schulterbreit'},bauernwalk:{g:'Neutralgriff, fest zugreifen',s:'hüftbreit'},khsplit:{g:'Neutralgriff'},khhueft:{g:'Obergriff (Hantel quer auf der Hüfte)'},khwade:{g:'Neutralgriff',s:'hüftbreit'},khseitbeuge:{g:'Neutralgriff',s:'hüftbreit'},lhlunge:{g:'Obergriff',w:'eng (knapp außerhalb der Schultern)'},zercher:{g:'Zerchergriff (Stange in den Ellbogenbeugen)',s:'schulterbreit'},tga:{g:'Neutralgriff (Handgelenk gerade über dem Ellbogen)'},bandpull:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},bandwalk:{g:'Hände in die Hüfte gestützt',s:'hüftbreit'},kbsnatch:{g:'Obergriff (einhändig)',s:'etwas breiter als schulterbreit'},kbcarry:{g:'Neutralgriff, fest zugreifen'},kabelholz:{g:'Neutralgriff (beide Hände am Griff)',s:'schulterbreit'},aussenrot:{g:'Neutralgriff'},schulterblattzug:{g:'Obergriff',w:'schulterbreit'},multipresse:{g:'Obergriff',w:'eng (knapp außerhalb der Schultern)',s:'schulterbreit'},kabelabduktion:{g:'Hände stützen am Gerät',s:'hüftbreit'},kabeladd:{g:'Hände stützen am Gerät',s:'hüftbreit'},slingkniebeuge:{g:'Neutralgriff (je ein Griff pro Hand)',s:'schulterbreit'},slingausfall:{g:'Hände in die Hüfte gestützt'},slingcurl:{g:'Hände flach neben dem Körper am Boden'},aussenrotkh:{g:'Neutralgriff'},khkreuzein:{g:'Neutralgriff'},khrenegade:{g:'Neutralgriff (Hanteln als Stütze)',w:'schulterbreit',s:'breit für mehr Stabilität'},khstepseit:{g:'Neutralgriff'},lhoverhead:{g:'Obergriff (Reißgriff)',w:'breit',s:'schulterbreit'},lhhipbridge:{g:'Obergriff (Stange auf der Hüfte halten)',w:'breit'},lhabrollen:{g:'Obergriff',w:'schulterbreit'},kbwindmill:{g:'Neutralgriff (Kettlebell über dem Kopf)',s:'etwas breiter als schulterbreit'},kbausfall:{g:'Neutralgriff'},kbhighpull:{g:'Obergriff',s:'etwas breiter als schulterbreit'},slingbeinheben:{g:'Hände flach neben dem Körper am Boden'},slingknie:{g:'Hände am Boden unter den Schultern'},sandbagkniebeuge:{g:'Umarmgriff (Sandbag vor der Brust)',s:'schulterbreit'},sandbagtrag:{g:'Umarmgriff (Sandbag vor der Brust)'},bandaussen:{g:'Neutralgriff'},bandinnen:{g:'Neutralgriff'},griffhang:{g:'Obergriff',w:'schulterbreit'},shrugs:{g:'Neutralgriff'},khrudern:{g:'Neutralgriff',w:''},kbrudern:{g:'Neutralgriff',w:''},kbrudernbeide:{g:'Neutralgriff'},khtriz:{g:'Neutralgriff'},kbpress:{g:'Neutralgriff',w:''},kbdoppel:{g:'Neutralgriff'},khdrueckenein:{w:''},khrudernst:{s:''},engbank:{w:'etwa schulterbreit'},khbankeng:{w:'etwa schulterbreit'},kbfloorpress:{g:'Neutralgriff',w:''},khthruster:{g:'Neutralgriff'},manmaker:{g:'Neutralgriff'},latzugeng:{g:'Neutralgriff',w:'eng'},kabelshrug:{g:'Neutralgriff'},ruderschlinge:{g:'Neutralgriff (je ein Griff pro Hand)',w:''},einarmkabel:{g:'Neutralgriff (einhändig)',w:'',s:''},sandbagpress:{g:'Neutralgriff (Sack seitlich fassen)'},khvorg:{g:'Obergriff oder Neutralgriff'},frontheben:{g:'Obergriff oder Neutralgriff',w:''},floorpress:{g:'Obergriff oder Neutralgriff',w:''},kreuz:{g:'Obergriff, bei schweren Gewichten Kreuzgriff'},sumo:{g:'Obergriff, bei schweren Gewichten Kreuzgriff'},fingerextens:{g:'Obergriff (Handrücken nach oben)'},cleanpress:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},lhfrontheben:{g:'Obergriff',w:'schulterbreit',s:'hüftbreit'},lhtrizeps:{g:'Obergriff',w:'eng'},sandbaggm:{g:'Umarmgriff (Sandbag vor der Brust)',w:''},wandliege:{g:'Handflächen an der Wand'},slingliege:{g:'Obergriff (je ein Griff pro Hand)'},ballliege:{g:'Hände seitlich auf dem Ball',w:'schulterbreit'},inclinepush:{g:'Handflächen auf der Kante'},bankdip:{g:'Hände auf der Bankkante, Finger nach vorn'},wallball:{g:'Ball mit beiden Händen',w:''},arnold:{s:''},khsitz:{s:''},schulterpresse:{s:''},konzcurl:{w:'',s:''},inclinecurl:{w:'',s:''},scottcurl:{w:'',s:''},khcurlsitz:{w:'',s:''},khseit:{s:''},trizepsmasch:{g:'Neutralgriff',w:'',s:''},sitzwaden:{s:''},wadenpresse:{s:'hüftbreit'},abduktor:{s:''},adduktormasch:{s:''},wadenein:{s:''},pistol:{s:''},beinpresseein:{s:''}};
function gripOf(id){PG.sqb=PG.sqb||PG.sq;const e=ex(id),n=e.n.toLowerCase(),a=ANI[id]||'',b=PG[a]||PG[a.replace(/s$/,'')]||{},h=(...x)=>x.some(y=>n.includes(y));let g=b.g,w=b.w,s=b.s;
if(g){if(h('untergriff'))g='Untergriff';else if(h('hammer','seil'))g='Neutralgriff';else if(h('reverse')&&a!=='rfly')g=id==='pushdownrev'?'Untergriff':'Obergriff';else if(h('zottman'))g='Untergriff, oben drehen';else if(h('arnold'))g='Untergriff, beim Drücken eindrehen';else if(h('kreuzheben')&&e.eq==='Langhantel'&&!h('rumänisch'))g='Kreuzgriff (ein Ober-, ein Untergriff)';else if(h('kurzhantel')&&a==='bp')g='Obergriff oder Neutralgriff'}
if(w){if(h('diamant'))w='sehr eng (Raute)';else if(h('enges','enger'))w='eng';else if(h('breit')&&!h('schulterbreit'))w='breit'}
if(h('sumo'))s='breit, Zehen nach außen';
const nw=t=>!t?0:/sehr eng/.test(t)?9:/^eng/.test(t)?15:/etwas breiter/.test(t)?32:/^breit/.test(t)?46:24,ns=t=>!t?0:/^hüft/.test(t)?14:/etwas breiter/.test(t)?32:/^breit/.test(t)?40:24;
{const o=GOV[id];if(o){if('g'in o)g=o.g;if('w'in o)w=o.w;if('s'in o)s=o.s}}
const gv=griffVon(id);if(gv){if(gv.g)g=gv.g;if(gv.w)w=gv.w}
return {wt:V3_WT[id]||({Kurzhanteln:'db',Kurzhantel:'db1',Langhantel:'bb',Kettlebell:'kb','SZ-Stange':'sz',Medizinball:'ball',Sandbag:'ball'})[e.eq]||'',g,w,s,k:g?(/^Unter/.test(g)?'U':/^Neutral/.test(g)?'N':/^Kreuz/.test(g)?'K':/^Hand/.test(g)?'H':/^Ober/.test(g)?'O':''):'',gw:nw(w),sw:ns(s),gk:gv&&gv.k||''}}
function setupSvg(G){if(!G.gw&&!G.sw)return '';let g='';
if(G.gw){g+=LN([40,16],[160,16],'#9AA6B5',3)+LN([76,6],[76,26],'#CBD3DD',2)+LN([124,6],[124,26],'#CBD3DD',2);[-1,1].forEach(d=>{g+=CI([100+d*G.gw,16],7,'#fff','stroke="#1E78FF" stroke-width="2"')+`<text x="${100+d*G.gw}" y="18.5" font-size="7" font-weight="700" text-anchor="middle" fill="#1E78FF">${G.k||''}</text>`});g+=`<text x="4" y="19" font-size="7" fill="#5F6B7A">Griff</text>`}
if(G.sw){g+=LN([76,38],[76,58],'#CBD3DD',2)+LN([124,38],[124,58],'#CBD3DD',2);[-1,1].forEach(d=>{const x=100+d*G.sw;g+=`<ellipse cx="${x}" cy="48" rx="5" ry="9" fill="#0F1B2D"/>`+LN([x,40],[x+d*7,35],'#1E78FF',2.5)});g+=`<text x="4" y="51" font-size="7" fill="#5F6B7A">Stand</text>`}
return `<svg viewBox="0 0 200 62" class="mm" role="img" aria-label="Griff und Standbreite im Vergleich zur Schulterbreite">${g}</svg>`}
function startAni(id){stopAni();aniK=0;aniLast=0;aniCur=id;const P=patOf(id),T=tempo(P),tot=T[0]+T[1]+T[2]+T[3],G=gripOf(id);aniWT=G.wt;aniCAB=cabOf(id);aniMU=ex(id);const kn=P.c==null?['','']:P.c?['exzentrisch','konzentrisch']:['konzentrisch','exzentrisch'],kd0=P.c==null?'':P.c?'exz':'kon',kd2=P.c==null?'':P.c?'kon':'exz';
if(aniV!=='2d'&&GL3){
  if(typeof THREE==='undefined'){
    const h=document.getElementById('ani');
    if(h)h.innerHTML='<div class="m" style="padding:56px 12px;text-align:center;background:var(--stage);border-radius:10px;color:#0F1B2D">3D-Studio wird geladen…</div>';
    loadThree().then(ok=>{if(aniCur!==id||!document.getElementById('ani'))return;if(ok)startAni(id);else{aniV='2d';const sv=document.querySelector('[data-f="aniv"]');if(sv)sv.value='2d';toast('3D-Engine (three.min.js) nicht gefunden – 2D-Ansicht aktiv');startAni(id)}});
    return;
  }
  try{r3=make3D(document.getElementById('ani'),P,aniV,G,id)}catch(x){console.error('3D Fehler:',x);r3=null;const h=document.getElementById('ani');if(h)h.innerHTML=''}
}
const fr=ts=>{const el=document.getElementById('ani');if(!el){aniRaf=0;return}
if(aniLast&&!aniP)aniK+=(ts-aniLast)/1000/aniS;aniLast=ts;const c=aniK%tot,rep=Math.floor(aniK/tot);let e,l,r,ph=0;
const ease2=P.lin?x=>x:easeBio;if(c<T[0]){e=ease2(c/T[0],kd0);l=P.l[0]+(kn[0]?' · '+kn[0]:'');r=T[0]-c;ph=0}else if(c<T[0]+T[1]){e=1;l='Halten';r=T[0]+T[1]-c;ph=1}else if(c<T[0]+T[1]+T[2]){e=1-ease2((c-T[0]-T[1])/T[2],kd2);l=P.l[1]+(kn[1]?' · '+kn[1]:'');r=T[0]+T[1]+T[2]-c;ph=2}else{e=0;l='Halten';r=tot-c;ph=3}
if(r3)r3.set(e,ts/1000,rep,ph);else el.innerHTML=V3[id]||fehlerAktiv(id)?drawV3(id,e,P,G):(P.v?drawF:draw)(P,e,G);const x=document.getElementById('aniX');if(x)x.innerHTML=axis(P,e,G);const m=document.getElementById('aniM');if(m)m.style.left=(c/tot*100)+'%';
const al=document.getElementById('aniL'),ar=document.getElementById('aniR');if(al)al.textContent=l;if(ar)ar.textContent=Math.ceil(r)+' s · Wdh. '+(rep+1);
if(typeof requestAnimationFrame==='function')aniRaf=requestAnimationFrame(fr)};fr(performance.now())}
// Nur hier ist zügiges Tempo gewollt
const SCHNELL=new Set('jsq swing clean snatch hpull rope sled mountain plankjack kneeup jumplunge skater sprawl wadenhuepf'.split(' '));
function aniBox(id){if(!ANI[id])return '<p class="m">Für diese Übung gibt es noch keine Bewegungsanimation.</p>';const P=patOf(id),T=tempo(P),G=gripOf(id),f=x=>String(x).replace('.',','),
kd=P.c==null?['','','','']:P.c?['exz','','kon','']:['kon','','exz',''],nm={kon:'konzentrisch',exz:'exzentrisch'},
seg=T.map((x,i)=>x?`<div style="flex:${x};background:${kd[i]==='kon'?'#1E78FF':kd[i]==='exz'?'#9D5CFF':'#CBD3DD'}"></div>`:'').join(''),
chips=[G.g&&'Griff: '+G.g,G.w&&'Griffweite: '+G.w,G.s&&'Stand: '+G.s,!P.mob&&'Körperspannung: Bauch fest, Rücken neutral',P.sc&&'Schulterblätter: zurück und nach unten'].filter(Boolean).map(t=>`<span class="tag">${t}</span>`).join('');
const tx=P.c==null?(P.tx?P.tx:P.mob?'Aufwärmübung: gleichmäßig und locker bewegen. ':ZERO(P)||id==='reverseplank'?'Halteübung: kein Bewegungsweg, die Spannung gleichmäßig halten. ':!SCHNELL.has(P.k)&&!SCHNELL.has(id)?'Gleichmäßig und kontrolliert bewegen, ohne Schwung. ':'Explosive oder rhythmische Übung: Hier gilt kein langsames Ablassen, die Bewegung ist bewusst zügig, bleibt aber kontrolliert, bei Sprüngen weich landen. ')+`Tempo: ${f(T[0])} s ${P.l[0]}${T[1]?', '+f(T[1])+' s Halten':''}, ${f(T[2])} s ${P.l[1]}.`:`Tempo: ${f(T[0])} s ${P.l[0]} (${nm[kd[0]]}), ${f(T[1])} s Halten, ${f(T[2])} s ${P.l[1]} (${nm[kd[2]]}), ${f(T[3])} s Halten.`;
return `<div class="c"><div class="r sp" style="margin:0 0 8px"><h3>Bewegung</h3><label class="tog"><span>Bewegungslinien</span><input type="checkbox" data-f="anilin" ${aniLines?'checked':''}><span class="tog-sw"></span></label></div>${griffBox(id)}<div class="ani-w${fehlerAktiv(id)?' f':''}"><div id="ani"></div>${fehlerAktiv(id)?'<span class="ani-f">So nicht</span>':''}</div>${fehlerBox(id)}<div class="r sp"><b id="aniL" style="font-size:20px"></b><span class="m" id="aniR"></span></div><div style="position:relative;display:flex;height:10px;border-radius:5px;overflow:hidden;background:var(--bar-bg);margin-top:6px">${seg}<div id="aniM" style="position:absolute;top:0;width:3px;height:10px;background:var(--ink);left:0"></div></div><p class="m" style="margin:4px 0">${P.c==null?'':'Blau: zügig überwinden (konzentrisch). Violett: langsam ablassen (exzentrisch). Grau: Halten. '}${GL3?'Ziehen zum Drehen, Scrollen oder Zweifinger-Zoom zum Vergrößern. ':''}</p><div class="r"><button class="b s" data-a="anip">${aniP?'Weiter':'Pause'}</button>${GL3?`<button class="b s ${aniSpin?'p':''}" data-a="anispin" title="360°-Drehung umschalten" aria-label="360 Grad Drehung">360°</button><label class="m"><input type="checkbox" data-f="animu" ${aniMUon?'checked':''}> Muskeln</label><label class="m"><input type="checkbox" data-f="anig" ${aniGuides?'checked':''}> Geisterposen</label>${ex(id).p.some(Boolean)?`<button class="b s" data-a="anizeig">Zum Hauptmuskel drehen</button>`:''}`:''}${GL3?`<select data-f="aniv" aria-label="Ansicht">${[['3ds','3D schräg'],['3dl','3D Seite'],['3df','3D vorne'],['2d','2D']].map(([k,t])=>`<option value="${k}" ${aniV===k?'selected':''}>${t}</option>`).join('')}</select>`:''}${GL3?`<select data-f="anist" id="aniSt" ${aniMUon?'style="display:none"':''} aria-label="Figur-Stil"><option value="sport" ${aniStyle==='sport'?'selected':''}>Figur: Sport</option><option value="anat" ${aniStyle==='anat'?'selected':''}>Figur: Anatomie</option></select>`:''}<select data-f="anis" aria-label="Tempo"><option value="1.5" ${aniS===1.5?'selected':''}>Langsam</option><option value="1" ${aniS===1?'selected':''}>Normal</option><option value="0.75" ${aniS===0.75?'selected':''}>Schnell</option></select></div><div style="margin-top:6px">${chips}</div><div style="margin-top:6px">${ex(id).p.filter(Boolean).map(k=>`<span class="tag" style="background:#FFE1D9;color:#A12A12">${MN[k]}${schulterText(ex(id),k)}</span>`).join('')}${ex(id).s.filter(k=>k&&!ex(id).p.includes(k)).map(k=>`<span class="tag" style="background:#FFF1CF;color:#8A5A00">${MN[k]}${schulterText(ex(id),k)}</span>`).join('')}<span class="m"> Rot: Hauptmuskel, Orange: Hilfsmuskeln. Beim Anspannen werden sie dicker und kräftiger in der Farbe. Das ist vereinfacht dargestellt und keine Messung.</span></div>${setupSvg(G)}${P.gx?'<div id="aniX"></div>':''}${APPROX.has(id)?'<p class="m" style="margin:6px 0 0;color:#A12A12"><b>Hinweis:</b> Für diese Übung zeigt die Animation nur die ungefähre Bewegung. Richte dich nach der Übungsausführung unten.</p>':''}<p class="m" style="margin:6px 0 0">${tx}</p></div>`}
