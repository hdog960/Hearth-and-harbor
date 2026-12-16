/* Hearth & Harbor v6.1 — a busier Meridian: crowds on the square and in every room, a cast for Felix, winter lawns,
 * and Skyport friends in the People panel. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const CITY='city-meridian',CAFE='city-meridian-cafe',STAGE='city-meridian-theatre',BOOKS='city-meridian-books';
const ctx=()=>new Proxy({calls:0},{get:(t,k)=>k in t?t[k]:(...a)=>{t.calls++;return {addColorStop(){},width:40}},set:(t,k,v)=>{t[k]=v;return true}});
function city(over={}){
 const root={},drawn=[];load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js','meridian-v60.js','skyport-v59.js']);
 root.HearthPixel={ready:true,P:new Proxy({},{get:(t,k)=>typeof k==='string'?'#556677':undefined}),drawCharacter:(g,o,x,y,dir)=>{drawn.push({name:o.name,x,y,dir,o});return true},drawProp(){},drawFurniture:()=>false};
 const s={day:120,season:0,minute:600,coins:5000,name:'Poppy',needs:{},...over};const log={notes:[],modals:[]};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed(){},go(){},leave(){},refresh(){},rebuild(){},
  founder:()=>s.name,playMs:()=>0,friends:()=>[],relationUp(){},npcName:x=>x,pantry:()=>9,takeIngredient(){},addIngredient(){},lotFree:()=>true,backing:()=>'',back(){}};
 const k=root.HearthSkyport.setup(api);Object.assign(k.state(),{st:'open',openDay:100,founder:'Poppy',stamps:['sunspire','meridian'],visits:5},over.sky||{});
 const m=k.meridian();Object.assign(m.M(),{visits:12});
 return {k,m,s,log,drawn,H:root.HearthSkyport,frame(sc,t=3){drawn.length=0;const c=ctx();k.drawGround(c,sc,t);k.drawLayer(c,sc,t,false,99999);k.drawLayer(c,sc,t,true,99999);return drawn.slice()}};
}
const dayWhere=(w,season,pred)=>{w.s.season=season;for(let d=1;d<400;d++){w.s.day=d;if(pred())return d}throw new Error('no day')};
const clear=w=>()=>!w.m.fest()&&w.m.weather()==='clear';

test('v6.1 is wired in: versions, cache and the footer',()=>{
 const html=read('index.html'),sw=read('sw.js'),game=read('game.js');
 assert.match(html,/meridian-v60\.js\?v=6\.1\.\d+"/);assert.match(html,/game\.js\?v=6\.1\.\d+"/);
 assert.match(sw,/const CACHE='hearth-harbor-v61[0-9]-meridian[a-z-]*'/);assert.ok(sw.includes("V603_CACHE='hearth-harbor-v603-meridian-ghost-light'"));
 assert.ok(game.includes('v6.1 · made with care'));assert.ok(game.includes("HUB.section('Friends from away'"));
});

test('the square is busy by day, quieter at night, with umbrellas in the rain and more people at festivals',()=>{
 const w=city();dayWhere(w,0,clear(w));
 const folk=sc=>w.frame(sc).filter(d=>/^Meridian /.test(d.name));
 w.s.minute=660;const day=folk(CITY);assert.ok(day.length>=9,'walkers and people stopping on the square: '+day.length);
 assert.ok(day.some(d=>d.dir==='side'),'some are walking');assert.equal(new Set(day.map(d=>d.name)).size,day.length,'each has their own name');
 w.s.minute=1400;assert.ok(folk(CITY).length<=2,'nearly nobody at 11pm');
 dayWhere(w,0,()=>!w.m.fest()&&w.m.weather()==='rain');w.s.minute=720;const wet=folk(CITY);assert.ok(wet.length>=3&&wet.every(d=>d.dir==='side'),'only walkers out in the rain');
 dayWhere(w,0,()=>!!w.m.fest());w.s.minute=720;assert.ok(folk(CITY).length>day.length,'more people at a festival');
});

test('customers at the Corner Cup, readers at Second Chapter Books, and a full house at the Starlight',()=>{
 const w=city();dayWhere(w,0,clear(w));const folk=(sc,tag)=>w.frame(sc).filter(d=>d.name.startsWith('Meridian '+tag));
 w.s.minute=540;assert.ok(folk(CAFE,'café').length>=3,'a morning rush');assert.equal(folk(CAFE,'queue').length,1,'somebody waiting at the counter');
 w.s.minute=1300;assert.equal(folk(CAFE,'café').length,0,'nobody once the café shuts');
 w.s.minute=660;assert.equal(folk(BOOKS,'reader').length,2);assert.ok(folk(BOOKS,'reader').every(d=>d.dir==='back'),'looking at the shelves');
 w.s.minute=840;assert.equal(folk(STAGE,'fan').length,0,'no audience at rehearsal');
 w.s.minute=1200;const fans=folk(STAGE,'fan');assert.ok(fans.length>=10&&fans.every(d=>d.dir==='back'),'the house is full for the show: '+fans.length);
 // tapping still finds the friends, not the crowd
 for(const sc of [CITY,CAFE,STAGE,BOOKS])for(const m of [600,900,1200]){w.s.minute=m;for(const id of ['iris','felix','nadia']){const p=w.m.spot(id);if(p&&p.sc===sc)assert.equal(w.k.hit(sc,p.x,p.y-30)?.id,id,`${id} in ${sc} at ${m}`)}}
});

test('Felix has a cast: actors at rehearsal, a costumed cast for each show, and Felix in the wings unless he is the snowman',()=>{
 const w=city();const casts=new Set();
 w.s.minute=840;dayWhere(w,0,clear(w));const reh=w.frame(STAGE);assert.equal(reh.filter(d=>d.name.startsWith('Meridian actor')).length,2);assert.equal(w.m.spot('felix').x,480);
 for(let i=0;i<6;i++){dayWhere(w,0,()=>clear(w)()&&(w.s.day+w.s.season)%6===i);w.s.minute=1200;const f=w.frame(STAGE),cast=f.filter(d=>d.name.startsWith('Starlight cast'));
  assert.ok(cast.length>=2,'a cast for show '+i);for(const c of cast)casts.add(c.o.outfit);
  const fx=w.m.spot('felix');if(i===3){assert.equal(fx.x,480,'Felix plays the snowman');assert.ok(f.some(d=>d.name==='Felix the snowman'&&d.o.outfit==='#f4f6fb'))}
  else{assert.ok(fx.x<300,'Felix runs the show from the wings');assert.equal(w.k.hit(STAGE,fx.x,fx.y-30)?.id,'felix')}}
 assert.ok(casts.size>=8,'each show has its own costumes');
});

test('winter lawns: snow drifts and a snowman when it snows, frost on clear days',()=>{
 const src=read('meridian-v60.js');assert.ok(src.includes('function snowLawn')&&src.includes('function snowman'));
 const w=city();for(const k of ['snow','clear']){dayWhere(w,3,()=>!w.m.fest()&&w.m.weather()===k);w.s.minute=660;const c=ctx();assert.notEqual(w.k.drawGround(c,CITY,2),false);w.k.drawLayer(c,CITY,2,false,99999);assert.ok(c.calls>200)}
});

test('Skyport friends show in the People panel at home, with an About card',()=>{
 const w=city();assert.equal(w.k.friendsHtml(),'','nobody yet');
 const t=w.k.state();t.hearts=Object.assign(t.hearts||{},{iris:30,marisol:12});w.s.minute=600;dayWhere(w,0,clear(w));
 const html=w.k.friendsHtml();assert.match(html,/Iris/);assert.match(html,/Marisol/);assert.ok(!/Nadia/.test(html),'only friends you have met');assert.match(html,/data-act="sp-friend" data-id="iris"/);
 w.k.handle('sp-friend','iris');const card=w.log.modals.at(-1);assert.equal(card.k,'sp-friend');assert.match(card.h,/Corner Cup/);assert.match(card.h,/7am to 7pm/);
 assert.match(w.m.schedule('felix'),/from the wings/);
});
