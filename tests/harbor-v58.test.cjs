/* Hearth & Harbor v5.8 — The Harbor: built through the Village Charter on the old landing by Mirror Lake,
 * with a fish market, a boat of your own, trips to the island, messages in bottles and a lighthouse. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js'),src=read('harbor-v58.js');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
function harbor(over={}){
 const root={};load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js']);
 const s={day:203,season:0,minute:600,coins:1000,name:'Poppy',needs:{fun:0,social:0,energy:0},...over};
 const log={notes:[],modals:[],memories:[],plaque:0,left:0},rel={},bonds={},ings=[],seeds=[];let partner=over.partner||'';let charter={st:'open'};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed:(k,n)=>{s.needs[k]=(s.needs[k]||0)+n},leave:()=>log.left++,plaque:()=>log.plaque++,relationUp:(id,n)=>{rel[id]=(rel[id]||0)+n},
  friends:()=>[{id:'rosie',name:'Rosie'},{id:'finn',name:'Finn'}],npc:id=>({id}),npcName:id=>id[0].toUpperCase()+id.slice(1),
  addSeed:(id,n)=>seeds.push([id,n]),addIngredient:(id,n)=>ings.push([id,n]),partner:()=>partner,name:()=>s.name,kids:()=>[{id:'k1',name:'Ivy',stage:1}],
  bond:(id,n)=>{bonds[id]=(bonds[id]||0)+n},memory:t=>log.memories.push(t),isBuilt:()=>charter.st==='open',charterRec:()=>charter};
 return {H:root.HearthHarbor,h:root.HearthHarbor.setup(api),s,log,rel,bonds,ings,seeds,root,setCharter:c=>{charter=c}};
}
const t=w=>w.s.harbor;
function boatReady(w){for(let i=0;i<3;i++){w.h.handle('hb-build');w.s.day++;w.h.tick()}w.h.handle('hb-name','Sweet Pea');w.h.handle('hb-sail','sun')}

test('the harbor is the Town era’s first dream, and it can only go on the old landing by the lake',()=>{
 const ch=read('charter-v51.js'),first=ch.match(/\{id:'(\w+)',era:3/);assert.equal(first[1],'harbor');
 assert.match(ch,/id:'harbor',era:3,shore:true,[^}]*host:'finn'[^}]*ready:true/);
 const root={};load(root,['town-space-v47.js','charter-v51.js']);const HT=root.HearthTown;
 assert.equal(HT.LANDING.id,'harbor-landing');assert.equal(HT.LANDING.shore,true);assert.ok(!HT.LOTS.some(l=>l.id==='harbor-landing'),'the landing is not one of the ordinary empty lots');
 const era2=root.HearthCharter.PLACES.filter(p=>p.era===2).map(p=>p.id),places={};for(const id of era2)places[id]={st:'open',lot:'x',openDay:1};
 const s={day:400,season:0,minute:600,coins:3000,name:'Poppy',needs:{},relations:{mabel:20,rosie:20,oliver:20,jun:20,bea:20,finn:20},charter:{places:{},lastOpen:0,lent:0,told:0}};
 const lotsFree=HT.LOTS.map(l=>l.id);era2.forEach((id,i)=>{places[id].lot='elsewhere-'+i});s.charter.places=places;
 const log={notes:[],modals:[]},api={getState:()=>s,save(){},notify:x=>log.notes.push(x),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed(){},npc:id=>({id,name:id[0].toUpperCase()+id.slice(1)}),relation:id=>s.relations[id]||0,relationUp(){},say(){},founder:()=>'Poppy',refresh(){},landing:()=>log.modals.push({k:'landing'})};
 const ch1=root.HearthCharter.setup(api);ch1.tick();assert.equal(ch1.rec('harbor').st,'dream','Finn dreams of the harbor next');
 ch1.handle('ch-dream-yes');for(const id of ['rosie','jun','bea'])ch1.handle('ch-back','',id);assert.equal(ch1.rec('harbor').st,'plot');
 assert.match(log.notes.join(' '),/old landing/,'you are told where to go');
 const free=lotsFree[0];ch1.handle('ch-lot',free);assert.match(log.modals.at(-1).h,/A harbor needs the water/);
 ch1.handle('ch-lot-yes',free);assert.equal(ch1.rec('harbor').st,'plot','an inland lot will not do');
 ch1.handle('ch-lot-yes','harbor-landing');assert.equal(ch1.rec('harbor').st,'building');assert.equal(ch1.rec('harbor').lot,'harbor-landing');
 assert.equal(ch1.objFor('harbor-landing').type,'site');assert.equal(ch1.objFor('harbor-landing').shore,true);
 assert.ok(ch1.objects().some(o=>o.lotId==='harbor-landing'),'the landing shows in the village');
});
test('saves keep the harbor on the water and everything else off it',()=>{
 const root={};load(root,['town-space-v47.js','charter-v51.js']);const C=root.HearthCharter,ids=root.HearthTown.LOTS.map(l=>l.id).concat('harbor-landing');
 const c=C.clean({places:{harbor:{st:'building',lot:ids[0],stage:1},theatre:{st:'open',lot:'harbor-landing'}}},ids);
 assert.equal(c.places.harbor.st,'plot');assert.equal(c.places.theatre.st,'plot');
 const ok=C.clean({places:{harbor:{st:'open',lot:'harbor-landing',openDay:9}}},ids);assert.equal(ok.places.harbor.st,'open');
});
test('the quay and the pier are dry land once the harbor opens; the lighthouse point is land already',()=>{
 const root={};load(root,['town-space-v47.js']);const HT=root.HearthTown,q=HT.HARBOR.walks[0],p=HT.HARBOR.walks[1];
 const mid=w=>[(w.x0+w.x1)/2,(w.y0+w.y1)/2];
 assert.equal(HT.onHarbor(...mid(q)),false);HT.setHarbor(true);assert.equal(HT.onHarbor(...mid(q)),true);assert.equal(HT.onHarbor(...mid(p)),true);
 HT.setHarbor(false);assert.equal(HT.onHarbor(...mid(p)),false);
 assert.ok(game.includes('function syncHarbor()')&&game.includes("HT.setHarbor?.(charter.isOpen('harbor'))"));
});
test('save data is cleaned: nonsense in, a tidy harbor out',()=>{
 const {H}=harbor(),c=H.clean({boat:{built:9,name:'Evil<script>',sail:'neon',paid:'yes',due:-4},treasures:['shell','shell','nope',5],letters:99,sent:{msg:'nope',day:3},keepsakes:['compass','x'],views:['0','7']});
 assert.equal(c.boat.built,3);assert.equal(c.boat.name,'');assert.equal(c.boat.sail,'cream');assert.equal(c.boat.paid,false);
 assert.deepEqual(c.treasures,['shell']);assert.equal(c.letters,H.LETTERS.length);assert.equal(c.sent,null);assert.deepEqual(c.keepsakes,['compass']);assert.deepEqual(c.views,['0']);
 const fresh=H.clean(null);assert.equal(fresh.boat.built,0);assert.deepEqual(fresh.treasures,[]);assert.equal(fresh.letters,0);
 assert.ok(game.includes('res.harbor=window.HearthHarbor?window.HearthHarbor.clean(raw.harbor):raw.harbor'));
});
test('Moss’s fish market: the morning catch and chowder fixings, mornings only, once each a day',()=>{
 const w=harbor({minute:420});w.h.handle('hb-buy','catch');assert.deepEqual(w.ings,[['fish',2]]);assert.equal(w.s.coins,988);
 w.h.handle('hb-buy','catch');assert.equal(w.s.coins,988,'one catch a morning');w.h.handle('hb-buy','chowder');assert.deepEqual(w.ings.map(x=>x[0]),['fish','fish','potato','onion','milk']);
 w.s.day++;w.s.minute=800;w.h.handle('hb-buy','catch');assert.equal(w.ings.length,5,'sold out after noon');
 w.s.minute=420;w.h.handle('hb-buy','catch');assert.equal(w.ings.length,6,'a new morning, a new catch');
});
test('build a boat in three stages over three days, then name her and pick her sail',()=>{
 const w=harbor();w.h.handle('hb-build');assert.equal(w.s.coins,910);assert.equal(t(w).boat.paid,true);w.h.handle('hb-build');assert.equal(w.s.coins,910,'no double charge');
 w.h.tick();assert.equal(t(w).boat.built,0,'not on the same day');w.s.day++;w.h.tick();assert.equal(t(w).boat.built,1);
 for(let i=0;i<2;i++){w.h.handle('hb-build');w.s.day++;w.h.tick()}assert.equal(t(w).boat.built,3);assert.equal(w.s.coins,1000-90-120-150);
 assert.equal(w.h.ownBoat(),null,'she needs a name first');w.h.handle('hb-sail','rose');assert.equal(t(w).boat.name,'','pick a name before a sail');
 w.h.handle('hb-name','Not A Name');w.h.handle('hb-sail','rose');assert.equal(t(w).boat.name,'');
 w.h.handle('hb-name','Little Wren');w.h.handle('hb-sail','rose');assert.equal(t(w).boat.name,'Little Wren');assert.equal(t(w).boat.sail,'rose');assert.ok(w.h.ownBoat());
 w.h.handle('hb-sail','mint');assert.equal(t(w).boat.sail,'mint','a new sail colour any time');w.h.handle('hb-name','Sweet Pea');assert.equal(t(w).boat.name,'Little Wren','the name stays');
 assert.match(w.log.memories.join(),/launched the Little Wren/);
 const night=harbor({minute:1300});night.h.handle('hb-build');assert.equal(night.s.coins,1000,'Captain Moss works in the daytime');
});
test('one trip on the water a day: the ferry to the island, and a new shore treasure each time',()=>{
 const w=harbor();w.h.handle('hb-island');assert.equal(w.s.coins,990,'the ferry costs 10 before you have a boat');assert.equal(t(w).treasures.length,1);
 w.h.handle('hb-island');assert.equal(t(w).treasures.length,1,'one trip a day');
 for(let i=1;i<12;i++){w.s.day++;w.h.handle('hb-island')}assert.equal(t(w).treasures.length,12);assert.equal(new Set(t(w).treasures).size,12);
 assert.equal(w.s.coins,990-110+120,'every treasure found: 120 coins and the sea chest');
 w.s.day++;w.h.handle('hb-island');assert.equal(w.s.coins,1000-120+120-10+8,'after that, a coin in the sand');
 const dark=harbor({minute:1300});dark.h.handle('hb-island');assert.equal(dark.s.harbor.treasures.length,0,'nobody goes out after dark');
});
test('your own boat: a sunset sail with someone special, and crayfish pots set one day, hauled the next',()=>{
 const w=harbor({partner:'oliver'});boatReady(w);w.s.minute=1100;
 w.h.handle('hb-sail-with','npc:oliver');assert.equal(w.rel.oliver,8);assert.equal(t(w).sails,1);w.h.handle('hb-sail-with','alone');assert.equal(t(w).sails,1,'one trip a day');
 w.s.day++;w.h.handle('hb-sail-with','kid:k1');assert.equal(w.bonds.k1,8);w.s.day++;w.h.handle('hb-sail-with','npc:stranger');assert.equal(t(w).sails,2,'only people you know');
 w.s.minute=600;w.h.handle('hb-sail-with','alone');assert.equal(t(w).sails,2,'sunset sails are from 5pm');
 w.h.handle('hb-pots');assert.equal(t(w).pots,w.s.day);const c0=w.s.coins;w.s.day++;w.h.handle('hb-pots');assert.equal(t(w).pots,0);assert.equal(t(w).hauls,1);assert.ok(w.s.coins>=c0+15);assert.deepEqual(w.ings.at(-1),['fish',2]);
 w.s.day++;w.h.handle('hb-island');assert.equal(w.s.coins>=c0+15,true,'no ferry fare with your own boat');
});
test('messages in bottles: twelve letters from Nell every few days, then she sails in herself',()=>{
 const w=harbor();assert.equal(w.h.bottleReady(),true);w.h.handle('hb-bottle');assert.equal(t(w).letters,1);assert.match(w.log.modals.at(-1).h,/Letter 1 of 12/);
 assert.equal(w.h.bottleReady(),false);w.s.day+=2;assert.equal(w.h.bottleReady(),false);w.s.day++;assert.equal(w.h.bottleReady(),true);
 for(let i=1;i<12;i++){w.h.handle('hb-bottle');w.s.day+=3}assert.equal(t(w).letters,12);assert.match(w.log.modals.at(-1).h,/hb-nell/);
 const c=w.s.coins;w.h.handle('hb-nell');assert.equal(t(w).nell,true);assert.deepEqual(t(w).keepsakes,['compass']);assert.equal(w.s.coins,c+50);w.h.handle('hb-nell');assert.equal(w.s.coins,c+50);
 w.h.handle('hb-bottle');assert.equal(t(w).notes,1,'after Nell, other bottles still wash up');
 const lines=w.H.LETTERS.join(' ');assert.match(lines,/Arlo/);assert.match(lines,/yellow/i);
});
test('send a bottle of your own, and a reply washes up three days later',()=>{
 const w=harbor();w.h.handle('hb-send-msg','nope');assert.equal(t(w).sent,null);w.h.handle('hb-send-msg','recipe');assert.deepEqual(t(w).sent,{msg:'recipe',day:203});
 w.h.handle('hb-send-msg','wish');assert.equal(t(w).sent.msg,'recipe','one bottle out at a time');w.h.handle('hb-bottle');w.s.day+=3;
 const c=w.s.coins;w.h.handle('hb-bottle');assert.equal(t(w).replies,1);assert.equal(t(w).sent,null);assert.equal(w.s.coins,c+15);assert.match(w.log.modals.at(-1).h,/A reply!/);
});
test('the lighthouse once a day, a view for each season; the lantern float on a summer night; the tall ship on Sundays',()=>{
 const w=harbor();w.h.handle('hb-climb');w.h.handle('hb-climb');assert.deepEqual(t(w).views,['0']);w.s.day++;w.s.season=2;w.h.handle('hb-climb');assert.deepEqual(t(w).views,['0','2']);
 w.h.handle('hb-lantern');assert.equal(t(w).lanterns,0,'not in autumn');w.s.season=1;w.s.minute=1200;w.h.handle('hb-lantern');assert.equal(t(w).lanterns,1);w.h.handle('hb-lantern');assert.equal(t(w).lanterns,1,'once a year');
 assert.equal(w.rel.rosie,1);
 const sun=harbor({day:210,minute:600});sun.h.handle('hb-ship-buy','bottle');assert.deepEqual(sun.s.harbor.keepsakes,['bottle']);sun.h.handle('hb-ship-buy','bottle');assert.equal(sun.s.coins,920);
 sun.h.handle('hb-ship-buy','seeds');assert.equal(sun.seeds.length,1);assert.equal(sun.seeds[0][1],3);
 const mon=harbor({day:211,minute:600});mon.h.handle('hb-ship-buy','spice');assert.equal(mon.s.coins,1000,'no ship on a Monday');
});
test('the quay scene: every spot you can tap has a place to stand, and the doorway lands on open ground',()=>{
 const w=harbor({day:210});const S=w.h.S();assert.ok(w.h.walkable('shop-harbor',S.spawn.x,S.spawn.y),'you arrive on the quay');
 let hits=0;const kinds=new Set();
 for(let x=0;x<=960;x+=8)for(let y=0;y<=900;y+=8){const s=w.h.hit('shop-harbor',x,y);if(!s)continue;hits++;kinds.add(s.kind);const a=w.h.approach('shop-harbor',s);
  assert.ok(w.h.walkable('shop-harbor',a.x,a.y),`${s.kind} at ${x},${y} sends you to ${a.x},${a.y}, which is not walkable`)}
 assert.deepEqual([...kinds].sort(),['boat','bottle','exit','fish','light','log','ship','water']);
 w.h.act('shop-harbor',{kind:'exit'});assert.equal(w.log.left,1);
 for(const k of ['fish','log','boat','water','light','ship'])w.h.act('shop-harbor',{kind:k});
 assert.deepEqual(w.log.modals.map(m=>m.k),['hb-market','hb-log','hb-boat','hb-trips','hb-ship']);
 assert.equal(w.h.has('shop-harbor'),true);assert.equal(w.h.has('shop-theatre'),false);assert.equal(w.h.exitTown,true);
});
test('every harbor button reaches its handler, and the village shows a lighthouse once the harbor is built',()=>{
 const w=harbor();const acts=new Set([...src.matchAll(/["'](hb-[a-z-]+)["']/g)].map(m=>m[1]).filter(a=>!['hb-who','hb-name','hb-boat','hb-trips','hb-market','hb-ship','hb-log','hb-bottle','hb-nell','hb-send'].includes(a)||src.includes(`data-act="${a}"`)));assert.ok(acts.size>=15);
 const handled=new Set([...src.matchAll(/action==='(hb-[a-z-]+)'/g)].map(m=>m[1]));for(const a of acts)assert.ok(handled.has(a),a+' is handled');
 assert.ok(game.includes("if(action.startsWith('hb-'))return harbor.handle(action,id);"));
 assert.deepEqual(w.h.townObjects().map(o=>o.type),['lighthouse','glow','glow','glow','glow']);w.setCharter({st:'building',stage:2});assert.deepEqual(w.h.townObjects(),[]);
 w.h.handle('hb-plaque');assert.equal(w.log.plaque,1);
});
test('the drawings run in every state without errors',()=>{
 const w=harbor({day:210,minute:1200});const P=new Proxy({},{get:()=>'#123456'});w.root.HearthPixel=new Proxy({ready:true,P},{get:(o,k)=>k in o?o[k]:()=>{}});
 const g=new Proxy({},{get:(o,k)=>k in o?o[k]:()=>({addColorStop(){}}),set:(o,k,v)=>{o[k]=v;return true}});
 for(const stage of [0,1,2,3])for(const choosing of [true,false])w.H.drawLanding(g,{x:2095,y:2010,type:stage===3?'shop':stage?'site':'lot',stage,placeId:stage?'harbor':'',shore:true},1.5,{R:()=>{},P,choosing,sign:'harbor'});
 w.H.drawLighthouse(g,2335,1815,2,{P});
 for(const over of [{},{boat:{built:3,name:'Sweet Pea',sail:'sun'},nell:true}]){w.s.harbor=w.H.clean(over);for(const m of [420,1200]){w.s.minute=m;w.h.drawGround(g,'shop-harbor',3);w.h.drawLayer(g,'shop-harbor',3,false,500);w.h.drawLayer(g,'shop-harbor',3,true,500);w.h.lamps?.('shop-harbor')}}
});
test('wired into the game, the save, the page and the Home Screen cache, with no version numbers in what players read',()=>{
 assert.ok(html.includes('<script defer src="harbor-v58.js?v=5.8.1"></script>'));assert.ok(html.indexOf('places-v57.js')<html.indexOf('harbor-v58.js')&&html.indexOf('harbor-v58.js')<html.indexOf('game.js?v='));
 assert.ok(sw.includes("'./harbor-v58.js'"));assert.match(sw,/const CACHE='hearth-harbor-v581-harbor-signs'/);assert.ok(sw.includes("V580_CACHE='hearth-harbor-v580-the-harbor'"));assert.ok(sw.includes("V570_CACHE='hearth-harbor-v570-the-town'"));
 assert.ok(/const PLACES=\[[^\]]*town57,harbor\]/.test(game));assert.ok(game.includes('charter.tick();growth.tick();harbor.tick();'));
 const shown=[...src.matchAll(/`([^`]*)`|'([^'\n]{12,})'/g)].map(m=>m[1]||m[2]).join(' ');assert.doesNotMatch(shown,/v\d+\.\d/);
});

test('every harbor sign fits its words in the pixel typeface (v5.8.1)',()=>{
 globalThis.CanvasRenderingContext2D=globalThis.CanvasRenderingContext2D||function(){};
 Object.assign(CanvasRenderingContext2D.prototype,{fillText(){},strokeText(){},measureText(t){return {width:String(t).length*5}}});
 const root={};load(root,['pixel-font-v33.js','town-space-v47.js','shops-v51.js','harbor-v58.js']);
 const rects=[];const g={fillStyle:'',font:'',textAlign:'left',textBaseline:'alphabetic',save(){this._s={...this}},restore(){Object.assign(this,{fillStyle:this._s.fillStyle,font:this._s.font,textAlign:this._s.textAlign,textBaseline:this._s.textBaseline})},
  fillRect(x,y,w,h){rects.push({x,y,w,h,c:this.fillStyle})}};
 root.HearthPixelFont.install(g,3);
 const signs=[['HARBOR LOG',469,429],['BOATYARD',756,516],['FRESH FISH',252,552],['SOLD OUT',252,552],['CLOSED',252,552],['HARBOR',100,50],[['YOUR','MOORING'],420,400],
  ...root.HearthHarbor.BOAT_NAMES.map(n=>[[`THE ${n.toUpperCase()}`,'WAS BUILT HERE'],756,606])];
 for(const [words,cx,top] of signs){rects.length=0;const box=root.HearthHarbor.plaque(g,words,cx,top,{edge:'E',bg:'B',fg:'F'});
  const bg=rects.find(r=>r.c==='B'),ink=rects.filter(r=>r.c==='F');assert.ok(ink.length>20,'the words are drawn: '+words);
  for(const r of ink)assert.ok(r.x>=bg.x&&r.x+r.w<=bg.x+bg.w&&r.y>=bg.y&&r.y+r.h<=bg.y+bg.h,`"${words}" stays inside its plaque`);
  for(const r of rects)assert.equal(r.x%3,0,'plaques sit on whole art pixels');
  assert.ok(box.right-box.left<=240,'no plaque is wider than the boatyard board: '+words)}
 assert.doesNotMatch(src,/fillText\('(HARBOR LOG|BOATYARD|HARBOR)'/,'the old hand-placed sign text is gone');
});
