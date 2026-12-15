/* Hearth & Harbor v5.7 — the Town era: theatre, market hall, ice cream, bathhouse, observatory, gazebo, carousel. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js');
function world(over={}){const root={};for(const f of ['shops-v51.js','places-v57.js'])new Function('window','globalThis',read(f))(root,root);
 const s={day:201,season:0,minute:1100,coins:500,name:'Poppy',needs:{fun:0,social:0,energy:0,hunger:0},...over},rel={},bonds={},seeds=[],ings=[];let partner=over.partner||'';
 const api={getState:()=>s,save(){},notify(){},showModal(){},closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed:(k,n)=>{s.needs[k]+=n},leave(){},plaque(){},relationUp:(id,n)=>{rel[id]=(rel[id]||0)+n},
  friends:()=>[{id:'rosie',name:'Rosie'}],npc:()=>null,npcName:id=>id,addSeed:(id,n)=>seeds.push([id,n]),addIngredient:(id,n)=>ings.push(id),partner:()=>partner,name:()=>s.name,
  kids:()=>[{id:'k1',name:'Ivy',stage:1}],bond:(id,n)=>{bonds[id]=(bonds[id]||0)+n},bonusFabric:()=>'a fabric',bonusToy:()=>'a toy'};
 return {T:root.HearthTown57,t:root.HearthTown57.setup(api),s,rel,bonds,seeds,ings,setPartner:p=>{partner=p}}}
test('seven places, each with a room in the Charter, and their own village front',()=>{
 const w=world();assert.deepEqual(Object.keys(w.T.PLACES),['theatre','market','icecream','bathhouse','observatory','gazebo','carousel']);
 const ch=read('charter-v51.js');for(const k of Object.keys(w.T.PLACES))assert.ok(new RegExp(`id:'${k}',era:3[^}]*ready:true`).test(ch),k);
 for(const k of ['tailor','studio','school','toys',...Object.keys(w.T.PLACES)])assert.ok(new RegExp(`if\\(id==='${k}'\\)`).test(read('places-v57.js')),k+' has a front');
});
test('the theatre: a show each evening, three good rehearsals, then opening night on a Friday',()=>{
 const w=world({day:201});w.t.handle('pl-watch');assert.equal(w.s.town57.watchDay,201);assert.equal(w.s.town57.seen.filter(x=>x.startsWith('play:')).length,1);
 const p=w.T.PLAYS.find(x=>x.s===0&&x.id===w.T.PLAYS.filter(y=>y.s===0)[Math.floor(200/7)%2].id);
 for(let d=0;d<3;d++){w.s.day=201+d;w.t.handle('pl-rehearse');for(let i=0;i<3;i++)w.t.handle('pl-line','0')}assert.equal(w.s.town57.rehearse[p.id],3);
 w.s.day=208;while(w.s.day%7!==5)w.s.day++;w.s.minute=1100;const before=w.s.day;w.t.handle('pl-perform');assert.ok(w.s.town57.performed.length===1||Math.floor((before-1)/7)%2!==Math.floor(200/7)%2,'performs the play it rehearsed (when still on)');
});
test('market day on Saturday mornings, Rosie’s grocery the rest of the week',()=>{
 const w=world({day:202,minute:600});w.t.handle('pl-buy','seeds');assert.equal(w.seeds.length,1);w.t.handle('pl-buy','seeds');assert.equal(w.seeds.length,1,'one each per market');
 w.s.day=203;w.t.handle('pl-buy','fabric');assert.equal(w.s.coins,460,'no travelling sellers on a Sunday');w.t.handle('pl-buy','pantry');assert.ok(w.ings.includes('flour'));
});
test('sundaes: two scoops of what’s in season and a topping; named ones go in the book',()=>{
 const w=world();w.t.handle('pl-flavour','straw');w.t.handle('pl-flavour','vanilla');w.t.handle('pl-flavour','choc');w.t.handle('pl-top','sprinkles');w.t.handle('pl-eat');
 assert.deepEqual(w.s.town57.sundaes,['straw|vanilla|sprinkles']);assert.equal(w.s.coins,492);w.t.handle('pl-flavour','mango');assert.equal(w.s.town57.sundaes.length,1);
 const w2=world({season:3});w2.t.handle('pl-flavour','straw');w2.t.handle('pl-flavour','vanilla');w2.t.handle('pl-top','cherry');w2.t.handle('pl-eat');assert.equal(w2.s.town57.scoopDay,0,'no strawberry in winter, so only one scoop picked');
});
test('a daily soak with neighbours and the children; carousel rides unlock new animals',()=>{
 const w=world();w.t.act('shop-bathhouse',{kind:'main'});assert.equal(w.s.town57.soaks,1);assert.equal(Object.keys(w.rel).length>=1,true);assert.equal(w.bonds.k1,5);w.t.act('shop-bathhouse',{kind:'main'});assert.equal(w.s.town57.soaks,1);
 w.t.handle('pl-ride','dragon');assert.deepEqual(w.s.town57.rides,['dragon'],'chosen from the list (the list itself only offers unlocked ones)');w.t.handle('pl-ride','horse');assert.equal(w.s.town57.rides.length,1,'one ride a day');
});
test('the observatory: trace tonight’s constellation in order for the star journal',()=>{
 const w=world({minute:1200});w.t.act('shop-observatory',{kind:'main'});const c=w.T.SKY.filter(x=>x.s===0)[201%3];
 w.t.handle('pl-star','1');assert.equal(w.s.town57.stars.length,0,'must start from the brightest');for(let i=0;i<c.stars.length;i++)w.t.handle('pl-star',String(i));
});
test('the gazebo: marry your partner, sit together, and celebrate each anniversary',()=>{
 const w=world({partner:'oliver'});w.t.handle('pl-marry');assert.equal(w.s.town57.married,201);assert.equal(w.s.town57.spouse,'oliver');assert.ok(w.rel.oliver>=15);
 w.t.handle('pl-sit');assert.equal(w.s.town57.gazeboDay,201);w.s.day=230;w.t.handle('pl-anniv');assert.equal(w.s.town57.anniv,1);w.t.handle('pl-anniv');assert.equal(w.s.town57.anniv,1);
 w.setPartner('');assert.equal(w.t.married(),0,'a new generation’s partner starts their own story');
});
test('the Town era is wired into the game, the save and the cache',()=>{
 assert.ok(/const PLACES=\[wildsCore,library,fair,shops,fairy,tailor,studio,schoolToys,town57,harbor[,\]]/.test(game));assert.ok(game.includes('res.town57=window.HearthTown57'));
 assert.ok(html.includes('places-v57.js')&&sw.includes('places-v57.js'));assert.ok(html.indexOf('places-v57.js')<html.indexOf('game.js?v='));
 assert.ok(read('charter-v51.js').includes('if(root.HearthTown57){root.HearthTown57.front(id,R,P,tick);return}'));
});
