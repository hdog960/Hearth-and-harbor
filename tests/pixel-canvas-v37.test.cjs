/* Hearth & Harbor v3.7 — fishing, bug catching and both festival games draw at pixel resolution. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const index=read('index.html'),src=read('pixel-canvas-v37.js');

test('pixel canvas helper loads before the game and is cached offline',()=>{
 assert.ok(index.indexOf('pixel-canvas-v37.js')>0&&index.indexOf('pixel-canvas-v37.js')<index.indexOf('game.js?'));
 assert.ok(read('sw.js').includes("'./pixel-canvas-v37.js'"));
 assert.match(src,/cv\.width=Math\.ceil\(W\/A\);cv\.height=Math\.ceil\(H\/A\);cv\.style\.imageRendering='pixelated';/);
 assert.match(src,/const q=k\/base;return nativeSet\.call\(this,a\*q,b\*q,c\*q,d\*q,e\*q,f\*q\);/,'game transforms map onto art pixels');
 assert.match(src,/set\(v\)\{lw\.set\.call\(this,Math\.max\(Number\(v\)\|\|1,A\)\)\}/,'lines are at least one pixel wide');
 assert.match(src,/root\.HearthPixelCanvas=\{make,finish,A,quantize\};/);
});

test('each mini-game makes its canvas pixel-sized and snaps colours after every frame',()=>{
 const games=[['fishing-v253.js',"window.HearthPixelCanvas?.make(cv,380,330,{base:2})","window.HearthPixelCanvas?.finish(s.canvas)"],
  ['bug-v252.js',"window.HearthPixelCanvas?.make(canvas,380,350)","window.HearthPixelCanvas?.finish(s.canvas)"],
  ['festival-v255.js',"window.HearthPixelCanvas?.make(c,360,310)","window.HearthPixelCanvas?.finish(document.getElementById('hfCanvas'))"],
  ['community-v256.js',"window.HearthPixelCanvas?.make(c,360,286)","window.HearthPixelCanvas?.finish(document.getElementById('hcmCanvas'))"]];
 for(const [f,make,finish] of games){const s=read(f);assert.ok(s.includes(make),f+' make');assert.ok(s.includes(finish),f+' finish')}
 // pointer input still maps through the on-screen size, so shrinking the backing store is safe
 assert.match(read('fishing-v253.js'),/\(e\.clientX-r\.left\)\*380\/r\.width/);
 assert.match(read('bug-v252.js'),/\(e\.clientX-b\.left\)\*380\/b\.width/);
});

test('colours snap to the ones each game paints with, and text stays inside the canvas',()=>{
 assert.match(src,/for\(const prop of \['fillStyle','strokeStyle'\]\)/);
 assert.match(src,/gr\.addColorStop=function\(o,c\)\{record\(px,c\);/,'gradient stops count as colours');
 assert.match(src,/if\(!px\|\|px\.pal\.length<3\)return;/,'never snaps before the game has painted');
 assert.match(src,/const maxW=W-8;if\(this\.measureText\(t\)\.width<=maxW\)return fn\.call\(this,t,x,y\);/);
});
