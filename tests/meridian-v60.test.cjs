/* Hearth & Harbor v6.0 — Meridian: the second Skyport city, built to Sunspire's depth from the start. Three rooms to walk
 * into, friendships that take about ten visits, keepsakes for the cottage, and a square that changes with the seasons,
 * the weather, four festivals and repeat visits. Skye maps the way after a few days in Sunspire. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),sw=read('sw.js'),game=read('game.js');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const CITY='city-meridian',CAFE='city-meridian-cafe',STAGE='city-meridian-theatre',BOOKS='city-meridian-books',ROOMS=[CAFE,STAGE,BOOKS],ALL=[CITY,...ROOMS];
const ctx=()=>new Proxy({calls:0},{get:(t,k)=>k in t?t[k]:(...a)=>{t.calls++;return {addColorStop(){},width:40}},set:(t,k,v)=>{t[k]=v;return true}});
const pixel=()=>({ready:true,P:new Proxy({},{get:(t,k)=>typeof k==='string'?'#556677':undefined}),drawCharacter(){},drawProp(){},drawFurniture:()=>false});
function city(over={}){
 const root={};load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js','meridian-v60.js','skyport-v59.js']);root.HearthPixel=pixel();
 const s={day:120,season:0,minute:600,coins:5000,name:'Poppy',needs:{},...over};
 const log={notes:[],modals:[],scenes:[]},pantry={milk:9,bread:9,apple:9};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed(){},go:sc=>log.scenes.push(sc),leave(){},refresh(){},rebuild(){},founder:()=>s.name,playMs:()=>0,friends:()=>[{id:'rosie',name:'Rosie'}],relationUp(){},npcName:x=>x,
  pantry:id=>pantry[id]||0,takeIngredient:id=>{pantry[id]--},addIngredient:(id,n)=>{pantry[id]=(pantry[id]||0)+n},lotFree:()=>true,backing:()=>'',back(){}};
 const k=root.HearthSkyport.setup(api);Object.assign(k.state(),{st:'open',openDay:100,founder:'Poppy',stamps:['sunspire'],visits:3},over.sky||{});
 return {H:root.HearthSkyport,MER:root.HearthMeridian,k,m:k.meridian(),s,log,pantry};
}
// Meridian's festivals are on the second and third day of each season week; day 121 is the second
const festDay=season=>({day:121,season});
const plainDay=(w,season,kind)=>{w.s.season=season;for(let d=1;d<300;d++){w.s.day=d;if(!w.m.fest()&&w.m.weather()===kind)return d}throw new Error('no '+kind+' day')};

test('v6.0 is wired in: script before the Skyport, cache, and the cottage',()=>{
 assert.match(html,/<script defer src="meridian-v60\.js\?v=6\.[0123]\.[0-9]+"><\/script>(?:<script defer src="coralita-v63\.js\?v=6\.3\.[0-9]+"><\/script>)?(?:<script defer src="bramblefield-v64\.js\?v=6\.4\.[0-9]+"><\/script>)?<script defer src="skyport-v59\.js\?v=6\.[01234]\.0"><\/script>/);
 assert.match(sw,/const CACHE='hearth-harbor-v6(?:[012][0-9]-meridian|3[0-9]-coralita|4[0-9]-bramblefield)[a-z-]*'/);assert.ok(sw.includes("'hearth-harbor-v600-meridian'"));assert.ok(sw.includes("'./meridian-v60.js'"));assert.ok(sw.includes("V5934_CACHE='hearth-harbor-v5934-sunspire-candles'"));
 assert.ok(game.includes("String(custom.kind).startsWith('sp-mr-')?'Meridian':'Sunspire'"),'a Meridian keepsake says where it came from');
 const w=city();assert.deepEqual(Object.keys(w.H.PEOPLE),['marisol','teo','zahra','iris','felix','nadia','walt','priya','marco','ruby']);assert.equal(w.H.MERIDIAN,w.MER);
});

test('Skye maps the way to Meridian after three days in Sunspire, and it opens on the departures board',()=>{
 const w=city({sky:{visits:2}});w.k.tick();assert.equal(w.m.unlocked(),false);w.k.handle('sp-dep');
 assert.ok(!/data-act="sp-fly" data-id="meridian"/.test(w.log.modals.at(-1).h),'not yet');assert.match(w.log.modals.at(-1).h,/Meridian.*still mapping the way/s);
 w.k.state().visits=3;w.k.tick();assert.equal(w.m.unlocked(),true);assert.match(w.log.notes.at(-1),/mapped the way to Meridian/);
 const n=w.log.notes.length;w.k.tick();assert.equal(w.log.notes.length,n,'said once');
 w.k.handle('sp-dep');assert.match(w.log.modals.at(-1).h,/data-act="sp-fly" data-id="meridian"/);
 const c=w.s.coins;w.k.handle('sp-fly','meridian');assert.equal(c-w.s.coins,w.H.FARE);assert.match(w.log.modals.at(-1).h,/Pier 9/);assert.match(w.log.modals.at(-1).h,/data-act="sp-land" data-id="meridian"/);
 w.k.handle('sp-land','meridian');assert.equal(w.log.scenes.at(-1),CITY);
 w.k.enter(CITY);assert.ok(w.k.state().stamps.includes('meridian'));assert.match(w.log.notes.at(-1),/Welcome to Meridian/);assert.equal(w.m.M().visits,1);
 w.k.handle('sp-fly-home');assert.match(w.log.modals.at(-1).h,/pretzel/);w.k.handle('sp-go-home');assert.match(w.log.notes.at(-1),/hear the bees/);
 // a fresh save starts clean, and odd values are tidied
 const raw=w.MER.clean({visits:-4,mugs:['heart-cream','nope','heart-cream'],posters:['ferry','x'],books:['atlas'],keeps:['cherry','bogus'],told:true});
 assert.equal(raw.visits,0);assert.deepEqual(raw.mugs,['heart-cream']);assert.deepEqual(raw.posters,['ferry']);assert.deepEqual(raw.keeps,['cherry']);assert.equal(raw.told,true);
 assert.ok(w.H.clean({mer:{visits:5}}).mer.visits===5,'saved inside state.skyport');
});

test('friendships take about ten visits: 8 💗 a day each, 12 on Meridian’s festival days',()=>{
 const w=city();w.s.day=plainDay(w,0,'clear');w.s.minute=600;assert.equal(w.m.spot('iris').sc,CAFE);
 w.k.handle('sp-chat','iris');w.k.handle('sp-gift','iris');w.k.handle('sp-mr-art','heart');w.k.handle('sp-mr-mug','cream');w.k.handle('sp-mr-coffee');
 assert.equal(w.k.state().hearts.iris,8,'chat, gift and latte art on one day stop at 8');
 w.k.handle('sp-talk','iris');assert.match(w.log.modals.at(-1).h,/Meridian’s café owner/);assert.match(w.log.modals.at(-1).h,/data-act="sp-mr-latte"/);assert.match(w.log.modals.at(-1).h,/lovely day together/);
 // doing everything every day, it still takes ten visits
 const f=city();let days=0;const st=f.k.state();
 while(st.hearts.nadia<f.H.INVITE_AT&&days<40){f.s.day=200+days*7+5;f.s.season=1;f.s.minute=700;for(const a of ['sp-chat','sp-gift'])f.k.handle(a,'nadia');f.k.handle('sp-mr-books');days++;
  if(st.chapters.nadia<3&&st.hearts.nadia>=f.H.CHAPTER_AT[st.chapters.nadia])f.k.handle('sp-story','nadia')}
 assert.ok(days>=10,'took '+days+' visits');assert.equal(st.chapters.nadia,3);
 f.k.handle('sp-talk','nadia');assert.match(f.log.modals.at(-1).h,/Ask Nadia to move to Maplewood/);
 // festival days allow a little more, and only Meridian's festival counts for Meridian friends
 const g=city(festDay(0));g.s.minute=600;assert.ok(g.m.fest());assert.equal(g.k.fest(),null);
 for(const a of ['sp-chat','sp-gift'])g.k.handle(a,'iris');g.k.handle('sp-mr-fest-do');assert.equal(g.k.state().hearts.iris,10,'3 + 5 + 2 for joining in');
 g.k.handle('sp-mr-art','leaf');g.k.handle('sp-mr-mug','sky');assert.equal(g.k.state().hearts.iris,12,'festival cap is 12');
});

test('three rooms to walk into, each with hours, a way out and something to do',()=>{
 const w=city();w.s.minute=800;
 for(const sc of ALL){assert.ok(w.k.has(sc));const S=w.k.S(sc);assert.ok(S.title.includes('✦'));assert.ok(w.k.walkable(sc,S.spawn.x,S.spawn.y),sc+' spawn')}
 for(const sc of ROOMS){const out=w.k.hit(sc,480,860);assert.equal(out?.kind,'exit');assert.ok(w.k.walkable(sc,out.ax,out.ay))}
 const kinds=sc=>{const out=new Set();for(let x=40;x<1300;x+=10)for(let y=0;y<1060;y+=10){const h=w.k.hit(sc,x,y);if(h){out.add(h.kind);if(h.kind!=='person'&&h.kind!=='exit')assert.ok(w.k.walkable(sc,h.ax,h.ay),`${sc} ${h.kind} stands at ${h.ax},${h.ay}`)}}return out};
 for(const [sc,want] of [[CITY,['plane','cafe','theatre','tower','books','fountain','subway','kiosk','squirrel','signpost']],[CAFE,['counter','mugs','notices','kettle','window','exit']],[STAGE,['stage','box','posters','trunk','seats','exit']],[BOOKS,['table','nook','records','dog','shelves','exit']]]){
  const got=kinds(sc);for(const k of want)assert.ok(got.has(k),sc+' has '+k)}
 // hours: the café shuts at 7pm, the theatre opens at noon
 w.s.minute=1200;w.k.act(CITY,{kind:'cafe'});assert.match(w.log.notes.at(-1),/Corner Cup is closed/);
 w.s.minute=600;w.k.act(CITY,{kind:'theatre'});assert.match(w.log.notes.at(-1),/doors are locked/);
 w.s.minute=800;w.k.handle('sp-mr-room','books');assert.equal(w.log.scenes.at(-1),BOOKS);w.k.enter(BOOKS);assert.match(w.log.notes.at(-1),/Second Chapter Books/);
 w.k.act(BOOKS,{kind:'exit'});assert.equal(w.log.scenes.at(-1),CITY);
 // every kind of thing you can tap does something without an error, morning, evening and night
 for(const m of [480,800,1200,1300])for(const sc of ALL)for(const kind of kinds(sc)){w.s.minute=m;w.k.act(sc,{kind,id:'iris',ax:0,ay:0})}
 // the evening show
 w.s.minute=1200;const c=w.s.coins;w.k.handle('sp-mr-watch');assert.equal(c-w.s.coins,12);assert.equal(w.m.M().shows.length,1);
});

test('residents keep their own hours, and duck indoors when it rains',()=>{
 const w=city();w.s.day=plainDay(w,0,'clear');
 const at=(id,m)=>{w.s.minute=m;return w.m.spot(id)?.sc||null};
 assert.equal(at('iris',600),CAFE);assert.equal(at('iris',920),CITY);assert.equal(at('iris',1200),STAGE);assert.equal(at('iris',1400),null);
 assert.equal(at('felix',650),CITY);assert.equal(at('felix',900),STAGE);assert.equal(at('felix',1060),CAFE);assert.equal(at('felix',300),null);
 assert.equal(at('nadia',600),BOOKS);assert.equal(at('nadia',740),CITY);assert.equal(at('nadia',1300),null);
 w.s.day=plainDay(w,0,'rain');assert.equal(at('iris',920),CAFE,'Iris eats lunch inside when it rains');assert.equal(at('felix',700),CAFE);assert.equal(at('nadia',740),BOOKS);
 assert.match((w.s.minute=800,w.m.todayLine()),/Rain is drumming/);
 for(const sc of ALL)for(const m of [600,900,1300]){w.s.minute=m;for(const id of ['iris','felix','nadia']){const p=w.m.spot(id);if(p&&p.sc===sc)assert.equal(w.k.hit(sc,p.x,p.y-30)?.id,id,`${id} can be tapped in ${sc} at ${m}`)}}
});

test('Meridian through the year: weather, four festivals, and a square that grows the more you visit',()=>{
 const w=city();
 const kinds=season=>{w.s.season=season;const out=new Set();for(let d=1;d<200;d++){w.s.day=d;out.add(w.m.weather())}return out};
 assert.ok(kinds(0).has('rain'));assert.ok(kinds(3).has('snow'));assert.ok(kinds(2).has('wind'));assert.ok(!kinds(1).has('snow'));
 const ids=[];for(let season=0;season<4;season++){const g=city(festDay(season));const f=g.m.fest();assert.ok(f);ids.push(f.id);g.s.day=122;assert.ok(g.m.fest());g.s.day=123;assert.equal(g.m.fest(),null);
  g.s.day=121;g.s.minute=700;g.k.handle('sp-mr-fest-do');assert.ok(g.m.M().keeps.includes(f.id));assert.ok(g.k.keepsakes().includes('sp-mr-fest-'+f.id))}
 assert.deepEqual(ids,['cherry','block','parade','rink']);
 const m=w.MER.GROW.map(x=>x[0]);assert.deepEqual(m,[3,6,10,15]);
 const g=city();g.s.day=plainDay(g,0,'clear');const st=g.m.M();for(let i=0;i<16;i++){g.s.day+=7;g.k.enter(CITY)}
 assert.equal(st.visits,16);assert.equal(st.grown,4);assert.ok(g.log.notes.some(n=>/Something’s new in Meridian/.test(n)));
 assert.notEqual(g.m.navSig(CITY),city().m.navSig(CITY),'walking routes refresh when the square changes');
 // it all draws, in every season, weather and festival, day and night
 for(let season=0;season<4;season++)for(const day of [121,130,140,150])for(const minute of [600,900,1260]){Object.assign(g.s,{season,day,minute});
  for(const sc of ALL){const c=ctx();assert.notEqual(g.k.drawGround(c,sc,1.2),false);g.k.drawLayer(c,sc,1.2,false,600);g.k.drawLayer(c,sc,1.2,true,600);assert.ok(c.calls>50,sc);assert.ok(Array.isArray(g.k.lamps(sc)))}}
});

test('keepsakes from Meridian: mugs, posters, books and festival things, all placeable at home',()=>{
 const w=city();const ks=w.H.KEEPSAKES.filter(k=>k.id.startsWith('sp-mr-'));assert.equal(ks.length,16+6+8+4);
 for(const k of ks){assert.ok(k.keepsake&&k.cost===0);assert.equal(w.H.drawKeepsake(ctx(),k.id,0,0),true,k.id)}
 assert.equal(w.H.drawKeepsake(ctx(),'sp-mr-mug-nope-cream',0,0),false);
 w.s.day=plainDay(w,0,'clear');w.s.minute=600;w.k.handle('sp-mr-art','swan');w.k.handle('sp-mr-mug','mint');assert.ok(w.k.keepsakes().includes('sp-mr-mug-swan-mint'));
 w.s.minute=1200;w.k.handle('sp-mr-watch');const sh=w.m.M().shows[0];w.k.handle('sp-mr-poster',sh);assert.ok(w.k.keepsakes().includes('sp-mr-poster-'+sh));
 w.s.minute=800;w.k.handle('sp-mr-buy','atlas');assert.ok(w.k.keepsakes().includes('sp-mr-book-atlas'));
 w.k.state().stamps.push('meridian');w.k.handle('sp-album');assert.match(w.log.modals.at(-1).h,/Iris Kim/);assert.match(w.log.modals.at(-1).h,/Latte mugs · 1\/16/);
});

test('a Meridian friend can move to Maplewood into a brick townhouse',()=>{
 const w=city();w.s.day=plainDay(w,0,'clear');w.s.minute=900;const st=w.k.state();st.hearts.felix=85;st.chapters.felix=3;
 w.k.handle('sp-invite','felix');assert.match(w.log.modals.at(-1).h,/Felix Abernathy/);w.k.handle('sp-invite-yes','felix');assert.equal(st.movers[0].id,'felix');
 w.k.lotOffer({id:'lot1',name:'Willow Lane'},null);assert.match(w.log.modals.at(-1).h,/brick/i);
 assert.match(w.k.boardHtml(),/Moving from Meridian/);assert.equal(w.m.spot('felix'),null,'gone from Meridian');
 // one from each city: a Sunspire friend can still move too
 st.hearts.zahra=85;st.chapters.zahra=3;w.s.minute=600;w.k.handle('sp-talk','zahra');assert.match(w.log.modals.at(-1).h,/Ask Zahra to move/);
 const homes=[];w.k.state().movers[0].st='home';w.k.state().movers[0].lot='lot1';
 const g=ctx();assert.notEqual(w.MER.drawHome(g,{out:'#000',p2:'#111',p3:'#222',gold:'#ff0',gold2:'#ff0'},{x:100,y:200,id:'felix',built:true},1,{A:(g,ox,oy)=>(c,x,y,w,h)=>{g.calls++},night:()=>false}),false);homes.push(g.calls);assert.ok(homes[0]>40);
});
