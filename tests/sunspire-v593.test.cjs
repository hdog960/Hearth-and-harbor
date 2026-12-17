/* Hearth & Harbor v5.9.3 — Sunspire, lived in: friendships take real visits, three rooms to walk into (the Sun Kiln,
 * the Loom House and the Handsome Lizard cantina), festivals, weather and a town that grows, and keepsakes for the cottage. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),atelier=read('atelier-v2513.js'),html=read('index.html'),sw=read('sw.js');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const CITY='city-sunspire',KILN='city-sunspire-kiln',LOOM='city-sunspire-loom',CANT='city-sunspire-cantina',ROOMS=[KILN,LOOM,CANT];
// a canvas that accepts anything, and pixel art that is always ready
const ctx=()=>new Proxy({calls:0},{get:(t,k)=>k in t?t[k]:(...a)=>{t.calls++;return {addColorStop(){}}},set:(t,k,v)=>{t[k]=v;return true}});
const pixel=()=>({ready:true,P:new Proxy({},{get:(t,k)=>typeof k==='string'?'#556677':undefined}),drawCharacter(){},drawProp(){},drawFurniture:()=>false});
function sky(over={}){
 const root={};load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js','skyport-v59.js']);root.HearthPixel=pixel();
 const s={day:120,season:0,minute:600,coins:5000,name:'Poppy',needs:{},...over};
 const log={notes:[],modals:[],scenes:[]},pantry={honey:9,berry:9,apple:9,herb:0};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed(){},go:sc=>log.scenes.push(sc),leave(){},refresh(){},rebuild(){},founder:()=>s.name,playMs:()=>0,friends:()=>[{id:'rosie',name:'Rosie'}],relationUp(){},npcName:x=>x,
  pantry:id=>pantry[id]||0,takeIngredient:id=>{pantry[id]--},addIngredient:(id,n)=>{pantry[id]=(pantry[id]||0)+n},lotFree:()=>true,backing:()=>'',back(){}};
 const k=root.HearthSkyport.setup(api);Object.assign(k.state(),{st:'open',openDay:100,founder:'Poppy',stamps:['sunspire']},over.sky||{});
 return {H:root.HearthSkyport,k,s,log,pantry,root};
}
const festDay=season=>({day:124,season});// day 124 is the fifth day of a season week
const plainDay=(w,season,kind)=>{w.s.season=season;for(let d=1;d<300;d++){w.s.day=d;if(!w.k.fest()&&w.k.weather()===kind)return d}throw new Error('no '+kind+' day')};

test('v5.9.3 is wired in: scripts, cache and the cottage',()=>{
 assert.match(html,/skyport-v59\.js\?v=6\.[1234]\.0"/);assert.match(html,/game\.js\?v=6\.[1234]\.\d+"/);assert.match(html,/atelier-v2513\.js\?v=5\.9\.3"/);
 assert.ok(sw.includes("'hearth-harbor-v5934-sunspire-candles'"));assert.ok(sw.includes("V593_CACHE='hearth-harbor-v593-sunspire-lived-in'"));assert.ok(sw.includes("V592_CACHE='hearth-harbor-v592-skylark'"));
 assert.ok(game.includes("...(window.HearthSkyport?.KEEPSAKES||[]).map(k=>({...k}))"),'keepsakes are furniture kinds');
 assert.ok(game.includes("window.HearthSkyport?.drawKeepsake?.(g,kind,x,y)"),'the cottage draws them with the Skyport’s own art');
 assert.ok(game.includes("if(action==='keep-place'){if(scene!=='home'||!keepsakeFree(id))return;"),'placed only at home, once each');
 assert.ok(game.includes("furnitureTypes.filter(f=>!f.keepsake)"),'never for sale in the shop');assert.ok(game.includes("if(!f||f.keepsake)return;"));
 assert.ok(game.includes("if(info.keepsake&&(placement.residence||!move&&!stored&&!keepsakeFree(item.kind)))"),'no copies, and not in the neighbours’ homes');
 assert.ok(game.includes("pl?.navSig?where+'|'+pl.navSig(where):where"),'walking routes refresh when a festival booth goes up');
 assert.ok(atelier.includes("const typesFor=h=>h==='player'?[...TYPES,...keepIds()]:ROOM_TYPES;"),'keepsakes can go into storage too');
 assert.ok(/v6\.[1234] · made with care/.test(game));
});

test('a friendship takes real visits: at most 8 💗 a day each, 12 on festival days, close friends at 80',()=>{
 const w=sky();assert.equal(w.H.DAY_CAP,8);assert.equal(w.H.FEST_CAP,12);assert.equal(w.H.INVITE_AT,80);assert.deepEqual(w.H.CHAPTER_AT,[20,45,70]);
 w.s.minute=600;w.s.day=plainDay(w,0,'clear');
 w.k.handle('sp-chat','zahra');w.k.handle('sp-gift','zahra');w.k.handle('sp-spice');w.k.handle('sp-weave',w.H.WOVEN[0][0]);
 assert.equal(w.k.state().hearts.zahra,8,'chat, gift, spice and a weaving all on one day stop at 8');assert.equal(w.k.heartsToday('zahra'),8);
 w.k.handle('sp-talk','zahra');assert.match(w.log.modals.at(-1).h,/lovely day together/);
 w.s.day++;w.k.handle('sp-chat','zahra');assert.equal(w.k.state().hearts.zahra,11,'a new day, a new allowance');
 // even doing everything every day, it takes ten visits to be close friends
 const f=sky();let days=0;const st=f.k.state();
 while(st.hearts.teo<f.H.INVITE_AT&&days<40){f.s.day=200+days*7+1;f.s.season=0;f.s.minute=700;for(const a of ['sp-chat','sp-gift'])f.k.handle(a,'teo');f.k.handle('sp-song');days++;
  if(st.chapters.teo<3&&st.hearts.teo>=f.H.CHAPTER_AT[st.chapters.teo])f.k.handle('sp-story','teo')}
 assert.ok(days>=10,'took '+days+' visits');
 // festival days allow a little more
 const g=sky(festDay(1));g.s.minute=600;assert.ok(g.k.fest());for(const a of ['sp-chat','sp-gift'])g.k.handle(a,'marisol');g.k.handle('sp-fest-do');
 assert.equal(g.k.state().hearts.marisol,10,'3 + 5 + 2 for joining in, under the festival cap');
 // being neighbours in Maplewood is not capped
 assert.equal(w.k.heartsUp('zahra',4),4);
});

test('three rooms to walk into, each with hours, a way out and somewhere to stand',()=>{
 const w=sky();w.s.minute=600;
 for(const sc of ROOMS){assert.ok(w.k.has(sc));const S=w.k.S(sc);assert.ok(S.title.includes('✦'));assert.ok(w.k.walkable(sc,S.spawn.x,S.spawn.y),sc+' spawn');
  const out=w.k.hit(sc,480,860);assert.equal(out?.kind,'exit');assert.ok(w.k.walkable(sc,out.ax,out.ay));}
 const door={kiln:[265,300],loom:[1047,330],cantina:[1119,700]};
 for(const [id,[x,y]] of Object.entries(door)){const h=w.k.hit(CITY,x,y);assert.equal(h?.kind,id,id+' door');assert.ok(w.k.walkable(CITY,h.ax,h.ay),id+' approach')}
 w.k.handle('sp-room','kiln');assert.equal(w.log.scenes.at(-1),KILN);w.k.enter(KILN);assert.match(w.log.notes.at(-1),/Warm in here/);
 w.k.act(KILN,{kind:'exit'});assert.equal(w.log.scenes.at(-1),CITY);
 w.s.minute=300;const n=w.log.scenes.length;w.k.handle('sp-room','kiln');assert.equal(w.log.scenes.length,n,'the Kiln is locked at 5am');
 w.s.minute=1200;w.k.handle('sp-room','cantina');assert.equal(w.log.scenes.at(-1),CANT,'the cantina is open in the evening');
 // every hotspot in every room can be reached
 for(const sc of ROOMS)for(let x=60;x<900;x+=12)for(let y=40;y<880;y+=12){const h=w.k.hit(sc,x,y);if(h)assert.ok(w.k.walkable(sc,h.ax,h.ay),`${sc} ${h.kind} at ${h.ax},${h.ay}`)}
});

test('people keep a day: Marisol at the Kiln, Zahra at the loom after lunch, everyone at the cantina at night',()=>{
 const w=sky();w.s.day=plainDay(w,0,'clear');
 w.s.minute=600;assert.equal(w.k.spot('marisol').sc,KILN);assert.equal(w.k.spot('zahra').sc,CITY);assert.equal(w.k.spot('teo').sc,CITY);
 w.s.minute=740;assert.equal(w.k.spot('marisol').sc,CITY,'lunch on the plaza');
 w.s.minute=840;assert.equal(w.k.spot('zahra').sc,LOOM);
 w.s.minute=1200;for(const id of ['marisol','teo','zahra'])assert.equal(w.k.spot(id).sc,CANT,id);
 w.s.minute=100;for(const id of ['marisol','teo','zahra'])assert.equal(w.k.spot(id),null,'asleep');
 w.s.minute=600;w.k.handle('sp-pottery');w.k.handle('sp-shape','bowl');w.k.handle('sp-glaze','turquoise');assert.deepEqual(w.k.state().pots,['bowl-turquoise']);
 const x=sky();x.s.minute=740;x.k.handle('sp-pottery');x.k.handle('sp-shape','vase');x.k.handle('sp-glaze','sunset');assert.deepEqual(x.k.state().pots,[],'no pots while Marisol is out at lunch');
 // a summer storm sends everyone indoors
 const r=sky();r.s.day=plainDay(r,1,'storm');r.s.minute=900;assert.equal(r.k.spot('teo').sc,CANT);assert.equal(r.k.spot('zahra').sc,LOOM,'Zahra weaves through it');r.s.minute=1000;assert.equal(r.k.spot('zahra').sc,CANT);
});

test('the Handsome Lizard: one dish a day from Lupe, a drink, the stage and the notice board',()=>{
 const w=sky();w.s.minute=1200;const c=w.s.coins,d=w.H.DISHES[w.s.day%w.H.DISHES.length];
 w.k.handle('sp-menu');assert.match(w.log.modals.at(-1).h,new RegExp(d[2]));
 w.k.handle('sp-eat');assert.equal(w.s.coins,c-w.H.DISH_FEE);assert.deepEqual(w.k.state().dishes,[d[0]]);for(const id of ['marisol','teo','zahra'])assert.equal(w.k.state().hearts[id],1,'everyone at the tables is glad you came');
 w.k.handle('sp-eat');assert.equal(w.s.coins,c-w.H.DISH_FEE,'one dinner a day');
 w.k.handle('sp-drink');assert.equal(w.s.coins,c-w.H.DISH_FEE-w.H.DRINK_FEE);
 w.k.handle('sp-notices');assert.match(w.log.modals.at(-1).h,/Lantern Night|Blossom Fair|Chile Roast|Luminaria Night/);
 w.s.minute=400;w.k.handle('sp-eat');assert.equal(w.k.state().dishDay,w.s.day);
});

test('four festivals a year, two days each, with a keepsake to take home once',()=>{
 for(let season=0;season<4;season++){const w=sky(festDay(season));w.s.minute=700;const f=w.k.fest();assert.equal(f.id,w.H.FESTS[season].id);
  assert.equal(w.k.weather(),'clear','festivals are never rained off');
  const b=w.k.hit(CITY,540,640);assert.equal(b?.kind,'booth');assert.ok(w.k.walkable(CITY,b.ax,b.ay));
  w.k.handle('sp-fest');assert.match(w.log.modals.at(-1).h,/sp-fest-do/);w.k.handle('sp-fest-do');assert.deepEqual(w.k.state().keeps,[f.id]);
  assert.ok(w.k.keepsakes().includes('sp-fest-'+f.id));w.s.day++;assert.ok(w.k.fest());w.k.handle('sp-fest-do');assert.deepEqual(w.k.state().keeps,[f.id],'one keepsake each');
  w.s.day++;assert.equal(w.k.fest(),null)}
 const w=sky({day:123});assert.equal(w.k.fest(),null);
});

test('Sunspire grows the more you visit: a cart, a mural, lights and a maple tree',()=>{
 const w=sky();w.s.minute=660;const grows=w.H.GROW.map(g=>g[1]);assert.deepEqual(grows,['cart','mural','lights','maple']);
 for(let d=1;d<=16;d++){w.s.day=300+d;w.k.enter(CITY);if(d===2){w.k.enter(CITY);assert.equal(w.k.state().visits,2,'one visit a day')}}
 assert.equal(w.k.state().visits,16);assert.equal(w.k.state().grown,4);assert.ok(w.log.notes.some(n=>/agua fresca cart/.test(n)));assert.ok(w.log.notes.some(n=>/maple tree/.test(n)));
 const c=w.k.hit(CITY,520,480);assert.equal(c?.kind,'cart');w.k.handle('sp-cart');assert.equal(w.k.state().cartDay,w.s.day);
 assert.equal(w.k.hit(CITY,800,470)?.kind,'maple');
 assert.notEqual(w.k.navSig(CITY),sky().k.navSig(CITY),'routes are rebuilt when things appear');
 // coming back from a room is not a new visit
 const v=w.k.state().visits;w.k.act(KILN,{kind:'exit'});w.k.enter(CITY);assert.equal(w.k.state().visits,v);
});

test('every scene draws in every season, festival and weather without a gap',()=>{
 for(const [season,kind] of [[0,'clear'],[0,'wind'],[1,'storm'],[2,'clear'],[3,'snow']])for(const minute of [600,900,1100,1300]){
  const w=sky({sky:{visits:20,pots:['bowl-turquoise'],woven:['rug']}});w.s.day=plainDay(w,season,kind);w.s.minute=minute;
  for(const sc of [CITY,...ROOMS]){const g=ctx();assert.ok(w.k.drawGround(g,sc,1.2),sc);w.k.drawLayer(g,sc,1.2,false,500);w.k.drawLayer(g,sc,1.2,true,500);assert.ok(g.calls>100);assert.ok(Array.isArray(w.k.lamps(sc)))}}
 for(let season=0;season<4;season++)for(const minute of [700,1300]){const w=sky({...festDay(season),minute});const g=ctx();w.k.drawGround(g,CITY,2);w.k.drawLayer(g,CITY,2,false,500);w.k.drawLayer(g,CITY,2,true,500);assert.ok(w.k.lamps(CITY).length>8)}
});

test('keepsakes: every pot, weaving and festival keepsake has its own cottage art',()=>{
 const w=sky(),K=w.H.KEEPSAKES,ids=K.map(k=>k.id);assert.equal(new Set(ids).size,ids.length);assert.equal(K.length,16+w.H.WOVEN.length+4);
 for(const k of K){assert.equal(k.cost,0);assert.ok(k.keepsake);assert.ok(k.id.startsWith('sp-'));const g=ctx();assert.equal(w.H.drawKeepsake(g,k.id,500,600),true,k.id);assert.ok(g.calls>5)}
 assert.equal(w.H.drawKeepsake(ctx(),'sp-pot-cup-gold',0,0),false);assert.equal(w.H.drawKeepsake(ctx(),'bed',0,0),false);
 Object.assign(w.k.state(),{pots:['vase-cobalt'],woven:['scarf'],keeps:['roast']});assert.deepEqual(w.k.keepsakes(),['sp-pot-vase-cobalt','sp-woven-scarf','sp-fest-roast']);
 w.k.handle('sp-album');assert.match(w.log.modals.at(-1).h,/cottage/);
});

test('new save fields are cleaned',()=>{
 const {H}=sky();const c=H.clean({st:'open',earn:{marisol:999,evil:3},visits:-4,grown:99,dishes:['tamales','pizza','tamales'],keeps:['roast','fireworks'],festDay:'x'});
 assert.equal(c.earn.marisol,H.FEST_CAP);assert.ok(!('evil' in c.earn));assert.equal(c.visits,0);assert.equal(c.grown,H.GROW.length);assert.deepEqual(c.dishes,['tamales']);assert.deepEqual(c.keeps,['roast']);assert.equal(c.festDay,0);
 assert.equal(H.clean({flights:7}).visits,7,'old saves count past flights as visits');
});
