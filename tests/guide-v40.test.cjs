/* Hearth & Harbor v4.0 — Settling In: one clear next step, never a forced tutorial. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const index=read('index.html'),game=read('game.js'),src=read('guide-v40.js');
const load=()=>{const env={window:{},document:{getElementById:()=>null,body:{classList:{toggle(){}}}},setTimeout:f=>f()};vm.runInNewContext(src,env);return env.window.HearthGuide};
const fresh=()=>({met:[],cafeWork:{shifts:0},cooking:{made:0},garden:[0,0,0,0],quests:{},youngResidents:{pip:{memories:[]}},placed:[],needs:{hunger:90,fun:90,social:90,energy:90},day:1});

test('the guide loads before the game, is styled, cached offline and saved safely',()=>{
 assert.ok(index.indexOf('guide-v40.js')>0&&index.indexOf('guide-v40.js')<index.indexOf('game.js?'));
 assert.ok(index.includes('<button class="panel guide hidden" id="guide"'));
 for(const f of ['guide-v40.js','guide-v40.css'])assert.ok(read('sw.js').includes("'./"+f+"'"),f);
 assert.match(game,/res\.guide=window\.HearthGuide\?window\.HearthGuide\.clean\(raw\.guide\):raw\.guide;/);
 assert.match(game,/var guide=null;/,'declared with var so early updateUI calls never hit a not-yet-set const');
 const H=load(),c=H.clean({done:['hello','nope','hello'],marks:['nap','<x>'],hidden:7,finished:'yes'});
 assert.equal(JSON.stringify(c),JSON.stringify({v:1,done:['hello'],marks:['nap'],hidden:'',finished:false,off:false}));
});

test('eight steps in a sensible order; each completes from what the player actually did, in any order',()=>{
 const H=load();assert.equal(H.STEPS.map(s=>s.id).join(),'hello,cafe,cook,nap,garden,pip,fish,decor');
 let s=fresh();s.guide=H.clean({});const coins=[],notes=[];
 const g=H.setup({getState:()=>s,save(){},notify:t=>notes.push(t),addCoins:v=>coins.push(v),finished(){notes.push('FINISHED')},daily:()=>({next:null,done:3,total:3})});
 assert.equal(g.current().title,'Say hello to Mabel');
 s.quests.fish=1;g.check();assert.deepEqual([...s.guide.done],['fish'],'done out of order still counts');
 assert.equal(g.current().title,'Say hello to Mabel','but the card still suggests the first open step');
 s.met=['mabel'];g.check();assert.equal(g.current().eyebrow,'Settling in · 2 of 8');
 s.cafeWork.shifts=1;s.cooking.made=1;g.mark('nap');s.farm={planted:1};s.youngResidents.pip.memories=[{}];s.placed=[{}];g.check();
 assert.equal(s.guide.done.length,8);assert.ok(s.guide.finished);assert.ok(notes.includes('FINISHED'));
 assert.equal(coins.reduce((a,b)=>a+b,0),8*15+50,'small coin rewards along the way');
 assert.ok(notes.filter(n=>n.startsWith('✓ ')).length===8,'each step has a little story beat');
 assert.equal(g.current().kind,'rest','afterwards it follows today’s goals');
});

test('low needs take priority, the x hides only the current tip, and the Menu can turn tips off',()=>{
 const H=load();let s=fresh();s.guide=H.clean({});
 const g=H.setup({getState:()=>s,save(){},daily:()=>null});
 s.needs.energy=12;assert.equal(g.current().title,'Poppy is getting sleepy');assert.equal(g.current().target,'home:bed');
 s.needs.energy=90;g.hide();assert.equal(s.guide.hidden,'step-hello');
 s.met=['x'];g.check();assert.notEqual(g.current().key,s.guide.hidden,'the next step shows again');
 g.setOff(true);assert.equal(g.current(),null);g.setOff(false);assert.ok(g.current());
});

test('Go reaches every step’s place; the arrow marks it; the real nap counts',()=>{
 for(const t of ["kind==='npc'","kind==='obj'","kind==='home'","kind==='pip'","kind==='decor'","kind==='journal'"])assert.ok(game.includes(t),t);
 assert.match(game,/if\(arg==='kitchen'\)return goTo\(nearestWalkable\(\{x:735,y:369\},'home',true\)\|\|\{x:735,y:369\},\(\)=>kitchen\.openBook\(\)\);/);
 assert.match(game,/if\(kind==='rest'\)guide\?\.mark\('nap'\);/);
 assert.match(game,/if\(guide&&pixelWorld&&!modal&&!talk\)\{const gt=guide\.target\(\);if\(gt\)window\.HearthGuide\.drawArrow\(ctx,gt\.x,gt\.y-6,tick\)\}/);
 assert.match(game,/canShow:\(\)=>\(scene==='town'\|\|scene==='home'\)&&!placement&&!talk&&/);
});

test('one fresh start per device keeps the old save in a backup slot that the Menu can restore',()=>{
 assert.match(game,/const FRESH_START='hearth-harbor-fresh-start-v40',OLD_SAVE='hearth-harbor-save-before-v40';/);
 assert.match(game,/if\(!localStorage\.getItem\(FRESH_START\)\)\{const old=localStorage\.getItem\(SAVE\);if\(old\)\{localStorage\.setItem\(OLD_SAVE,old\);localStorage\.removeItem\(SAVE\)\}/);
 assert.ok(game.indexOf("FRESH_START='")<game.indexOf("try{state=cleanSave(JSON.parse(localStorage.getItem(SAVE)"),'runs before the save is read');
 assert.match(game,/const SAVE='hearth-harbor-save-v1';/,'the save key itself never changes');
 assert.ok(game.includes("act:'old-save-restore'"));
});
