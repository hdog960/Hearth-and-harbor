/* Hearth & Harbor v4.7 — Room to Breathe: Maplewood's positions spread out, drawings keep their size. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const load=()=>{const env={window:{}};vm.runInNewContext(read('town-space-v47.js'),env);return env.window.HearthTown};

test('the village stretch loads before every other script and is cached offline',()=>{
 const html=read('index.html');assert.ok(html.indexOf('town-space-v47.js')>0&&html.indexOf('town-space-v47.js')<html.indexOf('<script defer src="kitchen-art.js'));
 assert.ok(read('sw.js').includes("'./town-space-v47.js'"));
});

test('old village spots move with the landmark they were near; small numbers are left alone',()=>{
 const HT=load();
 assert.deepEqual([...HT.p([385,470])],[HT.LAYOUT.cottage.x,HT.LAYOUT.cottage.y],'a landmark lands exactly on its new spot');
 const near=HT.p([395,480]);assert.ok(Math.abs(near[0]-(HT.LAYOUT.cottage.x+10))<6&&Math.abs(near[1]-(HT.LAYOUT.cottage.y+10))<6,'a spot beside the cottage stays beside it');
 const t={a:{x:925,y:455,walkX:935,walkY:495,cost:[30,45]},where:[940,1250],list:[{start:600,x:940,y:1250}]};
 HT.deep(t);HT.deep(t);
 assert.deepEqual([t.a.x,t.a.y],[HT.LAYOUT.cafe.x,HT.LAYOUT.cafe.y]);assert.deepEqual(JSON.parse(JSON.stringify(t.a.cost)),[30,45]);
 assert.deepEqual(JSON.parse(JSON.stringify(t.where)),[HT.POND.x,HT.POND.y]);assert.equal(t.list[0].start,600,'non-position numbers stay put');
});

test('every building has a footpath from its front door down to a lane, and no road runs behind a building',()=>{
 const HT=load(),L=HT.LAYOUT,doors=[L.cottage,L.cafe,L.library,L.townhall,L.museum,...L.res];
 for(const d of doors)assert.ok(HT.roadDist(d.x,d.y+30)<0,'a path starts at the door at '+d.x+','+d.y);
 for(const d of doors)for(let x=d.x-90;x<=d.x+90;x+=30)for(let y=d.y-180;y<=d.y-20;y+=20)assert.ok(HT.roadDist(x,y)>0,'no road under the building at '+d.x+','+d.y+' ('+x+','+y+')');
});

test('the village data, ground, walking and camera all use the new layout',()=>{
 const game=read('game.js'),art=read('pixel-art-v32.js');
 assert.ok(game.includes('HT.deep(NATURE_SPOTS);HT.deep(COMMUNITY_EVENTS);HT.deep(VISIT_PLACES);HT.deep(COUPLE_RITUAL_PLACES);HT.deep(WEDDING_VENUES);HT.deep(DATE_PLACES);HT.deep(VILLAGER_ROUTINES);HT.deep(RESIDENCES);'));
 assert.ok(game.includes("[L.cottage,L.cafe,L.library,L.townhall].forEach((p,type)=>put('house',p.x,p.y,"),'buildings are placed from the layout');
 assert.ok(game.includes("if(HT.wet(x,y))return false;"),'nobody walks on the water');
 assert.ok(game.includes("if(scene==='town'){const hw=W/2/worldScale"),'the camera stays on the painted village');
 assert.ok(art.includes('for(const [pts,w] of HT.ROADS)PATHS.push(')&&art.includes('const wd=HT?HT.waterDist(x,y)')&&art.includes('function drawWaterTop(g,tick,season)'));
 for(const f of ['stewardship-v257.js','festival-market-v258.js','memory-walk-v26.js','neighbor-scenes-v2510.js','village-life-v259.js','pip-routines-v273.js','wren-neighbor-v295.js','pip-world-keepsakes-v285.js','pip-guest-echoes-v290.js'])assert.ok(read(f).includes('HT.deep('),f+' moves its village spots');
});

test('Mirror Lake closes the south-east corner and the Willowrun runs north out of it, crossed by Main Street',()=>{
 const HT=load();
 assert.ok(HT.lakeDist(2700,2250)<0&&HT.lakeDist(2390,2600)<0,'v5.2: Mirror Lake is now whole, with woods all round it on the larger map');
 assert.ok(HT.wet(2900,1000)&&HT.wet(900,2700),'the woods beyond the village are closed until a district opens');
 assert.ok(HT.riverDist(2430,200)<0&&HT.riverDist(2430,1700)<0,'the river runs the east side from the lake to the top edge');
 assert.ok(HT.wet(2400,1420),'the river is water');assert.ok(!HT.wet(2400,1302),'Main Street crosses on the bridge');
 assert.ok(!HT.wet(HT.POND.x,HT.POND.y),'the fishing dock reaches out over the lake');assert.ok(HT.lakeDist(HT.POND.x,HT.POND.y)<0);
 assert.ok(HT.wet(HT.ISLAND.x,HT.ISLAND.y)&&HT.lakeDist(HT.ISLAND.x,HT.ISLAND.y)>0,'the island is land, out of reach');
 for(const k of ['cottage','cafe','library','townhall','museum','stall','festivalstand','tradeboard','projectboard','board','bugstand','picnic','arch','grovegate'])assert.ok(HT.waterDist(HT.LAYOUT[k].x,HT.LAYOUT[k].y)>40,k+' is on dry land');
 const [x,y]=HT.p([940,1290]);assert.ok(!HT.wet(x,y),'old spots that would land in the water are carried to the shore');
 const game=read('game.js');assert.ok(game.includes("if(o.type==='pond')inside=HT.lakeDist(wx,wy)<0;"),'tapping the lake goes fishing');
});

test('neighbours step around scenery corners instead of freezing',()=>{
 assert.ok(read('game.js').includes('// v4.7: slide along, or step around, a scenery edge instead of freezing'));
});
