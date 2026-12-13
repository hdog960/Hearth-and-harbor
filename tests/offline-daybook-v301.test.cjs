/* Hearth & Harbor v3.0.1 — offline play, Daybook styling and Pip's meadow spot. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),index=read('index.html'),sw=read('sw.js');

test('game.js registers the offline service worker again (lost in the v0.7 rewrite)',()=>{
 assert.match(game,/navigator\.serviceWorker\.register\('\.\/sw\.js'\)/);
 assert.match(game,/'serviceWorker' in navigator&&location\.protocol==='https:'/);
});

test('Poppy\'s Daybook stylesheet is linked again, in its original place before cozy-v231.css',()=>{
 const h=index.indexOf('href="household-v23.css'),c=index.indexOf('href="cozy-v231.css'),s=index.indexOf('href="style.css');
 assert.ok(h>0,'household-v23.css is linked');
 assert.ok(s<h&&h<c,'style.css → household-v23.css → cozy-v231.css');
 for(const cls of ['house-header','house-comfort','house-action-grid'])
  assert.ok(game.includes(cls)&&read('household-v23.css').includes('.'+cls),cls+' is styled');
});

test('every stylesheet and script on disk is linked by index.html',()=>{
 const unlinked=fs.readdirSync(path.join(__dirname,'..'))
  .filter(f=>/\.(js|css)$/.test(f)&&f!=='sw.js')
  .filter(f=>!index.includes('"'+f+'?')&&!index.includes('"'+f+'"'));
 assert.deepEqual(unlinked,[]);
});

test('service worker caches everything index.html loads, including the favicon',()=>{
 const refs=[...index.matchAll(/(?:src|href)="([^"?#]+)/g)].map(m=>m[1]);
 const missing=refs.filter(r=>!sw.includes("'./"+r+"'"));
 assert.deepEqual(missing,[]);
 assert.match(sw,/const CACHE='hearth-harbor-v[345][0-9]+-[a-z-]+'/);
});

test('service worker precaches the exact ?v= URLs and falls back ignoring ?v= offline',()=>{
 assert.match(sw,/fetch\('\.\/index\.html'\)/);
 assert.match(sw,/ignoreSearch:true/);
 assert.match(sw,/rest=ROOT\.filter\(u=>!seen\.has\(sameFile\(u\)\)\)/);
});

test('Pip\'s morning meadow spot no longer stands on the Meadow Net stand',()=>{
 // v4.9: the stand is placed from Maplewood's layout and Pip's spot is carried across with it
 const env={window:{}};require('node:vm').runInNewContext(read('town-space-v47.js'),env);const HT=env.window.HearthTown;
 assert.ok(game.includes("put('bugstand',L.bugstand.x,L.bugstand.y"),'Meadow Net stand exists');
 const sx=HT.LAYOUT.bugstand.x,sy=HT.LAYOUT.bugstand.y;
 const m=read('pip-routines-v273.js').match(/\{start:360,x:(\d+),y:(\d+),title:'Clover meadow play'/);
 assert.ok(m,'morning town spot exists');
 const [x,y]=HT.p([+m[1],+m[2]]);
 // The board spans ~60px either side; its "Meadow Net" name plate sits ~125px above the base.
 // Pip's feet must be beside it, in front of it, or above the name plate (the old 680,896 stood on the board).
 assert.ok(Math.abs(x-sx)>=80||y>sy+20||y<sy-140,`Pip at ${x},${y} is clear of the stand at ${sx},${sy}`);
 assert.notDeepEqual([x,y],[680,896]);
});

test('pip-routines module still loads and exposes the town routes',()=>{
 const env={window:{}};
 vm.runInNewContext(read('pip-routines-v273.js'),env,{filename:'pip-routines-v273.js'});
 assert.ok(env.window.HearthPipRoutines,'module registers');
});
