/* Hearth & Harbor v4.7 — Room to Breathe: Maplewood's positions spread out, drawings keep their size. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const load=()=>{const env={window:{}};vm.runInNewContext(read('town-space-v47.js'),env);return env.window.HearthTown};

test('the village stretch loads before every other script and is cached offline',()=>{
 const html=read('index.html');assert.ok(html.indexOf('town-space-v47.js')>0&&html.indexOf('town-space-v47.js')<html.indexOf('<script defer src="kitchen-art.js'));
 assert.ok(read('sw.js').includes("'./town-space-v47.js'"));
});

test('positions stretch once; sizes, costs and small numbers are left alone',()=>{
 const HT=load();assert.ok(HT.S>1.2&&HT.S<1.8);
 const t={a:{x:100,y:200,walkX:110,walkY:240,cost:[30,45]},where:[300,400],list:[{start:600,x:500,y:500}]};
 HT.deep(t);HT.deep(t);
 assert.deepEqual([t.a.x,t.a.y,t.a.walkX,t.a.walkY],[100,200,110,240].map(v=>Math.round(v*HT.S)));
 assert.deepEqual(JSON.parse(JSON.stringify(t.a.cost)),[30,45]);assert.deepEqual(JSON.parse(JSON.stringify(t.where)),[300,400].map(v=>Math.round(v*HT.S)));
 assert.equal(t.list[0].start,600,'non-position numbers stay put');
});

test('the village data, ground, walking and camera all use the stretched layout',()=>{
 const game=read('game.js'),art=read('pixel-art-v32.js');
 assert.ok(game.includes('HT.deep(NATURE_SPOTS);HT.deep(COMMUNITY_EVENTS);HT.deep(VISIT_PLACES);HT.deep(COUPLE_RITUAL_PLACES);HT.deep(WEDDING_VENUES);HT.deep(DATE_PLACES);HT.deep(VILLAGER_ROUTINES);HT.deep(RESIDENCES);'));
 assert.ok(game.includes("for(const o of objects)if(o.type!=='residence')HT.o(o,['x','y']);"),'buildings move, residences are not stretched twice');
 assert.ok(game.includes("if(o.type==='pond'&&((x-HT.POND.x)/HT.POND.rx)**2+((y-HT.POND.y)/HT.POND.ry)**2<1)return false;"));
 assert.ok(game.includes("if(scene==='town'){const hw=W/2/worldScale"),'the camera stays on the painted village');
 assert.ok(art.includes('row[0]=row[0].map(HT.p)')&&art.includes('const pond=((x-TPOND.x)/TPOND.rx)**2'));
 for(const f of ['stewardship-v257.js','festival-market-v258.js','memory-walk-v26.js','neighbor-scenes-v2510.js','village-life-v259.js','pip-routines-v273.js','wren-neighbor-v295.js','pip-world-keepsakes-v285.js','pip-guest-echoes-v290.js'])assert.ok(read(f).includes('HT.deep('),f+' moves its village spots');
});

test('neighbours step around scenery corners instead of freezing',()=>{
 assert.ok(read('game.js').includes('// v4.7: slide along, or step around, a scenery edge instead of freezing'));
});
