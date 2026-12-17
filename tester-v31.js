/* Hearth & Harbor v3.1 — tester saves.
 * Hidden from normal play: Menu → tap the "About" line five times (or open the game with ?debug).
 * Loading a tester save first copies the player's real save aside; "Return to my own save" puts it back. */
(function(root){'use strict';
const KEY='hearth-harbor-save-v1',BACKUP='hearth-harbor-save-v1-before-test',FLAG='hearth-harbor-tester-preset';
const everyone=v=>({mabel:v,rosie:v,oliver:v,jun:v,bea:v,finn:v});
const NEIGHBORS=['mabel','rosie','oliver','jun','bea','finn'];

function settled(){
 return {name:'Poppy',day:12,season:1,minute:9*60,coins:1800,hearts:24,seenWelcome:true,
  needs:{hunger:82,fun:76,social:72,energy:88},relations:everyone(42),met:NEIGHBORS.slice()};
}
function pipAtHome(){
 const s=settled();s.day=14;
 s.youngResidents={pip:{guardian:'player',guardianDay:6,days:[3,4,5],
  memories:[{day:3,kind:'story',choiceMask:3},{day:4,kind:'garden',choiceMask:5},{day:5,kind:'art',choiceMask:6}],
  skills:{story:2,garden:2,art:2},needs:{confidence:62,joy:70,curiosity:68}}};
 return s;
}
function teenReady(){
 // Same history the v3.0 regression test proves is genuinely eligible for "The Next Little Horizon".
 const s=settled();s.day=27;s.minute=850;s.coins=2400;
 const peers=[{day:4,kind:'story',first:0,last:0},{day:5,kind:'color',first:1,last:0},{day:6,kind:'nature',first:0,last:1},
  {day:7,kind:'story',first:0,last:1},{day:8,kind:'color',first:1,last:1},{day:9,kind:'nature',first:0,last:0}];
 s.youngResidents={
  pip:{guardian:'player',guardianDay:2,days:[1,2],
   memories:[{day:1,kind:'story',choiceMask:3},{day:2,kind:'garden',choiceMask:5},{day:3,kind:'art',choiceMask:6}],
   skills:{story:7,art:7,garden:7},needs:{confidence:62,joy:67,curiosity:72},
   growth:{stage:2,firstDay:14,secondDay:20},
   familyBond:{chapters:[{id:1,day:17,choice:0},{id:2,day:19,choice:1}]},
   homeEchoes:{records:[{day:15,kind:'story',homeKind:'read',choice:0,peer:peers[0]},{day:16,kind:'color',homeKind:'hobby',choice:1,peer:peers[1]}]}},
  wren:{friendships:peers,club:{foundation:peers.slice(0,3),chapters:[
   {kind:'story',day:11,first:0,last:1,source:peers[0]},{kind:'color',day:12,first:1,last:0,source:peers[1]}],revisits:[]}}
 };
 return s;
}
// v5.9: the Skyport. Skye has just landed; the Skyport is open; a Sunspire friend is ready to move to Maplewood.
function skyLanded(){const s=settled();Object.assign(s,{day:110,season:3,minute:600,coins:2500,playMs:20*3600000+60000,skyport:{st:'arrived',arriveDay:110}});return s}
function skyOpen(){const s=settled();Object.assign(s,{day:120,season:0,minute:600,coins:3000,playMs:26*3600000,skyport:{st:'open',arriveDay:100,openDay:112,founder:'Poppy'}});return s}
function sunFest(){const s=skyOpen();Object.assign(s,{day:124,season:1,minute:600});Object.assign(s.skyport,{stamps:['sunspire'],flights:15,visits:15,visitDay:123,grown:4,hearts:{marisol:40,teo:35,zahra:45},chapters:{marisol:1,teo:1,zahra:1},pots:['bowl-turquoise','vase-sunset','jug-cobalt'],woven:['rug','hanging'],keeps:['blossom']});return s}
function skyFriend(){const s=skyOpen();s.skyport.stamps=['sunspire'];s.skyport.hearts={marisol:82,teo:20,zahra:30};s.skyport.chapters={marisol:3,teo:1,zahra:1};return s}
function merOpen(){const s=skyOpen();Object.assign(s.skyport,{stamps:['sunspire'],flights:3,visits:3,visitDay:119,hearts:{marisol:12,teo:10,zahra:12}});return s}
function merFest(){const s=merOpen();Object.assign(s,{day:121,season:0,minute:660});Object.assign(s.skyport,{stamps:['sunspire','meridian'],flights:14,visits:4,lastCity:'meridian',hearts:{marisol:12,teo:10,zahra:12,iris:50,felix:40,nadia:45,walt:20,priya:14,marco:16,ruby:12},chapters:{iris:1,felix:1,nadia:1},mer:{visits:10,visitDay:120,grown:3,told:true,mugs:['heart-cream','swan-sky'],posters:['ferry'],books:['atlas','kettle'],shows:['ferry']}});return s}
function merFriend(){const s=merFest();Object.assign(s,{day:126,minute:600});s.skyport.hearts.iris=82;s.skyport.chapters.iris=3;return s}
function corOpen(){const s=merFest();Object.assign(s,{day:130,season:1,minute:600});s.skyport.stamps=['sunspire','meridian'];s.skyport.mer.visits=3;s.skyport.lastCity='meridian';return s}
function corFest(){const s=corOpen();Object.assign(s,{day:121,season:1,minute:660});Object.assign(s.skyport,{stamps:['sunspire','meridian','coralita'],flights:24,lastCity:'coralita',cor:{visits:10,visitDay:120,grown:3,told:true,reef:['turtle','clown','puffer'],shells:['scallop','cowrie','starfish'],scoops:['coconut','ube'],shaves:['mango-snow','coco-mochi'],castles:['tower'],keeps:['kite']}});
 Object.assign(s.skyport.hearts,{maud:40,kai:50,lulu:45,oscar:30,pearl:35,remy:25,june:40});Object.assign(s.skyport.chapters,{kai:1,lulu:1,maud:1});return s}
function corFriend(){const s=corFest();Object.assign(s,{day:126,minute:600});s.skyport.hearts.kai=82;s.skyport.chapters.kai=3;return s}
function bfOpen(){const s=corFest();Object.assign(s,{day:130,season:1,minute:600});s.skyport.cor.visits=3;s.skyport.lastCity='coralita';return s}
function bfFest(){const s=bfOpen();Object.assign(s,{day:121,season:1,minute:660});Object.assign(s.skyport,{stamps:['sunspire','meridian','coralita','bramblefield'],flights:34,lastCity:'bramblefield',bf:{visits:10,visitDay:120,grown:3,told:true,breads:['sourdough','cinnamon'],pies:['apple-lattice','cherry-stars'],seeds:['sunflower','zinnia'],jars:['clover','wildflower'],flowers:['poppy','cornflower','daisy','buttercup'],critters:['hare','ladybird'],sights:['balloon','owl'],quilt:4,keeps:['maypole']}});
 Object.assign(s.skyport.hearts,{ada:40,toby:50,marigold:45,silas:30,rosa:35,gus:40,clem:25});Object.assign(s.skyport.chapters,{toby:1,marigold:1,ada:1});return s}
function bfFriend(){const s=bfFest();Object.assign(s,{day:126,minute:600});s.skyport.hearts.marigold=82;s.skyport.chapters.marigold=3;return s}
const PRESETS=[
 {id:'fresh',icon:'🌱',title:'Brand-new game',note:'Day 1, as a new player sees it.',build:()=>({})},
 {id:'settled',icon:'🏡',title:'Settled in',note:'Day 12, summer, 1,800 coins, friendly with every neighbor.',build:settled},
 {id:'pip',icon:'🧒',title:'Pip just moved in',note:'Day 14, Pip lives with Poppy after three real outings.',build:pipAtHome},
 {id:'teen',icon:'🌟',title:'Teen chapter ready',note:'Day 27, Pip and Wren history complete; the teen choice can be made at home.',build:teenReady},
 {id:'skye',icon:'🛩️',title:'Skye just landed',note:'Day 110, a red biplane in Clover Meadow, ready to start the Skyport.',build:skyLanded},
 {id:'skyport',icon:'✈️',title:'The Skyport is open',note:'Day 120, spring morning, 3,000 coins, ready to fly to Sunspire.',build:skyOpen},
 {id:'sunfriend',icon:'🌵',title:'A Sunspire friend',note:'Skyport open and Marisol is a close friend, ready to be asked to move.',build:skyFriend},
 {id:'sunfest',icon:'🏮',title:'Lantern Night in Sunspire',note:'A summer festival day after fifteen visits, with pots, weavings and a wreath to put in the cottage.',build:sunFest},
 {id:'meropen',icon:'🏙️',title:'Meridian just opened',note:'Three Sunspire visits done, so Meridian is on the departures board.',build:merOpen},
 {id:'merfest',icon:'🌸',title:'Cherry Blossom Day in Meridian',note:'A spring festival day after ten Meridian visits, with mugs, a poster and books to place at home.',build:merFest},
 {id:'merfriend',icon:'☕',title:'A Meridian friend',note:'Iris from the corner café is a close friend, ready to be asked to move.',build:merFriend},
 {id:'coropen',icon:'🏝️',title:'Coralita just opened',note:'Three Meridian visits done, so the island is on the departures board. Summer morning.',build:corOpen},
 {id:'corfest',icon:'🏰',title:'Sandcastle Day in Coralita',note:'A summer festival day after ten island visits, with shells, a reef log and a shave ice or two.',build:corFest},
 {id:'corfriend',icon:'🤿',title:'A Coralita friend',note:'Kai from the dive shop is a close friend, ready to be asked to move.',build:corFriend},
 {id:'bfopen',icon:'🌾',title:'Bramblefield just opened',note:'Three Coralita visits done, so the farm town is on the departures board. Summer morning.',build:bfOpen},
 {id:'bffest',icon:'🎡',title:'The County Fair in Bramblefield',note:'A summer fair day after ten farm visits, with pressed flowers, honey, pies and a quilt nearly finished.',build:bfFest},
 {id:'bffriend',icon:'🥧',title:'A Bramblefield friend',note:'Marigold from the bakery is a close friend, ready to be asked to move.',build:bfFriend}
];
function hasBackup(){try{return localStorage.getItem(BACKUP)!==null}catch(e){return false}}
function current(){try{return localStorage.getItem(FLAG)||''}catch(e){return ''}}
// Returns the preset's raw save after copying the real save aside; game.js applies it (cleanSave → save → reload),
// because the running game re-saves its own state when the page hides and would otherwise overwrite a direct write.
function load(id,currentRaw){
 const p=PRESETS.find(x=>x.id===id);if(!p)return null;
 try{if(!hasBackup())localStorage.setItem(BACKUP,currentRaw||localStorage.getItem(KEY)||'{}');localStorage.setItem(FLAG,id)}catch(e){return null}
 return p.build();
}
function restore(){
 try{const b=localStorage.getItem(BACKUP);if(b===null)return null;localStorage.removeItem(BACKUP);localStorage.removeItem(FLAG);return JSON.parse(b)||{}}catch(e){return null}
}
function panel(esc=s=>s){
 const on=current();
 return '<section class="tester-panel"><h3>🧪 Tester saves</h3><p>Jump straight to a point in the game to test it. Your own save is kept safe and can be restored.</p>'+
  PRESETS.map(p=>'<button class="hub-card" data-act="tester-load" data-id="'+p.id+'"><span class="hub-icon">'+p.icon+'</span><span><b>'+esc(p.title)+(on===p.id?' · loaded':'')+'</b><small>'+esc(p.note)+'</small></span></button>').join('')+
  (hasBackup()?'<button class="btn" data-act="tester-restore">↩ Return to my own save</button>':'')+'</section>';
}
root.HearthTester={PRESETS,load,restore,hasBackup,current,panel,teenReady,pipAtHome,settled,skyLanded,skyOpen,skyFriend,sunFest,merOpen,merFest,merFriend,corOpen,corFest,corFriend,bfOpen,bfFest,bfFriend};
})(window);
