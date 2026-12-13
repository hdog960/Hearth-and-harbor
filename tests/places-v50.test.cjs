/* Hearth & Harbor v5.0 — places you walk into: the library, the festival meadow, the bug meadow, knocking on doors,
 * and the five menus that were tidied up. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js');
const load=f=>{const root={};new Function('window','globalThis',read(f))(root,root);return root};

function library(over={}){
 const {HearthLibrary:Lib}=load('library-v50.js');
 const s={day:3,minute:600,coins:100,needs:{fun:50,energy:50,hunger:50},...over};
 const log={notes:[],modals:[],coins:0,saves:0};
 const api={getState:()=>s,save:()=>log.saves++,notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},
  coins:n=>{log.coins+=n;s.coins+=n},changeNeed:(k,n)=>{s.needs[k]=(s.needs[k]||0)+n},npc:()=>null,talk(){},leave(){}};
 return {Lib,lib:Lib.setup(api),s,log};
}
test('the library is a room: borrow at a shelf, read in the armchair, and it goes on your card',()=>{
 const {lib,s,log}=library();
 const shelf=lib.hit('library',200,200);assert.equal(shelf.kind,'shelf');
 lib.act('library',shelf);assert.equal(log.modals.at(-1).k,'lib-shelf');assert.match(log.modals.at(-1).h,/data-act="lib-borrow"/);
 const nook=lib.hit('library',260,700);assert.equal(nook.kind,'nook');
 lib.act('library',nook);assert.match(log.notes.at(-1),/Borrow a book/,'no book, no reading');
 lib.handle('lib-borrow','lighthouse');assert.equal(s.library.borrowed,'lighthouse');
 lib.act('library',nook);assert.equal(log.modals.at(-1).k,'lib-read');
 lib.handle('lib-finish');assert.deepEqual(s.library.read,['lighthouse']);assert.equal(s.library.borrowed,'');assert.equal(s.needs.fun,68);
});
test('two reads a day, and reading every book earns the gold bookmark once',()=>{
 const {Lib,lib,s,log}=library();
 const ids=Lib.BOOKS.map(b=>b.id);
 for(const id of ids){if(s.library&&s.library.reads>=2)s.day++;lib.handle('lib-borrow',id);lib.act('library',{kind:'nook'});lib.handle('lib-finish')}
 assert.equal(s.library.read.length,ids.length);assert.equal(log.coins,60);
 lib.handle('lib-borrow',ids[0]);lib.act('library',{kind:'nook'});lib.handle('lib-finish');
 lib.handle('lib-borrow',ids[1]);lib.act('library',{kind:'nook'});
 assert.match(log.notes.at(-1),/read plenty today/);assert.equal(log.coins,60);
});
test('helpful books lend a perk for that day only, and bad saves are cleaned',()=>{
 const {Lib,lib,s}=library();const grow=Lib.BOOKS.find(b=>b.perk==='grow');
 lib.handle('lib-borrow',grow.id);lib.act('library',{kind:'nook'});lib.handle('lib-finish');
 assert.equal(lib.perkToday('grow'),true);s.day++;assert.equal(lib.perkToday('grow'),false);
 const c=Lib.clean({read:['lighthouse','nope','lighthouse'],borrowed:'ghost',reads:-4,total:'x'});
 assert.deepEqual(c.read,['lighthouse']);assert.equal(c.borrowed,'');assert.equal(c.total,0);
 assert.equal(lib.walkable('library',280,700),false,'you walk around the armchair');assert.equal(lib.walkable('library',500,850),true);
});
test('the festival meadow has stalls and props you walk around, and neighbours you can tap',()=>{
 const {HearthFair}=load('fair-v50.js');
 const fair=HearthFair.setup({getState:()=>({day:4,season:0,minute:700}),theme:()=>({name:'Petal Parade',host:['bea']}),npc:id=>({id}),notify(){},save(){},changeNeed(){},play(){},stall(){},community(){},talk(){},leave(){}});
 assert.equal(fair.walkable('fair',650,900),true);
 for(const [x,y] of [[300,600],[650,700],[168,534],[585,1040]])assert.equal(fair.walkable('fair',x,y),false,'solid at '+x+','+y);
 assert.equal(fair.hit('fair',650,300).kind,'stage');
 assert.ok(fair.crowd().some(c=>c.id==='bea'));assert.equal(fair.exitTown,true);
});
test('festival days open the gate up Festival Lane; other days it is shut',()=>{
 assert.ok(game.includes('function fairGate('));assert.ok(game.includes("if(action==='fair-gate')")||game.includes("'fair-gate'"));
 assert.ok(game.includes('🎊 FESTIVAL DAYS · FOLLOW FESTIVAL LANE NORTH'));
 assert.ok(!/type:'festivalstand'/.test(game),'the old festival menu stand is gone from the square');
});
test('you knock on a neighbour’s door; close friends can walk right in',()=>{
 assert.ok(game.includes('function knockPanel('));assert.ok(game.includes('COME_IN=25'));
 assert.ok(game.includes("if(action==='knock')return knock(id);"));
 assert.ok(/'residence'[^;]{0,80}knockPanel\(/.test(game)||game.includes('knockPanel(Number(obj?.id||0))'));
});
test('Meadow Net is a real meadow: tap a bug and chase it with your net',()=>{
 const m=read('meadow-v50.js');
 for(const mode of ['flutter','hop','scuttle','perch','dart','float'])assert.ok(m.includes(mode+':{'));
 assert.ok(m.includes('catchBug(b)')&&m.includes("api.walkTo({x:b.x,y:b.y+6})"));
 assert.ok(game.includes('meadow?.update(dt)')&&game.includes('meadow?.draw(ctx,tick)'));
});
test('the five tidied menus share one clean panel style and keep their buttons',()=>{
 const vt=read('village-trades-v2523.js'),st=read('stewardship-v257.js'),k=read('kitchen.js');
 assert.ok(vt.includes("showModal('trade-board','<div class=\"hh-panel\">"));assert.ok(vt.includes("showModal('trade-station','<div class=\"hh-panel\">"));
 assert.ok(st.includes("showModal('steward-board','<div class=\"hh-panel\">"));
 assert.ok(k.includes("<div class=\"hh-panel\"><header><span class=\"hh-ico\">🧺</span><div><h2>Rosie’s Pantry Counter</h2>"));
 assert.ok(game.includes('<h2>Rosie’s Little Market</h2>')&&game.includes('data-act="cook-market" data-id="market"'));
 assert.ok(vt.includes('data-act="trade-kitchen" data-id="counter"'),'Rosie’s job sends you to her counter, not the recipe book');
});
test('v5.0 files load before the game and are cached for the Home Screen app',()=>{
 for(const f of ['library-v50.js','fair-v50.js','meadow-v50.js','ui-v50.css']){assert.ok(html.includes(f),f);assert.ok(sw.includes(f),f)}
 assert.ok(html.indexOf('meadow-v50.js')<html.indexOf('game.js?v='));
 assert.match(sw,/hearth-harbor-v5\d+/);assert.ok(sw.includes("'hearth-harbor-save-v1'")||!sw.includes('localStorage'),'save key untouched');
});
