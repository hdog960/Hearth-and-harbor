/* Hearth & Harbor v4.2 — Cloverbank Wilds: three real places past the grove signs. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('game.js'),index=read('index.html'),src=read('wilds-v42.js'),games=read('wilds-games-v42.js');
const load=()=>{const env={window:{}};vm.runInNewContext(src,env);vm.runInNewContext(games,env);return env.window};

test('the Wilds load before the game, are cached offline, and save safely',()=>{
 for(const f of ['wilds-v42.js','wilds-games-v42.js'])assert.ok(index.indexOf(f)>0&&index.indexOf(f)<index.indexOf('game.js?'),f);
 for(const f of ['wilds-v42.js','wilds-games-v42.js','wilds-v42.css'])assert.ok(read('sw.js').includes("'./"+f+"'"),f);
 assert.ok(game.includes('res.wilds=window.HearthWilds?window.HearthWilds.clean(raw.wilds):raw.wilds;'));
 const W=load().HearthWilds,c=W.clean({day:3,taken:['b1','b1','<x>'],stones:{heart:2,nope:4},critters:['frog','dragon'],best:99,visits:['hollow','moon']});
 assert.equal(JSON.stringify(c.taken),'["b1"]');assert.equal(c.stones.heart,2);assert.ok(!('nope' in c.stones));
 assert.equal(JSON.stringify(c.critters),'["frog"]');assert.equal(c.best,40);assert.equal(JSON.stringify(c.visits),'["hollow"]');
});

test('each grove sign leads to its own walkable place with something to do',()=>{
 const W=load().HearthWilds;
 assert.deepEqual(Object.keys(W.SCENES),['hollow','brook','lookout']);
 const kinds=sc=>new Set(W.SCENES[sc].spots.map(s=>s.kind));
 for(const k of ['bush','herb','honey','fairy','exit'])assert.ok(kinds('hollow').has(k),'hollow '+k);
 for(const k of ['skip','shallow','critter','exit'])assert.ok(kinds('brook').has(k),'brook '+k);
 for(const k of ['spyglass','bench','flowers','exit'])assert.ok(kinds('lookout').has(k),'lookout '+k);
 assert.equal(W.SCENES.hollow.spots.filter(s=>s.kind==='bush').length,8,'eight berry bushes');
 assert.ok(game.includes("wilds?.siteToScene(spot.id)?goScene(wilds.siteToScene(spot.id)):groveActivity(spot.id)"),'tapping a grove sign walks into the place');
});

test('rewards feed the rest of the game: pantry ingredients, coins, collections',()=>{
 assert.ok(src.includes("api.addIngredient('berry',n)")&&src.includes("api.addIngredient('herb',2)")&&src.includes("api.addIngredient('honey',2)"));
 assert.ok(game.includes('function addIngredient(id,n){const p=state.cooking.pantry;p[id]=Math.min(99,(p[id]||0)+n)}'));
 assert.ok(src.includes("const n=Math.max(1,Math.round(res.picked/3));"));
 assert.equal(load().HearthWildsGames.SPECIES.length,12,'twelve animals to spot from the lookout');
 assert.ok(game.includes("act:'wilds-journal'"),'a Wilds Journal in Collect');
 assert.ok(src.includes("if(r.day!==s.day){r.day=s.day;r.taken=[];r.throws=0;r.looks=0}"),'bushes, herbs and shallows refresh daily');
});

test('the camera stays inside the grove and the Wilds, so no empty band shows at the edges',()=>{
 assert.ok(game.includes("const bw=wild?wilds.S(scene).W:1200,bh=wild?wilds.S(scene).H:1550,hw=W/2/worldScale,top=H*.54/worldScale,bot=H*.46/worldScale;"));
 assert.ok(game.includes("aimX=bw<2*hw?bw/2:clamp(aimX,hw,bw-hw);aimY=bh<top+bot?bh/2:clamp(aimY,top,bh-bot)"));
 assert.ok(src.includes("g.fillStyle=HP.P.g0;g.fillRect(-400,-400,s.W+800,s.H+800);"),'forest green beyond every edge, just in case');
});

test('the skill games run at pixel resolution and always report back once',()=>{
 for(const f of ['berries','skip','spy'])assert.ok(games.includes('function '+f+'(o){'),f);
 assert.ok(games.includes("root.HearthPixelCanvas?.make(cv,LW,LH);"));
 assert.ok(games.includes("const fin=res=>{if(finished)return;finished=true;"));
 assert.ok(games.includes("if(!cv.isConnected){fin(null);return}"),'closing the window ends the game cleanly');
});
