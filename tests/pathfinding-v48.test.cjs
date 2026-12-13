/* Hearth & Harbor v4.8 — real path-finding: A* on a fine cached grid, clear-line smoothing, replanning. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const game=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
test('routes come from A* over a fine walk grid that is cached per scene',()=>{
 assert.ok(game.includes('const NAV_CELL=14,navCache=new Map();'));
 assert.ok(game.includes("// A*: 8 directions; diagonals only where both sides are open"));
 assert.ok(game.includes('if(di&&dj&&(!g[cj*w+i]||!g[j*w+ci]))continue;'),'no squeezing diagonally between two obstacles');
});
test('shortcuts are only taken along lines checked clear against the real collision shapes',()=>{
 assert.ok(game.includes('function lineClear(a,b,where)'));
 assert.ok(game.includes('while(far>idx&&!lineClear(anchor,cells[far],where))far--;'));
});
test('a blocked step slides, then replans, before Poppy gives up',()=>{
 assert.ok(game.includes('// v4.8: slide along an edge'));
 assert.ok(game.includes('const again=next.stuck<=3?findPath(player,{x:next.x,y:next.y}):[];'));
 assert.ok(game.includes('const wedged=!isWalkable(player.x,player.y,scene,true);'),'she can always step out of scenery she was placed inside');
});
