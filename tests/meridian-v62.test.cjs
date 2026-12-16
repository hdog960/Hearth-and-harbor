/* Hearth & Harbor v6.2 — neighbours at the Larkspur: four new Meridian residents with full friendships, an apartment
 * building with a lobby to visit, and no more faceless crowd. Every person you see in Meridian is someone you can talk to
 * (or a named helper like Mabel at the box office, Danny at the café or the Starlight's costumed cast on stage). */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const CITY='city-meridian',CAFE='city-meridian-cafe',STAGE='city-meridian-theatre',BOOKS='city-meridian-books',FLATS='city-meridian-flats';
const ALL=[CITY,CAFE,STAGE,BOOKS,FLATS],NEW=['walt','priya','marco','ruby'];
const ctx=()=>new Proxy({calls:0},{get:(t,k)=>k in t?t[k]:(...a)=>{t.calls++;return {addColorStop(){},width:40}},set:(t,k,v)=>{t[k]=v;return true}});
function city(over={}){
 const root={},drawn=[];load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js','meridian-v60.js','skyport-v59.js']);
 root.HearthPixel={ready:true,P:new Proxy({},{get:(t,k)=>typeof k==='string'?'#556677':undefined}),drawCharacter:(g,o,x,y,dir)=>{drawn.push({name:o.name,x,y,dir,o});return true},drawProp(){},drawFurniture:()=>false};
 const s={day:120,season:0,minute:600,coins:5000,name:'Poppy',needs:{},...over};const log={notes:[],modals:[],scenes:[]};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed(){},go:sc=>log.scenes.push(sc),leave(){},refresh(){},rebuild(){},
  founder:()=>s.name,playMs:()=>0,friends:()=>[],relationUp(){},npcName:x=>x,pantry:()=>9,takeIngredient(){},addIngredient(){},lotFree:()=>true,backing:()=>'',back(){}};
 const k=root.HearthSkyport.setup(api);Object.assign(k.state(),{st:'open',openDay:100,founder:'Poppy',stamps:['sunspire','meridian'],visits:5});
 const m=k.meridian();Object.assign(m.M(),{visits:12});
 return {k,m,s,log,drawn,root,frame(sc,t=3){drawn.length=0;const c=ctx();k.drawGround(c,sc,t);k.drawLayer(c,sc,t,false,99999);k.drawLayer(c,sc,t,true,99999);return drawn.slice()}};
}
const dayWhere=(w,season,pred)=>{w.s.season=season;for(let d=1;d<400;d++){w.s.day=d;if(pred())return d}throw new Error('no day')};
const clear=w=>()=>!w.m.fest()&&w.m.weather()==='clear';
const hearts=(w,id)=>w.k.state().hearts?.[id]||0;

test('v6.2 is wired in: versions, cache and the footer',()=>{
 const html=read('index.html'),sw=read('sw.js'),game=read('game.js');
 for(const f of ['meridian-v60','skyport-v59','game'])assert.match(html,new RegExp(f+'\\.js\\?v=6\\.2\\.\\d+"'),f);
 assert.match(sw,/const CACHE='hearth-harbor-v62[0-9]-meridian[a-z-]*'/);assert.ok(sw.includes("V610_CACHE='hearth-harbor-v610-meridian-crowds'"));
 assert.ok(game.includes('v6.2 · made with care'));
});

test('four new residents with the same depth as everyone else, all living at the Larkspur',()=>{
 const w=city(),P=w.root.HearthMeridian.PEOPLE,iris=P.iris;
 for(const id of NEW){const p=P[id];assert.ok(p,id);
  for(const f of Object.keys(iris))assert.ok(f in p,`${id} has ${f}`);
  assert.equal(p.lines.length,5,id+' lines');assert.equal(p.chapters.length,3,id+' chapters');assert.equal(p.home.length,4,id+' home');assert.equal(p.gift.length,3,id+' gifts');
  assert.ok(Array.isArray(p.extra)&&p.extra[0].startsWith('sp-mr-'),id+' has something to do together');
  assert.ok(w.m.schedule(id).length>40,id+' has a schedule');assert.match(w.m.schedule(id),/Larkspur/,id+' lives at the Larkspur')}
 assert.match(w.m.schedule('walt'),/every other night/);assert.match(w.m.schedule('ruby'),/Starlight/);
});

test('nobody faceless: every person drawn in Meridian is a resident or a named helper',()=>{
 const w=city(),P=w.root.HearthMeridian.PEOPLE,ok=new Set([...Object.values(P).flatMap(p=>[p.name,p.name.split(' ')[0]]),'Gus','Mabel','Danny','Skye','Skye Marlow','Felix the snowman']);
 for(let d=1;d<80;d+=3)for(let m=360;m<1440;m+=45)for(const sc of ALL){w.s.day=d;w.s.season=d%4;w.s.minute=m;
  for(const f of w.frame(sc))assert.ok(ok.has(f.name)||f.name.startsWith('Starlight cast'),`${sc} day ${d} ${m}: ${f.name}`)}
 const src=read('meridian-v60.js');for(const gone of ['function cityCrowd','function cafeCrowd','function booksCrowd','function folk('])assert.ok(!src.includes(gone),gone+' is gone');
});

