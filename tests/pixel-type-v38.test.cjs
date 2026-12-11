/* Hearth & Harbor v3.8 — pixel lettering built from the village's own letters. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const index=read('index.html'),css=read('pixel-type-v38.css'),sw=read('sw.js');

test('the Hearth Pixel font ships locally as WOFF and TTF and is cached offline',()=>{
 for(const f of ['assets/fonts/hearth-pixel.woff','assets/fonts/hearth-pixel.ttf']){
  const b=fs.readFileSync(path.join(root,f));assert.ok(b.length>1000,f);assert.ok(sw.includes("'./"+f+"'"),f+' precached')}
 assert.equal(fs.readFileSync(path.join(root,'assets/fonts/hearth-pixel.woff')).toString('latin1',0,4),'wOFF');
 assert.match(css,/@font-face\{font-family:'Hearth Pixel';src:url\(assets\/fonts\/hearth-pixel\.woff\?v=38\) format\('woff'\)/);
 assert.ok(!/https?:\/\//.test(css),'no outside font hosts');
});

test('titles, small labels and world messages use it at whole-pixel sizes with no faux bold',()=>{
 assert.ok(index.indexOf('pixel-type-v38.css')>index.indexOf('pixel-ui-v33.css'),'loads after the interface skin');
 assert.match(css,/\.modal-card h2\{font-size:20px!important;line-height:1\.35!important;letter-spacing:2px!important;text-shadow:2px 0 0 currentColor\}/,'pixel bold is one font pixel');
 assert.match(css,/\.world-toast\{font-family:var\(--pixel-type\)!important;font-weight:400!important;font-synthesis:none;font-size:10px!important/);
 for(const m of css.matchAll(/font-size:(\d+)px/g))assert.equal(Number(m[1])%10,0,'font sizes are multiples of 10px');
});

test('letters are proportional: blank columns are trimmed from every glyph',()=>{
 const env={window:{}};vm.runInNewContext(read('pixel-font-v33.js'),env);const G=env.window.HearthPixelFont.glyphs;
 assert.equal(JSON.stringify(G.i),JSON.stringify(['.#.','...','##.','.#.','.#.','.#.','###']));
 for(const [k,rows] of Object.entries(G)){if(k===' ')continue;
  assert.ok(rows.some(r=>r[0]==='#'),k+' has no blank left column');assert.ok(rows.some(r=>r[r.length-1]==='#'),k+' has no blank right column')}
});
