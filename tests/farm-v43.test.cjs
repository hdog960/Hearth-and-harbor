/* Hearth & Harbor v4.3 — a garden with a point: seasonal crops, daily watering, pantry and sales. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const src=read('farm-v43.js'),game=read('game.js');
function world(){
 const env={window:{}};vm.runInNewContext(src,env);const F=env.window.HearthFarm;
 const s={day:1,season:0,coins:200,garden:[0,0,0,0],cooking:{pantry:{}},quests:{}},notes=[],tasks=[];
 const farm=F.setup({getState:()=>s,save(){},notify:t=>notes.push(t),showModal(){},coins:v=>{s.coins+=v},changeNeed(){},addIngredient:(id,n)=>{s.cooking.pantry[id]=(s.cooking.pantry[id]||0)+n},task:k=>tasks.push(k)});
 const night=()=>{s.day++;farm.nextDay()};
 return {F,s,farm,notes,tasks,night};
}
test('ten seasonal crops plus three rare ones from the Wilds: food goes to the pantry, flowers and pumpkins sell',()=>{
 const {F}=world();assert.equal(Object.values(F.CROPS).filter(c=>!c.rare).length,10);assert.equal(Object.values(F.CROPS).filter(c=>c.rare).length,3);
 for(const s of [0,1,2,3])assert.ok(Object.values(F.CROPS).filter(c=>c.seasons.includes(s)).length>=2,'at least two crops every season');
 for(const c of Object.values(F.CROPS))assert.ok(!!c.give!==!!c.sell,'each crop either feeds the pantry or sells');
});
test('watered plots grow overnight; a missed day pauses growth and loses the care bonus',()=>{
 const w=world();w.farm.handle('farm-plant','0:carrot');w.farm.handle('farm-plant','1:carrot');
 assert.equal(w.s.coins,184);assert.equal(JSON.stringify(w.s.garden),'[1,1,0,0]');
 w.night();w.farm.handle('farm-water','0');w.night();// plot 1 was never watered on day 2
 assert.equal(w.s.farm.plots[0].d,2);assert.equal(w.s.farm.plots[1].d,1);assert.equal(JSON.stringify(w.s.garden),'[2,1,0,0]');
 w.farm.handle('farm-harvest','0');assert.equal(w.s.cooking.pantry.carrot,4,'3 carrots + perfect care bonus');assert.deepEqual([...w.tasks],['garden']);
 w.farm.handle('farm-water','1');w.night();w.farm.handle('farm-harvest','1');assert.equal(w.s.cooking.pantry.carrot,7,'no bonus after a missed day');
});
test('strawberries fruit again; out-of-season seeds are refused; empty plots cannot pay',()=>{
 const w=world();w.farm.handle('farm-plant','0:strawberry');for(let i=0;i<3;i++){w.night();w.farm.handle('farm-water','0')}
 w.farm.handle('farm-harvest','0');assert.equal(w.s.cooking.pantry.berry,5);assert.equal(w.s.farm.plots[0].c,'strawberry','it regrows');
 w.farm.handle('farm-plant','1:pumpkin');assert.equal(w.s.farm.plots[1].c,'','pumpkins are an autumn crop');
 const before=w.s.coins;w.farm.handle('farm-harvest','2');assert.equal(w.s.coins,before);
});
test('the garden is wired into the game, the town beds and the guide',()=>{
 assert.ok(game.includes("state.day++;if(state.day%7===1)state.season=(state.season+1)%4;farm?.nextDay();"));
 assert.ok(game.includes("if(action.startsWith('farm-'))return farm.handle(action,id);"));
 assert.ok(game.includes('res.farm=window.HearthFarm?window.HearthFarm.clean(raw.farm):raw.farm;'));
 assert.ok(read('pixel-art-v32.js').includes("if(garden&&garden.farm)return;// v4.3: crops are drawn by farm-v43.js"));
 assert.ok(read('guide-v40.js').includes("done:s=>(s.farm?.planted||0)>0||(s.quests?.garden||0)>0"));
});
test('v4.6: rare seeds come from your seed tin, grow, and the green-thumb wish adds a night',()=>{
 const w=world();w.farm.handle('farm-plant','0:moonmelon');assert.equal(w.s.garden[0],0,'no seed, no planting');assert.equal(w.s.coins,200);
 w.farm.addSeed('moonmelon',1);w.farm.addSeed('carrot',5);assert.deepEqual(JSON.parse(JSON.stringify(w.farm.state().seeds)),{moonmelon:1});
 w.farm.handle('farm-plant','0:moonmelon');assert.equal(w.s.coins,200,'rare seeds are not bought with coins here');assert.ok(!w.farm.state().seeds.moonmelon);
 w.farm.handle('farm-water','0');w.night();assert.equal(w.farm.growExtra(),1);
 for(let i=0;i<3;i++){w.farm.handle('farm-water','0');w.night()}
 const before=w.s.coins;w.farm.handle('farm-harvest','0');assert.ok(w.s.coins>=before+120,'moonmelons sell well');
});
