/* Hearth & Harbor v3.6 — pixel icons replace phone emoji in menus and on the canvas. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const index=read('index.html'),src=read('pixel-emoji-v36.js');
const env={window:{}};vm.runInNewContext(read('pixel-art-manifest.js'),env);
const M=env.window.HearthPixelManifest;

test('the icon sheet covers the emoji the menus use most and records its size',()=>{
 const f=M.sheets.icons.frames;
 for(const ch of ['🪙','🏡','🌱','🌷','💌','⚙','🌼','📜','📖','🦋','🌳','☀','💾','🐟','🌿','🎨','🌟','🎀','🧺','🎪','🏛','🍓','🥐','🕸','🎣','🍂','🏮'])assert.ok(f['icon:'+ch],'icon for '+ch);
 for(const fr of Object.values(f))assert.deepEqual([fr[2],fr[3]],[11,11],'every icon is 11x11');
 const png=fs.readFileSync(path.join(root,M.sheets.icons.src));
 assert.equal(png.readUInt32BE(16),M.sheets.icons.width);assert.equal(png.readUInt32BE(20),M.sheets.icons.height);
});

test('the emoji pass loads after the pixel art, is cached offline and leaves text intact',()=>{
 assert.ok(index.indexOf('pixel-emoji-v36.js')>index.indexOf('pixel-art-v32.js')&&index.indexOf('pixel-emoji-v36.js')<index.indexOf('game.js?'));
 assert.ok(read('sw.js').includes("'./pixel-emoji-v36.js'"));
 assert.match(src,/SKIP='script,style,textarea,input,select,option,svg,canvas,title,hh-px,header\.top,nav,#timeBtn,\[data-native-emoji\]'/);
 assert.match(src,/s\.setAttribute\('aria-label',hit\[0\]\)/,'screen readers still hear the emoji');
 assert.match(src,/inner\.textContent=hit\[0\]/,'textContent is unchanged');
 assert.match(src,/return Math\.max\(1,Math\.round\(fs\*1\.2\/11\)\)/,'icons scale by whole pixels');
 assert.match(src,/document\.createElement\('hh-px'\)/,'custom tag so game CSS for spans never styles the icon');
});

test('emoji with variation selectors find their icon',()=>{
 const e={window:{HearthPixelManifest:M},globalThis:{}};vm.runInNewContext(src,e);
 const P=e.window.HearthPixelEmoji;
 assert.equal(P._strip('⚙️'),'⚙');assert.equal(P._strip('🖌️'),'🖌');
 assert.ok(P.icons().get('⚙')&&P.icons().get('🖌'));
});
