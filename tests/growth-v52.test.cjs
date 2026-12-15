/* Hearth & Harbor v5.2 — Maplewood Grows: the village gets bigger over the years. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js'),pixel=read('pixel-art-v32.js');
function world(over={}){const root={};new Function('window','globalThis',read('town-space-v47.js'))(root,root);new Function('window','globalThis',read('growth-v52.js'))(root,root);
 const s={day:40,coins:1000,needs:{energy:80,fun:50},...over},log={notes:[],modals:[],grown:0,refresh:0};let founded=0;
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed:(k,n)=>{s.needs[k]+=n},
  npc:id=>({id,name:id[0].toUpperCase()+id.slice(1)}),founded:()=>founded,refresh:()=>log.refresh++,grow:()=>log.grown++};
 return {HT:root.HearthTown,G:root.HearthGrowth,gr:root.HearthGrowth.setup(api),s,log,setFounded:n=>{founded=n}}}
test('the village starts inside the woods: the districts are drawn but closed',()=>{
 const {HT}=world();assert.equal(HT.LOTS.length,6);assert.equal(HT.bounds.maxx,2550);assert.equal(HT.bounds.maxy,2330);
 assert.ok(HT.W>HT.bounds.maxx+600&&HT.H>HT.bounds.maxy+600,'the map is bigger than the village');
 for(const d of HT.DISTRICTS){const a=d.area;assert.ok(HT.wet((a.x0+a.x1)/2,(a.y0+a.y1)/2),d.id+' is closed')}
});
test('nobody suggests growing until two places have been founded; then a sign goes up',()=>{
 const w=world();w.gr.tick();assert.equal(w.s.growth.project,null);
 w.setFounded(2);w.gr.tick();assert.deepEqual(w.s.growth.project,{id:'willowbank',paid:false,due:0});assert.equal(w.log.refresh,1);
 assert.match(w.log.notes.at(-1),/Finn has been talking about where Maplewood could grow/);
 assert.equal(w.gr.objects()[0].type,'growsign');assert.deepEqual(w.gr.talkOption('finn'),['gr-site','🌉 Where could Maplewood grow?']);
});
test('hire the woodcutters once, they take days, a hand saves one, and then the district opens',()=>{
 const w=world();w.setFounded(2);w.gr.tick();
 w.gr.handle('gr-pay');assert.equal(w.s.coins,700);assert.equal(w.s.growth.project.due,44);w.gr.handle('gr-pay');assert.equal(w.s.coins,700,'no double charge');
 w.gr.handle('gr-help');assert.equal(w.s.growth.project.due,43);w.gr.handle('gr-help');assert.equal(w.s.growth.project.due,43,'one hand a day');
 for(let d=41;d<=43;d++){w.s.day=d;w.gr.tick()}
 assert.deepEqual(w.s.growth.open,['willowbank']);assert.equal(w.s.growth.project,null);assert.equal(w.log.grown,1);
 assert.equal(w.HT.LOTS.length,11);assert.equal(w.HT.bounds.maxx,3340);assert.ok(!w.HT.wet(2900,1000),'the east bank is open');
 assert.ok(!w.HT.wet(2430,843),'the footbridge crosses the river');assert.ok(w.HT.wet(2430,700),'the river is still water');
 assert.ok(w.HT.wet(900,2700),'Orchard Hills waits its turn');
});
test('the second district waits for five places, and saves can never skip ahead',()=>{
 const w=world({growth:{open:['willowbank'],project:null,lent:0}});w.gr.apply();w.setFounded(4);w.gr.tick();assert.equal(w.s.growth.project,null);
 w.setFounded(5);w.gr.tick();assert.equal(w.s.growth.project.id,'hillside');
 const ids=w.HT.DISTRICTS.map(d=>d.id);
 assert.deepEqual(w.G.clean({open:['hillside']},ids).open,[],'districts open in order');
 assert.deepEqual(w.G.clean({open:['willowbank','hillside','nope'],project:{id:'willowbank',paid:true}},ids),{open:['willowbank','hillside'],project:null,lent:0});
});
test('opened districts are real village: lanes reach every lot, and the lots are clear of water',()=>{
 const {HT}=world();for(const d of HT.DISTRICTS)HT.openDistrict(d.id);assert.equal(HT.LOTS.length,19);
 for(const l of HT.LOTS){assert.equal(HT.wet(l.x,l.y-60),false,l.id);assert.ok(HT.roadDist(l.x,l.y+40)<0,'a path to the door of '+l.id)}
 assert.equal(new Set(HT.LOTS.map(l=>l.id)).size,19);assert.equal(HT.allLots().filter(l=>l.id!=='runway-row').length,19,'(v5.9 adds Runway Row, by the Skyport)');
});
test('the game opens grown districts on load, repaints the ground, and keeps the far woods out of the walking checks',()=>{
 assert.ok(game.includes('function start(){{const grew=growth.apply(),sky=skyport.apply();if(grew||sky)window.HearthPixel?.refreshRoads?.()}'),'(v5.9: the Skyport opens Skyfield on load too)');
 assert.ok(game.includes("grow:()=>{window.HearthPixel?.refreshRoads?.();buildTown();navCache.clear()}"));
 assert.ok(pixel.includes('function refreshRoads()')&&pixel.includes('refreshRoads,ready:false'));
 assert.ok(game.includes('wildTrees.length=0;')&&game.includes('.concat(wildTrees.filter('),'the far woods are drawn, not collided with');
 assert.ok(game.includes('res.growth=window.HearthGrowth'));assert.ok(game.includes('charter.tick();growth.tick();'));
 for(const f of ['growth-v52.js']){assert.ok(html.includes(f));assert.ok(sw.includes(f))}
 assert.ok(html.indexOf('growth-v52.js')<html.indexOf('game.js?v='));
});