test('each new resident is out and about, drawn where they are, and can be tapped',()=>{
 const w=city();const seen={};
 for(const sea of [0,1,2,3])for(let d=1;d<30;d+=2)for(let m=360;m<1320;m+=40){w.s.season=sea;w.s.day=d;w.s.minute=m;
  for(const id of NEW){const p=w.m.spot(id);if(!p)continue;(seen[id]??=new Set()).add(p.sc);
   const f=w.frame(p.sc);assert.ok(f.some(x=>x.name.split(' ')[0]===w.root.HearthMeridian.PEOPLE[id].name.split(' ')[0]),`${id} drawn in ${p.sc} at ${m}`);
   if(p.sc!==STAGE||!p.seat){const h=w.k.hit(p.sc,p.x,p.y-30);assert.equal(h?.id,id,`${id} tappable at ${p.sc} ${p.x},${p.y} minute ${m}`)}}}
 for(const id of NEW){assert.ok(seen[id].has(FLATS)||id==='marco','home at the Larkspur');assert.ok(seen[id].size>=2,id+' gets around: '+[...seen[id]])}
 assert.ok(seen.marco.has(CITY)&&seen.walt.has(CITY)&&seen.priya.has(CAFE)&&seen.ruby.has(CITY));
 w.s.minute=1380;for(const id of NEW)assert.equal(w.m.spot(id),null,id+' is in bed by 11pm');
});

test('the Larkspur: a building on the square with a lobby you can walk around',()=>{
 const w=city();assert.ok(w.k.has(FLATS));const S=w.k.S(FLATS);assert.equal(S.name,'The Larkspur');assert.ok(w.k.walkable(FLATS,S.spawn.x,S.spawn.y));
 assert.ok(w.k.bounds?w.k.bounds(CITY).maxx>=1590:true);
 const door=w.k.hit(CITY,1445,300);assert.equal(door?.kind,'flats');assert.ok(w.k.walkable(CITY,door.ax,door.ay));
 w.s.minute=600;w.k.act(CITY,door);assert.equal(w.log.scenes.at(-1),FLATS);
 w.s.minute=60;const before=w.log.scenes.length;w.k.act(CITY,door);assert.equal(w.log.scenes.length,before,'locked at night');assert.match(w.log.notes.at(-1),/Larkspur/);
 const kinds=new Set();for(let x=40;x<1000;x+=10)for(let y=0;y<900;y+=10){const h=w.k.hit(FLATS,x,y);if(h&&h.kind!=='person'){kinds.add(h.kind);assert.ok(w.k.walkable(FLATS,h.ax,h.ay),`${h.kind} stands at ${h.ax},${h.ay}`)}}
 for(const k of ['exit','bell','mail','lift','chess','cork','dogbed','window','armchair'])assert.ok(kinds.has(k),'lobby has '+k);
 for(const m of [420,800,1200])for(const kind of kinds){w.s.minute=m;w.k.act(FLATS,{kind,ax:0,ay:0})}
 assert.ok(w.log.modals.some(x=>x.k==='sp-mr-mail'));
});

test('things to do together give hearts once a day',()=>{
 const w=city();dayWhere(w,1,clear(w));
 w.s.minute=600;assert.equal(w.m.spot('walt').act,'tools');let h=hearts(w,'walt');w.m.handle('sp-mr-walt');assert.ok(hearts(w,'walt')>h);h=hearts(w,'walt');w.m.handle('sp-mr-walt');assert.equal(hearts(w,'walt'),h,'once a day');
 let c=w.s.coins;h=hearts(w,'priya');w.m.handle('sp-mr-song');assert.equal(w.s.coins,c-2);assert.ok(hearts(w,'priya')>h);
 c=w.s.coins;w.m.handle('sp-mr-paper');assert.equal(w.s.coins,c-2);assert.equal(w.log.modals.at(-1).k,'sp-mr-paper');w.m.handle('sp-mr-paper');assert.equal(w.s.coins,c-2,'the paper is paid for once a day');
 c=w.s.coins;h=hearts(w,'ruby');w.m.handle('sp-mr-dogs');assert.equal(w.s.coins,c+3);assert.ok(hearts(w,'ruby')>h);w.m.handle('sp-mr-dogs');assert.equal(w.s.coins,c+3);
 dayWhere(w,1,()=>clear(w)()&&w.s.day%2===1);w.s.minute=1200;assert.equal(w.m.spot('walt').sc,FLATS);assert.equal(w.m.spot('marco').sc,FLATS);
 w.k.act(FLATS,{kind:'chess',ax:0,ay:0});assert.equal(w.log.modals.at(-1).k,'sp-mr-chess');const hw=hearts(w,'walt'),hm=hearts(w,'marco');w.m.handle('sp-mr-chess');assert.ok(hearts(w,'walt')>hw&&hearts(w,'marco')>hm);
 dayWhere(w,1,()=>clear(w)()&&w.s.day%2===0);w.s.minute=1200;assert.equal(w.m.spot('walt').sc,STAGE,'Walt and Marco see the show every other night');assert.notEqual(w.m.spot('ruby').sc,STAGE);
});

test('the show has an audience of residents every night',()=>{
 const w=city();for(let d=1;d<40;d++){w.s.day=d;w.s.season=0;if(w.m.fest())continue;w.s.minute=1200;
  const at=['walt','marco','ruby','priya','iris'].filter(id=>w.m.spot(id)?.sc===STAGE);assert.ok(at.length>=3,`day ${d}: ${at}`)}
});

test('the new things to do work between whole minutes too, as the game clock runs',()=>{
 const w=city();dayWhere(w,1,clear(w));
 for(const m of [480.37,600.61,700.5,900.25,1030.8]){w.s.minute=m;for(const a of ['sp-mr-walt','sp-mr-song','sp-mr-paper','sp-mr-dogs','sp-mr-chess'])assert.doesNotThrow(()=>w.m.handle(a),a+' at '+m);
  for(const id of ['walt','priya','marco','ruby'])assert.doesNotThrow(()=>w.k.handle('sp-talk',id))}
 assert.ok(w.log.notes.some(n=>n.startsWith('🎻 You drop')),'Priya plays a song');
});
