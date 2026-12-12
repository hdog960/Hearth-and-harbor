/* Hearth & Harbor v4.4 — Pip, for real: play together, a 10-heart bond, milestones that matter. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const src=read('pip-play-v44.js'),game=read('game.js');
function world(minute=600){const env={window:{},document:{getElementById:()=>null,createElement:()=>({classList:{remove(){},add(){}},dataset:{}}),body:{appendChild(){}}},setTimeout:f=>f()};vm.runInNewContext(src,env);
 const s={day:1,minute,coins:100,cooking:{pantry:{}},farm:{plots:[]}},notes=[],results=[],pip={guardian:''};
 const api={getState:()=>s,save(){},notify:t=>notes.push(t),showModal(){},closeModal(){},coins:v=>{s.coins+=v},addIngredient:(i,n)=>{s.cooking.pantry[i]=(s.cooking.pantry[i]||0)+n},scene:()=>'town',goScene(){},player:()=>({x:0,y:0,facing:'front'}),objects:()=>[],isWalkable:()=>true,nearestWalkable:p=>p,goTo(){},goFish(){},pipData:()=>pip,adopt:()=>{pip.guardian='player'},waterGarden:()=>2,showResult:(i,t,x)=>results.push(t+' '+x)};
 return {P:env.window.HearthPipPlay,pp:env.window.HearthPipPlay.setup(api),s,notes,results,pip}}
test('Pip plays three real games, and the old text activities are off the menus',()=>{
 const {P}=world();assert.deepEqual(Object.keys(P.PLAYS),['seek','kite','fish']);
 assert.ok(game.includes("littleSprouts.entry=()=>pipPlay.card();"),'tapping Pip opens the play card');
 for(const id of ['pa281-direct','pn275-direct','pm279-direct','ph284-direct','pr287-direct'])assert.ok(!game.slice(game.indexOf('function talkChoices'),game.indexOf('function openTalk')).includes(id),id+' gone from chats');
 assert.ok(game.includes("{icon:'🌱',label:'Pip',note:"),'Family hub opens the Pip card');
});
test('fishing together pays the bond once per catch; three plays a day',()=>{
 const w=world();w.pp.handle('pp-fish');w.pp.onCatch();assert.ok(w.s.pipPlay.bond>=13);assert.equal(w.s.pipPlay.fish,1);
 const b=w.s.pipPlay.bond;w.pp.onCatch();assert.equal(w.s.pipPlay.bond,b,'no bond without Pip along');
 w.s.pipPlay.today=3;w.pp.handle('pp-fish');w.pp.onCatch();assert.equal(w.s.pipPlay.fish,1,'Pip is worn out after three plays');
});
test('milestones change the world: walking together, morning gifts, a home, garden help',()=>{
 const {P}=world();assert.equal(P.MILESTONES.map(m=>m[0]).join(),'20,30,50,70,100');
 const w=world();w.s.pipPlay={v:1,bond:75,day:1,today:0,total:9,told:[]};w.pp.handle('pp-home');assert.equal(w.pip.guardian,'player');
 w.s.day=2;w.pp.nextDay();assert.ok(w.notes.some(n=>n.startsWith('🎁')),'a morning gift');assert.ok(w.notes.some(n=>n.includes('watered 2 garden plots')),'Pip waters the garden');
 const low=world();low.s.pipPlay={v:1,bond:40,day:1,today:0,told:[]};low.pp.handle('pp-home');assert.equal(low.pip.guardian,'','a home needs five hearts');
});
test('Pip sleeps at night; hide and seek is played in the village with warmer/colder help',()=>{
 const w=world(1300);assert.ok(!w.pp.companionActive());
 assert.ok(src.includes("return d<170?['Right here! 🔥🔥','hot']:d<330?['Hot! 🔥','hot']:d<560?['Warm','warm']:d<850?['Cold','cold']:['Freezing ❄️','cold']"));
 assert.ok(src.includes("if(Math.hypot(p.x-seek.x,p.y-seek.y)<95)return found(false);"),'walking close finds Pip');
 assert.ok(game.includes("pipPlay?.pose()?[{type:'pip-play',x:pipPlay.pose().x,y:pipPlay.pose().y,draw:1}]:[]"),'hidden Pip is depth-sorted, so trees and stalls really hide them');
 assert.ok(game.includes("function task(id){state.quests[id]=(state.quests[id]||0)+1;if(id==='fish')pipPlay?.onCatch();save()}"));
});
