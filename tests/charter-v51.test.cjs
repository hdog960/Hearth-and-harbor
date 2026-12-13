/* Hearth & Harbor v5.1 — the Village Charter: new places arrive slowly, through a neighbour's dream, the village's
 * backing, a plot you choose and a build you help with; and the bakery and flower shop you can walk into. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js');
function world(over={}){
 const root={};new Function('window','globalThis',read('town-space-v47.js'))(root,root);new Function('window','globalThis',read('charter-v51.js'))(root,root);
 const s={day:1,season:0,minute:600,coins:2000,name:'Poppy',needs:{fun:50,social:50,energy:80},relations:{mabel:20,rosie:20,oliver:20,jun:20,bea:20,finn:5},...over};
 const log={notes:[],modals:[],refresh:0};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},
  coins:n=>{s.coins+=n},changeNeed:(k,n)=>{s.needs[k]=(s.needs[k]||0)+n},npc:id=>({id,name:id[0].toUpperCase()+id.slice(1)}),
  relation:id=>s.relations[id]||0,relationUp:(id,n)=>{s.relations[id]=(s.relations[id]||0)+n},say(){},founder:()=>s.name,refresh:()=>log.refresh++};
 return {C:root.HearthCharter,ch:root.HearthCharter.setup(api),s,log,HT:root.HearthTown};
}
const daysTo=(w,d)=>{while(w.s.day<d){w.s.day++;w.ch.tick()}};
test('nothing is dreamt of in the first two seasons; the first dream comes in the first autumn',()=>{
 const w=world();daysTo(w,14);assert.equal(Object.keys(w.ch.state().places).length,0);
 daysTo(w,15);assert.equal(w.ch.rec('bakery').st,'dream');assert.match(w.log.notes.at(-1),/Oliver has seemed lost in thought/);
 assert.deepEqual(w.ch.talkOption('oliver'),['ch-dream','💭 Oliver’s big idea']);assert.equal(w.ch.talkOption('rosie'),null);
});
test('a dream needs three neighbours who know you well enough to back it',()=>{
 const w=world({day:15});w.ch.tick();w.ch.handle('ch-dream-yes');assert.equal(w.ch.rec('bakery').st,'backing');
 assert.equal(w.ch.talkOption('oliver'),null,'the dreamer does not back their own idea');
 w.ch.handle('ch-back','','finn');assert.deepEqual(w.ch.rec('bakery').backers,[],'Finn barely knows you yet');assert.match(w.log.notes.at(-1),/know you a little better/);
 for(const id of ['rosie','jun'])w.ch.handle('ch-back','',id);assert.equal(w.ch.rec('bakery').st,'backing');
 w.ch.handle('ch-back','','rosie');assert.equal(w.ch.rec('bakery').backers.length,2,'nobody backs twice');
 w.ch.handle('ch-back','','bea');assert.equal(w.ch.rec('bakery').st,'plot');
});
test('you choose the lot, pay for each stage, and the builders take days; lending a hand saves one',()=>{
 const w=world({day:15});w.ch.tick();w.ch.handle('ch-dream-yes');for(const id of ['rosie','jun','bea'])w.ch.handle('ch-back','',id);
 w.ch.handle('ch-lot-yes','orchard-2');const r=w.ch.rec('bakery');assert.equal(r.st,'building');assert.equal(r.lot,'orchard-2');
 assert.equal(w.ch.objFor('orchard-2').type,'site');assert.equal(w.ch.objFor('orchard-1').type,'lot');
 const before=w.s.coins;w.ch.handle('ch-pay','bakery');assert.equal(w.s.coins,before-120);w.ch.handle('ch-pay','bakery');assert.equal(w.s.coins,before-120,'no double charge');
 w.ch.handle('ch-help','bakery');assert.equal(r.due,w.s.day+1);w.ch.handle('ch-help','bakery');assert.equal(r.due,w.s.day+1,'one hand a day');
 daysTo(w,16);assert.equal(r.stage,1);assert.equal(r.paid,false,'each stage waits for your coins');
 w.ch.handle('ch-pay','bakery');daysTo(w,18);w.ch.handle('ch-pay','bakery');daysTo(w,20);
 assert.equal(r.st,'ready');assert.equal(w.ch.objFor('orchard-2').stage,3);
 w.ch.handle('ch-site','bakery');assert.equal(w.log.modals.at(-1).k,'ch-open');assert.match(w.log.modals.at(-1).h,/FOUNDED BY[\s\S]*Poppy[\s\S]*Year 1 · Autumn/);
 w.ch.handle('ch-open-done','bakery');assert.equal(r.st,'open');assert.equal(r.founder,'Poppy');assert.equal(w.ch.objFor('orchard-2').type,'shop');
});
test('after an opening, two whole seasons pass before the next dream, and only one place is ever under way',()=>{
 const w=world({day:15});w.ch.tick();w.ch.handle('ch-dream-yes');for(const id of ['rosie','jun','bea'])w.ch.handle('ch-back','',id);w.ch.handle('ch-lot-yes','hearth-east');
 for(let i=0;i<3;i++){w.ch.handle('ch-pay','bakery');daysTo(w,w.s.day+2)}
 w.ch.handle('ch-open-done','bakery');const opened=w.s.day;assert.equal(w.ch.rec('flowers'),undefined);
 daysTo(w,opened+13);assert.equal(w.ch.rec('flowers'),undefined);daysTo(w,opened+14);assert.equal(w.ch.rec('flowers').st,'dream');
 assert.ok(w.C.PLACES.filter(p=>p.ready).length>=2);assert.ok(w.C.PLACES.every(p=>typeof p.ready==='boolean'),'every place says whether its room exists yet');
});
test('bad saves are cleaned: unknown places, stolen lots, strangers as backers',()=>{
 const {C,HT}=world(),ids=HT.LOTS.map(l=>l.id);
 const c=C.clean({places:{bakery:{st:'open',lot:'orchard-1',openDay:30,founder:'Poppy'},flowers:{st:'building',lot:'orchard-1',stage:9,backers:['ghost','rosie','mabel']},nope:{st:'open'}},lastOpen:'x'},ids);
 assert.deepEqual(Object.keys(c.places),['bakery','flowers']);assert.equal(c.places.flowers.st,'plot','a lot can hold one building');
 assert.deepEqual(c.places.flowers.backers,['rosie'],'only real neighbours, and never the dreamer');assert.equal(c.lastOpen,0);
});
test('the lots are real places in Maplewood, each with a footpath and clear of roads and water',()=>{
 const {HT}=world();assert.ok(HT.LOTS.length>=6);
 for(const l of HT.LOTS){assert.equal(HT.wet(l.x,l.y),false);assert.ok(HT.roadDist(l.x,l.y+40)<0,'a path at the door of '+l.id);
  for(let y=l.y-180;y<=l.y-20;y+=20)for(let x=l.x-90;x<=l.x+90;x+=30)assert.ok(HT.roadDist(x,y)>=0||Math.abs(x-l.x)<14,l.id+' clear at '+x+','+y)}
});
// ------------------------------------------------------------------ the shops
function shop(over={}){const root={};new Function('window','globalThis',read('shops-v51.js'))(root,root);
 const s={day:22,season:3,minute:600,coins:500,needs:{fun:50,hunger:50,social:50},relations:{rosie:0},...over},log={notes:[],modals:[]};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed:(k,n)=>{s.needs[k]+=n},
  npc:id=>({id,name:id}),leave(){},charter:()=>({founder:'Poppy',openDay:20,backers:[]}),place:()=>({name:'Shop',host:'oliver'}),yearOf:()=>1,seasonOf:()=>'Winter',
  relationUp:(id,n)=>{s.relations[id]=(s.relations[id]||0)+n},friends:()=>[{id:'rosie',name:'Rosie',hearts:s.relations.rosie}]};
 return {H:root.HearthShops,sh:root.HearthShops.setup(api),s,log}}
test('the bakery sells three of this season’s four bakes, and each new one fills a page of the Pastry Book',()=>{
 const {H,sh,s}=shop();const today=sh.todays();assert.equal(today.length,3);assert.ok(today.every(p=>p.s===3));
 sh.handle('shop-buy',today[0].id);assert.deepEqual(s.shops.pastries,[today[0].id]);assert.equal(s.coins,500-today[0].price);
 sh.handle('shop-buy',H.PASTRIES.find(p=>p.s===0).id);assert.equal(s.shops.pastries.length,1,'spring bakes are not on sale in winter');
 assert.equal(H.PASTRIES.length,16);for(let k=0;k<4;k++)assert.equal(H.PASTRIES.filter(p=>p.s===k).length,4);
});
test('baking with Hazel: once a day, knead, shape, and pull it out; it always earns at least a star',()=>{
 const {sh,s,log}=shop(),p=sh.todays()[0];
 sh.handle('shop-bake',p.id);for(let i=0;i<6;i++)sh.handle('shop-knead');sh.handle('shop-shape',p.shape);sh.handle('shop-pull');
 assert.equal(s.shops.baked,1);assert.ok(s.shops.best[p.id]>=1,'every bake earns a star');assert.ok(s.shops.pastries.includes(p.id));
 sh.handle('shop-bake',p.id);assert.equal(log.modals.at(-1).k,'shop-bake');sh.handle('shop-knead');assert.equal(s.shops.baked,1);
});
test('the flower shop: three stems, a named bouquet when they match, hearts for whoever receives it, once a day',()=>{
 const {sh,s}=shop({season:1});
 for(const id of ['daisy','cornflower','sunflower'])sh.handle('shop-stem',id);sh.handle('shop-stem','rose');assert.equal(sh._pick().length,3);
 sh.handle('shop-wrap');sh.handle('shop-send','rosie');
 assert.deepEqual(s.shops.bouquets,['summerfair'],'order of stems does not matter');assert.equal(s.relations.rosie,8);assert.equal(s.shops.pressed.length,3);
 sh.handle('shop-stem','rose');assert.equal(sh._pick().length,0,'one bouquet a day');
 const {sh:sh2}=shop({season:1});sh2.handle('shop-stem','tulip');assert.equal(sh2._pick().length,0,'spring tulips are not in the summer buckets');
});
test('the charter and shops are wired into the game, the save and the Home Screen cache',()=>{
 for(const f of ['charter-v51.js','shops-v51.js','ui-v51.css']){assert.ok(html.includes(f));assert.ok(sw.includes(f))}
 assert.ok(html.indexOf('charter-v51.js')<html.indexOf('game.js?v='));
 assert.ok(game.includes('res.charter=window.HearthCharter')&&game.includes('res.shops=window.HearthShops'));
 assert.ok(game.includes('charter.tick();growth.tick();'),'time moves the charter on each new day');
 assert.ok(game.includes("{const co=scene==='town'&&(charter.talkOption(talk)||growth.talkOption(talk)"),'the dream shows up when you talk');
 assert.ok(game.includes("label:'Village Charter'"));assert.ok(game.includes('Y${Math.floor((Math.max(1,state.day)-1)/28)+1}'),'the year is on screen');
 assert.ok(/const PLACES=\[wildsCore,library,fair,shops[,\]]/.test(game));
});
