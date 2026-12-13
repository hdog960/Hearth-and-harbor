/* Hearth & Harbor v5.5 — family: children who grow up, generations who carry on; and the tailor. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js');
function world(over={}){const root={document:{getElementById:()=>root.input}};new Function('window','globalThis',read('family-v55.js'))(root,root);
 const s={day:20,season:2,minute:600,name:'Poppy',skin:0xf5dbb3,hair:0x453536,outfit:0xf18bb0,hairStyle:1,romance:{},relations:{},...over},log={notes:[],modals:[]};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},changeNeed(){},npc:id=>({id,name:id[0].toUpperCase()+id.slice(1),skin:'#c88d63',hair:'#393546'}),tick:()=>0,founded:()=>['Crumb & Kettle Bakery']};
 const f=root.HearthFamily.setup(api);return {root,f,s,log,days:n=>{for(let i=0;i<n;i++){s.day++;f.tick()}},name:v=>{root.input={value:v}}}}
test('Poppy starts as a young adult; the life stages run baby, child, teen, young adult, adult, elder',()=>{
 const w=world({day:1}),p=w.f.me();assert.equal(p.name,'Poppy');assert.equal(w.f.STAGES[w.f.stageOf(p)],'Young adult');
 assert.equal(w.f.STAGES[w.f.stageOf(p,85)],'Adult','an adult from Year 4');assert.equal(w.f.STAGES[w.f.stageOf(p,253)],'Elder','an elder from Year 10');
 assert.equal(p.look.hair,'#453536','the save’s number colours are read properly');
});
test('a partner can talk about a family; a season later the baby arrives and you choose boy or girl and the name',()=>{
 const w=world({romance:{oliver:{stage:'partner'}}});assert.deepEqual(w.f.talkOption('oliver'),['fam-talk','👶 Talk about a family']);assert.equal(w.f.talkOption('rosie'),null);
 w.f.handle('fam-yes');assert.equal(w.f.talkOption('oliver'),null,'one at a time');w.days(6);assert.equal(w.f.living().length,1);w.days(1);assert.equal(w.log.modals.at(-1).k,'fam-born');
 w.f.handle('fam-sex','boy');w.name('');w.f.handle('fam-name');assert.equal(w.f.living().length,1,'a name is needed');
 w.name('Rowan');w.f.handle('fam-name');const k=w.f.children()[0];assert.equal(k.name,'Rowan');assert.equal(k.sex,'boy');assert.deepEqual(k.parents,['poppy','oliver']);assert.equal(k.gen,2);
});
test('without a partner, Jun can help you welcome a child from the first autumn',()=>{
 const w=world({day:10});assert.equal(w.f.talkOption('jun'),null);w.s.day=15;assert.deepEqual(w.f.talkOption('jun'),['fam-adopt','🏡 Ask about welcoming a child']);
 w.f.handle('fam-adopt-yes');w.days(7);w.name('Hazel');w.f.handle('fam-name');assert.equal(w.f.children()[0].adopted,true);
});
test('looking after a child builds your bond and who they become; once a day each',()=>{
 const w=world({romance:{oliver:{stage:'partner'}}});w.f.handle('fam-yes');w.days(7);w.name('Ivy');w.f.handle('fam-name');const k=w.f.children()[0];
 w.f.handle('fam-care',k.id+':feed');w.f.handle('fam-care',k.id+':feed');assert.equal(k.bond,14);assert.equal(k.traits.kind,1);
 w.f.handle('fam-care',k.id+':story');assert.equal(k.traits.curious,0,'babies don’t do story time yet');
 w.days(7);w.f.handle('fam-care',k.id+':story');assert.equal(k.traits.curious,1);
});
test('a grown child can be played; each keeps their own look and sweetheart; family isn’t courted',()=>{
 const w=world({romance:{oliver:{stage:'partner'}}});w.f.handle('fam-yes');w.days(7);w.name('Juniper');w.f.handle('fam-name');const k=w.f.children()[0];
 w.f.handle('fam-switch',k.id);assert.equal(w.s.name,'Poppy','not until they’re grown');w.days(91);assert.equal(w.f.STAGES[w.f.stageOf(k)],'Young adult');
 w.f.handle('fam-switch',k.id);assert.equal(w.s.name,'Juniper');assert.equal(typeof w.s.hair,'number','colours go back into the save as numbers');assert.deepEqual(w.s.romance,{});
 assert.equal(w.f.taken('oliver'),true,'a parent’s partner is family');assert.equal(w.f.member('poppy').romance.oliver.stage,'partner');
 w.f.handle('fam-switch','poppy');assert.equal(w.s.name,'Poppy');assert.equal(w.s.romance.oliver.stage,'partner');
});
test('an elder says goodbye only once someone is grown to carry on; the Memorial Garden keeps them',()=>{
 const w=world({day:360});w.days(10);assert.equal(w.f.departed().length,0,'no heir yet, so Poppy stays');
 const w2=world({romance:{oliver:{stage:'partner'}}});w2.f.handle('fam-yes');w2.days(7);w2.name('Juniper');w2.f.handle('fam-name');w2.days(340);
 assert.equal(w2.f.departed().map(m=>m.name).join(),'Poppy');assert.equal(w2.s.name,'Juniper','play carries on with the heir');assert.equal(w2.log.modals.some(m=>m.k==='fam-farewell'),true);
 w2.f.handle('fam-flowers','poppy');assert.equal(w2.f.member('poppy').flowers,w2.s.day);
});
test('the tailor: seasonal fabrics, dressing anyone, and a daily sewing gift',()=>{
 const root={};new Function('window','globalThis',read('shops-v51.js'))(root,root);new Function('window','globalThis',read('tailor-v55.js'))(root,root);
 const s={day:3,season:1,minute:600,coins:100,needs:{}},dressed=[],rel={};const T=root.HearthTailor;
 const t=T.setup({getState:()=>s,save(){},notify(){},showModal(){},closeModal(){},updateUI(){},coins:n=>{s.coins+=n},changeNeed(){},leave(){},plaque(){},people:()=>[{id:'me',name:'Poppy',child:false,kind:'dress',outfit:'#f18bb0'},{id:'kid1',name:'Ivy',child:true,kind:'dress',outfit:'#8cb2e5'}],dress:(id,l)=>dressed.push([id,l]),relationUp:(id,n)=>{rel[id]=n},friends:()=>[{id:'rosie',name:'Rosie'}]});
 t.handle('tl-buy','blossom');assert.equal(s.tailor.fabrics.length,0,'spring fabric not on the summer shelf');t.handle('tl-buy','coral');assert.deepEqual(s.tailor.fabrics,['coral']);assert.equal(s.coins,84);
 t.handle('tl-who','kid1');t.handle('tl-cut','sweater');t.handle('tl-col','#f39a86');t.handle('tl-apply');assert.equal(dressed[0][0],'kid1');assert.equal(dressed[0][1].kind,'dress','children wear dresses or overalls');
 t.handle('tl-make','scarf');for(let i=0;i<5;i++)t.handle('tl-stitch');t.handle('tl-give','rosie:3');assert.ok(rel.rosie>=5);assert.equal(s.tailor.sewDay,3);
 assert.equal(T.FABRICS.length,16);
});
test('family and the tailor are wired into the game, the save and the cache',()=>{
 assert.ok(game.includes('res.family=window.HearthFamily')&&game.includes('res.tailor=window.HearthTailor'));assert.ok(game.includes('family.tick();'));
 assert.ok(game.includes("kind:state.kind||'dress'"));assert.ok(game.includes("if(scene==='home'){const fid=family.homeHit(wx,wy)"));assert.ok(game.includes("put('memorial',2215,1760"));
 assert.ok(game.includes('family.taken(n.id)'));assert.ok(/const PLACES=\[wildsCore,library,fair,shops,fairy,tailor/.test(game));
 for(const f of ['family-v55.js','tailor-v55.js']){assert.ok(html.includes(f)&&sw.includes(f));assert.ok(html.indexOf(f)<html.indexOf('game.js?v='))}
 const ch=read('charter-v51.js');assert.ok(/id:'tailor'[^}]*ready:true/.test(ch));
});
