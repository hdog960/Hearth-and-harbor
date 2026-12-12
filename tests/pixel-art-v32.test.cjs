/* Hearth & Harbor v3.2 — real pixel art: sheets, manifest, recolouring and safe fallbacks. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('game.js'),index=read('index.html'),sw=read('sw.js');
const env={window:{}};vm.runInNewContext(read('pixel-art-manifest.js'),env);
const M=env.window.HearthPixelManifest;

test('manifest lists the sprite sheets whose PNG files exist and use 3 game units per art pixel',()=>{
 assert.equal(M.art,3);
 for(const [name,sh] of Object.entries(M.sheets)){
  assert.ok(fs.existsSync(path.join(root,sh.src)),sh.src);
  const png=fs.readFileSync(path.join(root,sh.src));assert.equal(png.slice(1,4).toString(),'PNG');
  assert.ok(Object.keys(sh.frames).length>0,name);
  for(const [k,f] of Object.entries(sh.frames)){assert.equal(f.length,6,k);assert.ok(f[2]>0&&f[3]>0,k)}
 }
});

test('every adult outfit x hairstyle x direction x walk frame is drawn, plus expressions',()=>{
 const F=M.sheets.chars.frames;
 for(const kind of ['dress','overalls','apron','sweater'])for(let st=0;st<5;st++)for(const d of ['front','back','side']){
  for(let fr=0;fr<4;fr++)assert.ok(F[`adult:${kind}:${st}:${d}:${fr}:neutral`],`${kind} ${st} ${d} ${fr}`);
  for(const e of ['happy','surprised'])assert.ok(F[`adult:${kind}:${st}:${d}:0:${e}`]);
 }
 for(const [kind,st] of [['overalls',3],['dress',0]])for(const d of ['front','back','side'])for(let fr=0;fr<4;fr++)assert.ok(F[`child:${kind}:${st}:${d}:${fr}:neutral`]);
});

test('every town prop type and all cottage furniture have sprites',()=>{
 const T=M.sheets.town.frames,H=M.sheets.home.frames;
 for(let k=0;k<4;k++){assert.ok(T['house:'+k]);assert.ok(T['residence:'+k])}
 for(let k=0;k<3;k++)assert.ok(T['tree:'+k]);for(let k=0;k<2;k++)assert.ok(T['shrub:'+k]);
 for(let k=0;k<5;k++){assert.ok(T['flower:'+k]);assert.ok(T['flowerbed:'+k])}
 for(const k of ['bench','lamp','fence','stall','picnic','board','arch'])assert.ok(T[k],k);
 for(const k of ['bed','sofa','kitchen','books','chair','plant','lamp','rug','flowers','potplant'])assert.ok(H[k],k);
});

test('recolour keys are unique colours that no ordinary palette colour reuses',()=>{
 const keys=Object.values(M.keys).map(c=>c.toLowerCase()),pal=Object.values(M.palette).map(c=>c.toLowerCase());
 assert.equal(new Set(keys).size,keys.length);
 for(const k of keys)assert.ok(!pal.includes(k),k);
});

test('character ramp matches the art tools and picks the right sprite for each character',()=>{
 const e2={window:{HearthPixelManifest:M},Image:function(){},document:{createElement:()=>({getContext:()=>({})})}};
 vm.runInNewContext(read('pixel-art-v32.js'),e2);
 const PX=e2.window.HearthPixel;
 const r=PX.ramp('#e786a1');assert.equal(r.length,3);assert.deepEqual(Array.from(r[1]),[231,134,161]);
 assert.ok(r[0].reduce((a,b)=>a+b)<r[1].reduce((a,b)=>a+b),'shadow is darker');
 assert.ok(r[2].reduce((a,b)=>a+b)>r[1].reduce((a,b)=>a+b),'highlight is lighter');
 assert.equal(PX.charKey({kind:'apron',style:2},'side',3,'neutral'),'adult:apron:2:side:3:neutral');
 assert.equal(PX.charKey({kind:'weird',style:9},'front',0,'happy'),'adult:dress:0:front:0:happy');
 assert.equal(PX.charKey({id:'pip',kind:'overalls',style:3},'back',1,'neutral'),'child:overalls:3:back:1:neutral');
 assert.equal(PX.charKey({id:'wren'},'front',0,'happy'),'child:dress:0:front:0:happy');
 assert.equal(PX.ready,false,'not ready until the sheets load');
 assert.equal(PX.drawCharacter({},{},0,0),false,'falls back to the old art while loading');
});

test('game.js uses the pixel art everywhere with the old art as a fallback',()=>{
 for(const hook of [
  "if(window.HearthPixel?.drawTownGround(g,state.season,tick,{farm:true})){farm?.draw(g,window.HearthPixel.GARDEN_PLOTS,tick);return}",
  "const drawn=window.HearthPixel?.drawProp(g,obj,state.season,tick);",
  "if(window.HearthPixel?.drawCharacter(g,lifeSeasons.chapter(o.id)===2?{...o,hair:'#c6b9b2'}:o,x,y,dir,moving,expression,tick))return;",
  "if(window.HearthPixel?.drawRoom(g,state.homeStyle||0))return;",
  "if(window.HearthPixel?.drawFurniture(g,kind,x,y))return;",
  "window.HearthPixel?.drawCharacter(ctx,{...child,id:'pip',teen:littleSprouts.growth?.stage===3}",
  "window.HearthPixel?.drawCharacter(ctx,{...window.HearthYoungNeighbors.WREN,id:'wren'}"])assert.ok(game.includes(hook),hook);
 assert.equal((game.match(/window\.HearthPixel\?\.drawCharacter\(ctx,\{\.\.\.child,id:'pip',teen:/g)||[]).length,2,'both Pip draw sites');
});

test('zoom snaps so each art pixel covers whole screen pixels, and the camera snaps too',()=>{
 assert.match(game,/const A=HearthPixel\.ART,P=Math\.max\(scene==='town'\?2:Math\.ceil\(2\*DPR\),Math\.round\(A\*worldScale\*DPR\)\);worldScale=P\/\(A\*DPR\)/);
 assert.match(game,/DPR=dpr>=3\?1\.5:dpr>=2\?2:Math\.min\(dpr,1\.5\)/);
 assert.match(game,/ctx\.translate\(-Math\.round\(cam\.x\*k\)\/k,-Math\.round\(cam\.y\*k\)\/k\)/);
});

test('art loads before game.js and is cached for offline play',()=>{
 const a=index.indexOf('pixel-art-manifest.js'),b=index.indexOf('pixel-art-v32.js'),g=index.indexOf('game.js?v=');
 assert.ok(a>0&&a<b&&b<g);
 for(const f of ['./pixel-art-manifest.js','./pixel-art-v32.js','./pixel-font-v33.js','./pixel-ui-v33.css','./assets/art/chars.png','./assets/art/town.png','./assets/art/town2.png','./assets/art/home.png','./assets/art/ui.png'])assert.ok(sw.includes("'"+f+"'"),f);
});

test('art is reproducible from source: tools/art builds every sheet',()=>{
 for(const f of ['kit.py','characters.py','town.py','home.py','build.py','preview.py'])assert.ok(fs.existsSync(path.join(root,'tools/art',f)),f);
 assert.match(read('tools/art/build.py'),/pixel-art-manifest\.js/);
});

test('v3.3: landmarks, nature finds, museum, grove and neighbours’ homes are pixel art',()=>{
 const T2=M.sheets.town2.frames;
 for(let k=0;k<4;k++){assert.ok(T2['festivalstand:'+k]);assert.ok(T2['grovegate:'+k])}
 for(const k of ['tradeboard','projectboard','bugstand','museum'])assert.ok(T2[k],k);
 for(const k of ['leaf','stone','shell','butterfly','flower','beetle','acorn','mushroom'])assert.ok(T2['find:'+k],k);
 assert.match(game,/if\(window\.HearthPixel\?\.drawFind\(g,o\.x,o\.y,n\.kind,n\.hue,tick,o\.site\|\|0\)\)return;/);
 assert.match(read('museum-v251.js'),/if\(window\.HearthPixel\?\.drawMuseum\(c,\{species,donated,tick\}\)\)return;/);
 assert.match(read('cloverbank-v254.js'),/if\(!window\.HearthPixel\?\.drawGrove\(g,clamp\(season,0,3\),tick\)\)g\.drawImage\(background/);
 assert.match(game,/if\(!window\.HearthPixel\?\.drawResidenceRoom\(g,String\(state\.residenceThemes\[activeResidence\]\?\?unit\),theme\)\)\{/);
});

test('v3.3: the whole world renders on one pixel grid, with a pixel typeface for in-world text',()=>{
 assert.match(game,/const lowCanvas=document\.createElement\('canvas'\),lowCtx=lowCanvas\.getContext\('2d',\{alpha:false\}\)/);
 assert.match(game,/window\.HearthPixelFont\?\.install\(lowCtx,3\)/);
 assert.match(game,/if\(!beginPixelWorld\(\)\)\{ctx\.save\(\);/);
 assert.match(game,/HearthGrove\.drawFront\(ctx,\{tick\}\);\n(?: if\(guide[^\n]*\n)? ctx\.restore\(\);\n const pixelLit=[^\n]*\n endPixelWorld\(\);/);
 assert.match(game,/function drawScene\(\)\{if\(!W\|\|!H\)return;\n ctx=screenCtx;/,'every frame starts from the screen context, even after an error');
 assert.match(game,/canvas=\$\('scene'\),screenCtx=canvas\.getContext\('2d',\{alpha:false\}\);let ctx=screenCtx;/);
 const i=index.indexOf('pixel-font-v33.js'),g=index.indexOf('game.js?v=');assert.ok(i>0&&i<g);
});

test('pixel font: every glyph has consistent rows and both faces cover letters and digits',()=>{
 const e={window:{},CanvasRenderingContext2D:function(){}};e.CanvasRenderingContext2D.prototype={fillText(){},strokeText(){},measureText(){return {width:0}}};
 vm.runInNewContext(read('pixel-font-v33.js'),e);
 const F=e.window.HearthPixelFont;
 for(const [ch,rows] of Object.entries(F.glyphs)){const w=rows[0].length;assert.ok(rows.every(r=>r.length===w),'glyph '+ch);assert.ok(rows.length>=1&&rows.length<=8,'height '+ch)}
 for(const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789')assert.ok(F.can(ch),ch);
 assert.equal(F.can('🌱'),false,'emoji fall back to the browser');
 const src=read('pixel-font-v33.js'),small=src.slice(src.indexOf('const S={'),src.indexOf('};',src.indexOf('const S={')));
 for(const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789')assert.ok(small.includes(`'${ch}':[`),'small face '+ch);
});

test('interface skin: pixel frames, pixel icons and square corners load last',()=>{
 const css=read('pixel-ui-v33.css');
 assert.ok(index.indexOf('pixel-ui-v33.css')>index.indexOf('hubs-v31.css'),'loaded after every other stylesheet');
 assert.match(css,/url\(assets\/art\/ui\.png\?v=1\)/);
 assert.match(css,/#townBtn span\{background-position:0 0\}/);
 assert.match(css,/\.modal-card \*:not\(\.k-experience\):not\(\.k-experience \*\)\{border-radius:0!important\}/);
 const png=fs.readFileSync(path.join(root,'assets/art/ui.png'));assert.equal(png.readUInt32BE(16),192,'12 icons x 16px');assert.equal(png.readUInt32BE(20),16);
});

test('v3.4: time-of-day lighting and crisp rectangles on the pixel canvas',()=>{
 const e2={window:{HearthPixelManifest:M},Image:function(){},document:{createElement:()=>({getContext:()=>({})})}};
 vm.runInNewContext(read('pixel-art-v32.js'),e2);
 assert.equal(typeof e2.window.HearthPixel.drawLighting,'function');
 assert.match(game,/const pixelLit=!!pixelWorld&&window\.HearthPixel\?\.drawLighting\(ctx,\{minute:state\.minute,scene,/);
 assert.match(game,/if\(!pixelLit&&\(hour>=19\|\|hour<6\)\)\{/,'old vignette only when pixel lighting did not run');
 assert.match(game,/lowCtx\.fillRect=function\(x,y,w,h\)\{const m=this\.getTransform\(\);if\(m\.b\|\|m\.c\)return nativeFillRect\.call\(this,x,y,w,h\);/);
 const src=read('pixel-art-v32.js');
 assert.match(src,/if\(h<17\)return \[\[255,255,255\],0,0\];/,'no tint during the day');
 assert.match(src,/return \[\[58,70,138\],\.62,1\];/,'night');
});

test('v3.5: in-world emoji become pixel icons and teen Pip gets a taller body',()=>{
 for(const ch of ['🌱','🐟','🖌','💬','☕','🍞','📖','🍓','🌷','🪁'])assert.ok(M.sheets.icons.frames['icon:'+ch],'pixel icon '+ch);
 const font=read('pixel-font-v33.js');
 assert.match(font,/const pxIcon=ch=>root\.HearthPixel\?\.ready&&root\.HearthPixel\.icon\?root\.HearthPixel\.icon\(ch\):null;/);
 assert.match(font,/const ZW=ch=>ch==='\\uFE0F'/,'variation selectors take no space');
 const e2={window:{HearthPixelManifest:M},Image:function(){},document:{createElement:()=>({getContext:()=>({})})}};
 vm.runInNewContext(read('pixel-art-v32.js'),e2);
 assert.equal(typeof e2.window.HearthPixel.icon,'function');
 const src=read('pixel-art-v32.js');
 assert.match(src,/if\(o\.id==='pip'&&o\.teen\)\{const e=emote==='happy'\?'happy':'neutral';return `adult:overalls:3:/);
 assert.equal((game.match(/\{\.\.\.child,id:'pip',teen:littleSprouts\.growth\?\.stage===3\}/g)||[]).length,2,'both Pip draw sites pass the teen flag');
 assert.match(read('little-sprouts-v272.js'),/const tagY=pos\.y-\(growth\.stage>=3\?118:98\);/);
 assert.ok(read('sw.js').includes("'./assets/art/icons.png'"));
});
