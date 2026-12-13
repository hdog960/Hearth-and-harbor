/* Hearth & Harbor v4.6 — the Cloverbank Wilds as one big loop around the grove. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('game.js'),index=read('index.html'),src=read('wilds-v46.js'),games=read('wilds-games-v42.js'),farmSrc=read('farm-v43.js');
const load=()=>{const env={window:{}};vm.runInNewContext(src,env);vm.runInNewContext(games,env);return env.window};
function mk(over={}){const W=load(),state={day:5,season:0,minute:600,coins:100,cooking:{pantry:{berry:2,fish:1}},...over},log=[],seeds={};
 const api={getState:()=>state,save(){},notify:m=>log.push(m),showModal:(id,h)=>log.push('modal:'+id+':'+h),closeModal(){},coins:v=>{state.coins+=v},changeNeed(){},addIngredient(){},leave:()=>log.push('leave'),
  fish:()=>log.push('fish'),postcard:()=>log.push('postcard'),addSeed:(id,n)=>{seeds[id]=(seeds[id]||0)+n},growExtra:()=>log.push('grow')};
 return {w:W.HearthWilds.setup(api),W,state,log,seeds}}

test('one Wilds scene replaces the three little places, and it loads, caches and saves safely',()=>{
 assert.ok(index.indexOf('wilds-v46.js')>0&&index.indexOf('wilds-v46.js')<index.indexOf('game.js?'));
 assert.ok(!index.includes('wilds-v42.js')&&!fs.existsSync(path.join(root,'wilds-v42.js')));
 for(const f of ['wilds-v46.js','wilds-games-v42.js','wilds-v42.css'])assert.ok(read('sw.js').includes("'./"+f+"'"),f);
 assert.ok(game.includes('res.wilds=window.HearthWilds?window.HearthWilds.clean(raw.wilds):raw.wilds;'));
 const c=load().HearthWilds.clean({day:3,taken:['b1','b1','<x>'],stones:{heart:2,nope:4},relics:{ring:1,x:3},critters:['frog','dragon'],best:99,jars:5,blessing:'grow',flies:['f3','zz']});
 assert.equal(JSON.stringify(c.taken),'["b1"]');assert.equal(c.stones.heart,2);assert.ok(!('nope' in c.stones));assert.equal(c.relics.ring,1);assert.ok(!('x' in c.relics));
 assert.equal(JSON.stringify(c.critters),'["frog"]');assert.equal(c.best,40);assert.equal(c.jars,5);assert.equal(c.blessing,'grow');assert.equal(JSON.stringify(c.flies),'["f3"]');
});

test('each grove sign opens onto its own side of the loop, and you go back out the way you came',()=>{
 const {w}=mk();
 for(const site of ['berries','lookout','brook'])assert.equal(w.siteToScene(site),'wilds');
 assert.equal(w.siteToScene('nope'),null);
 w.setEntry('brook');assert.deepEqual(w.S().spawn,w.ENTRY.brook);assert.equal(w.sceneToSite(),'brook');
 w.act('wilds',w.SPOTS.find(s=>s.id==='exitL'));assert.equal(w.sceneToSite(),'lookout');
 assert.ok(game.includes("wilds?.siteToScene(spot.id)?(wilds.setEntry(spot.id),goScene('wilds')):groveActivity(spot.id)"));
 const core=load().HearthWilds.SIZE.CORE;assert.ok(w.ENTRY.berries.x<core.x0&&w.ENTRY.berries.y>core.y0&&w.ENTRY.brook.x>core.x1&&w.ENTRY.brook.y>core.y0&&w.ENTRY.lookout.y<core.y0,'the trails come out on the inner edges, right beside the grove');
 for(const sp of w.SPOTS.filter(s=>s.kind==='exit'))assert.ok(sp.x>=core.x0&&sp.x<=core.x1&&sp.y>=core.y0,'each way back leads into the grove itself');
});

test('the loop is big, walkable all the way round, with the grove as solid forest in the middle',()=>{
 const {w,W}=mk();assert.ok(W.HearthWilds.SIZE.W>=3600&&W.HearthWilds.SIZE.H>=3400,'about three times the old area');
 for(const [x,y] of [[600,3250],[560,2550],[640,1350],[1150,980],[1800,980],[2450,980],[2840,1400],[2800,2270],[2760,3250],[3150,1900],[3380,1900],[3150,630]])assert.ok(w.walkable('wilds',x,y),x+','+y);
 for(const [x,y] of [[1800,2400],[1400,1700],[3170,1500],[1800,300],[3150,730]])assert.ok(!w.walkable('wilds',x,y),'blocked '+x+','+y);
});

test('the old favourites are all still out there',()=>{
 const kinds=new Set(load().HearthWilds.setup({getState:()=>({day:1,season:0,minute:600}),save(){},notify(){}}).SPOTS.map(s=>s.kind));
 for(const k of ['bush','herb','honey','fairy','skip','shallow','critter','spyglass','bench','flowers','exit'])assert.ok(kinds.has(k),k);
 assert.equal(load().HearthWildsGames.SPECIES.length,12);
 assert.ok(src.includes("let n=Math.max(1,Math.round(res.picked/3));if(r.blessing==='berries')n*=2;"));
});

test('new: Moss buys finds and sells rare seeds that grow in the garden',()=>{
 const {w,state,log,seeds}=mk();const r=w.state();r.stones.jade=1;r.jars=2;
 w.act('wilds',w.SPOTS.find(s=>s.kind==='moss'));assert.ok(log.pop().includes('Moss, the wanderer'));
 w.handle('wilds-sell','stone:jade');assert.equal(state.coins,124);assert.ok(!r.stones.jade);
 w.handle('wilds-buy','moonmelon');assert.equal(state.coins,84);assert.equal(seeds.moonmelon,1);
 assert.ok(farmSrc.includes("moonmelon:{name:'Moonmelon'")&&farmSrc.includes("starberry:")&&farmSrc.includes("sunpetal:"));
 assert.ok(farmSrc.includes("if(cr.rare){if(!(f.seeds[c]>0))"),'rare crops use seeds from your tin, not coins');
});

test('new: three buried-treasure spots a day, a wishing well, a campfire, fireflies and river fishing',()=>{
 const {w,state,log}=mk();
 const vis=[];for(let x=0;x<3600;x+=20)for(let y=0;y<3400;y+=20){const h=w.hit('wilds',x,y);if(h&&h.kind==='dig'&&!vis.includes(h.id))vis.push(h.id)}
 assert.equal(vis.length,3,'three dig spots today');
 w.act('wilds',{id:vis[0],kind:'dig',x:500,y:500});assert.equal(w.state().digs,1);
 w.act('wilds',w.SPOTS.find(s=>s.kind==='well'));assert.equal(state.coins<=95||state.coins>100,true);assert.ok(w.state().blessing);
 w.act('wilds',w.SPOTS.find(s=>s.kind==='fire'));assert.ok(log.pop().startsWith('modal:wilds-fire'));
 w.handle('wilds-roast','fish');assert.equal(state.cooking.pantry.fish,0);
 w.act('wilds',w.SPOTS.find(s=>s.kind==='fishing'));assert.equal(log.pop(),'fish');
 w.act('wilds',w.SPOTS.find(s=>s.kind==='easel'));assert.equal(log.pop(),'postcard');
 assert.equal(w.lamps().filter(l=>l.type==='firefly').length,0,'no fireflies by day');
 state.minute=1300;assert.equal(w.lamps().filter(l=>l.type==='firefly').length,16,'fireflies come out at night');
 assert.ok(read('pixel-art-v32.js').includes("if(o.type==='firefly')"),'and they glow');
 assert.ok(game.includes('wilds?.nextDay();'),'wishes come true the next morning');
});

test('the skill games run at pixel resolution and always report back once',()=>{
 for(const f of ['berries','skip','spy'])assert.ok(games.includes('function '+f+'(o){'),f);
 assert.ok(games.includes("const fin=res=>{if(finished)return;finished=true;"));
});
