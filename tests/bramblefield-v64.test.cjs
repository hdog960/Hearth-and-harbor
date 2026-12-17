/* Hearth & Harbor v6.4 — Bramblefield: the fourth Skyport city, farm country with red barns, a county fair and fields of gold.
 * Built to Hunter's rule for the cities from the start: no useless people running around. Every person in town is a real
 * resident you can talk to, give gifts to, hear the stories of, do something with and ask to move to Maplewood. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),sw=read('sw.js'),game=read('game.js'),src=read('bramblefield-v64.js');
const load=(root,files)=>{for(const f of files)new Function('window','globalThis',read(f))(root,root)};
const CITY='city-bramblefield',STORE=CITY+'-store',BAKERY=CITY+'-bakery',GRANGE=CITY+'-grange',BARN=CITY+'-barn',FIELD=CITY+'-field',LOFT=CITY+'-loft';
const ROOMS=[STORE,BAKERY,GRANGE,BARN,FIELD,LOFT],ALL=[CITY,...ROOMS];
const IDS=['ada','toby','marigold','silas','rosa','gus','clem'];
const ctx=()=>new Proxy({calls:0},{get:(t,k)=>k in t?t[k]:(...a)=>{t.calls++;return {addColorStop(){},width:40}},set:(t,k,v)=>{t[k]=v;return true}});
function pixel(drawn){return {ready:true,P:new Proxy({},{get:(t,k)=>typeof k==='string'?'#556677':undefined}),drawCharacter(g,o){drawn&&drawn.push(o?.name)},drawProp(){},drawFurniture:()=>false}}
function city(over={}){
 const root={},drawn=[];load(root,['town-space-v47.js','shops-v51.js','harbor-v58.js','meridian-v60.js','coralita-v63.js','bramblefield-v64.js','skyport-v59.js']);root.HearthPixel=pixel(drawn);
 const s={day:120,season:0,minute:600,coins:5000,name:'Poppy',needs:{},...over};
 const log={notes:[],modals:[],scenes:[]},pantry={milk:9,bread:9,apple:9,honey:9,carrot:9};
 const api={getState:()=>s,save(){},notify:t=>log.notes.push(t),showModal:(k,h)=>log.modals.push({k,h}),closeModal(){},updateUI(){},coins:n=>{s.coins+=n},
  changeNeed(){},go:sc=>log.scenes.push(sc),leave(){},refresh(){},rebuild(){},founder:()=>s.name,playMs:()=>0,friends:()=>[{id:'rosie',name:'Rosie'}],relationUp(){},npcName:x=>x,
  pantry:id=>pantry[id]||0,takeIngredient:id=>{pantry[id]--},addIngredient:(id,n)=>{pantry[id]=(pantry[id]||0)+n},lotFree:()=>true,backing:()=>'',back(){}};
 const k=root.HearthSkyport.setup(api);
 Object.assign(k.state(),{st:'open',openDay:100,founder:'Poppy',stamps:['sunspire','meridian','coralita','bramblefield'],visits:3,mer:{...root.HearthMeridian.clean({visits:3})},cor:{...root.HearthCoralita.clean({visits:3})}},over.sky||{});
 return {H:root.HearthSkyport,BF:root.HearthBramblefield,k,c:k.bramblefield(),s,log,pantry,drawn};
}
const plainDay=(w,season,kind)=>{w.s.season=season;for(let d=1;d<300;d++){w.s.day=d;if(!w.c.fest()&&w.c.weather()===kind)return d}throw new Error('no '+kind+' day')};

test('v6.4 is wired in: the farm town loads before the Skyport, the cache is new, and keepsakes say where they came from',()=>{
 assert.match(html,/<script defer src="coralita-v63\.js\?v=6\.3\.\d+"><\/script><script defer src="bramblefield-v64\.js\?v=6\.4\.\d+"><\/script><script defer src="skyport-v59\.js\?v=6\.4\.\d+"><\/script>/);
 assert.match(sw,/const CACHE='hearth-harbor-v64[0-9]-bramblefield[a-z-]*'/);assert.ok(sw.includes("'./bramblefield-v64.js'"));assert.ok(sw.includes("V632_CACHE='hearth-harbor-v632-coralita-seven'"));
 assert.ok(game.includes("startsWith('sp-bf-')?'Bramblefield'"),'a Bramblefield keepsake says it came from Bramblefield');assert.ok(game.includes("'🌾'"));
 assert.ok(/v6\.4 · made with care/.test(game));
 const w=city();assert.equal(w.H.BRAMBLEFIELD,w.BF);assert.deepEqual(w.H.CITY_MODS.map(m=>m.ID),['meridian','coralita','bramblefield']);
 for(const id of IDS)assert.equal(w.H.PEOPLE[id].city,'bramblefield');
});

test('seven residents, every one a real friend: a role, lines, a favourite gift, three stories, an invitation, a house and something to do together',()=>{
 const w=city();assert.deepEqual(Object.keys(w.BF.PEOPLE),IDS);
 for(const id of IDS){const p=w.BF.PEOPLE[id];
  assert.ok(p.name&&p.first&&p.role&&p.icon,id);assert.ok(p.lines.length>=5,id+' has things to say');assert.equal(p.chapters.length,3,id+' has three stories');
  assert.ok(p.invite&&p.house&&p.likes&&p.likeName,id);assert.ok(Array.isArray(p.extra)&&p.extra[0].startsWith('sp-bf-'),id+' has something to do with you');
  assert.equal(typeof w.k.handle,'function');assert.ok(w.BF.SCHED.some(r=>r[1]===id&&r[3].length>20),id+' has a day');}
 // nobody faceless: the module has no crowd, extras or background walkers
 assert.ok(!/crowd|EXTRAS|walkers|passers?by|tourists\s*[:=]/i.test(src.replace(/\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'')),'no crowd of background people');
});

test('Skye maps the way to Bramblefield after three days in Coralita, and you can fly there and back',()=>{
 const w=city({sky:{stamps:['sunspire','meridian','coralita'],cor:{visits:2}}});w.k.tick();assert.equal(w.c.unlocked(),false);
 w.k.handle('sp-dep');assert.ok(!/data-act="sp-fly" data-id="bramblefield"/.test(w.log.modals.at(-1).h),'not yet');
 w.k.state().cor.visits=3;w.k.tick();assert.equal(w.c.unlocked(),true);assert.match(w.log.notes.at(-1),/Bramblefield/);
 const n=w.log.notes.length;w.k.tick();assert.equal(w.log.notes.length,n,'said once');
 w.k.handle('sp-dep');assert.match(w.log.modals.at(-1).h,/data-act="sp-fly" data-id="bramblefield"/);
 w.s.minute=600;const coins=w.s.coins;w.k.handle('sp-fly','bramblefield');assert.equal(coins-w.s.coins,w.H.FARE);assert.match(w.log.modals.at(-1).h,/patchwork/);
 w.k.handle('sp-land','bramblefield');assert.equal(w.log.scenes.at(-1),CITY);
 w.k.enter(CITY);assert.ok(w.k.state().stamps.includes('bramblefield'));assert.equal(w.c.M().visits,1);
 w.k.handle('sp-fly-home');w.k.handle('sp-go-home');assert.match(w.log.notes.at(-1),/hay in your hair/);
 const raw=w.BF.clean({visits:-2,flowers:['nope','poppy','poppy'],keeps:['fair','bogus'],quilt:99,told:true});assert.equal(raw.visits,0);assert.deepEqual(raw.flowers,['poppy']);
 assert.deepEqual(raw.keeps,['fair']);assert.equal(raw.quilt,w.BF.QUILT_DAYS);assert.equal(raw.told,true);
 assert.equal(w.H.clean({bf:{visits:4}}).bf.visits,4,'saved inside state.skyport');
});

test('six places to walk into, each with a way out and things to tap that you can reach',()=>{
 const w=city();w.s.day=plainDay(w,1,'clear');w.s.minute=800;
 for(const sc of ALL){assert.ok(w.k.has(sc));if(sc!==CITY)w.k.enter(sc);const S=w.k.S(sc);assert.ok(S.title.includes('✦'));assert.ok(w.k.walkable(sc,S.spawn.x,S.spawn.y),sc+' spawn')}
 const kinds=sc=>{const S=w.k.S(sc),out=new Set();for(let x=6;x<S.W;x+=12)for(let y=0;y<S.H;y+=12){const h=w.k.hit(sc,x,y);if(h){out.add(h.kind);if(!['person','exit','plane','back','down'].includes(h.kind))assert.ok(w.k.walkable(sc,h.ax,h.ay),`${sc} ${h.kind} stands at ${h.ax},${h.ay}`)}}return out};
 for(const sc of ROOMS){const k=kinds(sc);assert.ok(k.has('exit')||k.has('back')||k.has('down'),sc+' has a way out')}
 const got=kinds(CITY);for(const k of ['plane','store','bakery','grange','barn','gazebo','pen','hives','signpost','pond','meadow','tractor'])assert.ok(got.has(k),'the town has '+k);
 // every kind of thing you can tap does something without an error, morning to night, fractional minutes too
 for(const m of [420.5,800.25,1080.7,1250.4,1380.9])for(const sc of ALL)for(const kind of kinds(sc)){w.s.minute=m;assert.doesNotThrow(()=>w.k.act(sc,{kind,id:'toby',ax:0,ay:0}),sc+' '+kind+' at '+m)}
 // the festival booth is there on a fair day, and its spot can be reached
 const f=city({season:1,day:121,minute:700});assert.ok(f.c.fest());const h=f.k.hit(CITY,690,560);assert.equal(h?.kind,'booth');assert.ok(f.k.walkable(CITY,h.ax,h.ay));
});

test('residents keep their own hours, and everyone you can see is someone you can tap',()=>{
 for(const [season,fest] of [[1,false],[1,true],[3,false]]){const w=city();if(fest){w.s.season=season;w.s.day=121}else w.s.day=plainDay(w,season,'clear');
  let seen=new Set();
  for(let m=300;m<1440;m+=37.5){w.s.minute=m;for(const id of IDS){const p=w.c.spot(id);if(!p)continue;seen.add(id);assert.ok(ALL.includes(p.sc),id+' is somewhere in town');
   if(p.sc===FIELD||p.sc===LOFT)w.k.enter(p.sc);assert.equal(w.k.hit(p.sc,p.x,p.y-30)?.id,id,`${id} can be tapped in ${p.sc} at ${m} (${p.act||'standing'})`)}}
  assert.deepEqual([...seen].sort(),[...IDS].sort(),'everyone is out and about at some point in the day');
  // the only figures drawn are the residents who are there, plus Skye by the plane
  for(const m of [600,800,1250]){w.s.minute=m;for(const sc of ALL){w.drawn.length=0;w.k.drawLayer(ctx(),sc,1.3,false,600);w.k.drawLayer(ctx(),sc,1.3,true,600);
   const here=IDS.filter(id=>w.c.spot(id)?.sc===sc).map(id=>w.BF.PEOPLE[id].first);
   for(const n of w.drawn)assert.ok(here.includes(n)||/^Skye/.test(n),`${n} drawn in ${sc} at ${m} is a resident who is there`)}}}
});

test('friends from Bramblefield: hearts, stories and moving to Maplewood into a farmhouse',()=>{
 const w=city();w.s.day=plainDay(w,0,'clear');
 for(const id of IDS){w.s.minute=600;w.k.handle('sp-talk',id);assert.match(w.log.modals.at(-1).h,new RegExp(w.BF.PEOPLE[id].first));}
 const st=w.k.state();st.hearts.rosa=85;st.chapters.rosa=3;w.s.minute=600;
 w.k.handle('sp-invite','rosa');w.k.handle('sp-invite-yes','rosa');assert.equal(st.movers[0].id,'rosa');assert.equal(w.c.spot('rosa'),null,'gone from Bramblefield');
 w.k.lotOffer({id:'lot1',name:'Willow Lane'},null);assert.match(w.log.modals.at(-1).h,/porch|boards|cottage|farmhouse|gate/i);
 for(const id of IDS)for(const built of [true,false]){const g=ctx();w.BF.drawHome(g,{out:'#000',p2:'#111',p3:'#222',gold:'#ff0',gold2:'#ff0'},{x:100,y:200,id,built},1,{A:(g)=>()=>{g.calls++},night:()=>false});assert.ok(g.calls>(built?30:5),id+(built?' has a house drawn':' has scaffolding while it is built'))}
});

test('the activities: milking, the tractor, pies, bread, honey, lambs, checkers, seeds, the churn, the reel, supper and the quilt',()=>{
 const w=city();w.s.day=plainDay(w,1,'clear');
 const mods=()=>w.log.modals.length,notes=()=>w.log.notes.length;
 const acts=[['sp-bf-milk',600],['sp-bf-ride',600],['sp-bf-pie',800],['sp-bf-bread',800],['sp-bf-hives',540],['sp-bf-lambs',600],['sp-bf-checkers',960],['sp-bf-seed',600],
  ['sp-bf-candy',600],['sp-bf-churn',800],['sp-bf-reel',800],['sp-bf-supper',800],['sp-bf-sign',800],['sp-bf-board',800],['sp-bf-roll',800],['sp-bf-store',600],['sp-bf-bakery',600],['sp-bf-dance',1250]];
 for(const [a,m] of acts){w.s.minute=m+.5;const before=mods()+notes();assert.doesNotThrow(()=>w.k.handle(a,'sunflower'),a);assert.ok(mods()+notes()>before,a+' answers you')}
 // a pie is two choices with Marigold: the fruit, then the crust
 w.s.minute=800;
 w.k.handle('sp-bf-pie');w.k.handle('sp-bf-fruit','cherry');w.k.handle('sp-bf-crust','lattice');assert.ok(w.c.M().pies.length>=1,'a pie went in the book');
 // the quilt at the Grange is finished a day at a time
 const q=w.c.M();for(let d=0;d<w.BF.QUILT_DAYS+2;d++){w.s.day+=1;w.s.minute=1000;w.k.act(GRANGE,{kind:'quilt',ax:0,ay:0})}
 assert.ok(q.quilt>0,'stitches were added to the quilt');
 // the rooms each say what is in them
 for(const sc of ROOMS){w.k.enter(sc);assert.ok(w.k.S(sc).prompt.includes('·'),sc)}
});

test('Bramblefield through the year: weather, four festivals and a town that grows the more you visit',()=>{
 const w=city();assert.equal(w.BF.FESTS.length,4);assert.equal(w.BF.GROW.length,4);
 const kinds=new Set();for(let s=0;s<4;s++){w.s.season=s;for(let d=1;d<60;d++){w.s.day=d;kinds.add(w.c.weather())}}assert.ok(kinds.has('rain')&&kinds.has('clear'));
 for(let season=0;season<4;season++){const g=city({season,day:121,minute:700});const f=g.c.fest();assert.ok(f,'a festival on the second day of season '+season);
  g.k.handle('sp-bf-fest-do');assert.ok(g.c.M().keeps.includes(f.id));assert.ok(g.k.keepsakes().includes('sp-bf-fest-'+f.id))}
 const st=w.c.M();w.s.season=0;for(let d=0;d<16;d++){w.s.day=200+d;w.s.minute=700;w.k.enter(CITY)}assert.equal(st.visits,16);assert.equal(st.grown,4);
 // it all draws, in every season, weather and festival, day and night, at odd minutes
 for(let season=0;season<4;season++)for(const day of [121,130,140,150])for(const minute of [345.5,600.3,900,1250.8]){const g=city({season,day,minute});
  for(const sc of ALL){const c=ctx();if(sc!==CITY)g.k.enter(sc);assert.notEqual(g.k.drawGround(c,sc,1.2),false);g.k.drawLayer(c,sc,1.2,false,600);g.k.drawLayer(c,sc,1.2,true,600);assert.ok(c.calls>50,sc);assert.ok(Array.isArray(g.k.lamps(sc)))}}
});

test('keepsakes from Bramblefield: pressed flowers, festival things and the quilt, all placeable at home',()=>{
 const w=city();const ks=w.H.KEEPSAKES.filter(k=>k.id.startsWith('sp-bf-'));assert.ok(ks.length>=w.BF.FLOWERS.length+5);
 for(const k of ks){assert.ok(k.keepsake&&k.cost===0);assert.equal(w.H.drawKeepsake(ctx(),k.id,0,0),true,k.id)}
 w.k.handle('sp-album');assert.match(w.log.modals.at(-1).h,/Bramblefield/);
});

test('tester saves jump to Bramblefield opening, the County Fair and a Bramblefield friend',()=>{
 const root={localStorage:{getItem:()=>null,setItem(){},removeItem(){}}};root.window=root;new Function('window','localStorage',read('tester-v31.js'))(root,root.localStorage);
 const T=root.HearthTester,ids=T.PRESETS.map(p=>p.id);for(const id of ['bfopen','bffest','bffriend'])assert.ok(ids.includes(id));
 const w=city();const H=w.H;
 const o=H.clean(T.bfOpen().skyport);assert.ok(o.cor.visits>=w.BF.AFTER,'the farm town is mapped');assert.ok(!o.stamps.includes('bramblefield'));
 const fs=T.bfFest(),f=H.clean(fs.skyport);assert.equal(f.bf.visits,10);assert.deepEqual(f.bf.flowers,['poppy','cornflower','daisy','buttercup']);assert.deepEqual(f.bf.pies,['apple-lattice','cherry-stars']);
 const g=city({day:fs.day,season:fs.season,minute:fs.minute});Object.assign(g.k.state(),f);assert.equal(g.c.fest()?.id,'fair','the County Fair');
 const fr=H.clean(T.bfFriend().skyport);assert.equal(fr.chapters.marigold,3);assert.ok(fr.hearts.marigold>=H.INVITE_AT);
});
