/* Hearth & Harbor v3.2 — real pixel art: sheets, manifest, recolouring and safe fallbacks. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('game.js'),index=read('index.html'),sw=read('sw.js');
const env={window:{}};vm.runInNewContext(read('pixel-art-manifest.js'),env);
const M=env.window.HearthPixelManifest;

test('manifest lists three sheets whose PNG files exist and use 3 game units per art pixel',()=>{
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
  "if(window.HearthPixel?.drawTownGround(g,state.season,tick,state.garden))return;",
  "if(window.HearthPixel?.drawProp(g,obj))",
  "if(window.HearthPixel?.drawCharacter(g,lifeSeasons.chapter(o.id)===2?{...o,hair:'#c6b9b2'}:o,x,y,dir,moving,expression,tick))return;",
  "if(window.HearthPixel?.drawRoom(g,state.homeStyle||0))return;",
  "if(window.HearthPixel?.drawFurniture(g,kind,x,y))return;",
  "window.HearthPixel?.drawCharacter(ctx,{...child,id:'pip'}",
  "window.HearthPixel?.drawCharacter(ctx,{...window.HearthYoungNeighbors.WREN,id:'wren'}"])assert.ok(game.includes(hook),hook);
 assert.equal((game.match(/window\.HearthPixel\?\.drawCharacter\(ctx,\{\.\.\.child,id:'pip'\}/g)||[]).length,2,'both Pip draw sites');
});

test('zoom snaps so each art pixel covers whole screen pixels, and the camera snaps too',()=>{
 assert.match(game,/const A=HearthPixel\.ART,P=Math\.max\(scene==='town'\?2:Math\.ceil\(2\*DPR\),Math\.round\(A\*worldScale\*DPR\)\);worldScale=P\/\(A\*DPR\)/);
 assert.match(game,/DPR=dpr>=3\?1\.5:dpr>=2\?2:Math\.min\(dpr,1\.5\)/);
 assert.match(game,/ctx\.translate\(-Math\.round\(cam\.x\*k\)\/k,-Math\.round\(cam\.y\*k\)\/k\)/);
});

test('art loads before game.js and is cached for offline play',()=>{
 const a=index.indexOf('pixel-art-manifest.js'),b=index.indexOf('pixel-art-v32.js'),g=index.indexOf('game.js?v=');
 assert.ok(a>0&&a<b&&b<g);
 for(const f of ['./pixel-art-manifest.js','./pixel-art-v32.js','./assets/art/chars.png','./assets/art/town.png','./assets/art/home.png'])assert.ok(sw.includes("'"+f+"'"),f);
});

test('art is reproducible from source: tools/art builds every sheet',()=>{
 for(const f of ['kit.py','characters.py','town.py','home.py','build.py','preview.py'])assert.ok(fs.existsSync(path.join(root,'tools/art',f)),f);
 assert.match(read('tools/art/build.py'),/pixel-art-manifest\.js/);
});
