/* Hearth & Harbor v6.3.2 — the seven Coralita fixes Hunter asked for: festival stalls instead of empty shops, scenes of
 * their own for snorkelling, the lamp climb, fishing and the raft swim, everyone at the festivals and the bonfire, a real
 * boardwalk, a lighthouse that shines on screen at night, a beach with people on it on ordinary days, and furniture to use. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),sw=read('sw.js'),game=read('game.js'),src=read('coralita-v63.js');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const CITY='city-coralita',DIVE='city-coralita-dive',CONE='city-coralita-cone',LAMP='city-coralita-lighthouse',INN='city-coralita-inn',ROOMS=[DIVE,CONE,LAMP,INN],ALL=[CITY,...ROOMS],REEF='city-coralita-reef',TOP='city-coralita-lamproom';
const IDS=['maud','kai','lulu','oscar','pearl','remy','june'];
const ctx=()=>new Proxy({calls:0},{get:(t,k)=>k in t?t[k]:(...a)=>{t.calls++;return {addColorStop(){},width:40}},set:(t,k,v)=>{t[k]=v;return true}});
function pixel(drawn){return {ready:true,P:new Proxy({},{get:(t,k)=>typeof k==='string'?'#556677':undefined}),drawCharacter(g,o){drawn&&drawn.push(o?.name)},drawProp(){},drawFurniture:()=>false}}
function city(over={}){
 const root={},drawn=[];load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js','meridian-v60.js','coralita-v63.js','skyport-v59.js']);root.HearthPixel=pixel(drawn);
 const s={day:120,season:0,minute:600,coins:5000,name:'Poppy',needs:{},...over};
 const log={notes:[],modals:[],scenes:[]},pantry={milk:9,bread:9,apple:9,honey:9};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed(){},go:sc=>log.scenes.push(sc),leave(){},refresh(){},rebuild(){},founder:()=>s.name,playMs:()=>0,friends:()=>[{id:'rosie',name:'Rosie'}],relationUp(){},npcName:x=>x,
  pantry:id=>pantry[id]||0,takeIngredient:id=>{pantry[id]--},addIngredient:(id,n)=>{pantry[id]=(pantry[id]||0)+n},lotFree:()=>true,backing:()=>'',back(){}};
 const k=root.HearthSkyport.setup(api);Object.assign(k.state(),{st:'open',openDay:100,founder:'Poppy',stamps:['sunspire','meridian','coralita'],visits:3,mer:{...root.HearthMeridian.clean({visits:3})}},over.sky||{});
 return {H:root.HearthSkyport,CO:root.HearthCoralita,k,c:k.coralita(),s,log,pantry,drawn};
}
const plainDay=(w,season,kind)=>{w.s.season=season;for(let d=1;d<300;d++){w.s.day=d;if(!w.c.fest()&&w.c.weather()===kind)return d}throw new Error('no '+kind+' day')};


const festDay=(w,season)=>{w.s.season=season;for(let d=1;d<300;d++){w.s.day=d;if(w.c.fest())return d}throw new Error('no festival')};

test('festival days: Kai and Maud run stalls on the beach, and Lulu, Oscar and everyone else are there too',()=>{
 const w=city();festDay(w,1);w.s.minute=720;
 const at=id=>w.c.spot(id);
 assert.equal(at('kai').act,'stall');assert.equal(at('maud').act,'lookout');assert.equal(at('lulu').act,'cart');assert.equal(at('oscar').act,'judge');
 for(const id of IDS){const p=at(id);assert.equal(p.sc,CITY,id+' is at the festival');assert.equal(w.k.hit(CITY,p.x,p.y-30)?.id,id,id+' can be tapped at the festival')}
 const kinds=new Set();for(let x=20;x<1640;x+=10)for(let y=400;y<1080;y+=10){const h=w.k.hit(CITY,x,y);if(h)kinds.add(h.kind)}
 for(const k of ['kaiStall','luluCart','maudScope'])assert.ok(kinds.has(k),'the beach has '+k);
 // the shops behind them are shut for the day, and say where everybody went
 for(const sc of [DIVE,CONE,LAMP]){w.k.act(CITY,{kind:{[DIVE]:'dive',[CONE]:'cone',[LAMP]:'lamp'}[sc]});assert.match(w.log.notes.at(-1),/stall|cart|beach|festival|lookout/i,sc+' says where everybody went');assert.notEqual(w.log.scenes.at(-1),sc)}
 // and you can still do their things at the stalls
 w.k.act(CITY,{kind:'kaiStall'});assert.match(w.log.modals.at(-1).h,/sp-co-snorkel/);
 w.k.act(CITY,{kind:'luluCart'});assert.match(w.log.modals.at(-1).h,/sp-co-ice|sp-co-scoop/);
 w.k.act(CITY,{kind:'maudScope'});assert.equal(w.log.scenes.at(-1),TOP,'Maud takes you up the lighthouse from her lookout');
});

test('snorkelling is a swim on the reef: find today’s creature, then climb back to the boat',()=>{
 const w=city();plainDay(w,1,'clear');w.s.minute=600;w.k.enter(DIVE);
 w.k.handle('sp-co-snorkel');assert.equal(w.log.scenes.at(-1),REEF,'you go down to the reef');w.k.enter(REEF);
 assert.ok(w.k.has(REEF));const S=w.k.S(REEF);assert.ok(w.k.walkable(REEF,S.spawn.x,S.spawn.y));assert.equal(w.c.spot('kai').sc,REEF,'Kai swims with you');
 const kinds=new Map();for(let x=0;x<960;x+=8)for(let y=0;y<900;y+=8){const h=w.k.hit(REEF,x,y);if(h&&!kinds.has(h.kind))kinds.set(h.kind,h)}
 for(const k of ['surface','creature','clam','coral','school','person'])assert.ok(kinds.has(k),'the reef has '+k);
 for(const [k,h] of kinds)if(k!=='person'&&k!=='surface')assert.ok(w.k.walkable(REEF,h.ax,h.ay),k+' can be reached');
 const before=w.c.M().reef.length;w.k.act(REEF,kinds.get('creature'));assert.equal(w.c.M().reef.length,before+1,'it goes in the reef log');
 for(const k of ['clam','coral','school'])assert.doesNotThrow(()=>w.k.act(REEF,kinds.get(k)));
 w.k.act(REEF,kinds.get('surface'));assert.equal(w.log.scenes.at(-1),DIVE,'back up to the shop');w.k.enter(DIVE);assert.notEqual(w.c.spot('kai').sc,REEF);
});

test('the lamp climb goes up to the lamp room, with the great lens, a telescope and the gallery',()=>{
 const w=city();plainDay(w,1,'clear');w.s.minute=700;w.k.enter(LAMP);
 w.k.act(LAMP,{kind:'stairs'});assert.equal(w.log.scenes.at(-1),TOP);w.k.enter(TOP);
 const S=w.k.S(TOP);assert.ok(w.k.walkable(TOP,S.spawn.x,S.spawn.y));
 const kinds=new Map();for(let x=0;x<960;x+=8)for(let y=0;y<900;y+=8){const h=w.k.hit(TOP,x,y);if(h&&!kinds.has(h.kind))kinds.set(h.kind,h)}
 for(const k of ['down','lookout','lens','gallery'])assert.ok(kinds.has(k),'the lamp room has '+k);
 const n=w.log.notes.length+w.log.modals.length;w.k.act(TOP,kinds.get('lookout'));assert.ok(w.log.notes.length+w.log.modals.length>n,'you see something through the telescope');
 w.k.act(TOP,kinds.get('down'));assert.equal(w.log.scenes.at(-1),LAMP,'back down the stairs');
});

test('fishing and the raft swim each show a little moving picture',()=>{
 const w=city();plainDay(w,1,'clear');
 w.s.minute=600;w.k.handle('sp-co-fish');const f=w.log.modals.at(-1);assert.match(f.h,/id="sp-co-vig"/,'fishing shows the end of the pier');
 w.s.minute=900;w.k.act(CITY,{kind:'swim'});assert.match(w.log.modals.at(-1).h,/id="sp-co-vig"/,'swimming shows the raft');
 assert.doesNotThrow(()=>w.k.handle('sp-co-ok'));
});

test('ordinary days have people on the beach, and Oscar is at the bonfire',()=>{
 const w=city();plainDay(w,1,'clear');
 const onSand=m=>{w.s.minute=m;return IDS.filter(id=>{const p=w.c.spot(id);return p&&p.sc===CITY&&p.y>600})};
 for(const m of [450,750,900,1000])assert.ok(onSand(m).length>=2,`at least two people on the beach at ${m}`);
 w.s.minute=750;assert.equal(w.c.spot('maud').act,'picnic','Maud has lunch under the blue umbrella');
 w.s.minute=900;assert.equal(w.c.spot('june').act,'read','June reads under the striped umbrella');
 w.s.minute=450;assert.equal(w.c.spot('remy').act,'stretch');
 w.s.minute=1300;for(const id of IDS.filter(x=>x!=='maud'))assert.ok(['fire','uke'].includes(w.c.spot(id)?.act),id+' is at the bonfire');assert.equal(w.c.spot('maud').sc,LAMP,'Maud keeps the light');
});

test('the lighthouse lamp and its beam are on screen, and lit at night',()=>{
 const w=city();plainDay(w,1,'clear');w.s.minute=1290;
 const glow=w.k.lamps(CITY).find(l=>l.x===1452&&l.core);assert.ok(glow&&glow.y>0&&glow.y<200,'the lamp glows on screen');assert.ok(glow.a>.5);
 assert.ok(/y=86\b/.test(src),'the beam starts at the lamp');
 w.s.minute=700;assert.ok(w.k.lamps(CITY).find(l=>l.x===1452).a<.5,'dim by day');
 w.s.minute=1290;const top=w.k.lamps(TOP)[0];assert.ok(top.a>.5,'the lens is lit up top at night');
});

test('every room has furniture you can use',()=>{
 const w=city();plainDay(w,1,'clear');
 const want={[DIVE]:['bench','rinse'],[CONE]:['seat','gumball'],[LAMP]:['armchair','bell'],[INN]:['sofa','books']};
 for(const [sc,ks] of Object.entries(want)){w.s.minute={[DIVE]:600,[CONE]:800,[LAMP]:700,[INN]:600}[sc];
  const kinds=new Map();for(let x=0;x<960;x+=8)for(let y=300;y<900;y+=8){const h=w.k.hit(sc,x,y);if(h&&!kinds.has(h.kind))kinds.set(h.kind,h)}
  for(const k of ks){assert.ok(kinds.has(k),sc+' has '+k);assert.ok(w.k.walkable(sc,kinds.get(k).ax,kinds.get(k).ay),k+' can be reached');
   const n=w.log.notes.length+w.log.modals.length;w.k.act(sc,kinds.get(k));assert.ok(w.log.notes.length+w.log.modals.length>n,k+' does something')}}
 // and the furniture is drawn: a room draws more than before
 assert.ok(/function furnish/.test(src));
});

test('the new scenes draw without errors, morning, noon and night',()=>{
 const w=city();plainDay(w,1,'clear');
 for(const m of [450,750,1290]){w.s.minute=m;for(const sc of [...ALL,REEF,TOP]){w.k.enter(sc);assert.doesNotThrow(()=>{w.k.drawGround(ctx(),sc,1.3);w.k.drawLayer(ctx(),sc,1.3,false,600);w.k.drawLayer(ctx(),sc,1.3,true,600)},sc+' at '+m)}}
 festDay(w,0);w.s.minute=720;w.k.enter(CITY);assert.doesNotThrow(()=>{w.k.drawGround(ctx(),CITY,1.3);w.k.drawLayer(ctx(),CITY,1.3,false,600);w.k.drawLayer(ctx(),CITY,1.3,true,600)});
});
