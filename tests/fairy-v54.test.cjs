/* Hearth & Harbor v5.4 — the Fairy Garden: sparkles on the brook, a silent stranger, a rainbow stone, and a
 * garden of your own that grows, can be decorated freely, and is passed down. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js');
function world(over={}){const root={};new Function('window','globalThis',read('fairy-v54.js'))(root,root);
 const s={day:5,season:0,minute:600,coins:100,name:'Poppy',relations:{mabel:0,rosie:0,oliver:0,jun:0,bea:0,finn:0},...over},log={notes:[],modals:[],went:[],left:0,seeds:[]};
 const player={x:900,y:885};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed(){},player:()=>player,founder:()=>s.name,
  addSeed:(id,n)=>log.seeds.push([id,n]),relationUp:(id,n)=>{s.relations[id]+=n},npcName:id=>id,go:sc=>log.went.push(sc),leave:()=>log.left++};
 return {H:root.HearthFairy,f:root.HearthFairy.setup(api),s,log,player}}
test('the sparkles are there from the start and only puzzle you until you have the stone',()=>{
 const w=world();w.f.sparkleTap();assert.equal(w.log.notes.at(-1),'✨ You see odd rainbow sparkles bouncing about on the water.');assert.equal(w.log.went.length,0);
 assert.ok(w.f.wildsHit(w.H.SPARKLE.x,w.H.SPARKLE.y));assert.ok(!w.f.wildsHit(w.H.SPARKLE.x-300,w.H.SPARKLE.y));
});
test('the stranger only comes once three neighbours are good friends, gives the stone, and is never seen again',()=>{
 const w=world();assert.equal(w.f.strangerHere(),false);w.s.relations.rosie=30;w.s.relations.jun=25;assert.equal(w.f.strangerHere(),false);
 w.s.relations.bea=24;assert.equal(w.f.strangerHere(),false,'24 is not quite 25');w.s.relations.bea=25;assert.equal(w.f.strangerHere(),true);
 assert.equal(w.H.NEED_HEARTS,25,'an early friendship level, the same as being let into homes');
 w.f.check();assert.match(w.log.notes.at(-1),/grey cloak/);w.f.check();assert.equal(w.log.notes.length,1,'told once');
 w.f.meet();assert.match(w.log.modals.at(-1).h,/“…”/);w.f.handle('fg-take');assert.equal(w.s.fairy.stone,true);assert.equal(w.f.strangerHere(),false);
 assert.ok(!w.f.groveHit(w.H.STRANGER.x,w.H.STRANGER.y-40),'gone for good');
});
test('with the stone the sparkles open a portal; the first visit welcomes you with Lumi, Wisp and a starter basket',()=>{
 const w=world({fairy:{stone:true,met:true}});w.f.sparkleTap();assert.equal(w.log.modals.at(-1).k,'fg-portal');assert.equal(w.s.fairy.portal,true);
 w.f.handle('fg-enter');assert.deepEqual(w.log.went,['fairy']);w.f.sparkleTap();assert.deepEqual(w.log.went,['fairy','fairy'],'afterwards it opens straight away');
 w.f.enter('fairy');assert.equal(w.log.modals.at(-1).k,'fg-welcome');assert.match(w.log.modals.at(-1).h,/Lumi[\s\S]*Wisp/);
 assert.equal(w.s.fairy.glimmer,30);assert.equal(w.s.fairy.basket.glowbell,3);assert.deepEqual(w.s.fairy.names,[{name:'Poppy',year:1}]);
});
test('every day the sprites bring glimmer and dew to gather, and ask for something',()=>{
 const w=world({fairy:{stone:true,met:true,portal:true,found:2,glimmer:0,names:[{name:'Poppy',year:1}]}});
 w.f.enter('fairy');assert.equal(w.s.fairy.glimmer,12);assert.ok(w.s.fairy.motes.length>=4);assert.ok(w.s.fairy.request);
 w.f.enter('fairy');assert.equal(w.s.fairy.glimmer,12,'one gift a day');
 const [mx,my]=w.s.fairy.motes[0];const sp=w.f.hit('fairy',mx,my-14);assert.equal(sp.kind,'mote');w.f.act('fairy',sp);assert.equal(w.s.fairy.glimmer,14);
});
test('decorating: buy or use the basket, no stacking, stay inside the garden; paths paint; pick up returns to the basket',()=>{
 const w=world({fairy:{stone:true,met:true,portal:true,found:2,glimmer:50,basket:{glowbell:1},names:[{name:'Poppy',year:1}]}});
 w.f.handle('fg-pick','glowbell');assert.ok(w.f.editing());
 assert.equal(w.f.tap(800,800),true);assert.equal(w.s.fairy.items.length,1);assert.equal(w.s.fairy.glimmer,50,'the basket one was free');
 w.f.tap(800,800);assert.equal(w.s.fairy.items.length,1,'not on top of another');w.f.tap(840,800);assert.equal(w.s.fairy.glimmer,46,'the next costs glimmer');
 w.f.tap(80,80);assert.equal(w.s.fairy.items.length,2,'not out in the mist');
 w.f.handle('fg-pick','oak');assert.equal(w.f._edit().id,'glowbell','a tree needs Bloom 2 first');
 w.f.handle('fg-tile','moss');w.f.tap(1000,850);assert.equal(Object.keys(w.s.fairy.tiles).length,4,'a 2×2 patch');assert.equal(w.s.fairy.glimmer,42);
 w.f.handle('fg-tool','remove');w.f.tap(800,800);assert.equal(w.s.fairy.items.length,1);assert.equal(w.s.fairy.basket.glowbell,1);
 w.f.handle('fg-done');assert.equal(w.f.editing(),false);
});
test('a solid thing blocks the way; the sprites’ request rewards you when you place what they asked for',()=>{
 const w=world({fairy:{stone:true,met:true,portal:true,found:2,glimmer:200,names:[{name:'Poppy',year:1}],request:{day:5,by:'wisp',item:'lantern',done:false}}});
 w.f.handle('fg-pick','lantern');w.f.tap(1000,820);assert.equal(w.s.fairy.request.done,true);assert.equal(w.s.fairy.hearts.wisp,1);assert.ok(w.s.fairy.glimmer>188);
 assert.equal(w.f.walkable('fairy',1000,816),false);assert.equal(w.f.walkable('fairy',1000,760),true);
});
test('bloom grows with beauty and variety; levels bring gifts, new things to place, and let you push back the mist',()=>{
 const items=[];for(let i=0;i<20;i++)items.push({i:['glowbell','moonlily','starpetal','violets','meadow','redcap','clover','fern'][i%8],x:640+i*28,y:760});
 const w=world({fairy:{stone:true,met:true,portal:true,found:2,glimmer:500,items,names:[{name:'Poppy',year:1}]}});
 const b=w.f.bloom();assert.ok(b>=25&&b<70,'bloom '+b);assert.equal(w.f.level(),2);
 w.f.handle('fg-pick','glowbell');w.f.tap(900,820);assert.equal(w.log.modals.at(-1).k,'fg-level');assert.ok(w.s.coins>=160,'level 2 brings coins');
 assert.equal(w.s.fairy.best,2);w.f.handle('fg-expand');assert.equal(w.s.fairy.ring,0,'needs Bloom 3');
 w.s.fairy.items.push(...Array.from({length:30},(_,i)=>({i:'oak',x:500+(i%10)*90,y:500+Math.floor(i/10)*120})));assert.ok(w.f.level()>=3);
 w.f.handle('fg-expand');assert.equal(w.s.fairy.ring,1);assert.equal(w.s.fairy.glimmer,500-120-4);assert.ok(w.f.walkable('fairy',900+440,700),'the Mossy Hollow is open');
});
test('the Heirloom Tree keeps a lantern a season with your own words, and every generation’s name',()=>{
 const w=world({fairy:{stone:true,met:true,portal:true,found:2,names:[{name:'Poppy',year:1}]}});
 const doc={el:{value:'  The day the <b>bakery</b> opened  '},getElementById(){return this.el}};globalThis.document=doc;
 try{
  const root={document:doc};new Function('window','globalThis',read('fairy-v54.js'))(root,root);const f=root.HearthFairy.setup({getState:()=>w.s,save(){},notify(){},showModal(){},closeModal(){},updateUI(){},coins(){},changeNeed(){},player:()=>({x:0,y:0}),founder:()=>w.s.name,relationUp(){},npcName:x=>x});
  f.handle('fg-lantern');assert.equal(w.s.fairy.lanterns.length,1);assert.equal(w.s.fairy.lanterns[0].text,'The day the bbakery/b opened','no markup can get in');
  f.handle('fg-lantern');assert.equal(w.s.fairy.lanterns.length,1,'one a season');
  w.s.name='Rowan';f.handle('fg-carve');assert.deepEqual(w.s.fairy.names.map(n=>n.name),['Poppy','Rowan']);
 }finally{delete globalThis.document}
});
test('bad saves are cleaned',()=>{
 const {H}=world();const c=H.clean({items:[{i:'glowbell',x:900,y:700},{i:'nope',x:1,y:1},{i:'oak',x:'a'}],tiles:{'30,25':'moss','x':'moss','31,25':'lava','32,25':'grass'},basket:{glowbell:3,ghost:9,fern:-2},ring:9,glimmer:-5,lanterns:[{text:'<script>',year:2}],name:'<b>Hi</b>'});
 assert.equal(c.items.length,1);assert.deepEqual(c.tiles,{'30,25':'moss'});assert.deepEqual(c.basket,{glowbell:3});assert.equal(c.ring,3);assert.equal(c.glimmer,0);
 assert.equal(c.lanterns[0].text,'script');assert.equal(c.name,'bHi/b');assert.equal(c.stone,false);
 assert.equal(H.ITEMS.length>=40,true);assert.equal(new Set(H.ITEMS.map(i=>i.id)).size,H.ITEMS.length);
});
test('the garden is wired into the game, the save and the Home Screen cache',()=>{
 assert.ok(/const PLACES=\[wildsCore,library,fair,shops,fairy[,\]]/.test(game));assert.ok(game.includes('res.fairy=window.HearthFairy'));
 assert.ok(game.includes("if(scene==='fairy'&&fairy.tap(wx,wy))return;"));assert.ok(game.includes("if(scene==='wilds'&&fairy.wildsHit(wx,wy))"));
 assert.ok(game.includes('if(fairy.groveHit(wx,wy))'));assert.ok(game.includes("if(scene==='wilds')fairy.drawWilds(ctx,tick)"));
 assert.ok(game.includes("if(scene==='fairy'&&next!=='fairy')fairy?.leaving();"),'leaving puts the decorating bar away');
 for(const f of ['fairy-art-v54.js','fairy-v54.js']){assert.ok(html.includes(f));assert.ok(sw.includes(f));assert.ok(html.indexOf(f)<html.indexOf('game.js?v='))}
});
