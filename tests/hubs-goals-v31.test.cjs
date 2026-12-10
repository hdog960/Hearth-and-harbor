/* Hearth & Harbor v3.1 — hubs, daily goals, tester saves and shorter Pip chains. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('game.js'),index=read('index.html');
const start=game.indexOf('function handleAction(action,id){'),body=game.slice(start,game.indexOf('\n}',start));

test('hub helpers render cards, sections and a back button without save data',()=>{
 const env={window:{}};vm.runInNewContext(read('hubs-v31.js'),env);
 const H=env.window.HearthHubs;
 assert.equal(H.isHub('hub-family'),true);assert.equal(H.isHub('daybook'),false);
 const html=H.page('hub-family',{title:'Family',sections:[H.section('X',[{icon:'🌱',label:'Pip <3',act:'ls272-book'}])]});
 assert.match(html,/data-act="ls272-book"/);assert.match(html,/Pip &lt;3/);
 assert.match(H.back('hub-album'),/data-act="hub-back" data-id="hub-album"/);
 assert.equal(H.section('Empty',[]),'');
});

test('every hub card action is handled by game.js',()=>{
 const acts=[...new Set([...game.matchAll(/act:'([a-z0-9-]+)'/g)].map(m=>m[1]))];
 assert.ok(acts.length>=40,'hubs list the game’s features');
 const prefixRouted=a=>{const p=(a.match(/^([a-z0-9]+-)/)||[])[1];return p&&body.includes(`startsWith('${p}')`)};
 const missing=acts.filter(a=>!body.includes(`'${a}'`)&&!prefixRouted(a)&&!/^hub-/.test(a));
 assert.deepEqual(missing,[]);
 assert.match(body,/\/\^hub-\(home\|household\|people\|family\|album\|collect\|journal\|menu\)\$\//);
});

test('each feature appears in exactly one hub (no duplicate menu entries)',()=>{
 const hubFns=['function people(','function familyHub(','function albumHub(','function householdHub(','function collectHub(','function journal(','function menu('];
 const seen={};
 for(const fn of hubFns){const i=game.indexOf(fn),j=game.indexOf('\nfunction ',i+5);
  for(const m of game.slice(i,j).matchAll(/act:'([a-z0-9-]+)'/g)){const a=m[1];if(/^hub-/.test(a)||a==='daybook'||a==='room-info')continue;(seen[a]=seen[a]||new Set()).add(fn)}}
 const dupes=Object.entries(seen).filter(([,s])=>s.size>1).map(([a,s])=>a+': '+[...s].join(', '));
 assert.deepEqual(dupes,[]);
});

test('no version numbers appear in player-facing menus',()=>{
 assert.doesNotMatch(game,/Memory Walk · v2\.6/);
 assert.doesNotMatch(read('memory-walk-v26.js'),/THE VILLAGE WE GROW · v2\.6/);
});

test('bottom bar is Town, Home, People, Family, Collect, Journal, Menu',()=>{
 const order=['townBtn','homeBtn','peopleBtn','decorateBtn','styleBtn','journalBtn','menuBtn'].map(id=>index.indexOf('id="'+id+'"'));
 assert.ok(order.every((v,i)=>v>0&&(i===0||v>order[i-1])),'nav order');
 assert.match(index,/id="decorateBtn"><span>🌱<\/span><small>Family/);
 assert.match(index,/id="styleBtn"><span>🦋<\/span><small>Collect/);
 assert.match(game,/\$\('decorateBtn'\)\.onclick=familyHub;\$\('styleBtn'\)\.onclick=collectHub;/);
});

test('daily goal sanitizer is safe to run before DAILY_POOL exists (initial load order)',()=>{
 // cleanSave runs at script start; referencing a later const there made every load start a new game.
 const i=game.indexOf('function cleanDailyGoals('),j=game.indexOf('\nfunction ',i+5),fn=game.slice(i,j);
 assert.ok(i>0);assert.doesNotMatch(fn.replace(/\/\/[^\n]*/g,''),/DAILY_POOL/);
 const literal=fn.match(/const valid=\[([^\]]+)\]/)[1].replace(/'/g,'').split(',');
 const pool=game.slice(game.indexOf('const DAILY_POOL={'),game.indexOf('};',game.indexOf('const DAILY_POOL={')));
 const keys=[...pool.matchAll(/\n ([a-z]+):\{/g)].map(m=>m[1]);
 assert.deepEqual(literal.sort(),keys.sort());
 assert.match(game,/res\.dailyGoals=cleanDailyGoals\(raw\.dailyGoals\);/);
});

