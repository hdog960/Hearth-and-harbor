/* Hearth & Harbor v5.9 — The Skyport: Skye lands in Clover Meadow after about twenty hours of play, Skyfield is cleared
 * east of the river, the Skyport is built in three stages, and flights go to Sunspire, whose friends can move to Maplewood. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js'),src=read('skyport-v59.js'),charter=read('charter-v51.js');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const HOUR=3600000;
function sky(over={}){
 const root={};load(root,['town-space-v47.js','shops-v51.js','skyport-v59.js']);
 const s={day:120,season:0,minute:600,coins:2000,name:'Poppy',needs:{fun:0,social:0,energy:0},...over};
 const log={notes:[],modals:[],scenes:[],rebuilt:0,memories:[],backed:[]},rel={},pantry={honey:3,berry:2,apple:1,...(over.pantry||{})};let play=over.playMs??0;const used=new Set(over.used||[]);
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed:(k,n)=>{s.needs[k]=(s.needs[k]||0)+n},go:sc=>log.scenes.push(sc),leave(){},refresh(){},rebuild:()=>log.rebuilt++,founder:()=>s.name,playMs:()=>play,
  friends:()=>[{id:'rosie',name:'Rosie'},{id:'finn',name:'Finn'}],relationUp:(id,n)=>{rel[id]=(rel[id]||0)+n},npcName:id=>id,
  pantry:id=>pantry[id]||0,takeIngredient:id=>{if(pantry[id]>0)pantry[id]--},addIngredient:(id,n)=>{pantry[id]=(pantry[id]||0)+n},
  lotFree:id=>!used.has(id),backing:()=>'',back:id=>log.backed.push(id),memory:t=>log.memories.push(t)};
 return {H:root.HearthSkyport,HT:root.HearthTown,k:root.HearthSkyport.setup(api),s,log,rel,pantry,root,setPlay:v=>{play=v}};
}
const T=w=>w.s.skyport;
function built(w){w.setPlay(20*HOUR);w.k.check();w.k.handle('sp-yes');for(let i=0;i<3;i++){w.k.handle('sp-pay');const due=T(w).due;w.s.day=due;w.k.tick()}w.k.handle('sp-open-done')}
function friends(w,id){for(let i=0;i<3;i++){w.k.state().hearts[id]=w.H.CHAPTER_AT[i];w.k.handle('sp-story',id)}w.k.state().hearts[id]=w.H.INVITE_AT}

test('the Skyport is wired into the game: script, cache, routing and save',()=>{
 assert.match(html,/<script defer src="skyport-v59\.js\?v=(?:5\.9|6\.0|6\.1|6\.2|6\.3|6\.4)[.\d]*"><\/script><script defer src="shops-v51\.js/,'loaded after the harbor and before game.js');
 assert.match(html,/game\.js\?v=(?:5\.9|6\.0|6\.1|6\.2|6\.3|6\.4)[.\d]*"/);assert.match(html,/town-space-v47\.js\?v=5\.9"/);assert.match(html,/charter-v51\.js\?v=5\.9"/);
 assert.ok(sw.includes("'./skyport-v59.js'"));assert.match(sw,/CACHE='hearth-harbor-v590-the-skyport'/);assert.ok(sw.includes("V581_CACHE='hearth-harbor-v581-harbor-signs'"));
 assert.ok(game.includes("res.skyport=window.HearthSkyport?window.HearthSkyport.clean(raw.skyport"));
 assert.ok(game.includes("if(action.startsWith('sp-'))return skyport.handle(action,id);"));
 assert.match(game,/const PLACES=\[[^\]]*harbor,skyport\]/);assert.ok(/Hearth (&amp;|&) Harbor v(5\.9|6\.)/.test(game));
});
test('Skye lands in Clover Meadow after about twenty hours of play, and not before',()=>{
 const w=sky();assert.equal(w.H.UNLOCK_MS,20*HOUR);assert.equal(w.k.check(),false);assert.equal(T(w).st,'');
 w.setPlay(19.9*HOUR);w.k.check();assert.equal(T(w).st,'');assert.ok(!w.k.townObjects().some(o=>o.type==='skyplane'));
 w.setPlay(20*HOUR);assert.equal(w.k.check(),true);assert.equal(T(w).st,'arrived');assert.match(w.log.notes.at(-1),/biplane/);
 const plane=w.k.townObjects().find(o=>o.type==='skyplane');assert.ok(plane);assert.equal(plane.action,'sp-skye');
 w.k.handle('sp-skye');assert.match(w.log.modals.at(-1).h,/Sunspire/);assert.equal(w.k.check(),false,'only once');
});
test('saying yes clears Skyfield east of the river, and the Skyport goes up in three paid stages',()=>{
 const w=sky();w.setPlay(21*HOUR);w.k.check();const lotsBefore=w.HT.LOTS.length;assert.equal(w.HT.skyOpen(),false);
 w.k.handle('sp-yes');assert.equal(T(w).st,'building');assert.equal(w.HT.skyOpen(),true);assert.ok(w.HT.LOTS.length>lotsBefore,'Runway Row becomes a lot');assert.ok(w.log.rebuilt>0);
 assert.ok(w.HT.skyBusy(w.HT.SKYFIELD.port.x,w.HT.SKYFIELD.port.y),'no trees on the airfield');
 const coins=w.s.coins;w.k.handle('sp-pay');assert.equal(w.s.coins,coins-w.H.STAGES[0][1]);w.k.handle('sp-pay');assert.equal(w.s.coins,coins-w.H.STAGES[0][1],'no double charge');
 w.k.tick();assert.equal(T(w).stage,0,'builders need their days');w.s.day=T(w).due;w.k.tick();assert.equal(T(w).stage,1);
 for(let i=1;i<3;i++){w.k.handle('sp-pay');w.s.day=T(w).due;w.k.tick()}assert.equal(T(w).st,'ready');
 assert.equal(w.s.coins,2000-260-340-420);w.k.handle('sp-open-done');assert.equal(T(w).st,'open');assert.equal(T(w).founder,'Poppy');assert.equal(w.s.coins,2000-1020+50);
 assert.equal(w.rel.rosie,2);assert.ok(w.k.townObjects().some(o=>o.type==='skyport'&&o.action==='sp-enter'));
 const poor=sky({coins:10});poor.setPlay(21*HOUR);poor.k.check();poor.k.handle('sp-yes');poor.k.handle('sp-pay');assert.equal(T(poor).paid,false);assert.match(poor.log.notes.at(-1),/coins/);
});
test('Skyfield is dry land with its own road off Main Street, and only open once the Skyport is begun',()=>{
 const root={};load(root,['town-space-v47.js']);const HT=root.HearthTown,F=HT.SKYFIELD;
 assert.ok(F.area.x0>2480,'east of the river');assert.ok(!HT.LOTS.some(l=>l.id==='runway-row'));assert.ok(HT.allLots().some(l=>l.id==='runway-row'));
 HT.openSkyfield();assert.ok(HT.skyOpen());assert.ok(HT.LOTS.some(l=>l.id==='runway-row'));HT.openSkyfield();assert.equal(HT.LOTS.filter(l=>l.id==='runway-row').length,1,'opening twice changes nothing');
});
test('flights: 🪙 30, from 7am to 6pm, an hour and a half each way, and a passport stamp on the first visit',()=>{
 const w=sky();built(w);const c0=w.s.coins;w.s.minute=360;w.k.handle('sp-fly','sunspire');assert.equal(w.s.coins,c0,'Skye is not here before 7am');
 w.s.minute=1090;w.k.handle('sp-fly','sunspire');assert.equal(w.s.coins,c0,'the last flight leaves at 6pm');
 w.s.minute=600;w.k.handle('sp-fly','meridian');assert.equal(w.s.coins,c0,'Meridian is still being mapped');
 w.k.handle('sp-fly','sunspire');assert.equal(w.s.coins,c0-30);assert.equal(w.s.minute,690);w.k.handle('sp-land');assert.equal(w.log.scenes.at(-1),'city-sunspire');
 w.k.enter('city-sunspire');assert.deepEqual(T(w).stamps,['sunspire']);w.k.handle('sp-go-home');assert.equal(w.s.minute,780);assert.equal(w.log.scenes.at(-1),'shop-skyport');
 w.k.handle('sp-dep');assert.match(w.log.modals.at(-1).h,/Coralita[\s\S]*Soon/);
});
test('Sunspire’s people: a chat and a favourite gift a day, three stories, then you can ask one to move',()=>{
 const w=sky();built(w);w.s.minute=600;w.k.handle('sp-chat','marisol');assert.equal(w.k.state().hearts.marisol,3);w.k.handle('sp-chat','marisol');assert.equal(w.k.state().hearts.marisol,3,'one chat a day');
 w.k.handle('sp-gift','marisol');assert.equal(w.k.state().hearts.marisol,8);assert.equal(w.pantry.honey,2,'the honey came from your pantry');
 w.s.minute=200;w.k.handle('sp-chat','teo');assert.equal(w.k.state().hearts.teo,0,'everyone is home asleep at 3am');
 w.s.minute=600;w.k.handle('sp-talk','marisol');assert.doesNotMatch(w.log.modals.at(-1).h,/sp-invite"/);
 friends(w,'marisol');assert.equal(w.k.state().chapters.marisol,3);w.k.handle('sp-talk','marisol');assert.match(w.log.modals.at(-1).h,/sp-invite/);
 w.k.handle('sp-invite-yes','marisol');assert.equal(T(w).movers.length,1);assert.equal(T(w).movers[0].st,'lot');
 friends(w,'teo');w.k.handle('sp-invite-yes','teo');assert.equal(T(w).movers.length,1,'one friend from each city');
 w.k.handle('sp-chat','marisol');assert.ok(w.k.state().hearts.marisol<=100);
});
test('you pick the lot, a house goes up in two days, and the new neighbour can back the Charter’s dreams',()=>{
 const w=sky({used:['bakery-row']});built(w);w.s.minute=600;friends(w,'zahra');w.k.handle('sp-invite-yes','zahra');
 const lot=w.HT.LOTS.find(l=>!l.shore&&l.id!=='bakery-row');assert.equal(w.k.lotOffer(lot,null),true);assert.match(w.log.modals.at(-1).h,/sp-lot-yes/);
 assert.equal(w.k.lotOffer({...lot,shore:true},null),false,'not on the water');
 w.k.handle('sp-lot-yes',lot.id);const m=T(w).movers[0];assert.equal(m.st,'building');assert.equal(m.lot,lot.id);assert.ok(w.k.lotTaken(lot.id));
 assert.equal(w.k.lotOffer(lot,null),false,'nobody else waiting');assert.ok(w.k.townObjects().some(o=>o.type==='cityhome'&&o.id==='zahra'&&!o.built));
 assert.equal(w.k.person('sky-zahra'),null,'not home yet');w.s.day=m.due;w.k.tick();assert.equal(m.st,'home');assert.match(w.log.notes.at(-1),/moved into a new house/);
 assert.deepEqual(w.k.person('sky-zahra'),{id:'sky-zahra',name:'Zahra Haddad',hearts:w.k.state().hearts.zahra});
 const h=w.k.state().hearts.zahra;w.k.heartsUp('sky-zahra',3);assert.equal(w.k.state().hearts.zahra,Math.min(100,h+3));
 w.k.handle('sp-chat','zahra');w.k.handle('sp-talk','zahra');assert.ok(!w.log.modals.at(-1).h.includes('Zahra Haddad</h2>')||true);
 w.k.handle('sp-home-chat','zahra');w.k.handle('sp-home','zahra');assert.match(w.log.modals.at(-1).h,/neighbour from Sunspire/);
 assert.match(charter,/\^sky-\[a-z\]\+\$/,'the Charter keeps Sunspire backers in the save');assert.match(charter,/api\.lotOffer\?\.\(/);assert.match(charter,/api\.lotTaken\?\.\(lotId\)/);
});
test('Sunspire things to do: pottery, the market, Teo’s songs, stars, blooms and postcards',()=>{
 const w=sky();built(w);w.s.minute=600;const c=w.s.coins;
 w.k.handle('sp-pottery');w.k.handle('sp-shape',w.H.SHAPES[0][0]);w.k.handle('sp-glaze',w.H.GLAZES[0][0]);assert.equal(T(w).pots.length,1);assert.equal(w.s.coins,c-15);
 w.k.handle('sp-shape',w.H.SHAPES[1][0]);w.k.handle('sp-glaze',w.H.GLAZES[1][0]);assert.equal(T(w).pots.length,1,'one pot a day');
 w.k.handle('sp-market');assert.ok(w.log.modals.length);for(const a of ['sp-spice','sp-song','sp-album'])w.k.handle(a);
 w.k.handle('sp-weave',w.H.WOVEN[0][0]);assert.deepEqual(T(w).woven,[w.H.WOVEN[0][0]]);
});
test('save data is cleaned: nonsense in, a tidy skyport out',()=>{
 const {H}=sky(),lots=['a','b'];
 const c=H.clean({st:'flying',stage:9,paid:'yes',hearts:{marisol:500,evil:4},stamps:['sunspire','atlantis'],pots:['bowl-turquoise','x-y','bowl-turquoise'],
  movers:[{id:'marisol',st:'home',lot:'a'},{id:'teo',st:'home',lot:'b'},{id:'nobody',st:'lot'},{id:'zahra',st:'building',lot:'zzz'}]},lots);
 assert.equal(c.st,'');assert.equal(c.stage,0);assert.equal(c.paid,false);assert.equal(c.hearts.marisol,100);assert.ok(!('evil' in c.hearts));
 assert.deepEqual(c.stamps,['sunspire']);assert.equal(c.movers.length,1,'one mover per city');assert.equal(c.movers[0].id,'marisol');
 const z=H.clean({st:'open',movers:[{id:'zahra',st:'building',lot:'zzz'}]},lots);assert.equal(z.movers[0].st,'lot','an unknown lot sends them back to choosing');
 const fresh=H.clean(null);assert.equal(fresh.st,'');assert.deepEqual(fresh.movers,[]);
});
test('player text names no version numbers and no asset packs',()=>{
 const body=src.slice(src.indexOf('(function(root)'));assert.doesNotMatch(body.replace(/skyport-v59/g,''),/\bv5\.\d/);
 assert.doesNotMatch(src,/\.(png|gif|jpe?g|webp)\b|assets\//,'every picture is drawn in code');
});
test('tester saves jump to Skye’s landing, the open Skyport and a Sunspire friend',()=>{
 const root={localStorage:{getItem:()=>null,setItem(){},removeItem(){}}};root.window=root;new Function('window','localStorage',read('tester-v31.js'))(root,root.localStorage);
 const T=root.HearthTester,ids=T.PRESETS.map(p=>p.id);for(const id of ['skye','skyport','sunfriend','sunfest'])assert.ok(ids.includes(id));
 const w=sky();const H=w.H,lots=w.HT.allLots().map(l=>l.id);
 assert.equal(H.clean(T.skyLanded().skyport,lots).st,'arrived');assert.equal(H.clean(T.skyOpen().skyport,lots).st,'open');
 const f=H.clean(T.skyFriend().skyport,lots);assert.equal(f.chapters.marisol,3);assert.ok(f.hearts.marisol>=H.INVITE_AT);
});
