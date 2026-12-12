/* Hearth & Harbor v3.9 — the kitchen's SVG pictures are shown as pixel art. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const index=read('index.html'),src=read('pixel-svg-v39.js');

test('the kitchen pixel pass loads before the game and is cached offline',()=>{
 assert.ok(index.indexOf('pixel-svg-v39.js')>0&&index.indexOf('pixel-svg-v39.js')<index.indexOf('game.js?'));
 assert.ok(read('sw.js').includes("'./pixel-svg-v39.js'"));
 assert.match(src,/const SEL='svg\.k-art-svg',PX=2\.5,FPS=4;/);
});

test('the SVG stays in place and touchable; the pixel copy sits behind it',()=>{
 assert.match(src,/pointerEvents:'none',imageRendering:'pixelated',visibility:'hidden'/,'canvas never takes taps');
 assert.ok(src.includes("svg.style.opacity='0';cv.style.visibility='visible'}"),'the SVG is hidden only after a pixel copy was drawn');
 assert.ok(src.includes("function fail(item){item.failed=true;item.svg.style.opacity='';item.svg.style.filter='';item.cv.remove();"),'falls back to the SVG');
 assert.ok(src.includes("(i===0?'opacity:1;visibility:visible;filter:none;':'')"),'the copy is drawn visible even though the SVG is hidden');
});

test('copies carry the current look, animate in whole pixels and reuse finished frames',()=>{
 for(const p of ['fill','stroke','transform','transform-origin','stop-color'])assert.ok(src.includes("'"+p+"'"),p);
 assert.ok(src.includes("st+='animation:none;transition:none;'"));
 assert.ok(src.includes("snap=snapshot(item,cv.width,cv.height);"),'rasterised at canvas size, keeping the aspect');
 assert.ok(src.includes("Math.round(v[4]/step)*step"),'animated pieces move in whole art pixels');
 assert.ok(src.includes("if(hit){cv.getContext('2d').putImageData(hit,0,0);return}"),'frame cache');
 assert.ok(src.includes("if(a[i+3]<110){a[i+3]=0;continue}"),'hard pixel edges');
});