test('daily goals are bounded, need real counters and cannot be double-claimed',()=>{
 assert.match(game,/function claimDaily\(id\)\{const d=dailyGoals\(\);if\(!d\.ids\.includes\(id\)\|\|d\.claimed\.includes\(id\)\|\|dailyProgress\(id\)<DAILY_POOL\[id\]\.need\)return journal\(\);/);
 assert.match(game,/const DAILY_REWARD=25,DAILY_BONUS=20;/);
 assert.doesNotMatch(game,/seed\*1103515245/,'no float-overflowing random loop');
});

test('tester saves keep the real save aside and the teen preset is genuinely eligible',()=>{
 const store={};const env={window:{},localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}}};
 env.window.localStorage=env.localStorage;
 for(const f of ['wren-neighbor-v295.js','pip-home-echoes-v299.js','pip-family-bond-v294.js','pip-growth-v280.js','tester-v31.js'])vm.runInNewContext(read(f),env,{filename:f});
 const T=env.window.HearthTester;store['hearth-harbor-save-v1']='{"coins":777}';
 const raw=T.load('teen','{"coins":777}');assert.equal(raw.day,27);assert.equal(T.hasBackup(),true);
 const ev=env.window.HearthPipGrowth.evidence(raw.youngResidents.pip,raw.day,raw.youngResidents.wren);
 for(const g of env.window.HearthPipGrowth.CHAPTERS[2].goals)assert.ok(ev[g.key]>=g.min,g.key);
 assert.deepEqual(JSON.parse(JSON.stringify(T.restore())),{coins:777});assert.equal(T.hasBackup(),false);
 assert.equal(T.load('nope'),null);
 assert.match(game,/if\(action==='tester-load'\)\{const raw=window\.HearthTester\?\.load\(id,JSON\.stringify\(state\)\);if\(!raw\)return notify\('That tester save could not be loaded\.'\);state=cleanSave\(raw\);save\(\);location\.reload\(\)/);
});

test('debug hook only exists with ?debug',()=>{
 assert.match(game,/if\(\/\[\?&\]debug\\b\/\.test\(location\.search\)\)window\.HearthDebug=/);
});

test('leaving a building always lands Poppy on open ground',()=>{
 assert.match(game,/function snapPlayerToOpenGround\(\)\{if\(isWalkable\(player\.x,player\.y,scene,true\)\)return;/);
 assert.equal((game.match(/snapPlayerToOpenGround\(\);/g)||[]).length,3);
});

test('v3.1 shorter Pip chains still require every kind of real play',()=>{
 const env={window:{}};vm.runInNewContext(read('pip-growth-v280.js'),env);
 const mins=env.window.HearthPipGrowth.CHAPTERS.map(c=>Object.fromEntries(c.goals.map(g=>[g.key,g.min])));
 assert.deepEqual(mins[2],{postIndependentDays:3,peerDays:3,clubChapters:1,homeStories:1,familyBond:1});
 assert.equal(mins[1].practice,8);assert.equal(mins[1].finishedDreams,1);
 assert.ok(Object.values(mins[0]).every(v=>v>=1));
 assert.match(read('little-sprouts-v272.js'),/\.size>=2&&KINDS\.every\(/);
});

test('a neighbor shown meeting without a meeting record does not crash the scene (v3.1.1)',()=>{
 assert.match(game,/const e=activeMeeting\(n\);[^\n]*fillText\(e\?\.icon\|\|'💬',/);
 assert.doesNotMatch(game,/fillText\(e\.icon,/);
 assert.match(game,/function meetingReady\(ev\)\{if\(!ev\|\|!Array\.isArray\(ev\.pair\)\)return false;/);
});
