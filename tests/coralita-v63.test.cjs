/* Hearth & Harbor v6.3 — Coralita: the third Skyport city, an island town built to Meridian's depth from the start.
 * Hunter's rule for the cities: no useless people running around. Every person on the island is a real resident you
 * can talk to, give gifts to, hear the stories of and ask to move to Maplewood. Nobody is only scenery. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),sw=read('sw.js'),game=read('game.js'),src=read('coralita-v63.js');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const CITY='city-coralita',DIVE='city-coralita-dive',CONE='city-coralita-cone',LAMP='city-coralita-lighthouse',INN='city-coralita-inn',ROOMS=[DIVE,CONE,LAMP,INN],ALL=[CITY,...ROOMS];
const IDS=['maud','kai','lulu','oscar','pearl','remy','june'];
const ctx=()=>new Proxy({calls:0},{get:(t,k)=>k in t?t[k]:(...a)=>{t.calls++;return {addColorStop(){},width:40}},set:(t,k,v)=>{t[k]=v;return true}});
function pixel(drawn){return {ready:true,P:new Proxy({},{get:(t,k)=>typeof k==='string'?'#556677':undefined}),drawCharacter(g,o){drawn&&drawn.push(o?.name)},drawProp(){},drawFurniture:()=>false}}
function city(over={}){
 const root={},drawn=[];load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js','meridian-v60.js','coralita-v63.js','skyport-v59.js']);root.HearthPixel=pixel(drawn);
 const s={day:120,season:0,minute:600,coins:5000,name:'Poppy',needs:{},...over};
 const log={notes:[],modals:[],scenes:[]},pantry={milk:9,bread:9,apple:9,honey:9};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed(){},go:sc=>log.scenes.push(sc),leave(){},refresh(){},rebuild(){},founder:()=>s.name,playMs:()=>0,friends:()=>[{id:'rosie',name:'Rosie'}],relationUp(){},npcName:x=>x,
  pantry:id=>pantry[id]||0,takeIngredient:id=>{pantry[id]--},addIngredient:(id,n)=>{pantry[id]=(pantry[id]||0)+n},lotFree:()=>true,backing:()=>'',back(){}};
 const k=root.HearthSkyport.setup(api);Object.assign(k.state(),{st:'open',openDay:100,founder:'Poppy',stamps:['sunspire','meridian','coralita'],visits:3,mer:{...root.HearthMeridian.clean({visits:3})}},over.sky||{});
 return {H:root.HearthSkyport,CO:root.HearthCoralita,k,c:k.coralita(),s,log,pantry,drawn};
}
const plainDay=(w,season,kind)=>{w.s.season=season;for(let d=1;d<300;d++){w.s.day=d;if(!w.c.fest()&&w.c.weather()===kind)return d}throw new Error('no '+kind+' day')};

test('v6.3 is wired in: the island loads before the Skyport, the cache is new, and keepsakes say where they came from',()=>{
 assert.match(html,/<script defer src="meridian-v60\.js\?v=6\.3\.\d+"><\/script><script defer src="coralita-v63\.js\?v=6\.3\.\d+"><\/script>(?:<script defer src="bramblefield-v64\.js\?v=6\.4\.\d+"><\/script>)?<script defer src="skyport-v59\.js\?v=6\.[34]\.\d+"><\/script>/);
 assert.match(sw,/const CACHE='hearth-harbor-v6(?:3[0-9]-coralita|4[0-9]-bramblefield)[a-z-]*'/);assert.ok(sw.includes("'./coralita-v63.js'"));assert.ok(sw.includes("V622_CACHE='hearth-harbor-v622-meridian-one-man-show'"));
 assert.ok(game.includes("startsWith('sp-co-')?'Coralita'"),'a Coralita keepsake says it came from Coralita');assert.ok(game.includes("'🏝️'"));
 const w=city();assert.equal(w.H.CORALITA,w.CO);assert.deepEqual(w.H.CITY_MODS.map(m=>m.ID),['meridian','coralita','bramblefield'].slice(0,w.H.CITY_MODS.length));
 for(const id of IDS)assert.equal(w.H.PEOPLE[id].city,'coralita');
});

test('seven residents, every one a real friend: a role, lines, a favourite gift, three stories, an invitation and a house',()=>{
 const w=city();assert.deepEqual(Object.keys(w.CO.PEOPLE),IDS);
 for(const id of IDS){const p=w.CO.PEOPLE[id];
  assert.ok(p.name&&p.first&&p.role&&p.icon,id);assert.ok(p.lines.length>=5,id+' has things to say');assert.equal(p.chapters.length,3,id+' has three stories');
  assert.ok(p.invite&&p.house&&p.likes&&p.likeName,id);assert.ok(Array.isArray(p.extra)&&p.extra[0].startsWith('sp-co-'),id+' has something to do with you');
  assert.ok(w.CO.SCHED.some(r=>r[1]===id&&r[3].length>20),id+' has a day');}
 // nobody faceless: the module has no crowd, extras or background walkers
 assert.ok(!/crowd|EXTRAS|walkers|passers?by|tourists\s*[:=]/i.test(src.replace(/\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'')),'no crowd of background people');
});

test('Skye maps the way to Coralita after three days in Meridian, and you can fly there and back',()=>{
 const w=city({sky:{stamps:['sunspire','meridian'],mer:{visits:2}}});w.k.tick();assert.equal(w.c.unlocked(),false);
 w.k.handle('sp-dep');assert.ok(!/data-act="sp-fly" data-id="coralita"/.test(w.log.modals.at(-1).h),'not yet');
 w.k.state().mer.visits=3;w.k.tick();assert.equal(w.c.unlocked(),true);assert.match(w.log.notes.at(-1),/Coralita/);
 const n=w.log.notes.length;w.k.tick();assert.equal(w.log.notes.length,n,'said once');
 w.k.handle('sp-dep');assert.match(w.log.modals.at(-1).h,/data-act="sp-fly" data-id="coralita"/);
 w.s.minute=600;const coins=w.s.coins;w.k.handle('sp-fly','coralita');assert.equal(coins-w.s.coins,w.H.FARE);assert.match(w.log.modals.at(-1).h,/lighthouse/);
 w.k.handle('sp-land','coralita');assert.equal(w.log.scenes.at(-1),CITY);
 w.k.enter(CITY);assert.ok(w.k.state().stamps.includes('coralita'));assert.equal(w.c.M().visits,1);
 w.k.handle('sp-fly-home');assert.match(w.log.modals.at(-1).h,/toes in the water/);w.k.handle('sp-go-home');assert.match(w.log.notes.at(-1),/sand in your shoes/);
 const raw=w.CO.clean({visits:-2,shells:['nope','conch','conch'],keeps:['kite','bogus'],told:true});assert.equal(raw.visits,0);assert.deepEqual(raw.keeps,['kite']);assert.equal(raw.told,true);
 assert.equal(w.H.clean({cor:{visits:4}}).cor.visits,4,'saved inside state.skyport');
});

test('four rooms to walk into, each with hours, a way out and something to tap',()=>{
 const w=city();w.s.day=plainDay(w,0,'clear');w.s.minute=800;
 for(const sc of ALL){assert.ok(w.k.has(sc));const S=w.k.S(sc);assert.ok(S.title.includes('✦'));assert.ok(w.k.walkable(sc,S.spawn.x,S.spawn.y),sc+' spawn')}
 const kinds=sc=>{const out=new Set();for(let x=20;x<1640;x+=12)for(let y=0;y<1080;y+=12){const h=w.k.hit(sc,x,y);if(h){out.add(h.kind);if(h.kind!=='person'&&h.kind!=='exit'&&h.kind!=='plane')assert.ok(w.k.walkable(sc,h.ax,h.ay),`${sc} ${h.kind} stands at ${h.ax},${h.ay}`)}}return out};
 for(const sc of ROOMS)assert.ok(kinds(sc).has('exit'),sc+' has a door out');
 const got=kinds(CITY);for(const k of ['plane','dive','cone','inn','lamp','fire','signpost'])assert.ok(got.has(k),'the island has '+k);
 // every kind of thing you can tap does something without an error, morning to night, fractional minutes too
 for(const m of [480.5,800.25,1080.7,1260.4,1380.9])for(const sc of ALL)for(const kind of kinds(sc)){w.s.minute=m;assert.doesNotThrow(()=>w.k.act(sc,{kind,id:'june',ax:0,ay:0}),sc+' '+kind+' at '+m)}
});

test('residents keep their own hours, and everyone you can see is someone you can tap',()=>{
 const w=city();w.s.day=plainDay(w,1,'clear');
 let seen=new Set();
 for(let m=300;m<1440;m+=37.5){w.s.minute=m;for(const id of IDS){const p=w.c.spot(id);if(!p)continue;seen.add(id);assert.ok(ALL.includes(p.sc),id+' is somewhere on the island');
  assert.equal(w.k.hit(p.sc,p.x,p.y-30)?.id,id,`${id} can be tapped in ${p.sc} at ${m}`)}}
 assert.deepEqual([...seen].sort(),[...IDS].sort(),'everyone is out and about at some point in the day');
 // the only figures drawn are the residents who are there, plus Skye by the plane
 for(const m of [600,900,1290]){w.s.minute=m;for(const sc of ALL){w.drawn.length=0;w.k.drawLayer(ctx(),sc,1.3,false,600);w.k.drawLayer(ctx(),sc,1.3,true,600);
  const here=IDS.filter(id=>w.c.spot(id)?.sc===sc).map(id=>w.CO.PEOPLE[id].first);
  for(const n of w.drawn)assert.ok(here.includes(n)||/^Skye/.test(n),`${n} drawn in ${sc} at ${m} is a resident who is there`)}}
});

test('friends from Coralita: hearts, stories and moving to Maplewood into a beach cottage',()=>{
 const w=city();w.s.day=plainDay(w,0,'clear');
 for(const id of IDS){w.s.minute=600;w.k.handle('sp-talk',id);assert.match(w.log.modals.at(-1).h,new RegExp(w.CO.PEOPLE[id].first));}
 const st=w.k.state();st.hearts.oscar=85;st.chapters.oscar=3;w.s.minute=600;
 w.k.handle('sp-invite','oscar');w.k.handle('sp-invite-yes','oscar');assert.equal(st.movers[0].id,'oscar');assert.equal(w.c.spot('oscar'),null,'gone from Coralita');
 w.k.lotOffer({id:'lot1',name:'Willow Lane'},null);assert.match(w.log.modals.at(-1).h,/porch|cottage/i);
 for(const id of IDS){const g=ctx();w.CO.drawHome(g,{out:'#000',p2:'#111',p3:'#222',gold:'#ff0',gold2:'#ff0'},{x:100,y:200,id,built:true},1,{A:(g)=>()=>{g.calls++},night:()=>false});assert.ok(g.calls>30,id+' has a house drawn')}
});

test('the activities: snorkel, shave ice, shells, castles, fishing, the lighthouse, the inn and the bonfire',()=>{
 const w=city();w.s.day=plainDay(w,1,'clear');
 const mods=()=>w.log.modals.length,notes=()=>w.log.notes.length;
 const acts=[['sp-co-snorkel',600],['sp-co-ice',800],['sp-co-scoop',800],['sp-co-lamp',700],['sp-co-fish',400],['sp-co-castle',700],['sp-co-swim',700],['sp-co-uke',1260],
  ['sp-co-breakfast',480],['sp-co-sign',700],['sp-co-board',700],['sp-co-chart',600],['sp-co-log',700]];
 for(const [a,m] of acts){w.s.minute=m+.5;const before=mods()+notes();assert.doesNotThrow(()=>w.k.handle(a,'maud'),a);assert.ok(mods()+notes()>before,a+' answers you')}
 // a shave ice is three taps: syrup, then topping
 w.s.minute=800;w.k.handle('sp-co-ice');const sy=w.CO.SYRUPS[0][0],tp=w.CO.TOPS[0][0];w.k.handle('sp-co-syrup',sy);w.k.handle('sp-co-top',tp);assert.ok(w.c.M().shaves.includes(sy+'-'+tp));
 w.s.minute=800;for(let d=0;d<w.CO.JIG_DAYS;d++){w.s.day+=1;w.k.act(INN,{kind:'jigsaw',ax:0,ay:0})}assert.ok(w.k.keepsakes().includes('sp-co-jigsaw'),'the jigsaw is finished a day at a time');
});

test('Coralita through the year: weather, four festivals and an island that grows the more you visit',()=>{
 const w=city();assert.equal(w.CO.FESTS.length,4);assert.equal(w.CO.GROW.length,4);
 const kinds=new Set();for(let s=0;s<4;s++){w.s.season=s;for(let d=1;d<60;d++){w.s.day=d;kinds.add(w.c.weather())}}assert.ok(kinds.has('rain')&&kinds.has('clear'));
 for(let season=0;season<4;season++){const g=city({season,day:121,minute:700});const f=g.c.fest();assert.ok(f,'a festival on the second day of season '+season);
  g.k.handle('sp-co-fest-do');assert.ok(g.c.M().keeps.includes(f.id));assert.ok(g.k.keepsakes().includes('sp-co-fest-'+f.id))}
 const st=w.c.M();w.s.season=0;for(let d=0;d<16;d++){w.s.day=200+d;w.s.minute=700;w.k.enter(CITY)}assert.equal(st.visits,16);assert.equal(st.grown,4);
 // it all draws, in every season, weather and festival, day and night, at odd minutes
 for(let season=0;season<4;season++)for(const day of [121,130,140,150])for(const minute of [345.5,600.3,900,1260.8]){const g=city({season,day,minute});
  for(const sc of ALL){const c=ctx();assert.notEqual(g.k.drawGround(c,sc,1.2),false);g.k.drawLayer(c,sc,1.2,false,600);g.k.drawLayer(c,sc,1.2,true,600);assert.ok(c.calls>50,sc);assert.ok(Array.isArray(g.k.lamps(sc)))}}
});

test('keepsakes from Coralita: shells, festival things and the jigsaw, all placeable at home',()=>{
 const w=city();const ks=w.H.KEEPSAKES.filter(k=>k.id.startsWith('sp-co-'));assert.ok(ks.length>=w.CO.SHELLS.length+4);
 for(const k of ks){assert.ok(k.keepsake&&k.cost===0);assert.equal(w.H.drawKeepsake(ctx(),k.id,0,0),true,k.id)}
 w.k.handle('sp-album');assert.match(w.log.modals.at(-1).h,/Coralita/);
});

test('tester saves jump to Coralita opening, Sandcastle Day and a Coralita friend',()=>{
 const root={localStorage:{getItem:()=>null,setItem(){},removeItem(){}}};root.window=root;new Function('window','localStorage',read('tester-v31.js'))(root,root.localStorage);
 const T=root.HearthTester,ids=T.PRESETS.map(p=>p.id);for(const id of ['coropen','corfest','corfriend'])assert.ok(ids.includes(id));
 const w=city();const H=w.H;
 const o=H.clean(T.corOpen().skyport);assert.ok(o.mer.visits>=w.CO.AFTER,'the island is mapped');assert.ok(!o.stamps.includes('coralita'));
 const fs=T.corFest(),f=H.clean(fs.skyport);assert.equal(f.cor.visits,10);assert.deepEqual(f.cor.shaves,['mango-snow','coco-mochi']);assert.deepEqual(f.cor.shells,['scallop','cowrie','starfish']);
 const g=city({day:fs.day,season:fs.season,minute:fs.minute});Object.assign(g.k.state(),f);assert.equal(g.c.fest()?.id,'castle','Sandcastle Day');
 const fr=H.clean(T.corFriend().skyport);assert.equal(fr.chapters.kai,3);assert.ok(fr.hearts.kai>=H.INVITE_AT);
});
