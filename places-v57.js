/* Hearth & Harbor v5.7 — the Town era: seven more places for the Village Charter, and a proper front for every shop.
 *   The Lantern Theatre (Calliope): a show every evening (two plays a season, a playbill to collect), and
 *     rehearsals: learn the lines three times and you can take the stage on Friday night.
 *   The Market Hall (Rosie): Saturday market with travelling sellers (rare seeds, pantry bundles, off-season
 *     fabric and toys); Rosie's grocery the rest of the week.
 *   The Scoop (Sunny): build a sundae (two scoops and a topping); ten named sundaes to discover; treat a friend.
 *   Willow Springs Bathhouse (Mrs. Kaya): a long soak once a day; neighbours soak too; bring the children.
 *   The Stargazer's Dome (Professor Orrin, evenings): tap out the season's constellations; meteor-shower wishes.
 *   The Rose Gazebo (outdoors): marry your partner here, and come back for your anniversary each year.
 *   The Painted Carousel (Mr. Tumble): a ride a day; each ride lets you choose a new animal; children ride free.
 * Saved as state.town57. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const ids=a=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'))].slice(0,60):[];
// ---------------------------------------------------------------- content
const PLAYS=[{id:'keeper',s:0,name:'The Lighthouse Keeper’s Daughter',lines:[['The storm is coming in!','Then light the lamp, and keep it lit till dawn.','Then close the shutters and go to bed.','Then sell the lighthouse.'],['Will the ships find their way?','As long as someone is watching for them.','Only on Tuesdays.','Ships don’t need lights.'],['You saved them all.','I only did what the light asked of me.','I was asleep the whole time.','Who?']]},
 {id:'spring',s:0,name:'A Very Small Dragon',lines:[['You’re… a dragon?','A very small one. I mostly toast marshmallows.','I am a cloud.','No, I’m a teapot.'],['Can you fly?','Only downhill.','Every Wednesday at noon.','I’m afraid of the sky.'],['Will you stay?','If there are marshmallows, always.','Never, goodbye forever.','I must return to the sea.']]},
 {id:'summer',s:1,name:'Midsummer at Mirror Lake',lines:[['The lake is singing tonight.','It always sings when the fireflies come home.','It’s just the frogs.','Lakes can’t sing.'],['Make a wish on the water.','I wish for this summer to last forever.','I wish for rain.','I don’t believe in wishes.'],['The sun is rising.','Then let’s watch it, together.','Let’s go inside.','I’ve seen it before.']]},
 {id:'sea',s:1,name:'The Mermaid and the Baker',lines:[['What is this… bread?','The best thing on land. Try it warm.','A kind of fish.','Nobody knows.'],['I can’t stay out of the water long.','Then I’ll bake by the shore every morning.','Then leave.','That’s your problem.'],['Will you remember me?','Every time the oven smells of salt.','Who are you?','Probably not.']]},
 {id:'harvest',s:2,name:'The Scarecrow Who Wanted to Dance',lines:[['Why do you stand so still?','No one ever asked me to dance.','I’m guarding the corn.','I’m very tired.'],['May I have this dance?','I thought you’d never ask!','Not right now.','I have no feet.'],['The harvest moon is up.','Then let’s dance till it sets.','Then it’s bedtime.','Moons are boring.']]},
 {id:'leaves',s:2,name:'Where the Leaves Go',lines:[['Where do the leaves go in winter?','Into the ground, to dream about spring.','To the city.','Nobody cares.'],['Will they come back?','Every single year, a little greener.','Never.','Only the red ones.'],['Then I won’t be sad.','No. Just wait with them.','I will be very sad.','Leaves are silly.']]},
 {id:'snow',s:3,name:'The Snowfox’s Lantern',lines:[['Who left this lantern in the snow?','A little fox, for anyone lost tonight.','The wind did.','It’s mine, give it back.'],['Will it last until morning?','As long as someone carries it home.','No, it’s already out.','Lanterns don’t last.'],['Thank you, little fox.','Go on, now. Someone is waiting for you.','You’re welcome, human.','Shoo.']]},
 {id:'yule',s:3,name:'Twelve Nights of Cocoa',lines:[['Is it really the twelfth night?','The last one, and the warmest.','No, it’s Tuesday.','I’ve lost count.'],['Is there more cocoa?','There’s always more cocoa.','We ran out.','Cocoa is for children.'],['Same time next year?','Same time, same mugs, same friends.','Probably not.','I’m moving away.']]}];
const SELLERS=[{id:'seeds',name:'A seed-seller from the hills',icon:'🌱',price:40,what:'3 rare seeds for your farm'},{id:'pantry',name:'A cheesemonger and her cart',icon:'🧀',price:30,what:'a pantry bundle: milk, eggs, butter and flour'},
 {id:'fabric',name:'A cloth merchant',icon:'🧵',price:35,what:'a fabric from another season'},{id:'toy',name:'A toymaker passing through',icon:'🪀',price:25,what:'a toy from another season'}];
const FLAVOURS=[['vanilla','Vanilla',-1,'#fbf2df'],['choc','Chocolate',-1,'#7a4f3e'],['straw','Strawberry',0,'#f39aa8'],['honey','Honey lavender',0,'#e7d6ff'],['mango','Mango',1,'#f4c24a'],['mint','Mint chip',1,'#a6f0d8'],
 ['maple','Maple pecan',2,'#c98a4a'],['pumpkin','Pumpkin spice',2,'#ee9a4b'],['peppermint','Peppermint',3,'#ffd6de'],['gingerbread','Gingerbread',3,'#a06d4d']];
const TOPPINGS=[['sprinkles','Sprinkles'],['cherry','A cherry'],['fudge','Hot fudge'],['berries','Fresh berries']];
const SUNDAES={'choc|vanilla|fudge':'The Classic','straw|vanilla|sprinkles':'Pink Parade','honey|straw|berries':'Spring Meadow','mango|mint|cherry':'Lighthouse Sunset','mango|vanilla|berries':'Beach Day',
 'maple|pumpkin|fudge':'Harvest Moon','choc|maple|cherry':'The Woodsman','gingerbread|peppermint|sprinkles':'Snowglobe','choc|peppermint|fudge':'Fireside','honey|vanilla|cherry':'Grandma’s Porch'};
const SKY=[{id:'hare',s:0,name:'The Spring Hare',stars:[[.2,.7],[.35,.45],[.5,.4],[.62,.25],[.7,.45],[.85,.6]]},{id:'kite',s:0,name:'The Kite',stars:[[.5,.15],[.7,.4],[.5,.65],[.3,.4],[.5,.15],[.55,.9]]},{id:'bell',s:0,name:'The Bluebell',stars:[[.5,.15],[.35,.4],[.3,.7],[.5,.8],[.7,.7],[.65,.4]]},
 {id:'swan',s:1,name:'The Swan',stars:[[.15,.3],[.35,.45],[.55,.5],[.75,.4],[.9,.2],[.55,.85]]},{id:'lantern',s:1,name:'The Lantern',stars:[[.5,.1],[.35,.3],[.35,.7],[.65,.7],[.65,.3],[.5,.1]]},{id:'boat',s:1,name:'The Little Boat',stars:[[.15,.55],[.85,.55],[.7,.75],[.3,.75],[.15,.55],[.5,.15]]},
 {id:'acorn',s:2,name:'The Acorn',stars:[[.3,.3],[.7,.3],[.75,.55],[.5,.85],[.25,.55],[.3,.3]]},{id:'owl',s:2,name:'The Owl',stars:[[.3,.2],[.5,.35],[.7,.2],[.75,.6],[.5,.85],[.25,.6]]},{id:'leaf',s:2,name:'The Falling Leaf',stars:[[.2,.8],[.4,.6],[.5,.3],[.7,.15],[.75,.45],[.4,.6]]},
 {id:'fox',s:3,name:'The Snowfox',stars:[[.15,.6],[.3,.3],[.45,.5],[.6,.3],[.75,.55],[.9,.7]]},{id:'kettle',s:3,name:'The Kettle',stars:[[.25,.75],[.25,.45],[.5,.3],[.75,.45],[.75,.75],[.9,.4]]},{id:'crown',s:3,name:'The Winter Crown',stars:[[.15,.7],[.25,.3],[.4,.55],[.5,.2],[.6,.55],[.75,.3],[.85,.7]]}];
const RIDES=[['horse','🐴','Painted horse'],['swan','🦢','Swan'],['rabbit','🐇','Rabbit'],['fox','🦊','Fox'],['deer','🦌','Deer'],['bear','🐻','Bear'],['dragon','🐉','Dragon'],['unicorn','🦄','Unicorn']];
// ---------------------------------------------------------------- the seven places
const PLACES={
 theatre:{name:'The Lantern Theatre',keeper:{name:'Calliope',skin:'#f3c3a0',hair:'#b5652e',outfit:'#b5384f',kind:'dress',style:3},walls:['#5b2b3a','#6b3344'],floor:['#7a4f3e','#a06d4d'],hours:[600,1320],prompt:'THE STAGE · THE BOX OFFICE FOR TONIGHT’S SHOW'},
 market:{name:'The Market Hall',keeper:{name:'Rosie'},walls:['#f1e0c4','#e8d3b0'],floor:['#a06d4d','#c69868'],hours:[360,1200],prompt:'MARKET DAY IS SATURDAY · ROSIE’S GROCERY ALL WEEK'},
 icecream:{name:'The Scoop',keeper:{name:'Sunny',skin:'#eeb892',hair:'#d3a76b',outfit:'#f39aa8',kind:'apron',style:4},walls:['#fde4ec','#e6f6f0'],floor:['#fbf2df','#f39aa8'],hours:[600,1260],prompt:'BUILD A SUNDAE AT THE COUNTER'},
 bathhouse:{name:'Willow Springs Bathhouse',keeper:{name:'Mrs. Kaya',skin:'#c88d63',hair:'#e3e1e8',outfit:'#7dc0bc',kind:'sweater',style:0},walls:['#d9cbb0','#cbbb9c'],floor:['#9896a8','#c0beca'],hours:[420,1380],prompt:'TAP THE SPRING TO SOAK'},
 observatory:{name:'The Stargazer’s Dome',keeper:{name:'Professor Orrin',skin:'#8e5943',hair:'#c0beca',outfit:'#3d5a8f',kind:'sweater',style:0},walls:['#1f2a4f','#24305a'],floor:['#3b4a7a','#2e3b66'],hours:[1140,1560],prompt:'THE TELESCOPE · OPEN FROM 7PM'},
 gazebo:{name:'The Rose Gazebo',outdoor:true,hours:[0,1440],prompt:'TAP THE GAZEBO'},
 carousel:{name:'The Painted Carousel',outdoor:true,keeper:{name:'Mr. Tumble',skin:'#f3c3a0',hair:'#453536',outfit:'#e8bc65',kind:'overalls',style:2},hours:[540,1260],prompt:'TAP THE CAROUSEL TO RIDE'}};
const KEYS=Object.keys(PLACES);
function clean(raw){const r=obj(raw)?raw:{};return {seen:ids(r.seen),watchDay:num(r.watchDay,0,99999),rehearse:obj(r.rehearse)?Object.fromEntries(Object.entries(r.rehearse).filter(([k])=>PLAYS.some(p=>p.id===k)).map(([k,v])=>[k,num(v,0,99)])):{},rehDay:num(r.rehDay,0,99999),performed:ids(r.performed),
 marketWeek:num(r.marketWeek,-1,99999),bought:ids(r.bought),sundaes:ids(r.sundaes).filter(k=>SUNDAES[k]),scoopDay:num(r.scoopDay,0,99999),soakDay:num(r.soakDay,0,99999),soaks:num(r.soaks,0,99999),
 stars:ids(r.stars).filter(k=>SKY.some(c=>c.id===k)),skyDay:num(r.skyDay,0,99999),wishDay:num(r.wishDay,0,99999),married:num(r.married,0,99999),spouse:typeof r.spouse==='string'?r.spouse.slice(0,20):'',anniv:num(r.anniv,0,999),gazeboDay:num(r.gazeboDay,0,99999),
 rides:ids(r.rides).filter(k=>RIDES.some(x=>x[0]===k)),rideDay:num(r.rideDay,0,99999)}}
function setup(api){
 const SH=root.HearthShops.ART;
 const T=()=>{const s=api.getState();if(!s.town57||!Array.isArray(s.town57.seen))s.town57=clean(s.town57);return s.town57};
 const day=()=>api.getState().day,season=()=>api.getState().season%4,minute=()=>api.getState().minute%1440,year=d=>Math.floor((Math.max(1,d)-1)/28)+1;
 const kind=sc=>sc.slice(5),has=sc=>sc.startsWith('shop-')&&KEYS.includes(kind(sc));
 const openAt=k=>{const [a,b]=PLACES[k].hours,m=minute();return b>1440?(m>=a||m<b-1440):(m>=a&&m<b)};
 const S=sc=>{const P=PLACES[kind(sc)];return {name:P.name,title:'✦ '+P.name.toUpperCase()+' ✦',prompt:P.prompt,W:SH.WW,H:SH.WH,spawn:{x:480,y:820}}};
 const walkable=(sc,x,y)=>{const k=kind(sc);if(PLACES[k].outdoor)return x>90&&x<SH.WW-90&&y>380&&y<850&&!(Math.hypot(x-480,(y-470)*1.6)<190);if(k==='bathhouse')return x>90&&x<SH.WW-90&&y>560&&y<850;return SH.walkable(x,y)};
 const bounds=()=>({minx:90,maxx:SH.WW-90,miny:380,maxy:850});
 function hit(sc,x,y){const k=kind(sc);if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};if(!PLACES[k].outdoor&&Math.abs(x-660)<60&&y>140&&y<260)return {kind:'plaque',ax:640,ay:540};
  if(PLACES[k].outdoor){if(Math.hypot(x-480,(y-400)*1.2)<240)return {kind:'main',ax:480,ay:720};return null}
  if(k==='bathhouse'&&y>330&&y<560)return {kind:'main',ax:480,ay:600};if(k==='theatre'&&y<330)return {kind:'stage',ax:480,ay:560};if(k==='observatory'&&Math.abs(x-760)<140&&y<560)return {kind:'main',ax:740,ay:600};
  if(Math.abs(x-480)<200&&y>300&&y<570)return {kind:'main',ax:480,ay:580};return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(sc){const k=kind(sc),t=T();if(!t.seen.includes(k)){t.seen.push(k);api.save();const hello={theatre:'🎭 Calliope sweeps a bow. “Welcome to the Lantern! Curtain at six.”',market:'🧺 Rosie spreads her arms. “Can you believe it? A whole hall!”',icecream:'🍨 Sunny waves an ice cream scoop. “Two scoops and a topping, my friend!”',
  bathhouse:'♨️ Mrs. Kaya bows. “The water is warm. Leave your worries at the door.”',observatory:'🔭 Professor Orrin peers over his spectacles. “Ah! Come, the sky is clear tonight.”',gazebo:'🌹 Roses climb all over the little white gazebo. It smells like June.',carousel:'🎠 Mr. Tumble tips his hat as the music starts. “All aboard!”'}[k];if(hello)api.notify(hello)}}
 function act(sc,s){const k=kind(sc);if(s.kind==='exit')return api.leave();if(s.kind==='plaque')return api.plaque(k);
  if(!openAt(k))return api.notify(k==='observatory'?'🌙 The dome opens at 7 in the evening.':'🌙 Closed right now. Come back later.');
  ({theatre:theatre,market:market,icecream:scoop,bathhouse:soak,observatory:sky,gazebo:gazebo,carousel:carousel})[k](s.kind)}
 // ---------------------------------------------------------------- the theatre
 const playNow=()=>{const list=PLAYS.filter(p=>p.s===season());return list[Math.floor((day()-1)/7)%2]||list[0]};
 function theatre(spot){const t=T(),p=playNow(),m=minute(),reh=t.rehearse[p.id]||0,friday=day()%7===5;
  api.showModal('pl-theatre',`<div class="hh-panel"><header><span class="hh-ico">🎭</span><div><h2>${esc(p.name)}</h2><p>This week at the Lantern · Playbill ${t.seen.filter(x=>x.startsWith('play:')).length}/${PLAYS.length}</p></div></header>
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">🎟️</span><div><b>Watch tonight’s show</b><small>${m>=1080?'Curtain up! Find a seat.':'Curtain at 6pm'}</small></div><button data-act="pl-watch" ${m<1080||t.watchDay===day()?'disabled':''}>${t.watchDay===day()?'Seen':'Watch'}</button></div>
   <div class="hh-row"><span class="hh-emo">📜</span><div><b>Rehearse with the company</b><small>${reh}/3 rehearsals${t.performed.includes(p.id)?' · you’ve played this one':''}</small></div><button data-act="pl-rehearse" ${t.rehDay===day()?'disabled':''}>${t.rehDay===day()?'Tomorrow':'Rehearse'}</button></div>
   ${reh>=3&&!t.performed.includes(p.id)?`<div class="hh-row"><span class="hh-emo">🌟</span><div><b>Opening night</b><small>${friday&&m>=1080?'The village is in the seats!':'Friday from 6pm'}</small></div><button data-act="pl-perform" ${friday&&m>=1080?'':'disabled'}>Perform</button></div>`:''}</div></div>`)}
 function watch(){const t=T(),p=playNow();if(t.watchDay===day()||minute()<1080)return;t.watchDay=day();const key='play:'+p.id,first=!t.seen.includes(key);if(first)t.seen.push(key);api.changeNeed('fun',25);api.changeNeed('social',10);api.save();api.closeModal();
  api.notify(`🎭 ${p.name}: the audience laughs, gasps and claps until their hands sting.${first?' A new playbill for your collection!':''}`)}
 let quiz=null;
 function rehearse(){const t=T();if(t.rehDay===day())return;quiz={p:playNow(),i:0,ok:0};ask()}
 function ask(){const q=quiz,l=q.p.lines[q.i],opts=l.slice(1).map((x,i)=>({x,i})).sort((a,b)=>((a.x.length*7+day())%5)-((b.x.length*7+day())%5));
  api.showModal('pl-quiz',`<div class="hh-panel"><header><span class="hh-ico">📜</span><div><h2>Line ${q.i+1} of 3</h2><p>${esc(q.p.name)}</p></div></header><p class="hh-body"><b>Cue:</b> “${esc(l[0])}”</p>
   <div class="hh-list">${opts.map(o=>`<button class="hh-choice" data-act="pl-line" data-id="${o.i}">“${esc(o.x)}”</button>`).join('')}</div></div>`)}
 function line(i){const q=quiz;if(!q)return;if(Number(i)===0)q.ok++;q.i++;if(q.i<3)return ask();const t=T();t.rehDay=day();quiz=null;api.changeNeed('fun',8);
  if(q.ok>=2){t.rehearse[q.p.id]=Math.min(3,(t.rehearse[q.p.id]||0)+1);api.notify(`📜 ${q.ok}/3 lines perfect. Calliope beams. (${t.rehearse[q.p.id]}/3 rehearsals)`)}else api.notify(`📜 ${q.ok}/3 lines. “Again tomorrow, darling. Everyone forgets at first.”`);api.save();api.closeModal()}
 function perform(){const t=T(),p=playNow();if((t.rehearse[p.id]||0)<3||t.performed.includes(p.id)||day()%7!==5||minute()<1080)return;t.performed.push(p.id);for(const id of ['mabel','rosie','oliver','jun','bea','finn'])api.relationUp(id,3);api.changeNeed('fun',30);api.save();api.closeModal();
  api.notify(`🌟 You take your bow in ${p.name}. The whole village is on its feet! (+3♥ with everyone)`)}
 // ---------------------------------------------------------------- the market hall
 const marketDay=()=>day()%7===6&&minute()<840;
 const syncWeek=()=>{const t=T(),week=Math.floor(day()/7);if(t.marketWeek!==week){t.marketWeek=week;t.bought=[]}};
 function market(){const t=T();syncWeek();const coins=Math.floor(api.getState().coins);
  if(!marketDay())return api.showModal('pl-market',`<div class="hh-panel"><header><span class="hh-ico">🧺</span><div><h2>Rosie’s grocery</h2><p>The big hall is quiet. Saturday mornings it fills with travelling sellers.</p></div></header>
   <div class="hh-row"><span class="hh-emo">🧀</span><div><b>A pantry bundle</b><small>milk, eggs, butter and flour</small></div><button data-act="pl-buy" data-id="pantry" ${coins<30?'disabled':''}>🪙 30</button></div><p class="hh-note">🗓️ Market day: Saturday, 6am to 2pm.</p></div>`);
  api.showModal('pl-market',`<div class="hh-panel"><header><span class="hh-ico">🧺</span><div><h2>Market day!</h2><p>The hall is full of colour and chatter. You have 🪙 ${coins}.</p></div></header>
   <div class="hh-list">${SELLERS.map(x=>`<div class="hh-row${t.bought.includes(x.id)?' dim':''}"><span class="hh-emo">${x.icon}</span><div><b>${x.name}</b><small>${x.what}</small></div>${t.bought.includes(x.id)?'<span class="hh-tag">✓ Bought</span>':`<button data-act="pl-buy" data-id="${x.id}" ${coins<x.price?'disabled':''}>🪙 ${x.price}</button>`}</div>`).join('')}</div></div>`)}
 function buy(id){syncWeek();const t=T(),x=SELLERS.find(s=>s.id===id);if(!x||(marketDay()&&t.bought.includes(id))||(!marketDay()&&id!=='pantry'))return;if(api.getState().coins<x.price)return api.notify('Not quite enough coins.');api.coins(-x.price);if(marketDay())t.bought.push(id);
  let note='';if(id==='seeds'){const s=['starberry','moonmelon','sunpetal'][day()%3];api.addSeed?.(s,3);note=`3 ${s} seeds for your farm`}
  else if(id==='pantry'){for(const ing of ['milk','egg','butter','flour'])api.addIngredient?.(ing,1);note='a pantry bundle, delivered home'}
  else if(id==='fabric'){note=api.bonusFabric?.()||'a bolt of fabric for your shelf'}else if(id==='toy'){note=api.bonusToy?.()||'a toy for your shelf'}
  api.save();api.updateUI();api.notify(`🧺 You bought ${note}.`);market()}
 // ---------------------------------------------------------------- the ice cream parlour
 let sundae=[],top='';
 const flavours=()=>FLAVOURS.filter(f=>f[2]<0||f[2]===season());
 function scoop(){const t=T();if(t.scoopDay===day())return api.notify('🍨 One sundae a day keeps the dentist… happy. See you tomorrow!');
  api.showModal('pl-scoop',`<div class="hh-panel"><header><span class="hh-ico">🍨</span><div><h2>Build a sundae</h2><p>Two scoops and a topping · 🪙 8 · Sundae book ${t.sundaes.length}/${Object.keys(SUNDAES).length}</p></div></header>
   <div class="hh-bouquet">${[0,1].map(i=>sundae[i]?`<span style="--c:${FLAVOURS.find(f=>f[0]===sundae[i])[3]}"><i></i>${esc(FLAVOURS.find(f=>f[0]===sundae[i])[1])}</span>`:'<span class="empty">＋</span>').join('')}<span class="${top?'':'empty'}">${top?'✨ '+esc(TOPPINGS.find(x=>x[0]===top)[1]):'＋'}</span></div>
   <p class="hh-section">Scoops</p><div class="hh-seg hh-wrap">${flavours().map(f=>`<button data-act="pl-flavour" data-id="${f[0]}" ${sundae.length>=2?'disabled':''}>${esc(f[1])}</button>`).join('')}</div>
   <p class="hh-section">Topping</p><div class="hh-seg hh-wrap">${TOPPINGS.map(x=>`<button class="${top===x[0]?'on':''}" data-act="pl-top" data-id="${x[0]}">${x[1]}</button>`).join('')}</div>
   <div class="hh-seg"><button data-act="pl-eat" class="on" ${sundae.length===2&&top?'':'disabled'}>😋 Eat it</button><button data-act="pl-treat" ${sundae.length===2&&top?'':'disabled'}>🎁 Treat a friend</button><button data-act="pl-reset">↺</button></div></div>`)}
 function sundaeName(){return SUNDAES[[...sundae].sort().join('|')+'|'+top]}
 function serve(friend){const t=T();if(t.scoopDay===day()||sundae.length!==2||!top)return;if(api.getState().coins<8)return api.notify('You need 8 coins.');api.coins(-8);t.scoopDay=day();const n=sundaeName(),key=[...sundae].sort().join('|')+'|'+top,first=n&&!t.sundaes.includes(key);if(first)t.sundaes.push(key);
  if(friend){api.closeModal();sundae=[];top='';api.save();return api.showModal('pl-treat',`<div class="hh-panel"><header><span class="hh-ico">🍨</span><div><h2>${n?esc(n):'A sundae'} for…</h2><p>${first?'A new sundae for your book! ':''}Who’s the lucky one?</p></div></header><div class="hh-seg hh-wrap">${api.friends().map(f=>`<button data-act="pl-treat-to" data-id="${f.id}">${esc(f.name)}</button>`).join('')}</div></div>`)}
  api.changeNeed('hunger',20);api.changeNeed('fun',15);sundae=[];top='';api.save();api.closeModal();api.notify(`🍨 ${n?n+'!':'Delicious.'} ${first?'A new sundae for your book!':''}`)}
 // ---------------------------------------------------------------- the bathhouse
 const bathers=()=>{const all=['mabel','rosie','oliver','jun','bea','finn'];return [all[day()%6],all[(day()*5+2)%6]].filter((v,i,a)=>a.indexOf(v)===i)};
 function soak(){const t=T();if(t.soakDay===day())return api.notify('♨️ You’re still pink from this morning’s soak. Tomorrow!');t.soakDay=day();t.soaks++;
  api.changeNeed('energy',40);api.changeNeed('fun',10);for(const id of bathers())api.relationUp(id,3);const kids=api.kids().filter(k=>k.stage>=1&&k.stage<3);for(const k of kids)api.bond(k.id,5);api.save();
  api.notify(`♨️ The warm water melts every ache. ${bathers().map(api.npcName).join(' and ')} are soaking too, and you talk about everything and nothing (+3♥ each).${kids.length?' The children splash in the shallow end (bond +5).':''}${season()===3?' Snow falls into the steam.':''}`)}
 // ---------------------------------------------------------------- the observatory
 const tonight=()=>{const list=SKY.filter(c=>c.s===season());return list[day()%list.length]};
 let traced=[];
 function sky(){const t=T(),c=tonight(),shower=day()%14===0;traced=[];
  api.showModal('pl-sky',`<div class="hh-panel"><header><span class="hh-ico">🔭</span><div><h2>${t.stars.includes(c.id)?esc(c.name):'Tonight’s constellation'}</h2><p>Tap the stars in order, starting from the brightest. Star journal ${t.stars.length}/${SKY.length}</p></div></header>
   <div class="hh-sky">${c.stars.map((p,i)=>`<button data-act="pl-star" data-id="${i}" style="left:${p[0]*100}%;top:${p[1]*100}%" class="${i===0?'bright':''}"></button>`).join('')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" id="hhSkyLines"></svg></div>
   ${shower&&t.wishDay!==day()?'<button class="hh-primary" data-act="pl-wish">🌠 A meteor shower! Make a wish</button>':''}</div>`)}
 function star(i){const c=tonight(),n=Number(i);const want=traced.length;const p=c.stars[n];if(!p)return;
  const ok=c.stars.findIndex((q,j)=>j>=want&&q[0]===p[0]&&q[1]===p[1])===want||(c.stars[want]&&c.stars[want][0]===p[0]&&c.stars[want][1]===p[1]);
  if(!ok){traced=[];api.notify('🌌 Not that one. Start again from the brightest star.');return redraw()}traced.push(n);redraw();
  if(traced.length===c.stars.length){const t=T(),first=!t.stars.includes(c.id);if(first)t.stars.push(c.id);t.skyDay=day();api.changeNeed('fun',12);api.save();
   setTimeout(()=>{api.closeModal();api.notify(`✨ ${c.name}!${first?' A new page in your star journal.':' Like an old friend.'}${t.stars.length===SKY.length&&first?' Every constellation! The Professor gives you his brass compass (+100 coins).':''}`);if(t.stars.length===SKY.length&&first)api.coins(100)},600)}}
 function redraw(){const svg=root.document?.getElementById('hhSkyLines');if(!svg)return;const c=tonight();let d='';traced.forEach((n,k)=>{const p=c.stars[n];d+=(k?'L':'M')+(p[0]*100)+' '+(p[1]*100)+' '});svg.innerHTML=d?`<path d="${d}" stroke="#fff3a8" stroke-width="1.2" fill="none"/>`:'';
  root.document.querySelectorAll('.hh-sky button').forEach((b,i)=>b.classList.toggle('lit',traced.includes(i)))}
 function wish(){const t=T();if(day()%14!==0||t.wishDay===day())return;t.wishDay=day();api.coins(30);api.changeNeed('fun',15);api.save();api.closeModal();api.notify('🌠 You wish with your whole heart. Something good is coming. (+30 coins)')}
 // ---------------------------------------------------------------- the gazebo
 function gazebo(){const t=T(),p=api.partner(),d=day(),married=t.married&&t.spouse===p&&p;
  if(!p)return api.notify('🌹 A lovely spot to sit and listen to the bees. Someday, perhaps, a wedding.');
  const n=api.npcName(p);
  if(!married)return api.showModal('pl-gazebo',`<div class="hh-panel"><header><span class="hh-ico">💍</span><div><h2>Under the roses</h2><p>${esc(n)} is waiting by the gazebo.</p></div></header>
   <p class="hh-body">The village could gather here on the lawn, with the roses all around. Will you ask ${esc(n)} to marry you?</p>
   <div class="hh-seg"><button class="on" data-act="pl-marry">💍 Ask</button><button data-act="ch-close">Not today</button></div></div>`);
  const years=year(d)-year(t.married),due=years>t.anniv&&d-t.married>=28;
  api.showModal('pl-gazebo',`<div class="hh-panel"><header><span class="hh-ico">🌹</span><div><h2>${esc(api.name())} & ${esc(n)}</h2><p>Married Year ${year(t.married)} · ${t.anniv} anniversar${t.anniv===1?'y':'ies'}</p></div></header>
   ${due?'<button class="hh-primary" data-act="pl-anniv">💐 Celebrate your anniversary</button>':`<p class="hh-note">💗 ${t.gazeboDay===d?'You sat here together today.':'Sit a while together under the roses.'}</p>${t.gazeboDay===d?'':'<button class="hh-primary" data-act="pl-sit">🌹 Sit together</button>'}`}</div>`)}
 function marry(){const t=T(),p=api.partner();if(!p||(t.married&&t.spouse===p))return;t.married=day();t.spouse=p;t.anniv=0;api.relationUp(p,15);for(const id of ['mabel','rosie','oliver','jun','bea','finn'])if(id!==p)api.relationUp(id,2);api.changeNeed('fun',40);api.changeNeed('social',30);api.save();api.memory?.(`${api.name()} married ${api.npcName(p)}`);
  api.showModal('pl-wedding',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">💒</span><div><h2>Just married!</h2><p>The Rose Gazebo · Year ${year(day())}</p></div></header>
   <p class="hh-body">${esc(api.npcName(p))} says yes before you finish asking. The whole village turns up with flowers and pies, Bea plays the fiddle, and petals rain down from the roses as you dance on the lawn until the stars come out.</p>
   <button class="hh-primary" data-act="ch-close">💗 Forever</button></div>`)}
 function sit(){const t=T(),p=api.partner();if(!p||t.gazeboDay===day())return;t.gazeboDay=day();api.relationUp(p,3);api.changeNeed('social',12);api.save();api.closeModal();api.notify(`🌹 You and ${api.npcName(p)} sit under the roses and say nothing at all for a long, happy while.`)}
 function anniv(){const t=T(),p=api.partner();if(!p)return;const years=year(day())-year(t.married);if(years<=t.anniv)return;t.anniv=years;api.relationUp(p,10);api.changeNeed('fun',20);api.save();api.closeModal();api.notify(`💐 ${years} year${years>1?'s':''} together! ${api.npcName(p)} has kept every single petal from your wedding.`)}
 // ---------------------------------------------------------------- the carousel
 function carousel(){const t=T();if(t.rideDay===day())return api.notify('🎠 One ride a day, says Mr. Tumble. Otherwise you’ll get dizzy!');const unlocked=Math.min(RIDES.length,2+t.rides.length);
  api.showModal('pl-ride',`<div class="hh-panel"><header><span class="hh-ico">🎠</span><div><h2>Pick your ride</h2><p>${t.rides.length} different animals ridden · each new one opens the next</p></div></header>
   <div class="hh-seg hh-wrap">${RIDES.map(([k,e,n],i)=>i<unlocked?`<button data-act="pl-ride" data-id="${k}">${e} ${n}${t.rides.includes(k)?' ✓':''}</button>`:'<button disabled>❔</button>').join('')}</div></div>`)}
 function ride(k){const t=T(),r=RIDES.find(x=>x[0]===k);if(!r||t.rideDay===day())return;t.rideDay=day();if(!t.rides.includes(k))t.rides.push(k);api.changeNeed('fun',20);const kids=api.kids().filter(x=>x.stage>=1&&x.stage<3);for(const c of kids)api.bond(c.id,5);api.save();api.closeModal();
  api.notify(`🎠 Round and round on the ${r[2].toLowerCase()}, up and down to the music!${kids.length?' The children shriek with joy (bond +5).':''}`)}
 // ---------------------------------------------------------------- drawing the rooms
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P,k=kind(sc),C=PLACES[k],R=SH.R;
  if(C.outdoor){const SE=HP.SEASONS[season()];R(g,SE.g[2],-300,-300,SH.WW+600,SH.WH+600);for(let y=0;y<SH.WH;y+=18)for(let x=0;x<SH.WW;x+=18){const n=Math.sin(x*.05+y*.07)+Math.cos(x*.03-y*.05);if(n>.8)R(g,SE.g[3],x,y,18,18);if(n<-1)R(g,SE.g[1],x,y,18,18)}
   R(g,P.p3,440,600,80,SH.WH);for(let k2=0;k2<14;k2++)HP.drawProp(g,{type:'tree',x:40+k2*70,y:140+(k2%2)*30,kind:k2%3},season(),tick);return true}
  SH.room(g,P,C.walls[0],C.walls[1],C.floor[0],C.floor[1]);SH.plaque(g,P,660,220);
  if(k==='theatre'){R(g,P.out,150,40,660,290);R(g,'#7a1f2e',156,46,648,40);for(let i=0;i<12;i++)R(g,i%2?'#9a2b3e':'#7a1f2e',156+i*54,86,54,200);R(g,'#4a2a1a',156,286,648,40);R(g,'#f4d05c',156,286,648,6);for(let i=0;i<10;i++){g.globalAlpha=.6+.4*Math.sin(tick*3+i);R(g,'#fff3a8',180+i*64,300,10,10)}g.globalAlpha=1}
  if(k==='observatory'){g.fillStyle='#0d1330';g.beginPath();g.arc(480,330,330,Math.PI,0);g.fill();for(let i=0;i<60;i++){g.globalAlpha=.5+.5*Math.sin(tick*2+i);R(g,'#ffffff',Math.round((170+((i*97)%620))/3)*3,Math.round((40+((i*53)%280))/3)*3,3,3)}g.globalAlpha=1}
  if(k==='bathhouse'){g.fillStyle='#3b2b3a';g.beginPath();g.ellipse(480,450,330,110,0,0,Math.PI*2);g.fill();g.fillStyle='#9896a8';g.beginPath();g.ellipse(480,450,320,102,0,0,Math.PI*2);g.fill();g.fillStyle='#4a959d';g.beginPath();g.ellipse(480,455,295,88,0,0,Math.PI*2);g.fill();g.fillStyle='#7dc0bc';g.beginPath();g.ellipse(450,440,200,50,0,0,Math.PI*2);g.fill()}
  if(k==='market'){for(let i=0;i<4;i++){const x=140+i*190;R(g,P.out,x,240,150,90);for(let j=0;j<6;j++)R(g,j%2?['#d9475e','#579a57','#5f7fe0','#e8bc65'][i]:'#fbf2df',x+3+j*24,243,24,30);R(g,P.w2,x+3,280,144,47);for(let j=0;j<5;j++)R(g,['#d9475e','#f4d05c','#7db862','#ee9a4b','#a29be2'][(i+j)%5],x+12+j*26,292,18,14)}}
  if(k==='icecream'){for(let i=0;i<10;i++){const f=FLAVOURS[i];R(g,P.out,140+i*68,250,54,40);R(g,f[3],143+i*68,253,48,34);R(g,'rgba(255,255,255,.4)',146+i*68,256,20,8)}}
  return true}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P,k=kind(sc),C=PLACES[k],R=SH.R,items=[];
  if(C.outdoor){if(k==='gazebo')items.push({y:470,d:()=>drawGazebo(g,P,480,470,tick)});else items.push({y:470,d:()=>drawCarousel(g,P,480,470,tick,openAt('carousel'))});
   if(k==='carousel'&&C.keeper&&openAt(k))items.push({y:620,d:()=>HP.drawCharacter(g,C.keeper,700,620,'front',false,'happy',tick)});
   if(k==='gazebo'&&api.partner())items.push({y:640,d:()=>{const n=api.npc(api.partner());if(n)HP.drawCharacter(g,n,620,640,'front',false,'happy',tick)}})}
  else{const keeper=C.keeper.skin?C.keeper:api.npc('rosie');
   if(k==='bathhouse'){bathers().forEach((id,i)=>{const n=api.npc(id);if(n)items.push({y:450,d:()=>{HP.drawCharacter(g,n,380+i*200,470,'front',false,'happy',tick);R(g,'#4a959d',340+i*200,440,80,40);R(g,'#7dc0bc',350+i*200,440,60,6)}})});
    items.push({y:500,d:()=>{for(let i=0;i<10;i++){const t=(tick*.3+i*.1)%1;g.globalAlpha=.35*(1-t);R(g,'#ffffff',Math.round((240+i*48+Math.sin(tick+i)*10)/3)*3,Math.round((440-t*160)/3)*3,12,12)}g.globalAlpha=1}});if(openAt(k))items.push({y:600,d:()=>HP.drawCharacter(g,keeper,820,600,'front',false,'happy',tick)})}
   else if(k==='observatory'){items.push({y:560,d:()=>{R(g,P.out,690,380,40,180);R(g,'#c0beca',696,386,28,170);g.save();g.translate(710,380);g.rotate(-0.7);R(g,P.out,-20,-140,40,150);R(g,'#e0b84a',-14,-134,28,140);R(g,'#3b2b3a',-16,-146,32,12);g.restore()}});if(openAt(k))items.push({y:600,d:()=>HP.drawCharacter(g,keeper,560,600,'front',false,'happy',tick)})}
   else{items.push({y:520,d:()=>{if(openAt(k)&&keeper)HP.drawCharacter(g,keeper,480,470,'front',false,'happy',tick);SH.counter(g,P,k==='icecream'?'#fde4ec':P.w2,k==='icecream'?'#f39aa8':P.w1,P.w3);
     if(k==='icecream'){for(let i=0;i<3;i++){R(g,P.out,350+i*60,440,30,36);R(g,'#e8bc65',356+i*60,452,18,24);R(g,FLAVOURS[(i+day())%10][3],352+i*60,436,26,20)}}
     if(k==='theatre'){R(g,P.out,560,440,90,40);R(g,'#f4d05c',564,444,82,32);g.fillStyle=P.out;g.font='11px sans-serif';g.fillText('TICKETS',580,465)}
     if(k==='market'){for(let i=0;i<6;i++)R(g,['#d9475e','#f4d05c','#7db862','#ee9a4b','#a29be2','#fbf2df'][i],330+i*48,452,36,28)}}});
    if(k==='theatre'){for(let r=0;r<2;r++)for(let i=0;i<6;i++)items.push({y:640+r*80,d:()=>{R(g,P.out,170+i*110+(i>2?60:0),620+r*80,70,40);R(g,'#9a2b3e',174+i*110+(i>2?60:0),624+r*80,62,20)}})}}}
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,openAt(k),k==='observatory'?'OPENS AT 7PM':'CLOSED')}
 function drawGazebo(g,P,x,y,tick){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a*3,y+b*3,w*3,h*3)};
  R(P.out,-44,-4,88,8);R('#e3e1e8',-43,-3,86,6);for(const px of [-40,-20,0,20,38]){R(P.out,px-1,-60,5,57);R('#fbf2df',px,-60,3,57)}
  for(let r=0;r<14;r++){const w=96-r*6.5|0;R(P.out,-w/2-1|0,-82+r*1.6|0,w+2,2);R(r%2?'#fbf2df':'#f7f2ea',-w/2|0,-81+r*1.6|0,w,2)}R(P.out,-2,-92,5,10);R('#f4d05c',-2,-94,5,3);
  for(let i=0;i<30;i++){const px=-44+((i*29)%88),py=-62+((i*17)%60);R(i%3?'#579a57':'#d9475e',px,py,2,2);if(i%3===0)R('#ee9fb4',px+1,py-1,1,1)}}
 function drawCarousel(g,P,x,y,tick,on){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a*3,y+b*3,w*3,h*3)};const t=on?tick:0;
  g.fillStyle=P.out;g.beginPath();g.ellipse(x,y,170,40,0,0,Math.PI*2);g.fill();g.fillStyle='#c69868';g.beginPath();g.ellipse(x,y,164,36,0,0,Math.PI*2);g.fill();
  R(P.out,-3,-80,6,80);R('#f4d05c',-2,-80,4,80);
  for(let i=0;i<8;i++){const a=t*.8+i/8*Math.PI*2,px=Math.cos(a)*48,py=Math.sin(a)*10,z=Math.sin(a);if(z<0)continue;const bob=Math.round(Math.sin(t*3+i)*2);R(P.out,px-1,-70,2,60+py);R(['#fbf2df','#ee9fb4','#a9c6f7','#fff3a8'][i%4],px-6,-28+bob+py,12,8);R(P.out,px-6,-20+bob+py,12,1)}
  for(let r=0;r<12;r++){const w=120-r*9;for(let s=0;s<8;s++){const sw=w/8;R(s%2?'#d9475e':'#fbf2df',-w/2+s*sw|0,-100+r*1.8|0,Math.ceil(sw),2)}}R(P.out,-2,-108,5,8);R('#f4d05c',-3,-112,7,4)}
 const lamps=sc=>kind(sc)==='carousel'||kind(sc)==='gazebo'?[{type:'lamp',x:300,y:600},{type:'lamp',x:660,y:600}]:[];
 function handle(action,id){
  if(action==='pl-watch')return watch();if(action==='pl-rehearse')return rehearse();if(action==='pl-line')return line(id);if(action==='pl-perform')return perform();
  if(action==='pl-buy')return buy(id);if(action==='pl-flavour'){if(sundae.length<2&&flavours().some(f=>f[0]===id))sundae.push(id);return scoop()}if(action==='pl-top'){if(TOPPINGS.some(x=>x[0]===id))top=id;return scoop()}if(action==='pl-reset'){sundae=[];top='';return scoop()}
  if(action==='pl-eat')return serve(false);if(action==='pl-treat')return serve(true);if(action==='pl-treat-to'){api.relationUp(id,5);api.closeModal();return api.notify(`🍨 ${api.npcName(id)} gets ice cream on their nose and doesn’t mind at all (+5♥).`)}
  if(action==='pl-star')return star(id);if(action==='pl-wish')return wish();if(action==='pl-marry')return marry();if(action==='pl-sit')return sit();if(action==='pl-anniv')return anniv();if(action==='pl-ride')return ride(id)}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,exitTown:true,isOpen:sc=>openAt(kind(sc)),state:T,married:()=>{const t=T();return t.married&&t.spouse===api.partner()?t.married:0}}
}
// ---------------------------------------------------------------- a proper front for every place (in the village)
// R draws in art pixels relative to the lot's top-left (66 × 63). Each front: roof, walls, windows, a door and a sign.
function front(id,R,P,tick){
 const base=(roofA,roofB,wall,trim)=>{R(P.out,1,10,64,19);for(let r=0;r<6;r++)R(r%2?roofA:roofB,2+r,11+r*3,62-r*2,3);R(P.out,3,28,60,33);R(wall,4,29,58,31);R(trim,4,29,58,2);R(P.out,2,60,62,3);R(P.s2,3,60,60,2)};
 const door=(c,x=39)=>{R(P.out,x,36,14,25);R(c,x+1,37,12,24);R(P.gold,x+10,48,2,2)};const win=(x,y,w,h,inner)=>{R(P.out,x,y,w,h);R(inner||P.t3,x+1,y+1,w-2,h-2);R(P.c3,x+Math.floor(w/2),y+1,1,h-2)};
 if(id==='tailor'){base('#8e4f8c','#a768a5','#f1e0c4','#fbf2df');win(6,36,26,18,'#e7d6ff');R(P.out,15,39,8,14);R('#f7b6c8',16,40,6,10);R(P.out,18,37,2,3);door('#8e4f8c');for(let i=0;i<7;i++)R(i%2?'#c3aef0':'#fbf2df',5+i*4,32,4,3);R(P.out,55,33,8,8);R('#fbf2df',56,34,6,6);R('#8e4f8c',58,35,1,4);return}
 if(id==='studio'){base('#5f7fe0','#7d9ee8','#efe6fb','#ffffff');win(6,35,28,20,'#c9f6f8');for(let i=0;i<6;i++){const t=(tick*2+i)%6<1;R(['#ee9fb4','#fff3a8','#a6f0d8','#d3bdf5','#f39a86','#a9c6f7'][i],9+i*4,40+(i%2)*6,3,3);if(t)R('#ffffff',10+i*4,39+(i%2)*6,1,1)}door('#9c7ad9');R(P.out,54,32,10,10);R('#c9f6f8',55,33,8,8);R('#ffffff',58,34,2,6);R('#ffffff',56,36,6,2);return}
 if(id==='school'){base('#b5384f','#d9475e','#e8c79a','#f1e0c4');R(P.out,27,0,12,12);R('#e8c79a',28,1,10,10);R(P.gold,31,4,4,4);R(P.out,26,-1,14,2);win(7,36,12,14);win(47,36,12,14);door('#7a4f3e',26);R(P.out,6,53,54,2);return}
 if(id==='toys'){base('#e0b84a','#f4d05c','#fbe7d9','#ffffff');win(6,35,28,20,'#fbf2df');R('#d9475e',9,46,5,6);R('#5f7fe0',16,44,6,8);R('#7db862',24,47,6,5);R('#e8bc65',30,41,3,11);door('#d9475e');for(let i=0;i<8;i++)R(i%2?'#d9475e':'#fbf2df',4+i*7,31,7,3);return}
 if(id==='theatre'){base('#7a1f2e','#9a2b3e','#f1e0c4','#f4d05c');R(P.out,4,30,58,8);R('#3b2b3a',5,31,56,6);for(let i=0;i<14;i++){const on=Math.floor(tick*4+i)%3>0;R(on?'#fff3a8':'#c69868',6+i*4,32,2,2)}win(6,40,12,14,'#b5384f');win(48,40,12,14,'#b5384f');door('#7a1f2e',25);R(P.out,24,36,18,1);return}
 if(id==='market'){R(P.out,0,14,66,16);for(let i=0;i<11;i++)R(i%2?'#7a4f3e':'#a06d4d',1+i*6,15,6,14);R(P.out,2,28,62,33);R('#f1e0c4',3,29,60,31);for(let i=0;i<4;i++){const x=5+i*15;R(P.out,x,36,12,14);R(['#d9475e','#579a57','#5f7fe0','#e8bc65'][i],x+1,37,10,4);R('#fbf2df',x+1,41,10,8);R(['#d9475e','#f4d05c','#7db862','#ee9a4b'][i],x+3,45,6,3)}R(P.out,25,50,16,11);R('#7a4f3e',26,51,14,10);R(P.out,2,60,62,3);return}
 if(id==='icecream'){base('#f39aa8','#fad0da','#e6f6f0','#ffffff');for(let i=0;i<8;i++)R(i%2?'#a6f0d8':'#fad0da',4+i*7,30,7,4);win(6,36,26,18,'#fbf2df');for(let i=0;i<3;i++){R('#e8bc65',10+i*7,46,4,6);R(['#f39aa8','#fbf2df','#7a4f3e'][i],9+i*7,42,6,4)}door('#f39aa8');R(P.out,54,14,8,14);R('#e8bc65',56,21,4,7);R('#fad0da',55,15,6,6);return}
 if(id==='bathhouse'){R(P.out,0,12,66,8);R('#3d5a8f',1,13,64,6);R(P.out,4,18,58,6);R('#3d5a8f',5,19,56,4);R(P.out,4,26,58,35);R('#d9cbb0',5,27,56,34);for(let i=0;i<5;i++)R(P.w1,6+i*12,27,2,34);R(P.out,24,38,18,23);R('#3d5a8f',25,39,16,22);R('#fbf2df',27,41,12,4);
  for(let i=0;i<4;i++){const t=(tick*.5+i*.25)%1;R('#ffffff',50+i*3+Math.round(Math.sin(tick+i)),8-Math.round(t*10),2,2)}R(P.out,2,60,62,3);return}
 if(id==='observatory'){R(P.out,4,28,58,33);R('#e3e1e8',5,29,56,32);for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(144-r*r)*4.6);R(P.out,33-w/2-1|0,28-r*1.6|0,w+2,2);R(r%2?'#c0beca':'#e3e1e8',33-w/2|0,28-r*1.6|0,w,2)}R('#3b2b3a',30,10,6,18);R(P.out,40,4,4,14);R('#e0b84a',41,5,2,12);door('#3d5a8f',26);win(8,38,10,10,'#1f2a4f');win(48,38,10,10,'#1f2a4f');R(P.out,2,60,62,3);return}
 if(id==='gazebo'){const RR=R;RR(P.out,4,58,58,4);RR('#e3e1e8',5,58,56,3);for(const px of [8,22,36,50,58]){RR(P.out,px,30,3,28);RR('#fbf2df',px,30,2,28)}for(let r=0;r<10;r++){const w=60-r*5;RR(P.out,33-w/2-1|0,14+r*1.6|0,w+2,2);RR(r%2?'#fbf2df':'#f7f2ea',33-w/2|0,14+r*1.6|0,w,2)}RR('#f4d05c',32,10,3,4);
  for(let i=0;i<24;i++)RR(i%3?'#579a57':'#d9475e',4+((i*23)%58),30+((i*13)%26),2,2);return}
 if(id==='carousel'){for(let r=0;r<10;r++){const w=62-r*5;for(let s=0;s<8;s++)R(s%2?'#d9475e':'#fbf2df',33-w/2+s*w/8|0,10+r*1.8|0,Math.ceil(w/8),2)}R('#f4d05c',31,6,4,4);R(P.out,6,28,54,2);
  for(let i=0;i<6;i++){const a=tick*.8+i/6*Math.PI*2,px=33+Math.round(Math.cos(a)*22),bob=Math.round(Math.sin(tick*3+i));R(P.out,px,29,1,20);R(['#fbf2df','#ee9fb4','#a9c6f7'][i%3],px-3,42+bob,7,5)}R(P.out,4,55,58,6);R('#c69868',5,56,56,4);R(P.out,2,60,62,3);return}
 base('#727086','#9896a8','#f1e0c4','#fbf2df');door(P.w1)}
root.HearthTown57={setup,clean,PLACES,PLAYS,SUNDAES,SKY,RIDES,front};
})(typeof window!=='undefined'?window:globalThis);
