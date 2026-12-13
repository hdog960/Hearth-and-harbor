/* Hearth & Harbor v4.12 — tap a spot and Poppy walks there; a Tap log to send in when she doesn't. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const game=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
test('a tap on plain ground walks there, anywhere in the village (no clamp to the old, smaller map)',()=>{
 assert.ok(game.includes("tapBy('ground');goTo({x:clamp(wx,HT.bounds.minx,HT.bounds.maxx),y:clamp(wy,HT.bounds.miny,HT.bounds.maxy)});"));
 assert.ok(!game.includes('goTo({x:clamp(wx,65,1460),y:clamp(wy,200,1440)})'));
});
test('buildings, signs and neighbours answer only taps on their own picture',()=>{
 assert.ok(game.includes('function townObjectAt(wx,wy)'));assert.ok(/const TAP_BOX=\{[^}]*house:\[112,205,6\]/.test(game));
 assert.ok(game.includes('const character=NPCS.filter(n=>Math.abs(wx-n.x)<34&&wy>n.y-120&&wy<n.y+12)'));
 assert.ok(!/hit\.dist<\(hit\.o\.type==='house'\?150/.test(game),'no more big tap circles round houses');
});
test('a building is entered at its front door',()=>{
 assert.ok(game.includes("const access=o.type==='house'||o.type==='residence'||o.type==='museum'||o.type==='shop'"));assert.ok(game.includes("?{x:o.x,y:o.y+16}:"));
});
test('the Tap log records every tap and can be copied from the Menu',()=>{
 assert.ok(game.includes("{icon:'🧭',label:'Tap log',note:'Copy what your last taps did',act:'tap-log'}"));
 assert.ok(game.includes("if(action==='tap-log')return tapLogOpen();if(action==='tap-log-copy')return tapLogCopy();"));
 assert.ok(game.includes('function clickWorld(x,y){if(modal||talk)return;tapBegin(x,y,'));
 for(const out of ["tapEnd(log,'unreachable')","tapEnd(log,'no-path')","tapEnd(next.log,'arrived'","tapEnd(next.log,'stuck after '","tapEnd(player.target.log,'interrupted by next tap')"])assert.ok(game.includes(out),out);
 assert.ok(game.includes('if(tapLog.length>40)tapLog.shift()'),'kept short, in memory only');
});
