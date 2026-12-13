/* Hearth & Harbor v5.1 — the Village Charter's shops, as rooms you walk into.
 *
 * Crumb & Kettle Bakery (Hazel, 7am–7pm)
 *   · the counter: three bakes a day from this season's four. Buy one to eat; the first of each goes in your Pastry Book
 *   · the oven: once a day, bake with Hazel: knead, shape, and pull it out when it's golden
 *   · the Pastry Book: sixteen pastries, four a season, so it takes a full year (or more) to fill
 * Petal & Stem (Ivy, 7am–7pm)
 *   · the counter: today's flowers, and a tip from Ivy about a bouquet worth trying
 *   · the arranging table: once a day, pick three stems and send the bouquet to a neighbour (♥). Twelve named
 *     bouquets are waiting to be discovered, and every stem you use is pressed into your album
 * Each shop is a "place" like the library: game.js routes walking, taps and drawing here while scene is shop-<id>.
 * Saved as state.shops. */
(function(root){
'use strict';
const A=3,WW=960,WH=900,OPEN=420,CLOSE=1140;
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const KEEPERS={bakery:{name:'Hazel',skin:'#e8b48f',hair:'#b5652e',outfit:'#f2d6a2',kind:'dress',style:2},flowers:{name:'Ivy',skin:'#9c6b4e',hair:'#2f2230',outfit:'#86b97a',kind:'dress',style:1}};
// ---------------------------------------------------------------- the bakery
const PASTRIES=[
 {id:'honeybun',s:0,name:'Honey Bun',icon:'🍯',price:9,shape:'swirl'},{id:'lemoncurd',s:0,name:'Lemon Curd Tart',icon:'🍋',price:12,shape:'round'},
 {id:'strawshort',s:0,name:'Strawberry Shortcake',icon:'🍓',price:14,shape:'round'},{id:'herbloaf',s:0,name:'Spring Herb Loaf',icon:'🌿',price:10,shape:'loaf'},
 {id:'peachhand',s:1,name:'Peach Hand Pie',icon:'🍑',price:11,shape:'half-moon'},{id:'berrybraid',s:1,name:'Berry Braid',icon:'🫐',price:13,shape:'braid'},
 {id:'cornmuffin',s:1,name:'Sweetcorn Muffin',icon:'🌽',price:8,shape:'round'},{id:'sundough',s:1,name:'Sunflower Seed Loaf',icon:'🌻',price:10,shape:'loaf'},
 {id:'applesw',s:2,name:'Apple Cinnamon Swirl',icon:'🍎',price:11,shape:'swirl'},{id:'pumpkin',s:2,name:'Pumpkin Scone',icon:'🎃',price:10,shape:'half-moon'},
 {id:'mapleknot',s:2,name:'Maple Pecan Knot',icon:'🍁',price:13,shape:'braid'},{id:'pearloaf',s:2,name:'Pear & Walnut Loaf',icon:'🍐',price:12,shape:'loaf'},
 {id:'gingerstar',s:3,name:'Gingerbread Star',icon:'⭐',price:9,shape:'star'},{id:'cocoaroll',s:3,name:'Cocoa Snow Roll',icon:'🍫',price:12,shape:'swirl'},
 {id:'stollen',s:3,name:'Winter Fruit Stollen',icon:'🎁',price:14,shape:'loaf'},{id:'cranberry',s:3,name:'Cranberry Twist',icon:'🔴',price:11,shape:'braid'}];
const SHAPES={swirl:'🌀 Swirl',round:'⚪ Round',loaf:'🍞 Loaf','half-moon':'🌙 Half-moon',braid:'🪢 Braid',star:'⭐ Star'};
// ---------------------------------------------------------------- the flower shop
const FLOWERS=[
 {id:'tulip',s:0,name:'Tulip',col:'#ee7c97'},{id:'daffodil',s:0,name:'Daffodil',col:'#f4d05c'},{id:'sweetpea',s:0,name:'Sweet Pea',col:'#c9a3e6'},{id:'bluebell',s:0,name:'Bluebell',col:'#7d9ee8'},
 {id:'rose',s:1,name:'Rose',col:'#d9475e'},{id:'sunflower',s:1,name:'Sunflower',col:'#f2b830'},{id:'cornflower',s:1,name:'Cornflower',col:'#5f7fe0'},{id:'daisy',s:1,name:'Daisy',col:'#f7f1e6'},
 {id:'dahlia',s:2,name:'Dahlia',col:'#c0425f'},{id:'aster',s:2,name:'Aster',col:'#9c7ad9'},{id:'marigold',s:2,name:'Marigold',col:'#ee9a4b'},{id:'heather',s:2,name:'Heather',col:'#c58bc4'},
 {id:'snowdrop',s:3,name:'Snowdrop',col:'#eef3f7'},{id:'camellia',s:3,name:'Camellia',col:'#e2607a'},{id:'hellebore',s:3,name:'Hellebore',col:'#bfa6c9'},{id:'holly',s:3,name:'Holly Sprig',col:'#c33b3b'},
 {id:'fern',s:-1,name:'Fern',col:'#5f9a4e'},{id:'babysbreath',s:-1,name:'Baby’s Breath',col:'#fbf2df'}];
const BOUQUETS=[
 {id:'springmorning',name:'Spring Morning',stems:['tulip','daffodil','babysbreath'],tip:'Something yellow and something pink, softened with a little cloud of white.'},
 {id:'meadowsong',name:'Meadow Song',stems:['bluebell','sweetpea','fern'],tip:'Blue and lilac, the way a spring meadow looks from far away, with some green.'},
 {id:'firstlove',name:'First Love',stems:['tulip','sweetpea','babysbreath'],tip:'Pinks and lilacs, and something airy. Nervous and sweet.'},
 {id:'summerfair',name:'Summer Fair',stems:['sunflower','cornflower','daisy'],tip:'Gold, blue and white, like bunting at a summer fair.'},
 {id:'redrose',name:'Red Roses',stems:['rose','rose','fern'],tip:'Two of the same red flower and some greenery. The oldest message there is.'},
 {id:'cottagegate',name:'Cottage Gate',stems:['rose','daisy','babysbreath'],tip:'A red, a white and a froth of white. Like a garden gate in June.'},
 {id:'harvestmoon',name:'Harvest Moon',stems:['dahlia','marigold','fern'],tip:'Deep red and orange, with green to hold them. Autumn in your hands.'},
 {id:'moorland',name:'Moorland Walk',stems:['heather','aster','fern'],tip:'Two purples from autumn hills, and a fern.'},
 {id:'ember',name:'Ember',stems:['dahlia','marigold','aster'],tip:'Three autumn colours that glow like a fire going down.'},
 {id:'firstsnow',name:'First Snow',stems:['snowdrop','hellebore','babysbreath'],tip:'All the palest winter flowers together.'},
 {id:'hearthside',name:'Hearthside',stems:['camellia','holly','fern'],tip:'Winter reds with some green. It belongs on a mantelpiece.'},
 {id:'wholeyear',name:'The Whole Year',stems:['tulip','sunflower','dahlia'],tip:'One flower from each of three seasons. You’ll need to save some up… or come back when they’re in.'}];
function clean(raw){const r=obj(raw)?raw:{},ids=new Set(PASTRIES.map(p=>p.id)),fids=new Set(FLOWERS.map(f=>f.id)),bids=new Set(BOUQUETS.map(b=>b.id));
 const list=(v,set,max)=>Array.isArray(v)?[...new Set(v.filter(x=>set.has(x)))].slice(0,max):[];
 return {pastries:list(r.pastries,ids,16),baked:num(r.baked,0,99999),bakeDay:num(r.bakeDay,0,99999),best:obj(r.best)?Object.fromEntries(Object.entries(r.best).filter(([k])=>ids.has(k)).map(([k,v])=>[k,num(v,0,3)])):{},
  pressed:list(r.pressed,fids,18),bouquets:list(r.bouquets,bids,12),sent:num(r.sent,0,99999),arrangeDay:num(r.arrangeDay,0,99999),bookDone:r.bookDone===true,albumDone:r.albumDone===true}}
function setup(api){
 const S=()=>{const s=api.getState();if(!s.shops||!Array.isArray(s.shops.pastries))s.shops=clean(s.shops);return s.shops};
 const day=()=>api.getState().day,season=()=>api.getState().season%4,minute=()=>api.getState().minute%1440;
 const isOpen=()=>minute()>=OPEN&&minute()<CLOSE;
 const hash=n=>{let h=(n*2654435761)>>>0;h^=h>>>15;return h>>>0};
 const todays=()=>{const pool=PASTRIES.filter(p=>p.s===season()),skip=hash(day())%4;return pool.filter((p,i)=>i!==skip)};
 const todaysFlowers=()=>FLOWERS.filter(f=>f.s===season()||f.s<0);
 const has=sc=>sc==='shop-bakery'||sc==='shop-flowers';
 const kindOf=sc=>sc.slice(5);
 const SPOTS={bakery:[{kind:'counter',x:480,y:430,ax:480,ay:560},{kind:'oven',x:170,y:380,ax:200,ay:520},{kind:'book',x:800,y:330,ax:790,ay:520},{kind:'plaque',x:660,y:200,ax:640,ay:520},{kind:'exit',x:480,y:880,ax:480,ay:840}],
  flowers:[{kind:'counter',x:480,y:430,ax:480,ay:560},{kind:'table',x:210,y:520,ax:210,ay:640},{kind:'album',x:800,y:330,ax:790,ay:520},{kind:'plaque',x:300,y:200,ax:320,ay:520},{kind:'exit',x:480,y:880,ax:480,ay:840}]};
 const S_=sc=>kindOf(sc)==='bakery'?{name:'Crumb & Kettle Bakery',title:'✦ CRUMB & KETTLE BAKERY ✦',prompt:'TAP THE COUNTER TO BUY · THE OVEN TO BAKE WITH HAZEL',W:WW,H:WH,spawn:{x:480,y:820}}
  :{name:'Petal & Stem',title:'✦ PETAL & STEM ✦',prompt:'TAP THE COUNTER FOR TODAY’S FLOWERS · THE TABLE TO ARRANGE',W:WW,H:WH,spawn:{x:480,y:820}};
 const bounds=()=>({minx:90,maxx:WW-90,miny:500,maxy:850});
 function walkable(sc,x,y){if(x<90||x>WW-90||y<500||y>850)return false;
  if(Math.abs(x-480)<170&&y<540)return false;            // the counter
  if(kindOf(sc)==='bakery'&&Math.abs(x-700)<80&&y>640&&y<720)return false;  // the café table
  if(kindOf(sc)==='flowers'&&Math.abs(x-210)<100&&y>520&&y<600)return false; // the arranging table
  return true}
 function hit(sc,x,y){const list=SPOTS[kindOf(sc)]||[];
  for(const s of list){if(s.kind==='exit'?Math.abs(x-480)<80&&y>820:s.kind==='counter'?Math.abs(x-480)<180&&y>300&&y<560:s.kind==='plaque'?Math.abs(x-s.x)<60&&y>140&&y<260:Math.abs(x-s.x)<120&&y>s.y-200&&y<s.y+140)return s}return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(sc){const k=kindOf(sc),st=S();if(k==='bakery'&&!st.pastries.length&&!st.baked)api.notify('🥐 The smell of warm bread! Hazel waves from the counter.');
  if(k==='flowers'&&!st.pressed.length)api.notify('💐 Ivy looks up from a bucket of stems and smiles. “Welcome to Petal & Stem!”')}
 function act(sc,s){const k=kindOf(sc);if(s.kind==='exit')return api.leave(sc);if(s.kind==='plaque')return plaque(k);
  if(k==='bakery'){if(s.kind==='counter')return counter();if(s.kind==='oven')return oven();if(s.kind==='book')return pastryBook()}
  if(k==='flowers'){if(s.kind==='counter')return flowerCounter();if(s.kind==='table')return arrange();if(s.kind==='album')return album()}}
 function plaque(k){const c=api.charter(k),p=api.place(k);if(!c||!p)return;
  api.showModal('shop-plaque',`<div class="hh-panel"><div class="hh-plaque"><small>${esc(p.name.toUpperCase())}</small><small>FOUNDED BY</small><b>${esc(c.founder)}</b><small>Year ${api.yearOf(c.openDay)} · ${api.seasonOf(c.openDay)}</small></div>
   <p class="hh-note">Backed by ${esc([p.host,...(c.backers||[])].map(id=>api.npc(id)?.name||id).join(', '))}.</p></div>`)}
 // ---------------- bakery
 function counter(){const st=S(),list=todays(),coins=Math.floor(api.getState().coins);
  api.showModal('shop-bakery',`<div class="hh-panel"><header><span class="hh-ico">🥐</span><div><h2>Today’s bakes</h2><p>Hazel: “Fresh this morning! Everything changes with the seasons.” You have 🪙 ${coins}.</p></div></header>
   <div class="hh-list">${list.map(p=>`<div class="hh-row"><span class="hh-emo">${p.icon}</span><div><b>${esc(p.name)}</b><small>${st.pastries.includes(p.id)?'✓ In your Pastry Book':'✨ New for your Pastry Book'} · Food +</small></div><button data-act="shop-buy" data-id="${p.id}" ${coins<p.price?'disabled':''}>🪙 ${p.price}</button></div>`).join('')}</div>
   <button class="hh-link" data-act="shop-book">📖 Your Pastry Book · ${st.pastries.length}/${PASTRIES.length}</button></div>`)}
 function buy(id){const p=PASTRIES.find(x=>x.id===id),st=S();if(!p||!todays().includes(p))return;if(api.getState().coins<p.price)return api.notify('Not quite enough coins.');
  api.coins(-p.price);api.changeNeed('hunger',16);api.changeNeed('fun',4);const first=collect(p.id);api.save();api.updateUI();
  api.notify(`${p.icon} ${first?'A new page in your Pastry Book! ':''}You enjoy a warm ${p.name}.`);counter()}
 function collect(id){const st=S();if(st.pastries.includes(id))return false;st.pastries.push(id);
  if(st.pastries.length===PASTRIES.length&&!st.bookDone){st.bookDone=true;api.coins(100);setTimeout(()=>api.notify('🏅 Your Pastry Book is full! Hazel gives you her golden whisk (+100 coins).'),1600)}return true}
 function pastryBook(){const st=S(),SE=['Spring','Summer','Autumn','Winter'];
  api.showModal('shop-book',`<div class="hh-panel"><header><span class="hh-ico">📖</span><div><h2>Your Pastry Book</h2><p>${st.pastries.length} of ${PASTRIES.length} · each season bakes its own four. ${st.baked} bakes with Hazel.</p></div></header>
   ${[0,1,2,3].map(s=>`<p class="hh-section">${SE[s]}</p><div class="hh-grid">${PASTRIES.filter(p=>p.s===s).map(p=>{const got=st.pastries.includes(p.id);return `<div class="hh-item${got?'':' dim'}"><span class="hh-emo">${got?p.icon:'❔'}</span><div><b>${got?esc(p.name):'Not tasted yet'}</b><small>${got?(st.best[p.id]?'★'.repeat(st.best[p.id])+' baked':'bought'):SE[s]}</small></div></div>`}).join('')}</div>`).join('')}</div>`)}
 let bake=null,timer=0;
 function oven(){const st=S();if(st.bakeDay===day())return api.notify('🔥 Hazel’s oven is busy with tomorrow’s dough. Bake again tomorrow!');
  api.showModal('shop-oven',`<div class="hh-panel"><header><span class="hh-ico">🔥</span><div><h2>Bake with Hazel</h2><p>Once a day, Hazel lets you help. What shall we make?</p></div></header>
   <div class="hh-list">${todays().map(p=>`<div class="hh-row"><span class="hh-emo">${p.icon}</span><div><b>${esc(p.name)}</b><small>${SHAPES[p.shape]}${st.best[p.id]?' · best '+'★'.repeat(st.best[p.id]):''}</small></div><button data-act="shop-bake" data-id="${p.id}">Bake</button></div>`).join('')}</div></div>`)}
 function bakeStart(id){const p=PASTRIES.find(x=>x.id===id);if(!p||!todays().includes(p)||S().bakeDay===day())return;bake={p,kneads:0,shapeOk:false,step:'knead'};bakeStep()}
 function bakeStep(){const b=bake;if(!b)return;clearInterval(timer);
  if(b.step==='knead')return api.showModal('shop-bake',`<div class="hh-panel"><header><span class="hh-ico">${b.p.icon}</span><div><h2>${esc(b.p.name)}</h2><p>Step 1 of 3 · Knead the dough until it’s smooth and springy.</p></div></header>
   <div class="hh-dough" style="--k:${b.kneads}">${'●'.repeat(b.kneads)}${'○'.repeat(6-b.kneads)}</div><div class="hh-actions"><button class="hh-primary" data-act="shop-knead">👐 Knead (${b.kneads}/6)</button></div></div>`);
  if(b.step==='shape'){const others=Object.keys(SHAPES).filter(k=>k!==b.p.shape),h=hash(day()+b.p.id.length);
   const opts=[others[h%others.length],others[(h+2)%others.length],b.p.shape];for(let i=2;i>0;i--){const j=hash(h+i)%(i+1);[opts[i],opts[j]]=[opts[j],opts[i]]}
   return api.showModal('shop-bake',`<div class="hh-panel"><header><span class="hh-ico">${b.p.icon}</span><div><h2>${esc(b.p.name)}</h2><p>Step 2 of 3 · Hazel’s recipe card says how to shape it. Which shape?</p></div></header>
    <p class="hh-note">📝 “${esc(b.p.name)}: ${b.p.shape==='half-moon'?'fold it over into a little crescent':b.p.shape==='braid'?'three strands, plaited':b.p.shape==='swirl'?'roll it up into a spiral':b.p.shape==='star'?'cut with the star cutter':b.p.shape==='loaf'?'into the long tin':'a neat round'}.”</p>
    <div class="hh-actions">${opts.map(k=>`<button data-act="shop-shape" data-id="${k}">${SHAPES[k]}</button>`).join('')}</div></div>`)}
  if(b.step==='bake'){b.t0=performance.now();
   api.showModal('shop-bake',`<div class="hh-panel"><header><span class="hh-ico">🔥</span><div><h2>Into the oven</h2><p>Step 3 of 3 · Take it out when it’s golden: tap when the marker is in the gold.</p></div></header>
    <div class="hh-oven"><i class="pale"></i><i class="gold"></i><i class="dark"></i><b id="hhOvenMark"></b></div><div class="hh-actions"><button class="hh-primary" data-act="shop-pull">🧤 Take it out!</button></div></div>`);
   timer=setInterval(()=>{const m=root.document?.getElementById('hhOvenMark');if(!m||!bake){clearInterval(timer);return}m.style.left=(ovenPos()*100).toFixed(1)+'%'},40)}}
 const ovenPos=()=>{const t=((performance.now()-bake.t0)/1000)%3.2;return t<1.6?t/1.6:2-t/1.6};
 function knead(){if(!bake||bake.step!=='knead')return;bake.kneads++;if(bake.kneads>=6)bake.step='shape';bakeStep()}
 function shape(k){if(!bake||bake.step!=='shape')return;bake.shapeOk=k===bake.p.shape;bake.step='bake';if(!bake.shapeOk)api.notify('🤭 Hazel giggles. “That’s not quite how the card says… but let’s bake it anyway!”');bakeStep()}
 function pull(){if(!bake||bake.step!=='bake')return;clearInterval(timer);const x=ovenPos(),gold=x>.42&&x<.62,near=x>.32&&x<.72,st=S(),p=bake.p;
  const stars=Math.max(1,(gold?2:near?1:0)+(bake.shapeOk?1:0));bake=null;
  st.bakeDay=day();st.baked++;st.best[p.id]=Math.max(st.best[p.id]||0,stars);const first=collect(p.id);
  api.changeNeed('fun',12);api.changeNeed('hunger',12);api.coins(stars*3);api.save();api.updateUI();
  const words=stars===3?'Perfect! Golden all over.':stars===2?'Lovely and golden, nearly perfect.':x<.42?'A little pale, but still delicious.':'A touch dark on the bottom. Hazel says that’s the best bit.';
  api.showModal('shop-bake',`<div class="hh-panel"><header><span class="hh-ico">${p.icon}</span><div><h2 class="hh-stars">${[0,1,2].map(i=>`<i class="${i<stars?'on':''}">★</i>`).join('')}</h2><p>${esc(p.name)}</p></div></header>
   <p class="hh-body">${words} You share it with Hazel over a cup of tea${first?', and it goes in your Pastry Book':''}.</p><p class="hh-note">Fun + · Food + · 🪙 ${stars*3} for helping</p>
   <button class="hh-primary" data-act="ch-close">Thank you, Hazel!</button></div>`)}
 // ---------------- flower shop
 function flowerCounter(){const st=S(),list=todaysFlowers(),undiscovered=BOUQUETS.filter(b=>!st.bouquets.includes(b.id)),tip=undiscovered.length?undiscovered[hash(day())%undiscovered.length]:null;
  api.showModal('shop-flowers',`<div class="hh-panel"><header><span class="hh-ico">💐</span><div><h2>Today’s flowers</h2><p>Ivy: “Everything in the buckets is in season. Arrange a bouquet at the table and I’ll deliver it anywhere in Maplewood.”</p></div></header>
   <div class="hh-chips hh-swatches">${list.map(f=>`<span title="${esc(f.name)}"><i style="background:${f.col}"></i>${esc(f.name)}</span>`).join('')}</div>
   ${tip?`<p class="hh-note">💡 Ivy’s idea for today: “${esc(tip.tip)}”</p>`:'<p class="hh-note">🏅 You’ve found every bouquet Ivy knows!</p>'}
   <div class="hh-actions"><button class="hh-primary" data-act="shop-arrange">💐 Arrange a bouquet</button><button class="hh-link" data-act="shop-album">📒 Albums · ${st.bouquets.length}/${BOUQUETS.length} bouquets</button></div></div>`)}
 let pick=[];
 function arrange(){const st=S();if(st.arrangeDay===day())return api.notify('💐 You’ve already sent a bouquet today. Ivy will have fresh stems tomorrow.');
  const list=todaysFlowers();
  api.showModal('shop-arrange',`<div class="hh-panel"><header><span class="hh-ico">✂️</span><div><h2>Arrange a bouquet</h2><p>Pick three stems (the same one twice is fine). ${pick.length}/3 chosen.</p></div></header>
   <div class="hh-bouquet">${[0,1,2].map(i=>pick[i]?`<span style="--c:${FLOWERS.find(f=>f.id===pick[i]).col}"><i></i>${esc(FLOWERS.find(f=>f.id===pick[i]).name)}</span>`:'<span class="empty">＋</span>').join('')}</div>
   <div class="hh-grid">${list.map(f=>`<button class="hh-item hh-stem" data-act="shop-stem" data-id="${f.id}" ${pick.length>=3?'disabled':''}><i style="background:${f.col}"></i><span>${esc(f.name)}</span></button>`).join('')}</div>
   <div class="hh-actions">${pick.length===3?'<button class="hh-primary" data-act="shop-wrap">🎀 Wrap it up</button>':''}${pick.length?'<button class="hh-link" data-act="shop-unpick">↺ Start again</button>':''}</div></div>`)}
 function stem(id){if(S().arrangeDay===day()||pick.length>=3||!todaysFlowers().some(f=>f.id===id))return;pick.push(id);arrange()}
 function match(){const a=[...pick].sort().join('|');return BOUQUETS.find(b=>[...b.stems].sort().join('|')===a)}
 function wrap(){if(pick.length!==3)return;const b=match();
  api.showModal('shop-send',`<div class="hh-panel"><header><span class="hh-ico">🎀</span><div><h2>${b?esc(b.name):'A sweet little bouquet'}</h2><p>${b?'Ivy gasps. “Oh, that’s one of my favourites!”':'Ivy ties it with ribbon. “Lovely. Who’s it for?”'}</p></div></header>
   <div class="hh-bouquet">${pick.map(id=>`<span style="--c:${FLOWERS.find(f=>f.id===id).col}"><i></i>${esc(FLOWERS.find(f=>f.id===id).name)}</span>`).join('')}</div>
   <p class="hh-section">Send it to</p><div class="hh-actions">${api.friends().map(n=>`<button data-act="shop-send" data-id="${n.id}">${esc(n.name)} · ${n.hearts}♥</button>`).join('')}</div></div>`)}
 function send(npcId){if(pick.length!==3)return;const st=S(),b=match(),n=api.friends().find(f=>f.id===npcId);if(!n)return;
  const newB=b&&!st.bouquets.includes(b.id);if(newB)st.bouquets.push(b.id);const pressedNew=pick.filter(id=>!st.pressed.includes(id));pressedNew.forEach(id=>st.pressed.includes(id)||st.pressed.push(id));
  const gain=b?8:5;api.relationUp(npcId,gain);st.sent++;st.arrangeDay=day();api.changeNeed('fun',8);api.changeNeed('social',6);
  if(st.bouquets.length===BOUQUETS.length&&!st.albumDone){st.albumDone=true;api.coins(100);setTimeout(()=>api.notify('🏅 Every bouquet Ivy knows is in your album! She gives you her silver shears (+100 coins).'),1600)}
  pick=[];api.save();api.closeModal();
  api.notify(`💐 Ivy delivers your ${b?b.name:'bouquet'} to ${n.name} (+${gain}♥).${newB?' A new bouquet for your album!':''}${pressedNew.length?' '+pressedNew.length+' new pressed flower'+(pressedNew.length>1?'s':'')+'.':''}`)}
 function album(){const st=S();
  api.showModal('shop-album',`<div class="hh-panel"><header><span class="hh-ico">📒</span><div><h2>Your flower albums</h2><p>${st.sent} bouquets sent.</p></div></header>
   <p class="hh-section">Bouquets · ${st.bouquets.length}/${BOUQUETS.length}</p><div class="hh-grid">${BOUQUETS.map(b=>{const got=st.bouquets.includes(b.id);return `<div class="hh-item${got?'':' dim'}"><span class="hh-emo">${got?'💐':'❔'}</span><div><b>${got?esc(b.name):'???'}</b><small>${got?b.stems.map(id=>FLOWERS.find(f=>f.id===id).name).join(', '):'Ask Ivy for ideas'}</small></div></div>`}).join('')}</div>
   <p class="hh-section">Pressed flowers · ${st.pressed.length}/${FLOWERS.length}</p><div class="hh-chips hh-swatches">${FLOWERS.map(f=>st.pressed.includes(f.id)?`<span><i style="background:${f.col}"></i>${esc(f.name)}</span>`:'<span class="dim">❔</span>').join('')}</div></div>`)}
 function handle(action,id){
  if(action==='shop-buy')return buy(id);if(action==='shop-book')return pastryBook();if(action==='shop-bake')return bakeStart(id);
  if(action==='shop-knead')return knead();if(action==='shop-shape')return shape(id);if(action==='shop-pull')return pull();
  if(action==='shop-arrange')return arrange();if(action==='shop-stem')return stem(id);if(action==='shop-unpick'){pick=[];return arrange()}
  if(action==='shop-wrap')return wrap();if(action==='shop-send')return send(id);if(action==='shop-album')return album()}
 // ---------------- drawing
 const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function room(g,P,wall1,wall2,floorA,floorB){R(g,P.out,-300,-300,WW+600,WH+600);
  for(let x=60;x<WW-60;x+=24)R(g,(x/24|0)%2?wall1:wall2,x,0,24,330);R(g,P.w1,60,300,WW-120,36);R(g,P.w3,60,300,WW-120,6);
  for(let y=336;y<WH-30;y+=24){R(g,(y/24|0)%2?floorA:floorB,60,y,WW-120,24);for(let x=60+((y/24|0)%3)*60;x<WW-60;x+=180)R(g,P.w1,x,y,3,24)}
  R(g,P.w0,36,0,27,WH);R(g,P.w0,WW-63,0,27,WH);R(g,P.w0,36,WH-36,WW-72,36);R(g,P.w2,420,WH-42,120,42);R(g,P.gold,432,WH-30,96,6)}
 function windowArt(g,P,x,y,tick){R(g,P.out,x,y,120,120);R(g,P.t3,x+6,y+6,108,108);R(g,P.c3,x+57,y+6,6,108);R(g,P.c3,x+6,y+57,108,6);R(g,P.l3,x+6,y+84,108,30);R(g,P.fw||P.c3,x+18,y+24,24,9);R(g,P.out,x-6,y+120,132,9);R(g,P.w2,x-3,y+120,126,6)}
 function plaqueArt(g,P,x,y){R(g,P.out,x-33,y-27,66,48);R(g,P.gold,x-30,y-24,60,42);R(g,P.fy||P.gold,x-27,y-21,54,6);R(g,P.w1,x-21,y-6,42,3);R(g,P.w1,x-15,y+3,30,3)}
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P,k=kindOf(sc);
  if(k==='bakery'){room(g,P,P.c2,P.c3,P.w2,P.w3);
   for(let y=390;y<WH-60;y+=48)for(let x=96;x<WW-96;x+=48)if(((x+y)/48|0)%2)R(g,P.c1,x,y,48,48);// checkerboard tiles by the counter
   windowArt(g,P,560,90,tick);plaqueArt(g,P,660,220)}
  else{room(g,P,P.l3,P.l4||P.c3,P.w2,P.w3);windowArt(g,P,560,90,tick);windowArt(g,P,700,90,tick);plaqueArt(g,P,300,220)}
  const m=api.getState().minute%1440;if(m>420&&m<1140){g.globalAlpha=.14;g.fillStyle=P.fw||P.c3;g.beginPath();g.moveTo(560,336);g.lineTo(680,336);g.lineTo(760,700);g.lineTo(600,700);g.fill();g.globalAlpha=1}
  return true}
 function bakeryLayer(g,P,HP,tick,front,py){
  const items=[
   {y:300,draw:()=>{// bread shelves on the back wall
     for(const sx of [100,300]){R(g,P.out,sx,60,150,240);R(g,P.w0,sx+6,66,138,228);for(let r=0;r<4;r++){R(g,P.w1,sx+6,108+r*54,138,6);for(let k=0;k<5;k++){const c=[P.w3,P.gold,P.w2,P.p3,P.fy||P.gold][(k+r)%5];R(g,P.out,sx+12+k*27,90+r*54,24,18);R(g,c,sx+15+k*27,93+r*54,18,12);R(g,P.c3,sx+18+k*27,95+r*54,9,3)}}}
}},
   {y:400,draw:()=>{R(g,P.out,96,250,168,156);for(let r=0;r<6;r++)for(let k=0;k<6;k++)R(g,(r+k)%2?P.r1:P.r0,99+k*27+(r%2?13:0),253+r*25,24,22);R(g,P.out,130,320,108,72);R(g,P.r0,136,326,96,60);
     g.globalAlpha=.55+.25*Math.sin(tick*5);R(g,P.fo||P.gold,142,350,84,30);R(g,P.fy||P.gold,160,362,48,15);g.globalAlpha=1;R(g,P.s1,120,394,128,12)}},
   {y:520,draw:()=>{if(isOpen())HP.drawCharacter(g,KEEPERS.bakery,480,470,'front',false,'happy',tick);
     R(g,P.out,306,478,348,66);R(g,P.w1,312,484,336,24);R(g,P.w2,312,508,336,30);R(g,P.w3,312,484,336,6);
     R(g,P.out,330,430,180,54);R(g,P.t3,336,436,168,42);for(let k=0;k<6;k++){R(g,[P.gold,P.w3,P.r2,P.fy||P.gold,P.p3,P.w2][k],342+k*27,456,21,15)}
     R(g,P.gold,570,460,30,24);R(g,P.out,582,448,6,12);R(g,P.c3,612,462,24,18)}},
   {y:720,draw:()=>{R(g,P.out,620,660,160,48);R(g,P.c3,626,666,148,24);R(g,P.r2,626,666,148,4);R(g,P.w1,640,690,12,30);R(g,P.w1,748,690,12,30);R(g,P.c3,680,648,24,18);R(g,P.out,686,642,12,6);
     for(const cx of [590,790]){R(g,P.out,cx-18,672,36,48);R(g,P.w2,cx-15,675,30,24);R(g,P.w1,cx-15,699,6,21);R(g,P.w1,cx+9,699,6,21)}}},
   {y:330,draw:()=>{// the pastry book on its stand
     R(g,P.out,760,250,84,60);R(g,P.r1,766,256,72,48);R(g,P.c3,772,262,30,36);R(g,P.c3,804,262,30,36);R(g,P.w1,790,310,24,30)}}];
  for(const it of items)if(front?it.y>py:it.y<=py)it.draw()}
 function flowersLayer(g,P,HP,tick,front,py){const list=todaysFlowers();
  const bucket=(x,y,f,k)=>{R(g,P.out,x-21,y-30,42,33);R(g,P.s2,x-18,y-27,36,27);R(g,P.s3,x-18,y-27,36,4);for(let i=0;i<5;i++){const sx=x-15+i*7,sy=y-48-((i*13+k)%3)*6;R(g,P.l1,sx+2,sy+6,2,20);R(g,P.out,sx-1,sy-1,8,8);R(g,f.col,sx,sy,6,6)}};
  const items=[
   {y:300,draw:()=>{// shelves of potted plants and a greenhouse door
     for(const sx of [90,760]){R(g,P.out,sx,80,120,210);R(g,P.w1,sx+6,86,108,198);for(let r=0;r<3;r++){R(g,P.w3,sx+6,150+r*66,108,6);for(let k=0;k<3;k++){R(g,P.out,sx+12+k*33,126+r*66,27,24);R(g,P.r1,sx+15+k*33,132+r*66,21,18);R(g,[P.l2,P.l3,P.l1][(k+r)%3],sx+12+k*33,108+r*66,27,21);R(g,list[(k+r*3)%list.length].col,sx+21+k*33,111+r*66,9,9)}}}}},
   {y:520,draw:()=>{if(isOpen())HP.drawCharacter(g,KEEPERS.flowers,480,470,'front',false,'happy',tick);
     R(g,P.out,306,478,348,66);R(g,P.l1,312,484,336,24);R(g,P.l2,312,508,336,30);R(g,P.c3,312,484,336,4);
     R(g,P.c3,560,450,60,34);R(g,P.b2,570,444,40,12);R(g,P.out,350,456,30,28);R(g,P.s2,353,459,24,22);for(let i=0;i<3;i++)R(g,list[i%list.length].col,350+i*9,444,9,12)}},
   {y:600,draw:()=>{// the arranging table, with ribbon and shears
     R(g,P.out,108,522,204,60);R(g,P.w2,114,528,192,30);R(g,P.w3,114,528,192,6);R(g,P.w1,126,558,12,36);R(g,P.w1,282,558,12,36);
     R(g,P.b2,140,534,60,6);R(g,P.r2,150,540,6,12);R(g,P.s3,240,536,30,6);R(g,P.s1,256,532,6,15);R(g,P.l2,210,530,24,10)}},
   ...list.slice(0,6).map((f,i)=>({y:690+(i%2)*20,draw:()=>bucket(420+i*70,690+(i%2)*20,f,i)}))];
  for(const it of items)if(front?it.y>py:it.y<=py)it.draw()}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P;
  if(kindOf(sc)==='bakery')bakeryLayer(g,P,HP,tick,front,py);else flowersLayer(g,P,HP,tick,front,py);
  if(front){R(g,P.c3,432,858,96,21);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText('↓ OUT',480,873);g.textAlign='left';
   if(!isOpen()){R(g,P.c3,380,560,200,30);g.fillStyle=P.out;g.fillText('CLOSED · OPENS AT 7',480,580);g.textAlign='left'}}}
 const lamps=()=>[{type:'lamp',x:200,y:520},{type:'lamp',x:760,y:520}];
 return {has,S:S_,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,isOpen,exitTown:true,state:S,todays,todaysFlowers,match:()=>match(),_pick:()=>pick}
}
// shared art for the other walk-in shops (v5.5+)
const ART={R:(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},
 room(g,P,wall1,wall2,floorA,floorB){const R=ART.R;R(g,P.out,-300,-300,WW+600,WH+600);for(let x=60;x<WW-60;x+=24)R(g,(x/24|0)%2?wall1:wall2,x,0,24,330);R(g,P.w1,60,300,WW-120,36);R(g,P.w3,60,300,WW-120,6);
  for(let y=336;y<WH-30;y+=24){R(g,(y/24|0)%2?floorA:floorB,60,y,WW-120,24);for(let x=60+((y/24|0)%3)*60;x<WW-60;x+=180)R(g,P.w1,x,y,3,24)}
  R(g,P.w0,36,0,27,WH);R(g,P.w0,WW-63,0,27,WH);R(g,P.w0,36,WH-36,WW-72,36);R(g,P.w2,420,WH-42,120,42);R(g,P.gold,432,WH-30,96,6)},
 window(g,P,x,y){const R=ART.R;R(g,P.out,x,y,120,120);R(g,P.t3,x+6,y+6,108,108);R(g,P.c3,x+57,y+6,6,108);R(g,P.c3,x+6,y+57,108,6);R(g,P.l3,x+6,y+84,108,30);R(g,P.out,x-6,y+120,132,9);R(g,P.w2,x-3,y+120,126,6)},
 plaque(g,P,x,y){const R=ART.R;R(g,P.out,x-33,y-27,66,48);R(g,P.gold,x-30,y-24,60,42);R(g,P.fy||P.gold,x-27,y-21,54,6);R(g,P.w1,x-21,y-6,42,3);R(g,P.w1,x-15,y+3,30,3)},
 counter(g,P,top,front,edge){const R=ART.R;R(g,P.out,306,478,348,66);R(g,top,312,484,336,24);R(g,front,312,508,336,30);R(g,edge,312,484,336,5)},
 exit(g,P,front,open,closedText){if(!front)return;const R=ART.R;R(g,P.c3,432,858,96,21);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText('↓ OUT',480,873);
  if(!open){R(g,P.c3,380,560,200,30);g.fillStyle=P.out;g.fillText(closedText||'CLOSED · OPENS AT 7',480,580)}g.textAlign='left'},
 WW,WH,OPEN,CLOSE,
 // the standard little shop room: walls, counter, a door; walking stays in front of the counter
 walkable:(x,y,extra)=>!(x<90||x>WW-90||y<500||y>850||(Math.abs(x-480)<170&&y<540)||(extra&&extra(x,y))),
 isOpen:api=>{const m=api.getState().minute%1440;return m>=OPEN&&m<CLOSE}};
root.HearthShops={setup,clean,PASTRIES,FLOWERS,BOUQUETS,KEEPERS,OPEN,CLOSE,ART};
})(typeof window!=='undefined'?window:globalThis);
