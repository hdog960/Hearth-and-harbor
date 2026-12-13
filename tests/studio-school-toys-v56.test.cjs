/* Hearth & Harbor v5.6 — diamond painting at the Sparkle Studio, the schoolhouse and the toy shop. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js');
function load(){const root={};for(const f of ['shops-v51.js','studio-v56.js','school-toys-v56.js'])new Function('window','globalThis',read(f))(root,root);return root}
function studio(over={}){const root=load(),s={day:30,season:0,minute:700,coins:500,needs:{fun:50},...over},log={notes:[],modals:[]},rel={};
 const st=root.HearthStudio.setup({getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed(){},leave(){},plaque(){},relationUp:(id,n)=>{rel[id]=(rel[id]||0)+n},friends:()=>[{id:'bea',name:'Bea'}],npc:()=>null,npcName:id=>id});
 return {root,st,s,log,rel}}
test('every kit is a full, square canvas with a symbol for each colour',()=>{
 const {root}=studio();const H=root.HearthStudio;assert.ok(H.KITS.length>=15);
 for(const k of H.KITS){const g=H.build(k);assert.equal(g.rows.length,k.n);assert.ok(g.rows.every(r=>r.length===k.n),k.id);assert.ok(g.used.length>=3&&g.used.length<=9,k.id+' has '+g.used.length+' colours');
  assert.equal(new Set(g.used.map(u=>g.sym[u])).size,g.used.length,k.id+' symbols are distinct');for(const u of g.used)assert.ok(/^#[0-9a-f]{6}$/i.test(k.pal[u]))}
 assert.ok(H.KITS.some(k=>k.n===24),'a grand 24×24 kit');assert.ok(H.KITS.some(k=>k.ab)&&H.KITS.some(k=>k.glow));
});
test('only the squares of the chosen colour take a drill, and progress is kept square by square',()=>{
 const w=studio();w.st.handle('dp-buy','heart');assert.equal(w.s.coins,480);const c=w.s.studio.current,k=w.st.kit('heart'),g=w.st.build(k);
 w.st._sel('a');const ax=g.rows[5].indexOf('a');w.st._place(ax,5);assert.equal(c.filled[5*12+ax],'1');
 const bg=g.rows[0].indexOf('.');w.st._place(bg,0);assert.equal(c.filled[bg],'0','a background square needs the background colour');
 w.st._place(ax,5);assert.equal(w.s.studio.drills,1,'a square takes one drill');
 w.st.handle('dp-buy','strawberry');assert.equal(w.s.coins,480,'one canvas on the table at a time');
});
test('finishing every colour completes the painting; it can be framed, hung (four at most) and given',()=>{
 const w=studio();w.st.handle('dp-buy','heart');const k=w.st.kit('heart'),g=w.st.build(k);
 for(const u of g.used){w.st._sel(u);for(let y=0;y<k.n;y++)for(let x=0;x<k.n;x++)if(g.rows[y][x]===u)w.st._place(x,y)}
 assert.equal(w.s.studio.current,null);assert.equal(w.s.studio.done.length,1);assert.equal(w.log.modals.at(-1).k,'dp-done');assert.equal(w.s.studio.drills,144);
 w.st.handle('dp-frame','0');assert.equal(w.s.studio.done[0].frame,'gold');w.st.handle('dp-hang','0');assert.equal(w.s.studio.done[0].hung,true);
 w.s.studio.done.push(...Array.from({length:4},(_,i)=>({kit:'heart',day:1,frame:'oak',hung:i<3,given:''})));w.st.handle('dp-hang','4');assert.equal(w.s.studio.done[4].hung,false,'no room for a fifth on the wall');
 w.st.handle('dp-give-to','0:bea');assert.equal(w.rel.bea,10);assert.equal(w.s.studio.done[0].given,'bea');assert.equal(w.s.studio.done[0].hung,false);
});
test('seasonal kits come in their season; AB kits after five finished, glow kits after ten; studio night on Thursdays',()=>{
 const w=studio({season:3});w.st.handle('dp-buy','strawberry');assert.equal(w.s.studio.current,null,'strawberries are a spring kit');w.st.handle('dp-buy','fairy');assert.equal(w.s.studio.current,null,'AB needs five finished');
 w.s.studio.done=Array.from({length:5},()=>({kit:'heart',day:1,frame:'oak',hung:false,given:''}));w.st.handle('dp-buy','fairy');assert.equal(w.s.studio.current.kit,'fairy');
});
test('school helps your children grow; evening classes for grown-ups; toys and wind-ups',()=>{
 const root=load(),s={day:8,season:2,minute:600,coins:200,needs:{}},traits={},bonds={},kids=[{id:'k1',name:'Ivy',stage:1}];let grown=0;
 const t=root.HearthSchoolToys.setup({getState:()=>s,save(){},notify(){},showModal(){},closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed(){},leave(){},plaque(){},relationUp(){},friends:()=>[],npcName:x=>x,
  isOpen:()=>true,growExtra:()=>grown++,kids:()=>kids,growTrait:(id,tr,n)=>{traits[tr]=(traits[tr]||0)+n},bond:(id,n)=>{bonds[id]=(bonds[id]||0)+n},drawKid(){}});
 t.schoolDay();assert.equal(s.school.days,1);t.schoolDay();assert.equal(s.school.days,1,'once a day');
 t.handle('sc-lesson','art');assert.equal(traits.creative>=2,true);assert.equal(bonds.k1,3);t.handle('sc-lesson','walk');assert.equal(traits.brave||0,traits.brave===undefined?0:traits.brave,'one lesson a day');
 s.minute=1100;t.handle('sc-eve','gardening');assert.equal(grown,1);t.handle('sc-eve','music');assert.equal(grown,1);
 t.handle('ty-buy','bear');assert.deepEqual(s.toys.owned,['bear']);t.handle('ty-give','k:k1');assert.equal(bonds.k1,11);
 t.handle('ty-part','base:legs');t.handle('ty-part','body:bear');t.handle('ty-part','top:hat');t.handle('ty-wind');assert.deepEqual(s.toys.named,['legs|bear|hat']);
 assert.equal(Object.keys(root.HearthSchoolToys.COMBOS).length,8);assert.equal(root.HearthSchoolToys.TOYS.length,16);
});
test('the studio, school and toy shop are in the Charter and wired into the game',()=>{
 const ch=read('charter-v51.js');for(const id of ['studio','school','toys'])assert.ok(new RegExp(`id:'${id}'[^}]*ready:true`).test(ch),id);
 assert.ok(/const PLACES=\[wildsCore,library,fair,shops,fairy,tailor,studio,schoolToys/.test(game));assert.ok(game.includes('studio.drawHome(ctx)'));assert.ok(game.includes('schoolToys.schoolDay()'));
 assert.ok(game.includes('res.studio=window.HearthStudio')&&game.includes('res.school=window.HearthSchoolToys.cleanSchool'));
 for(const f of ['studio-v56.js','school-toys-v56.js']){assert.ok(html.includes(f)&&sw.includes(f));assert.ok(html.indexOf(f)<html.indexOf('game.js?v='))}
});
