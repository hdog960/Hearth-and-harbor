/* Hearth & Harbor v5.9 — The Skyport: Maplewood gets an airfield, and the first city to fly to.
 *   After about twenty hours in Maplewood, a little red biplane bumps down in Clover Meadow. Its pilot, Skye Marlow,
 *     flies the mail between towns and has never found anywhere to land near Maplewood. Say yes, and the woods east
 *     of the Willowrun (Skyfield) come down for a runway, a hangar, a control tower and a little terminal, built in
 *     three stages you chip in for, with a ribbon to cut and a plaque by the door.
 *   The Skyport (scene 'shop-skyport'): the departures board, Skye's Skylark on the apron, the hangar (sightseeing
 *     flights over Maplewood) and the Travel Album kiosk. Flights are 🪙 30 return and take an hour and a half.
 *   The cities open one at a time. This update brings the first, Sunspire (scene 'city-sunspire'), a desert town of
 *     adobe and starry skies: Marisol's pottery, Zahra's spice and weave stalls, Teo's guitar by the well, a cactus
 *     garden that blooms by season, and the old bell tower for stargazing. Get to know its three residents; once you
 *     are close friends with one, you can ask them to move to Maplewood. You pick the empty lot, a house goes up, and
 *     they become your neighbour (one from each city, and they can back the Village Charter's dreams).
 * Saved as state.skyport. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const ids=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&(!ok||ok(x))))].slice(0,60):[];
// ---------------------------------------------------------------- content
const UNLOCK_HOURS=20,UNLOCK_MS=UNLOCK_HOURS*3600000;
const STAGES=[['Clearing the field and rolling a grass runway',260,2],['The hangar and the control tower',340,3],['The terminal, the departures board and a windsock',420,3]];
const FARE=30,FLIGHT=90,FIRST_FLIGHT=420,LAST_FLIGHT=1080,SIGHT_FARE=20;
const SKYE={name:'Skye Marlow',skin:'#f1c6a2',hair:'#c9643b',outfit:'#8a5a3c',kind:'overalls',style:1};
const CITIES=[
 {id:'sunspire',name:'Sunspire',icon:'🌵',blurb:'A desert town of adobe walls, a spice market and the starriest sky you ever saw.',ready:true},
 {id:'meridian',name:'Meridian',icon:'🏙️',blurb:'A big city of tall buildings, a little subway, cafés and a theatre district.'},
 {id:'coralita',name:'Coralita',icon:'🏝️',blurb:'An island of beaches, a boardwalk, snorkelling and a lighthouse.'},
 {id:'bramblefield',name:'Bramblefield',icon:'🌾',blurb:'Farm country: red barns, the county fair and fields of gold.'},
 {id:'neonhaven',name:'Neon Haven',icon:'🌃',blurb:'Neon streets in the rain, an arcade and noodle stalls that never close.'}];
// Sunspire's residents. hearts run 0-100; a chat a day, a favourite gift, and three stories as you get closer.
const PEOPLE={
 marisol:{city:'sunspire',name:'Marisol Reyes',first:'Marisol',role:'potter',skin:'#c98f6a',hair:'#2e211c',outfit:'#d9734a',kind:'apron',style:1,likes:'honey',likeName:'a jar of Maplewood honey',
  lines:['“Clay remembers every hand that touched it. That’s why I never hurry.”','“The kiln is still warm from last night. Feel the wall, it’s like a sleeping cat.”','“Sunspire red comes from the mesas. I dig it myself, a bucket at a time.”','“Every pot cracks a little in the fire. The good ones crack in interesting places.”','“You have clay on your nose. No, the other side. Perfect.”'],
  chapters:['Marisol shows you a little lopsided bowl on the top shelf. “My first pot. I was nine. My grandmother kept it on her table for thirty years, and every time I visited she ate her breakfast out of it, just to make me laugh.”',
   'Marisol wipes her hands slowly. “I nearly left Sunspire once. A big gallery in the city wanted me. I packed, I bought the ticket… and then the kiln needed firing, and then the next one did. I’m glad. But I do wonder, sometimes, what it’s like to wake up somewhere green.”',
   'Marisol turns the wheel without any clay on it, just watching it spin. “I make things to be used, you know? Not to sit behind glass. A bowl is only finished when somebody eats soup out of it.” She smiles at you. “You use things. I like that about you.”'],
  invite:'“Maplewood? With the lake, and the orchards, and the rain?” Marisol laughs, and then she doesn’t. “I could dig new clay there. River clay is soft and grey. I’ve always wanted to try it.” She takes off her apron and folds it. “Yes. Find me a little spot. I’ll bring the wheel.”',
  home:['“I found clay down by the Willowrun. Grey and silky. I’m in love.”','“It rained all night and I just sat at the window listening. We don’t get rain like this at home.”','“Your neighbours keep bringing me jam. I keep giving them bowls to put it in. It’s a very good system.”','“I miss the stars over the mesas. But the fireflies here are nearly as good.”'],
  gift:['A little cup in Sunspire red','A honey pot with a bee on the lid','A spoon rest shaped like a leaf']},
 teo:{city:'sunspire',name:'Teo Vega',first:'Teo',role:'guitarist',skin:'#b07a55',hair:'#1f1712',outfit:'#3f7fa6',kind:'sweater',style:2,likes:'berry',likeName:'a punnet of berries',
  lines:['“Every town has a song. Sunspire’s goes slow in the afternoon and fast after dark.”','“Requests? I know eleven songs and nine of them are about the moon.”','“The well has the best echo in the desert. Listen.” He plucks one string, and the plaza rings.','“I wrote a song about a lizard once. He was very handsome.”','“If you hum it, I can play it. Unless you hum it badly. Then I play it worse, to be kind.”'],
  chapters:['Teo spins his guitar round to show you the back. It is covered in tiny carved names. “Everyone who ever taught me a song. My abuelo is the big one, here. He taught me the first chord with a broom handle, because we couldn’t afford strings.”',
   'Teo stops playing halfway through a song. “I’ve been writing one of my own for three years. I can’t find the ending. Every time I get close, it turns into somebody else’s song.” He shrugs. “Maybe it needs somewhere new.”',
   'One evening Teo plays you something you’ve never heard. It’s slow, and warm, and it sounds a little like your village. “That’s the start of it,” he says, not looking up. “The song. I think it’s about the people who come to visit. Turns out that’s you.”'],
  invite:'Teo plays a long, hopeful chord. “A village with a lake, and a theatre stage, and people who stay up late?” He grins. “My song still needs its ending. I think it’s in Maplewood.” He slings the guitar over his shoulder. “Pick me a spot near somewhere people walk past. A song needs ears.”',
  home:['“Maplewood mornings have birds that sing in harmony. I’m stealing all of them.”','“I played on my front step last night and three neighbours brought chairs.”','“I finished the song. Well, nearly. One verse to go. It’s a good problem to have.”','“The frogs by the lake keep perfect time. Better than my old drummer.”'],
  gift:['A song he wrote about your house','A guitar pick carved from cactus wood','A little tin of desert honey candies']},
 zahra:{city:'sunspire',name:'Zahra Haddad',first:'Zahra',role:'spice and weave merchant',skin:'#a8714f',hair:'#3a2620',outfit:'#7b4fa0',kind:'dress',style:3,likes:'apple',likeName:'a basket of apples',
  lines:['“Smell this one. No, close your eyes first. There. Now you’re somewhere else.”','“Every rug on my stall took a whole season. I count the seasons in rugs.”','“The secret to bargaining is to enjoy it. Then everybody wins.”','“My saffron comes from my aunt’s fields. She sends me one tin a year and a very long letter.”','“Red for courage, blue for calm, gold for luck. Which do you need today?”'],
  chapters:['Zahra unrolls a small, faded rug and smooths it with both hands. “My mother wove this the year I was born. Every colour is a wish for me. This blue, she said, was for a patient heart. I am still waiting for it to work.”',
   'Zahra counts coins into a little box, then stops. “The market was my mother’s. When she grew tired, I took it on. Some days I love it. Some days I wish I could weave all day and sell nothing at all.” She laughs. “Don’t tell my customers.”',
   'Zahra hands you a tiny woven bracelet, still warm from her hands. “For a friend who keeps coming back. In Sunspire we say a friend is someone who knows the way to your door in the dark.” She ties it on your wrist herself.'],
  invite:'Zahra looks at her loom for a long moment. “A village with orchards and wool and a market hall waiting to be built?” Her eyes go bright. “I could weave with apple bark dye. And mornings with no customers at all.” She laughs. “Yes. Find me somewhere with good light for the loom.”',
  home:['“I dyed wool with your apple bark. It came out the colour of a sunset. I cried a little.”','“The children here ask me to tell them stories about camels. I have met one camel. It was very rude.”','“I wove a little rug with your village on it. The lake took a whole week.”','“Morning light in Maplewood is soft, like milk. Perfect for weaving.”'],
  gift:['A tin of saffron from her aunt','A woven coaster with a sun on it','A bundle of cinnamon sticks tied with red thread']}};
const PERSON_IDS=Object.keys(PEOPLE),MOVER_PREFIX='sky-';
const CHAPTER_AT=[15,35,60],INVITE_AT=60;
// Sunspire's things to do
const SHAPES=[['bowl','🥣','Bowl'],['vase','🏺','Vase'],['jug','🫗','Jug'],['plate','🍽️','Plate']];
const GLAZES=[['turquoise','Turquoise','#3fb6b0'],['sunset','Sunset orange','#e8774a'],['sand','Desert sand','#e6c08c'],['cobalt','Cobalt blue','#3a5fb0']];
const POT_FEE=15;
const WOVEN=[['blanket','🟥','A striped wool blanket',30],['rug','🟧','A little sun rug',35],['basket','🧺','A coiled grass basket',25],['cushion','🟪','A tasselled cushion',30],['hanging','⭐','A desert star wall hanging',40],['scarf','🧣','A scarf dyed with cactus fruit',28]];
const SPICE_FEE=12;
const SONGS=[['The Road to Sunspire','a slow, dusty song about coming home'],['Nine Moons','one of his nine songs about the moon'],['The Handsome Lizard','the lizard song. It is very silly and you love it'],
 ['Cactus Flower Waltz','a waltz. Two old neighbours get up and dance'],['The Lamplighter','a quiet one about the man who lights the plaza lanterns'],['Abuelo’s Broom','the first song he ever learned, on a broom handle']];
const BLOOMS=[[0,'pricklypear','🌼','Prickly pear blossoms, butter yellow'],[0,'hedgehog','🌸','Hedgehog cactus flowers, hot pink'],[1,'saguaro','🤍','A saguaro crown of white flowers'],[1,'cholla','💮','Cholla blooms, the colour of lemonade'],
 [2,'barrel','🧡','A barrel cactus ringed in orange'],[2,'agave','🌾','An agave spike, tall as a lamp post'],[3,'christmas','❤️','Desert Christmas cactus, bright red fruit'],[3,'moon','🌙','A night-blooming moonflower, open till dawn']];
const STARS=[['coyote','🐺','The Coyote','the howling coyote over the eastern mesa'],['kiln','🔥','The Kiln','a ring of seven stars that potters wish on'],['lizard','🦎','The Lizard','Teo’s handsome lizard, flicking its tail'],
 ['camel','🐪','The Rude Camel','Zahra insists it is facing away on purpose'],['guitar','🎸','The Guitar','six stars in a row, like strings'],['road','🛣️','The Long Road','a river of faint stars running all the way to Maplewood']];
const VIEWS=['Wildflowers have come up between the rocks, purple and gold, and the mesas are bright red in the sun.','The desert shimmers in the heat. Far off, a hawk circles over the long road.',
 'The cottonwoods along the dry creek have turned gold. Somebody is roasting chiles in the market.','A dusting of snow on the mesas! The whole desert looks surprised.'];
const SIGHTS=['Maplewood from the air: blossom everywhere, every garden a little pink square, and Mirror Lake flashing in the sun.','Maplewood from the air: green as a salad, kites over the meadow, and boats like seeds on the lake.',
 'Maplewood from the air: red and gold woods all round, chimney smoke, and somebody waving from the orchard.','Maplewood from the air: white roofs, the lake frozen at the edges, and every window glowing.'];
const SEASONS=['Spring','Summer','Autumn','Winter'];
// ---------------------------------------------------------------- saving
const STATES=['arrived','building','ready','open'],MOVER_STATES=['lot','building','home'];
function clean(raw,lotIds){const r=obj(raw)?raw:{},st=STATES.includes(r.st)?r.st:'';
 const out={st,arriveDay:num(r.arriveDay,0,99999),stage:num(r.stage,0,STAGES.length-1),paid:r.paid===true,due:num(r.due,0,99999),lent:num(r.lent,0,99999),
  openDay:num(r.openDay,0,99999),founder:String(r.founder||'').slice(0,24),seen:r.seen===true,flights:num(r.flights,0,99999),
  sightDay:num(r.sightDay,0,99999),sights:ids(r.sights,x=>/^[0-3]$/.test(x)),stamps:ids(r.stamps,x=>CITIES.some(c=>c.id===x)),
  hearts:{},chat:{},gift:{},chapters:{},
  pots:ids(r.pots,x=>SHAPES.some(s=>x.startsWith(s[0]+'-'))&&GLAZES.some(g=>x.endsWith('-'+g[0]))&&x.split('-').length===2),potDay:num(r.potDay,0,99999),
  woven:ids(r.woven,x=>WOVEN.some(w=>w[0]===x)),spiceDay:num(r.spiceDay,0,99999),songs:num(r.songs,0,SONGS.length),songDay:num(r.songDay,0,99999),
  blooms:ids(r.blooms,x=>BLOOMS.some(b=>b[1]===x)),bloomDay:num(r.bloomDay,0,99999),stars:ids(r.stars,x=>STARS.some(s=>s[0]===x)),towerDay:num(r.towerDay,0,99999),
  postDay:num(r.postDay,0,99999),postcards:num(r.postcards,0,99999),wishDay:num(r.wishDay,0,99999),movers:[]};
 if(st!=='building'){out.stage=0;out.paid=false;out.due=0}
 const h=obj(r.hearts)?r.hearts:{},c=obj(r.chat)?r.chat:{},g=obj(r.gift)?r.gift:{},ch=obj(r.chapters)?r.chapters:{};
 for(const id of PERSON_IDS){out.hearts[id]=num(h[id],0,100);out.chat[id]=num(c[id],0,99999);out.gift[id]=num(g[id],0,99999);out.chapters[id]=num(ch[id],0,3)}
 const okLot=l=>typeof l==='string'&&(!Array.isArray(lotIds)||lotIds.includes(l)),cities=new Set(),lots=new Set();
 for(const m of Array.isArray(r.movers)?r.movers:[]){if(!obj(m)||!PEOPLE[m.id]||!MOVER_STATES.includes(m.st))continue;const city=PEOPLE[m.id].city;if(cities.has(city))continue;
  const mv={id:m.id,st:m.st,lot:'',due:num(m.due,0,99999),day:num(m.day,0,99999),chat:num(m.chat,0,99999),gift:num(m.gift,0,99999)};
  if(mv.st!=='lot'){if(okLot(m.lot)&&!lots.has(m.lot)){mv.lot=m.lot;lots.add(m.lot)}else mv.st='lot'}
  cities.add(city);out.movers.push(mv)}
 return out}
// ---------------------------------------------------------------- the game side
function setup(api){
 const HT=root.HearthTown,SH=root.HearthShops.ART,RR=SH.R,F=HT.SKYFIELD;
 const T=()=>{const s=api.getState();if(!s.skyport||!obj(s.skyport.hearts))s.skyport=clean(s.skyport);return s.skyport};
 const st=()=>api.getState(),day=()=>st().day,season=()=>((st().season%4)+4)%4,minute=()=>((st().minute%1440)+1440)%1440,year=d=>Math.floor((Math.max(1,d)-1)/28)+1;
 const PORT='shop-skyport',CITY='city-sunspire',has=sc=>sc===PORT||sc===CITY,isOpen=()=>T().st==='open';
 const coinsNow=()=>Math.floor(st().coins),night=()=>{const m=minute();return m>=1140||m<330};
 const skyeHere=()=>minute()>=420&&minute()<1140;// 7am to 7pm at the Skyport
 const lotOf=id=>HT.LOTS.find(l=>l.id===id);
 const mover=id=>T().movers.find(m=>m.id===id),cityMover=city=>T().movers.find(m=>PEOPLE[m.id].city===city);
 const away=id=>!!mover(id);// once someone has said yes to Maplewood, they are not in their city any more
 const P0=()=>root.HearthPixel?.P;
 let landing=false,pickShape='',said='';
 // ---------------------------------------------------------------- time passes
 function check(){const s=T();if(s.st||api.playMs()<UNLOCK_MS)return false;s.st='arrived';s.arriveDay=day();api.save();api.refresh();
  api.notify('✈️ A little red biplane just bumped down in Clover Meadow! Its pilot looks like she could use a friendly face.');return true}
 function tick(){const s=T(),d=day();
  if(s.st==='building'&&s.paid&&d>=s.due){s.paid=false;s.stage++;
   if(s.stage>=STAGES.length){s.st='ready';s.stage=0;s.due=0;api.notify('🎀 The Skyport is finished! Walk over to Skyfield for the opening.')}
   else api.notify(`🏗️ The builders finished “${STAGES[s.stage-1][0].toLowerCase()}” at the Skyport. Next: ${STAGES[s.stage][0].toLowerCase()}.`);api.save();api.refresh()}
  for(const m of s.movers)if(m.st==='building'&&d>=m.due){m.st='home';m.day=d;api.save();api.refresh();
   api.notify(`🏡 ${PEOPLE[m.id].first} has moved into a new house on ${lotOf(m.lot)?.name||'a lot in the village'}! Go and say hello.`)}
  check()}
 // open Skyfield on load if the Skyport has been begun (call before the village is built)
 function apply(){return ['building','ready','open'].includes(T().st)?HT.openSkyfield():false}
 // ---------------------------------------------------------------- Skye, and building the Skyport
 function skye(){const s=T();if(s.st==='ready')return opening();if(s.st==='open')return enterPort();
  if(s.st==='arrived')return api.showModal('sp-skye',`<div class="hh-panel"><header><span class="hh-ico">🛩️</span><div><h2>A pilot in Clover Meadow</h2><p>Skye Marlow, with grass in her goggles</p></div></header>
   <p class="hh-body">“Hello! Sorry about your daisies. I’m Skye. I fly the mail between towns, and every time I pass over Maplewood I think, what a lovely little place, what a shame there’s nowhere to land.” She pats the biplane’s wing. “So today I just… landed anyway.”</p>
   <p class="hh-body">“The flat ground east of the river would make a perfect airfield. A runway, a hangar, a little terminal. Then I could fly you anywhere. There’s a desert town called Sunspire I think you’d love, and I’m mapping the way to four more.”</p>
   <p class="hh-note">✨ A skyport for Maplewood: flights to new cities, one at a time, with new friends in each of them.</p>
   <p class="hh-section">How it happens</p><ol class="hh-steps-list"><li>The woods east of the Willowrun are cleared for Skyfield</li><li>Help build it in three stages</li><li>Cut the ribbon, and fly</li></ol>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-yes">✈️ “Let’s build a skyport!”</button><button class="hh-link" data-act="ch-close">Maybe another time</button></div></div>`);
  if(s.st==='building')return api.showModal('sp-skye',`<div class="hh-panel"><header><span class="hh-ico">🛩️</span><div><h2>Skye Marlow</h2><p>Waiting for her runway</p></div></header>
   <p class="hh-body">${s.paid?'“I can hear the rollers from here! A few more days and I can park somewhere that isn’t a flowerbed.”':'“The field is marked out east of the river. Chip in at the site on Airfield Road, off the end of Main Street, and the builders can start.”'}</p>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-site">🏗️ How’s the Skyport coming?</button></div></div>`)}
 function begin(){const s=T();if(s.st!=='arrived')return;Object.assign(s,{st:'building',stage:0,paid:false,due:0});HT.openSkyfield();api.closeModal();api.save();api.rebuild();
  api.notify('🌲 Skyfield is marked out east of the river, along a new Airfield Road off the end of Main Street. Chip in for the first stage at the site.');site()}
 function site(){const s=T();if(s.st==='ready')return opening();if(s.st!=='building')return;const left=Math.max(0,s.due-day()),cost=STAGES[s.stage][1];
  const pips=STAGES.map((x,i)=>`<div class="hh-row${i<s.stage?' dim':''}"><span class="hh-emo">${i<s.stage?'✅':i===s.stage?'🏗️':'◻️'}</span><div><b>${esc(x[0])}</b><small>${i<s.stage?'Done':i===s.stage?(s.paid?(left?`Builders at work · ${left} day${left>1?'s':''} to go`:'Finishing up tonight'):`Needs 🪙 ${x[1]} to begin`):`🪙 ${x[1]}`}</small></div></div>`).join('');
  api.showModal('sp-site',`<div class="hh-panel"><header><span class="hh-ico">✈️</span><div><h2>Maplewood Skyport</h2><p>Building site · Skyfield, off Airfield Road</p></div></header>
   <div class="hh-list">${pips}</div>
   ${s.paid?(s.lent===day()?'<p class="hh-note">💪 You helped the builders today. Come back tomorrow.</p>':'<div class="hh-actions"><button class="hh-primary" data-act="sp-help">💪 Lend a hand (saves a day)</button></div>')
    :`<p class="hh-note">You have 🪙 ${coinsNow()}.</p><div class="hh-actions"><button class="hh-primary" data-act="sp-pay" ${coinsNow()<cost?'disabled':''}>Chip in 🪙 ${cost}</button></div>`}
   <p class="hh-note">🛩️ Skye says the first city, Sunspire, is a short hop over the hills.</p></div>`)}
 function pay(){const s=T();if(s.st!=='building'||s.paid)return;const x=STAGES[s.stage];if(st().coins<x[1])return api.notify('Not quite enough coins yet. A café shift or a village trade will help.');
  api.coins(-x[1]);s.paid=true;s.due=day()+x[2];api.save();api.updateUI();api.refresh();api.notify(`🔨 The builders get started: ${x[0].toLowerCase()}.`);site()}
 function help(){const s=T();if(s.st!=='building'||!s.paid||s.lent===day())return;s.lent=day();s.due=Math.max(day(),s.due-1);api.changeNeed('energy',-12);api.changeNeed('fun',5);api.save();
  api.notify('💪 You haul timber and hold ladders all afternoon. Skye brings everyone lemonade. The Skyport is a day closer!');site()}
 function opening(){const s=T();if(s.st!=='ready')return;const d=day();
  api.showModal('sp-open',`<div class="hh-panel hh-opening"><header><span class="hh-ico">🎀</span><div><h2>Opening day!</h2><p>Maplewood Skyport</p></div></header>
   <p class="hh-body">The whole village walks out to Skyfield. The windsock fills, the hangar doors roll open, and Skye taxis the Skylark down the runway with streamers flying from both wings. She hands you the big scissors.</p>
   <div class="hh-plaque"><small>THIS SKYPORT WAS FOUNDED BY</small><b>${esc(api.founder())}</b><small>Year ${year(d)} · ${SEASONS[Math.floor((Math.max(1,d)-1)/7)%4]}</small></div>
   <p class="hh-note">✨ Flights to Sunspire every day from 7am to 6pm, sightseeing over Maplewood, and a Travel Album to fill.</p><button class="hh-primary" data-act="sp-open-done">✂️ Cut the ribbon</button></div>`)}
 function finishOpening(){const s=T();if(s.st!=='ready')return;Object.assign(s,{st:'open',openDay:day(),founder:api.founder()});api.coins(50);api.changeNeed('fun',20);api.changeNeed('social',15);
  for(const f of api.friends())api.relationUp(f.id,2);api.closeModal();api.save();api.updateUI();api.refresh();api.memory?.(`${api.founder()} opened Maplewood Skyport`);
  api.notify('🎉 Maplewood Skyport is open! The village gave you 🪙 50 as thanks. Step inside to see the departures board.')}
 function plaque(){const s=T();if(s.st!=='open')return;
  api.showModal('sp-plaque',`<div class="hh-panel"><div class="hh-plaque"><small>MAPLEWOOD SKYPORT</small><small>FOUNDED BY</small><b>${esc(s.founder)}</b><small>Year ${year(s.openDay)} · ${SEASONS[Math.floor((Math.max(1,s.openDay)-1)/7)%4]}</small></div><p class="hh-note">With Skye Marlow, who landed in the daisies.</p></div>`)}
 function enterPort(){if(!isOpen())return site();api.go(PORT)}
 // ---------------------------------------------------------------- flights
 const canFly=()=>isOpen()&&skyeHere()&&minute()>=FIRST_FLIGHT&&minute()<LAST_FLIGHT;
 function departures(){const s=T(),m=minute();
  const why=!skyeHere()?'Skye has gone home for the night. The first flight is at 7am.':m>=LAST_FLIGHT?'The last flight of the day left at 6pm. Come back in the morning.':'';
  api.showModal('sp-dep',`<div class="hh-panel"><header><span class="hh-ico">🛫</span><div><h2>Departures</h2><p>${why?esc(why):`Skye flies the Skylark. 🪙 ${FARE} there and back, about an hour and a half each way. You have 🪙 ${coinsNow()}.`}</p></div></header>
   <div class="hh-list">${CITIES.map(c=>c.ready?`<div class="hh-row"><span class="hh-emo">${c.icon}</span><div><b>${esc(c.name)}</b><small>${esc(c.blurb)}${s.stamps.includes(c.id)?' · ✓ visited':''}</small></div><button data-act="sp-fly" data-id="${c.id}" ${canFly()&&coinsNow()>=FARE?'':'disabled'}>Fly 🪙 ${FARE}</button></div>`
    :`<div class="hh-row dim"><span class="hh-emo">${c.icon}</span><div><b>${esc(c.name)}</b><small>${esc(c.blurb)} Skye is still mapping the way there.</small></div><span class="hh-tag">Soon</span></div>`).join('')}</div>
   <p class="hh-note">🕖 Flights leave from 7am until 6pm. Skye flies you home whenever you’re ready.</p></div>`)}
 function fly(id){const c=CITIES.find(x=>x.id===id);if(!c?.ready||!canFly())return;if(st().coins<FARE)return api.notify(`The fare is 🪙 ${FARE}.`);
  const s=T();api.coins(-FARE);s.flights++;st().minute+=FLIGHT;api.changeNeed('fun',10);api.save();api.updateUI();
  api.showModal('sp-flying',`<div class="hh-panel hh-letter"><header><span class="hh-ico">✈️</span><div><h2>Up and away</h2><p>The Skylark, bound for ${esc(c.name)}</p></div></header>
   <p class="hh-body">The Skylark rattles down the runway and lifts, and Maplewood shrinks to a toy village below you: the lake, the orchard, your own roof. Then hills, then more hills going gold, then red rock, and a long straight road through the desert.</p>
   <p class="hh-body">Skye shouts over the engine, “There it is!” A little town of rose-coloured walls sits at the foot of a mesa, with a bell tower in the middle like a candle on a cake.</p>
   <button class="hh-primary" data-act="sp-land" data-id="${c.id}">🛬 Land in ${esc(c.name)}</button></div>`)}
 function land(){api.closeModal();api.go(CITY)}
 function flyHome(){api.showModal('sp-home-fly',`<div class="hh-panel"><header><span class="hh-ico">🛩️</span><div><h2>Fly home?</h2><p>Skye is sitting on the wing, eating a prickly pear</p></div></header>
   <p class="hh-body">“Ready when you are! It’s about an hour and a half back to Maplewood.”</p>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-go-home">🛫 Fly home to Maplewood</button><button class="hh-link" data-act="ch-close">Stay a little longer</button></div></div>`)}
 function goHome(){st().minute+=FLIGHT;api.closeModal();landing=true;api.go(PORT);landing=false;api.save();api.notify('🛬 Home again. Maplewood smells of grass and rain after the desert.')}
 function hangar(){const s=T(),done=s.sightDay===day();
  api.showModal('sp-hangar',`<div class="hh-panel"><header><span class="hh-ico">🛠️</span><div><h2>The hangar</h2><p>Smells of engine oil and fresh paint</p></div></header>
   <p class="hh-body">The little yellow Buttercup sits inside with her cowling off. “She’s my sightseeing plane,” says Skye. “Twenty minutes over Maplewood, and you’ll see your whole life from above.”</p>
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">🌤️</span><div><b>A flight over Maplewood</b><small>${done?'You’ve been up today. The sky will be there tomorrow.':`Once a day · ${s.sights.length}/4 seasons seen from the air`}</small></div><button data-act="sp-sight" ${done||!skyeHere()||coinsNow()<SIGHT_FARE?'disabled':''}>🪙 ${SIGHT_FARE}</button></div></div>
   ${skyeHere()?'':'<p class="hh-note">🌙 Skye flies from 7am to 7pm.</p>'}</div>`)}
 function sight(){const s=T();if(s.sightDay===day()||!skyeHere()||!isOpen())return;if(st().coins<SIGHT_FARE)return api.notify(`A sightseeing flight is 🪙 ${SIGHT_FARE}.`);
  api.coins(-SIGHT_FARE);s.sightDay=day();const k=season(),first=!s.sights.includes(String(k));if(first)s.sights.push(String(k));api.changeNeed('fun',15);api.save();api.updateUI();api.closeModal();
  api.notify(`🌤️ ${SIGHTS[k]}${first?` (A new page for the Travel Album: ${s.sights.length}/4)`:''}`)}
 function windsock(){const w=['barely a breath','a gentle westerly','a brisk breeze from the hills','a gusty north wind'][(day()*3+season())%4];api.notify(`🎐 The windsock says ${w} today. “Good flying weather,” says Skye, who says that about every weather.`)}
 // ---------------------------------------------------------------- Sunspire's people
 // where each resident is right now (null: at home for the night, or moved to Maplewood)
 function where(id){if(away(id))return null;const m=minute();
  if(id==='marisol')return m>=480&&m<1080?{x:265,y:480}:m>=1080&&m<1260?{x:520,y:705}:null;
  if(id==='teo')return m>=600&&m<1320?{x:792,y:652}:null;
  if(id==='zahra')return m>=420&&m<1140?{x:1052,y:480}:m>=1140&&m<1290?{x:1010,y:612}:null;return null}
 const heartsOf=id=>T().hearts[id]||0;
 function heartsUp(id,n){const s=T();if(!PEOPLE[id])return;s.hearts[id]=Math.max(0,Math.min(100,(s.hearts[id]||0)+n))}
 const bar=n=>`<div class="sp-bar"><i style="width:${n}%"></i></div>`;
 const canInvite=id=>!away(id)&&!cityMover(PEOPLE[id].city)&&heartsOf(id)>=INVITE_AT&&T().chapters[id]>=3;
 const storyReady=id=>{const c=T().chapters[id];return c<3&&heartsOf(id)>=CHAPTER_AT[c]};
 function talk(id){const p=PEOPLE[id],s=T();if(!p||!where(id))return;const d=day(),chatted=s.chat[id]===d,gave=s.gift[id]===d,have=api.pantry(p.likes)>0,m=cityMover(p.city);
  const line=said||p.lines[(d+PERSON_IDS.indexOf(id))%p.lines.length];said='';
  const extra={marisol:['sp-pottery','🏺 Throw a pot'],teo:['sp-song','🎸 Ask for a song'],zahra:['sp-market','🧺 Browse the stalls']}[id];
  api.showModal('sp-talk',`<div class="hh-panel"><header><span class="hh-ico">${id==='marisol'?'🏺':id==='teo'?'🎸':'🧺'}</span><div><h2>${esc(p.name)}</h2><p>Sunspire’s ${esc(p.role)} · 💗 ${heartsOf(id)}/100</p></div></header>
   ${bar(heartsOf(id))}<p class="hh-body">${esc(line)}</p>
   <div class="hh-seg hh-wrap"><button data-act="sp-chat" data-id="${id}" ${chatted?'disabled':''}>💬 ${chatted?'Chatted today':'Chat'}</button>
    <button data-act="sp-gift" data-id="${id}" ${gave||!have?'disabled':''}>🎁 ${gave?'Gift given':have?'Give '+esc(p.likeName):'Loves '+esc(p.likeName)}</button>
    <button data-act="${extra[0]}">${extra[1]}</button></div>
   ${storyReady(id)?`<div class="hh-actions"><button class="hh-primary" data-act="sp-story" data-id="${id}">📖 ${esc(p.first)} wants to tell you something</button></div>`:''}
   ${canInvite(id)?`<div class="hh-actions"><button class="hh-primary" data-act="sp-invite" data-id="${id}">🏡 Ask ${esc(p.first)} to move to Maplewood</button></div>`:''}
   <p class="hh-note">${m?`🏡 ${esc(PEOPLE[m.id].first)} has moved to Maplewood. ${id===m.id?'':`${esc(p.first)} says Sunspire is home, but is glad you visit.`}`:s.chapters[id]>=3?(heartsOf(id)>=INVITE_AT?'💛 Close friends.':`💗 Close friends at ${INVITE_AT}.`):`📖 ${s.chapters[id]}/3 stories heard. The next at 💗 ${CHAPTER_AT[s.chapters[id]]}.`}</p></div>`)}
 function chat(id){const p=PEOPLE[id],s=T();if(!p||!where(id)||s.chat[id]===day())return;s.chat[id]=day();heartsUp(id,6);api.changeNeed('social',10);api.save();
  said=p.lines[(day()*7+PERSON_IDS.indexOf(id)*3+1)%p.lines.length];talk(id)}
 function gift(id){const p=PEOPLE[id],s=T();if(!p||!where(id)||s.gift[id]===day()||api.pantry(p.likes)<1)return;api.takeIngredient(p.likes);s.gift[id]=day();heartsUp(id,12);api.save();
  said=`${p.first} lights up. “For me? From Maplewood? Oh, you are a treasure.”`;talk(id)}
 function story(id){const p=PEOPLE[id],s=T();if(!p||!where(id)||!storyReady(id))return;const i=s.chapters[id];s.chapters[id]++;heartsUp(id,2);api.save();
  api.showModal('sp-story',`<div class="hh-panel hh-letter"><header><span class="hh-ico">📖</span><div><h2>${esc(p.first)}’s story</h2><p>Part ${i+1} of 3</p></div></header><p class="hh-body">${esc(p.chapters[i])}</p>
   <button class="hh-primary" data-act="sp-talk" data-id="${id}">💛 Thank you for telling me</button></div>`)}
 function invite(id){const p=PEOPLE[id];if(!p||!where(id)||!canInvite(id))return;
  api.showModal('sp-invite',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">🏡</span><div><h2>Come and live in Maplewood?</h2><p>${esc(p.name)}</p></div></header><p class="hh-body">${esc(p.invite)}</p>
   <p class="hh-note">🪧 Back in Maplewood, tap any empty lot to choose where ${esc(p.first)}’s house goes. The builders take two days.</p>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-invite-yes" data-id="${id}">🏡 “I’ll find you the perfect spot”</button><button class="hh-link" data-act="ch-close">Not just yet</button></div></div>`)}
 function inviteYes(id){const p=PEOPLE[id],s=T();if(!p||!canInvite(id))return;s.movers.push({id,st:'lot',lot:'',due:0,day:0,chat:0,gift:0});heartsUp(id,5);api.save();api.closeModal();
  api.memory?.(`${p.first} said yes to moving from ${CITIES.find(c=>c.id===p.city).name} to Maplewood`);
  api.notify(`🏡 ${p.first} is packing! Back in Maplewood, tap an empty lot (look for the little flags) to choose where the house goes.`)}
 // ---------------------------------------------------------------- Sunspire's places
 function pottery(){const s=T(),here=!!where('marisol')&&minute()<1080,done=s.potDay===day();
  if(away('marisol'))return api.notify('🏺 The Sun Kiln is quiet. Marisol has moved to Maplewood, and left the wheel to her cousin, who is still learning.');
  if(!here)return api.notify('🏺 The Sun Kiln is shut. Marisol throws pots from 8am until 6pm.');
  if(done)return api.notify('🏺 Your pot from today is drying on the shelf. Marisol says one a day is how you learn patience.');
  api.showModal('sp-pottery',`<div class="hh-panel"><header><span class="hh-ico">🏺</span><div><h2>The Sun Kiln</h2><p>Marisol’s pottery · 🪙 ${POT_FEE} for clay and a firing · ${s.pots.length}/16 on your shelf</p></div></header>
   <p class="hh-section">${pickShape?'Choose a glaze':'What will you throw?'}</p>
   <div class="hh-seg hh-wrap">${pickShape?GLAZES.map(g=>`<button data-act="sp-glaze" data-id="${g[0]}"><span style="color:${g[2]}">●</span> ${g[1]}</button>`).join(''):SHAPES.map(x=>`<button data-act="sp-shape" data-id="${x[0]}" ${coinsNow()<POT_FEE?'disabled':''}>${x[1]} ${x[2]}</button>`).join('')}</div>
   <div class="hh-chips">${SHAPES.flatMap(x=>GLAZES.map(g=>`<span title="${x[2]} · ${g[1]}" style="${s.pots.includes(x[0]+'-'+g[0])?`color:${g[2]}`:''}">${s.pots.includes(x[0]+'-'+g[0])?x[1]:'❔'}</span>`)).join('')}</div></div>`)}
 function shape(id){if(!SHAPES.some(x=>x[0]===id)||coinsNow()<POT_FEE)return;pickShape=id;pottery()}
 function glaze(id){const s=T(),g=GLAZES.find(x=>x[0]===id),x=SHAPES.find(y=>y[0]===pickShape);if(!g||!x||s.potDay===day()||!where('marisol')||minute()>=1080)return;
  if(st().coins<POT_FEE)return api.notify(`Clay and a firing are 🪙 ${POT_FEE}.`);api.coins(-POT_FEE);s.potDay=day();pickShape='';heartsUp('marisol',4);api.changeNeed('fun',12);api.changeNeed('energy',-5);
  const key=x[0]+'-'+g[0];let msg;
  if(!s.pots.includes(key)){s.pots.push(key);msg=`A ${g[1].toLowerCase()} ${x[2].toLowerCase()}! It wobbles only a little. Marisol fires it and wraps it for you (${s.pots.length}/16 on your shelf).`;
   if(s.pots.length===16){api.coins(100);msg+=' That’s every shape in every glaze! Marisol gives you her old wooden rib tool, and 🪙 100.'}}
  else{api.coins(20);msg=`Another ${g[1].toLowerCase()} ${x[2].toLowerCase()}. You already have one, so Marisol sells it in her window and hands you 🪙 20.`}
  api.save();api.updateUI();api.closeModal();api.notify('🏺 '+msg)}
 function market(){const s=T();if(away('zahra'))return api.notify('🧺 Zahra’s stalls are run by her nephew now. He mostly sells postcards of Zahra.');
  if(!where('zahra')||minute()>=1140)return api.notify('🧺 The stalls are covered up for the night. Zahra opens at 7am.');
  const sp=s.spiceDay===day();
  api.showModal('sp-market',`<div class="hh-panel"><header><span class="hh-ico">🧺</span><div><h2>Zahra’s spice and weave</h2><p>Sacks of red, gold and orange, and rugs hung like flags. You have 🪙 ${coinsNow()}.</p></div></header>
   <div class="hh-list"><div class="hh-row${sp?' dim':''}"><span class="hh-emo">🌶️</span><div><b>A spice bundle</b><small>herbs and an onion for your pantry, wrapped in paper</small></div>${sp?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-spice" ${coinsNow()<SPICE_FEE?'disabled':''}>🪙 ${SPICE_FEE}</button>`}</div>
   ${WOVEN.map(([id,emo,name,price])=>`<div class="hh-row${s.woven.includes(id)?' dim':''}"><span class="hh-emo">${emo}</span><div><b>${esc(name)}</b><small>${s.woven.includes(id)?'In your Travel Album':'Woven by Zahra'}</small></div>${s.woven.includes(id)?'<span class="hh-tag">✓</span>':`<button data-act="sp-weave" data-id="${id}" ${coinsNow()<price?'disabled':''}>🪙 ${price}</button>`}</div>`).join('')}</div></div>`)}
 function spice(){const s=T();if(s.spiceDay===day()||!where('zahra')||minute()>=1140)return;if(st().coins<SPICE_FEE)return api.notify('Not quite enough coins.');
  api.coins(-SPICE_FEE);s.spiceDay=day();api.addIngredient('herb',2);api.addIngredient('onion',1);heartsUp('zahra',2);api.save();api.updateUI();api.notify('🌶️ Zahra wraps a bundle of herbs and an onion in brown paper. “For your soup. Don’t tell me if you burn it.”');market()}
 function weave(id){const s=T(),w=WOVEN.find(x=>x[0]===id);if(!w||s.woven.includes(id)||!where('zahra')||minute()>=1140)return;if(st().coins<w[3])return api.notify('Not quite enough coins.');
  api.coins(-w[3]);s.woven.push(id);heartsUp('zahra',3);api.save();api.updateUI();api.notify(`🧺 ${w[2]}, rolled up and tied with string. (${s.woven.length}/${WOVEN.length} in your Travel Album)`);market()}
 function song(){const s=T();if(away('teo'))return api.notify('🎸 The well is quiet. Teo is playing his songs in Maplewood now.');
  if(!where('teo'))return api.notify('🎸 Teo has gone home. He plays by the well from 10am until 10pm.');
  if(minute()<1020)return api.notify('🎸 “Songs are for the evening,” says Teo, tuning. “Come back after five, when it cools down.”');
  if(s.songDay===day())return api.notify('🎸 Teo is playing for the plaza now. You hum along.');
  s.songDay=day();const first=s.songs<SONGS.length,x=SONGS[first?s.songs:(day()%SONGS.length)];if(first)s.songs++;heartsUp('teo',4);api.changeNeed('fun',15);api.changeNeed('social',6);api.save();api.closeModal();
  api.notify(`🎸 Teo plays “${x[0]}”, ${x[1]}.${first?` (A new song for your Travel Album: ${s.songs}/${SONGS.length})`:''}`)}
 function tower(){const s=T();if(s.towerDay===day())return api.notify('🔔 One climb up the bell tower a day is plenty for your knees.');const m=minute(),dark=m>=1200||m<300;s.towerDay=day();api.changeNeed('fun',10);api.changeNeed('energy',-6);
  if(dark){const left=STARS.filter(x=>!s.stars.includes(x[0]));let msg;if(left.length){const x=left[day()%left.length];s.stars.push(x[0]);msg=`Up by the bell, the desert sky is thick with stars. You trace ${x[3]}: ${x[2]}! (${s.stars.length}/${STARS.length} desert stars)`}
   else msg='You lie back under the bell and count shooting stars. You get to eleven before you lose count.';api.save();return api.notify('🌌 '+msg)}
  api.save();api.notify(`🔔 From the top of the old bell tower: ${VIEWS[season()]}${m>=1020?' Come back after 8pm for the stars.':''}`)}
 function cactus(){const s=T();if(s.bloomDay===day())return api.notify('🌵 You’ve walked the cactus garden today. The lizards are glad of the peace.');s.bloomDay=day();api.changeNeed('fun',8);
  const k=season(),left=BLOOMS.filter(b=>b[0]===k&&!s.blooms.includes(b[1]));let msg;
  if(left.length){const b=left[0];s.blooms.push(b[1]);msg=`${b[3]}! (${s.blooms.length}/${BLOOMS.length} blooms in your Travel Album)`}
  else msg=BLOOMS.some(b=>b[0]!==k&&!s.blooms.includes(b[1]))?'Nothing new in bloom this season. Other seasons bring other flowers.':'Every bloom of the desert year, and you’ve seen them all.';
  api.save();api.notify('🌵 You wander the cactus garden. '+msg)}
 function rack(){const s=T(),done=s.postDay===day(),fr=api.friends();
  api.showModal('sp-post',`<div class="hh-panel"><header><span class="hh-ico">💌</span><div><h2>Postcards of Sunspire</h2><p>A spinning rack outside the cantina · 🪙 5 with a stamp</p></div></header>
   ${done?'<p class="hh-note">✉️ You’ve sent a postcard today.</p>':`<p class="hh-section">Send one home to</p><div class="hh-seg hh-wrap">${fr.map(f=>`<button data-act="sp-send" data-id="${esc(f.id)}" ${coinsNow()<5?'disabled':''}>${esc(f.name)}</button>`).join('')}</div>`}
   <button class="hh-link" data-act="sp-album">📔 Your Travel Album</button></div>`)}
 function send(fid){const s=T();if(s.postDay===day()||!api.friends().some(f=>f.id===fid))return;if(st().coins<5)return;api.coins(-5);s.postDay=day();s.postcards++;api.relationUp(fid,3);api.save();api.updateUI();api.closeModal();
  api.notify(`💌 A postcard of the mesas is on its way to ${api.npcName(fid)}: “Wish you were here! The cactus flowers are showing off.”`)}
 function wish(){const s=T();if(s.wishDay===day())return api.notify('🪙 Your coin is already at the bottom of the well with everybody else’s wishes.');if(st().coins<1)return;
  api.coins(-1);s.wishDay=day();api.changeNeed('fun',4);api.save();api.updateUI();api.notify('🪙 You drop a coin in the old well and make a wish. It takes a very long time to plink.')}
 // ---------------------------------------------------------------- the Travel Album
 function album(){const s=T(),chips=(list,have)=>list.map(x=>`<span title="${have(x)?esc(x[2]||x[3]||''):'Not yet'}">${have(x)?x[1]:'❔'}</span>`).join('');
  api.showModal('sp-album',`<div class="hh-panel"><header><span class="hh-ico">📔</span><div><h2>Travel Album</h2><p>${s.flights} flight${s.flights===1?'':'s'} with Skye${s.postcards?` · ${s.postcards} postcard${s.postcards===1?'':'s'} home`:''}</p></div></header>
   <p class="hh-section">Passport stamps</p><div class="hh-chips">${CITIES.map(c=>`<span title="${esc(c.name)}">${s.stamps.includes(c.id)?c.icon:'❔'}</span>`).join('')}</div>
   <p class="hh-section">Friends far away</p><div class="hh-list">${PERSON_IDS.map(id=>{const p=PEOPLE[id],m=mover(id);return `<div class="hh-row"><span class="hh-emo">${id==='marisol'?'🏺':id==='teo'?'🎸':'🧺'}</span><div><b>${esc(p.name)}</b><small>${m?(m.st==='home'?'Lives in Maplewood now':'Moving to Maplewood'):'Sunspire'} · 💗 ${heartsOf(id)}/100 · 📖 ${s.chapters[id]}/3</small></div></div>`}).join('')}</div>
   <p class="hh-section">Pottery · ${s.pots.length}/16</p><div class="hh-chips">${SHAPES.flatMap(x=>GLAZES.map(g=>`<span style="${s.pots.includes(x[0]+'-'+g[0])?`color:${g[2]}`:''}">${s.pots.includes(x[0]+'-'+g[0])?x[1]:'❔'}</span>`)).join('')}</div>
   <p class="hh-section">Woven treasures · ${s.woven.length}/${WOVEN.length}</p><div class="hh-chips">${chips(WOVEN,x=>s.woven.includes(x[0]))}</div>
   <p class="hh-section">Desert blooms · ${s.blooms.length}/${BLOOMS.length}</p><div class="hh-chips">${BLOOMS.map(b=>`<span title="${s.blooms.includes(b[1])?esc(b[3]):SEASONS[b[0]]}">${s.blooms.includes(b[1])?b[2]:'❔'}</span>`).join('')}</div>
   <p class="hh-section">Desert stars · ${s.stars.length}/${STARS.length}</p><div class="hh-chips">${chips(STARS,x=>s.stars.includes(x[0]))}</div>
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">🎸</span><div><b>Teo’s songs</b><small>${s.songs}/${SONGS.length}${s.songs?': '+SONGS.slice(0,s.songs).map(x=>esc(x[0])).join(' · '):''}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🌤️</span><div><b>Maplewood from the air</b><small>${SEASONS.filter((x,i)=>s.sights.includes(String(i))).join(' · ')||'Take a sightseeing flight from the hangar'} (${s.sights.length}/4)</small></div></div></div>
   ${isOpen()?'<button class="hh-link" data-act="sp-plaque">🪧 Who founded the Skyport</button>':''}</div>`)}
 // ---------------------------------------------------------------- Skye at the Skyport
 const SKYE_AT={x:578,y:430};
 function skyePort(){const s=T();if(!skyeHere())return api.notify('🌙 Skye has gone home for the night. She flies again at 7am.');
  const lines=['“Morning! The Skylark’s fuelled and fussy, which means she’s happy.”','“I’ve flown over a lot of towns. Maplewood is the only one that waves back.”','“Sunspire is my favourite hop. Bring a hat, and bring an appetite.”','“I’m mapping the way to a big city next. Lots of tall buildings to not bump into.”','“See this goggle-shaped tan line? Fifteen years of flying. I’m very proud of it.”'];
  api.showModal('sp-skye',`<div class="hh-panel"><header><span class="hh-ico">🛩️</span><div><h2>Skye Marlow</h2><p>Pilot of the Skylark</p></div></header><p class="hh-body">${esc(lines[(day()+s.flights)%lines.length])}</p>
   <div class="hh-seg hh-wrap"><button data-act="sp-dep">🛫 Departures</button><button data-act="sp-hangar">🌤️ Sightseeing</button><button data-act="sp-album">📔 Travel Album</button></div></div>`)}
 // ---------------------------------------------------------------- the two scenes
 const PW=960,PH=900,CW=1320,CH=1080;
 const S=sc=>sc===CITY?{name:'Sunspire',title:'✦ SUNSPIRE ✦',prompt:'THE SUN KILN · THE BELL TOWER · ZAHRA’S STALLS · THE WELL · THE SKYLARK HOME',W:CW,H:CH,spawn:{x:660,y:905}}
  :{name:'Maplewood Skyport',title:'✦ MAPLEWOOD SKYPORT ✦',prompt:'THE DEPARTURES BOARD · THE SKYLARK · THE HANGAR · THE TRAVEL ALBUM',W:PW,H:PH,spawn:landing?{x:604,y:452}:{x:480,y:820}};
 const box=(x,y,a,b,c,d)=>x>a&&x<c&&y>b&&y<d;
 const CITY_TREES=[[120,975],[1215,610],[1230,1000]],CITY_BENCH=[[490,770],[830,770]];
 function walkable(sc,x,y){
  if(sc===CITY){if(x<50||x>1270||y<440||y>1050)return false;if(box(x,y,75,528,377,808))return false;if(Math.hypot(x-660,(y-622)*1.6)<64)return false;
   if(box(x,y,1068,655,1132,708)||box(x,y,575,948,852,1034))return false;for(const [tx,ty] of CITY_TREES)if(Math.hypot(x-tx,(y-ty)*2)<26)return false;for(const [bx,by] of CITY_BENCH)if(box(x,y,bx-42,by-20,bx+42,by+2))return false;return true}
  if(x<60||x>900||y<215||y>860)return false;if(y>466&&y<642&&(x<335||(x>395&&x<765)))return false;if(box(x,y,258,332,526,394))return false;
  if(Math.hypot(x-860,(y-400)*2)<22||box(x,y,116,698,224,770)||box(x,y,812,742,900,782))return false;for(const bx of [330,640])if(box(x,y,bx-42,786,bx+42,808))return false;return true}
 const bounds=sc=>sc===CITY?{minx:50,maxx:1270,miny:440,maxy:1050}:{minx:60,maxx:900,miny:215,maxy:860};
 function hit(sc,x,y){
  if(sc===CITY){for(const id of PERSON_IDS){const p=where(id);if(p&&Math.abs(x-p.x)<30&&y>p.y-95&&y<p.y+10)return {kind:'person',id,ax:p.x+(p.x<660?48:-48),ay:p.y+16}}
   if(box(x,y,560,895,850,1045))return {kind:'plane',ax:700,ay:905};
   if(box(x,y,95,170,435,445))return {kind:'pottery',ax:338,ay:468};
   if(box(x,y,560,40,762,445))return {kind:'tower',ax:660,ay:470};
   if(box(x,y,850,215,1250,445))return {kind:'market',ax:960,ay:472};
   if(Math.hypot(x-660,y-600)<66)return {kind:'well',ax:660,ay:686};
   if(box(x,y,72,520,380,812))return {kind:'cactus',ax:400,ay:668};
   if(box(x,y,1060,600,1140,712))return {kind:'rack',ax:1100,ay:738};
   return null}
  if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};
  if(skyeHere()&&Math.abs(x-SKYE_AT.x)<30&&y>SKYE_AT.y-95&&y<SKYE_AT.y+10)return {kind:'skye',ax:SKYE_AT.x+50,ay:SKYE_AT.y+20};
  if(box(x,y,250,262,526,400))return {kind:'plane',ax:390,ay:422};
  if(Math.hypot(x-866,y-350)<62)return {kind:'sock',ax:822,ay:432};
  if(box(x,y,110,640,230,772))return {kind:'album',ax:170,ay:794};
  if(box(x,y,500,604,542,642))return {kind:'plaque',ax:520,ay:668};
  if(box(x,y,55,450,337,645))return {kind:'hangar',ax:195,ay:668};
  if(box(x,y,393,270,767,645))return {kind:'board',ax:600,ay:668};
  return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(sc){const s=T();
  if(sc===CITY){if(!s.stamps.includes('sunspire')){s.stamps.push('sunspire');api.save();
    return api.notify('🌵 Welcome to Sunspire! Your Travel Album gets its first passport stamp. Skye will wait by the Skylark until you’re ready to fly home.')}
   return api.notify('🌵 Back in Sunspire. The air smells of warm stone and cinnamon.')}
  if(landing)return;if(!s.seen){s.seen=true;api.save();api.notify('✈️ Welcome to Maplewood Skyport! The departures board is on the terminal wall, and Skye is usually by the Skylark.')}}
 function act(sc,s){if(s.kind==='exit')return api.leave();if(s.kind==='person')return talk(s.id);
  ({skye:skyePort,plane:sc===CITY?flyHome:departures,sock:windsock,album,plaque,hangar,board:departures,pottery:()=>{pickShape='';pottery()},tower,market,well:wish,cactus,rack})[s.kind]?.()}
 // ---------------------------------------------------------------- art helpers
 const AD=['#8c4f3a','#b9694a','#d98c64','#f0b48a','#f8d2ac'];// Sunspire adobe, dark to light
 const A=(g,ox,oy)=>(c,x,y,w,h)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(ox+x*3,oy+y*3,w*3,h*3)};
 const sign=(g,t,cx,top,o)=>root.HearthHarbor?.plaque?.(g,t,cx,top,o);
 const done=()=>{const s=T();return s.st==='building'?s.stage:['ready','open'].includes(s.st)?3:0};
 // the Skylark, a little red biplane, 54×25 art pixels, nose to the right
 function drawPlane(g,P,ox,oy,tick,o={}){if(o.big){g.save();g.translate(ox,oy);g.scale(5/3,5/3);drawPlane(g,P,0,0,tick,{...o,big:false});g.restore();return}// big: 5 screen px per art pixel
  const R=A(g,ox,oy),body=o.body||'#d8453f',hi=o.hi||'#f07a62',lo=o.lo||'#9c2f34';
  g.fillStyle='rgba(59,43,58,.18)';g.fillRect(ox+8*3,oy+23*3,42*3,2*3);
  R(P.out,2,1,8,12);R(body,3,2,6,10);R(hi,3,2,2,8);R(P.c3,7,3,2,8);// tail fin and rudder
  R(P.out,0,10,15,3);R(P.c2,1,11,13,1);// tailplane
  R(P.out,6,10,4,6);R(body,7,11,3,4);R(P.out,8,8,38,10);R(body,9,9,36,8);R(hi,9,9,36,2);R(lo,9,15,36,2);R(P.c3,12,13,30,1);// fuselage
  R(P.out,22,16,22,3);R(P.c3,23,17,20,1);R(P.c1||P.c2,23,18,20,0);// lower wing
  R(P.out,26,6,1,11);R(P.out,41,6,1,11);R(P.w2,26,7,1,9);R(P.w2,41,7,1,9);R(P.out,31,5,1,4);R(P.out,36,5,1,4);// struts
  R(P.out,21,3,26,4);R(P.c3,22,4,24,2);R(P.c2,22,5,24,1);// upper wing
  R(P.out,29,7,8,3);R('#2b2c3c',30,8,6,1);R(P.gl2||'#cfe6ef',35,6,2,2);// cockpit and windscreen
  if(o.pilot){R(P.out,30,5,5,4);R(SKYE.skin,31,6,3,2);R(SKYE.hair,31,5,3,1);R(P.gold,32,6,2,1)}
  R(P.out,45,8,6,10);R(P.s2,46,9,4,8);R(P.s3,46,9,4,2);R(P.s1,46,15,4,2);// cowling
  if(o.spin){g.globalAlpha=.4;R(P.s3,52,1,1,22);g.globalAlpha=1}else{R(P.out,51,2,3,9);R(P.w1,52,3,1,7);R(P.out,51,13,3,9);R(P.w1,52,14,1,7)}R(P.out,51,11,3,3);R(P.gold,52,12,1,1);
  R(P.out,34,18,1,3);R(P.out,38,18,1,3);R(P.out,33,20,7,5);R(P.s1,34,21,5,3);R(P.s3,35,22,2,1);R(P.out,7,16,2,4);// wheels and the tail skid
  g.fillStyle=P.c3;g.font='bold 9px monospace';g.textAlign='left';g.fillText('SKYLARK',ox+13*3,oy+16*3-2)}
 // a tiny 3x5 letter set for the departures board
 const FLAP={S:'###,#..,###,..#,###',U:'#.#,#.#,#.#,#.#,###',N:'##.,#.#,#.#,#.#,#.#',P:'##.,#.#,##.,#..,#..',I:'###,.#.,.#.,.#.,###',R:'##.,#.#,##.,#.#,#.#',E:'###,#..,##.,#..,###',
  M:'#.#,###,###,#.#,#.#',D:'##.,#.#,#.#,#.#,##.',A:'.#.,#.#,###,#.#,#.#',C:'.##,#..,#..,#..,.##',O:'.#.,#.#,#.#,#.#,.#.',L:'#..,#..,#..,#..,###',B:'##.,#.#,##.,#.#,##.',H:'#.#,#.#,###,#.#,#.#',V:'#.#,#.#,#.#,#.#,.#.',T:'###,.#.,.#.,.#.,.#.'};
 function flap(a,text,x,y,col){let cx=x;for(const ch of text){const f=FLAP[ch];if(f)f.split(',').forEach((row,r)=>{for(let c=0;c<3;c++)if(row[c]==='#')a(col,cx+c,y+r,1,1)});cx+=4}}
 // a little tin lantern on a post
 function lantern(g,P,x,y,tick){const R=A(g,x-6,y-60);R(P.out,1,4,2,17);R(P.iron,1,5,1,15);R(P.out,0,0,4,5);R(night()?P.gold2:P.iron2,1,1,2,3);R(P.out,0,20,4,1)}
 // ---------------------------------------------------------------- the Skyport scene
 function drawPortGround(g,P,tick){const R=RR;
  R(g,P.g2,-300,-300,PW+600,PH+600);for(let y=-300;y<PH+300;y+=12)for(let x=-300;x<PW+300;x+=12){const n=Math.sin(x*.013+y*.029)+Math.cos(x*.021-y*.017);if(n>1.3)R(g,P.g3,x,y,12,12);else if(n<-1.4)R(g,P.g1,x,y,12,12)}
  for(let i=0;i<40;i++){const x=((i*173)%(PW+300))-150,y=((i*67)%80);R(g,P.out,x,y+12,42,30);R(g,i%3?P.g1:P.g0,x+3,y+15,36,24);R(g,P.g2,x+9,y+15,15,6)}// the far hedge
  R(g,P.out,-300,93,PW+600,120);R(g,P.s1,-300,96,PW+600,114);for(let i=0;i<120;i++)R(g,i%2?P.s0:P.s2,((i*97)%(PW+560))-280,99+((i*41)%108),6,3);// the runway
  for(let x=-280;x<PW+280;x+=78)R(g,P.c3,x,150,42,6);R(g,P.c3,-300,102,PW+600,3);R(g,P.c3,-300,201,PW+600,3);
  for(let k=0;k<6;k++)R(g,P.c3,60,111+k*15,54,9);g.fillStyle=P.c3;g.font='bold 18px monospace';g.fillText('09',126,166);
  for(let x=-270;x<PW+270;x+=96){R(g,P.out,x,95,9,9);R(g,P.gold,x+3,98,3,3);R(g,P.out,x,203,9,9);R(g,P.gold,x+3,206,3,3)}
  R(g,P.out,-300,212,PW+600,3);for(let y=215;y<PH+300;y+=72)for(let x=-300;x<PW+300;x+=96){R(g,y<640?P.s3:P.p3,x,y,96,72);R(g,y<640?P.s2:P.p2,x,y,96,3);R(g,y<640?P.s2:P.p2,x,y,3,72)}// apron, then the plaza
  for(let y=652;y<PH+300;y+=24)for(let x=-300;x<PW+300;x+=48)R(g,((x+y)/24|0)%2?P.p3:P.p4,x+3,y+3,42,18);// warm brick paving
  R(g,P.gold,262,400,250,9);g.fillStyle=P.gold;g.font='bold 14px monospace';g.fillText('P1',222,412);// taxi lines and the parking spot
  R(g,P.l2,-300,640,360,24);R(g,P.l2,900,640,360,24);for(const fx of [42,912])for(let k=0;k<4;k++)R(g,[P.b2,P.fy,P.fp,P.c3][k],fx-18+k*12,646,9,9);// flower edging
  return true}
 function drawPortLayer(g,P,tick,front,py){const R=RR,items=[],n=night();
  // the windsock, filling and emptying in the breeze
  items.push({y:400,d:()=>{const x=860,top=300,a=A(g,x-3,top);a(P.out,0,0,3,34);a(P.iron,1,1,1,32);a(P.out,-1,33,5,2);const sw=Math.round(Math.sin(tick*1.6)*1.5);
   for(let k=0;k<5;k++){const sx=3+k*5,dy=Math.round(k*.7)+(k>2?sw:0),h=Math.max(2,6-k);a(P.out,sx,1+dy,6,h+2);a(k%2?P.c3:P.h2,sx,2+dy,5,h)}}});
  // the Skylark on the apron
  items.push({y:393,d:()=>drawPlane(g,P,250,268,tick,{big:true})});
  items.push({y:310,d:()=>{const a=A(g,640,262);a(P.out,0,4,18,10);a(P.r2,1,5,16,8);a(P.r3,1,5,16,2);a(P.out,3,13,4,4);a(P.out,12,13,4,4);a(P.s2,4,14,2,2);a(P.s2,13,14,2,2);a(P.out,16,1,2,5)}});// a little fuel cart
  if(skyeHere())items.push({y:SKYE_AT.y,d:()=>{root.HearthPixel.drawCharacter(g,{name:'Skye',...SKYE},SKYE_AT.x,SKYE_AT.y,'front',false,'happy',tick)}});
  // the control tower, behind the terminal roof
  items.push({y:470,d:()=>{const a=A(g,660,262);for(let r=0;r<10;r++){a(P.out,4,10+r*6,18,6);a(r%2?P.c3:P.r2,5,10+r*6,16,6);a('rgba(255,255,255,.25)',6,10+r*6,2,6)}
   a(P.out,0,0,27,12);a(n?P.gold2:(P.gl1||P.t3),1,2,25,8);a(P.out,9,2,1,8);a(P.out,17,2,1,8);a(P.out,-1,-2,29,3);a(P.t1,0,-1,27,1);a(P.out,-1,11,29,2);a(P.iron,0,11,27,1);
   a(P.out,12,-8,3,6);a(n&&Math.sin(tick*3)>0?P.r3:P.r1,12,-11,3,3)}});
  // the hangar: a curved roof and big sliding doors, with the little yellow Buttercup peeking out
  items.push({y:640,d:()=>{const a=A(g,60,470);for(let r=0;r<30;r++){const hw=Math.round(45*Math.sqrt(1-((30-r)/30)**2));a(P.out,45-hw-1,r,hw*2+2,1);a(r%4?P.s2:P.s3,45-hw,r,hw*2,1)}
   a(P.out,0,29,90,28);a(P.s3,1,30,88,27);for(let x=4;x<88;x+=6)a(P.s2,x,30,1,27);
   a(P.out,8,35,74,22);a('#2b2c3c',9,36,36,21);a(P.s2,45,36,36,21);for(let x=47;x<81;x+=5)a(P.s1,x,36,1,21);a(P.out,44,36,1,21);
   a(P.out,22,42,18,13);a(P.gold,23,43,16,11);a(P.fy||P.gold2,23,43,16,3);a(P.out,38,44,2,9);a(P.w1,39,45,1,7);a(P.out,15,50,7,2);a(P.c3,15,47,6,3);// the Buttercup's nose
   sign(g,'HANGAR',195,512,{edge:P.out,bg:P.c3,fg:P.out})}});
  // the terminal: tall windows, a striped awning, the departures board and a brass plaque
  items.push({y:642,d:()=>{const a=A(g,400,490);a(P.out,0,0,120,51);a(P.c2,1,1,118,49);a(P.c3,1,1,118,2);a(P.out,-1,-2,122,3);a(P.t1,0,-1,120,1);
   a(P.out,3,9,42,28);a(n?P.gold2:(P.gl1||P.t3),4,10,40,26);for(let x=14;x<44;x+=10)a(P.out,x,10,1,26);a(P.out,4,22,40,1);if(!n){a('rgba(255,255,255,.35)',6,12,3,8);a('rgba(255,255,255,.35)',26,12,3,8)}
   a(P.out,48,26,20,25);a(P.t2,49,27,18,24);a(P.t3,50,28,3,22);a(P.out,57,27,1,24);a(P.gold,55,39,1,2);a(P.gold,59,39,1,2);
   for(let i=0;i<6;i++){a(P.out,46+i*4,21,4,6);a(i%2?P.c3:P.r2,47+i*4,22,3,4)}a(P.out,46,26,24,1);
   a(P.out,72,4,44,33);a('#2b2c3c',73,5,42,31);a(P.out,72,36,44,1);// the departures board, in little flap letters
   const fly=canFly(),blink=Math.sin(tick*4)>0;['SUNSPIRE','MERIDIAN','CORALITA','BRAMBLE','NEON HVN'].forEach((name,i)=>{flap(a,name,75,6+i*6,i?P.s2:P.gold2);
    a(i?P.s1:fly?(blink?P.l3:P.l2):P.gold,110,7+i*6,3,3)});
   a(P.out,35,38,9,8);a(P.gold,36,39,7,6);a(P.h1,37,41,5,1);// the plaque by the door
   sign(g,'MAPLEWOOD SKYPORT',560,456,{edge:P.out,bg:P.t1,fg:P.c3})}});
  // the Travel Album kiosk
  items.push({y:766,d:()=>{const a=A(g,122,676);a(P.out,0,10,34,20);a(P.w2,1,11,32,18);a(P.w3,1,11,32,2);for(let i=0;i<5;i++){a(P.out,2+i*6,6,5,5);a([P.r2,P.t2,P.gold,P.b2,P.l2][i],3+i*6,7,3,3)}
   for(let i=0;i<9;i++){a(P.out,-1+i*4,0,4,7);a(i%2?P.c3:P.t2,i*4,1,3,5)}a(P.out,0,-1,36,1);sign(g,'TRAVEL ALBUM',172,640,{edge:P.out,bg:P.c3,fg:P.out})}});
  // benches, a luggage cart, and the lamps
  for(const bx of [330,640])items.push({y:806,d:()=>{const a=A(g,bx-42,782);a(P.out,0,0,28,4);a(P.w2,1,1,26,2);a(P.out,0,5,28,3);a(P.w3,1,6,26,1);a(P.out,2,8,2,4);a(P.out,24,8,2,4)}});
  items.push({y:782,d:()=>{const a=A(g,812,740);a(P.out,0,9,29,3);a(P.iron,1,10,27,1);a(P.out,26,0,2,10);a(P.out,2,11,4,4);a(P.out,22,11,4,4);
   a(P.out,3,1,12,9);a(P.r2,4,2,10,7);a(P.r1,4,7,10,2);a(P.out,15,4,10,6);a(P.t2,16,5,8,4);a(P.out,7,0,4,2);a(P.out,18,3,4,2)}});
  for(const lx of [372,790])items.push({y:700,d:()=>root.HearthPixel.drawProp(g,{type:'lamp',x:lx,y:700},season(),tick)});
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true,'')}
 // ---------------------------------------------------------------- Sunspire
 const STAR_AT=Array.from({length:190},(_,i)=>{const h=Math.sin(i*12.9898)*43758.5453,r=h-Math.floor(h),h2=Math.sin(i*78.233)*12543.17,r2=h2-Math.floor(h2);// a thick desert sky, with a faint band of stars across it
  const band=i%3===0;return [Math.round(r*(CW+500))-250,band?Math.round(10+r*150+r2*60):Math.round(-120+r2*420),i%9===0]});
 function skyBands(){const m=minute();if(m>=420&&m<1050)return ['#6fbbe0','#8fcbe6','#b4dcea','#d9ecdf','#f4e6c6'];
  if((m>=1050&&m<1170)||(m>=330&&m<420))return ['#3f4377','#7a5287','#c9696d','#ec9a5c','#f6cd84'];return ['#121731','#191f3d','#212649','#2a2c52','#34315a']}
 function mesa(g,x,top,w,cols){const R=RR,base=300;// flat top, sheer cliffs, then a skirt of rubble
  R(g,P0().out,x-3,top-3,w+6,base-top+3);R(g,cols[1],x,top,w,base-top);R(g,cols[2],x,top,w,9);R(g,cols[0],x+w-24,top+9,24,base-top-9);
  for(let k=1;k<5;k++)R(g,cols[0],x,top+k*Math.round((base-top)/5),w,3);
  for(let k=0;k<6;k++){const s=(k+1)*9;R(g,cols[k%2?0:1],x-s,base-30+k*5,s,30-k*5);R(g,cols[k%2?1:0],x+w,base-30+k*5,s,30-k*5)}}
 function drawCityGround(g,P,tick){const R=RR,m=minute(),dark=m>=1170||m<330,dusk=!dark&&(m>=1050||m<420);
  const b=skyBands();for(let i=0;i<5;i++){R(g,b[i],-300,-300+i*120,CW+600,120);if(i<4)for(let x=-300;x<CW+300;x+=12)R(g,b[i+1],x+((x/12|0)%2?6:0),-300+i*120+114,6,6)}
  if(dark){for(let i=0;i<STAR_AT.length;i++){const [x,y,big]=STAR_AT[i];if(Math.sin(tick*1.7+i*2.3)>-.6)R(g,i%5?'#f6f0d8':'#ffe6a8',x,y,big?6:3,big?6:3)}
   for(let y=-6;y<6;y++){const w=Math.round(Math.sqrt(36-(y+.5)**2)),c=Math.round(Math.sqrt(Math.max(0,30-(y+1.5)**2)));R(g,'#f3ecd2',318-w*3,88+y*3,w*6,3);if(c)R(g,b[3],330-c*3,88+y*3,c*6,3)}}// stars and a crescent moon
  else{const sx=dusk?(m>=1050?1110:150):980,sy=dusk?150:-170;for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(144-(r-6)**2)*3.4);R(g,dusk?'#ffcf7a':'#fff1b8',sx-w,sy+r*6-36,w*2,6)}}
  const cols=dark?['#2a1f35','#3b2b3a','#4a3546']:dusk?['#7a3a44','#a34f4c','#c86f58']:['#9c4a3c','#c9673f','#e38a52'];
  mesa(g,-160,140,400,cols);mesa(g,420,215,150,cols);mesa(g,760,110,470,cols);mesa(g,1270,175,260,cols);
  R(g,dark?'#4b3a3f':P.p1,-300,282,CW+600,24);// distant scrub
  R(g,dark?'#b98f6c':P.p3,-300,300,CW+600,CH+600);for(let i=0;i<260;i++){const x=((i*157)%(CW+500))-250,y=310+((i*89)%(CH+150));R(g,i%4?P.p2:P.p4,x,y,i%3?6:9,3)}
  for(let i=0;i<30;i++){const x=((i*263)%(CW+400))-200,y=330+((i*131)%(CH-200));if(box(x,y,420,440,920,900)||box(x,y,180,870,1140,1060))continue;R(g,P.out,x,y,9,6);R(g,P.s2,x+3,y,6,3)}// pebbles
  // the plaza, in terracotta tiles, and the path down to the airstrip
  R(g,AD[0],426,446,478,388);for(let y=449;y<830;y+=48)for(let x=429;x<900;x+=48)R(g,((x+y)/48|0)%2?'#e3a173':'#d9946a',x,y,45,45);
  R(g,AD[0],606,830,108,64);for(let y=833;y<890;y+=48)for(let x=609;x<712;x+=48)R(g,((x+y)/48|0)%2?'#e3a173':'#d9946a',x,y,45,Math.min(45,890-y));
  for(const [x,y] of [[666,640],[618,604],[702,604]])R(g,AD[1],x-24,y-3,48,6);
  // the airstrip: hard-packed earth, tyre tracks and whitewashed stones
  R(g,P.p2,180,884,960,164);R(g,P.p1,180,936,960,6);R(g,P.p1,180,996,960,6);for(let x=192;x<1140;x+=72){R(g,P.out,x,884,15,9);R(g,P.c3,x+3,884,9,6);R(g,P.out,x,1038,15,9);R(g,P.c3,x+3,1038,9,6)}
  // the cactus garden: a low adobe wall round a bed of gravel
  R(g,P.out,72,526,308,282);R(g,P.p2,78,532,296,262);for(let i=0;i<90;i++)R(g,i%3?P.p1:P.p4,84+((i*53)%284),538+((i*37)%250),6,3);
  R(g,AD[2],72,790,308,18);R(g,AD[3],72,790,308,6);R(g,AD[1],72,526,6,282);R(g,AD[1],374,526,6,282);
  return true}
 function cactusPlant(g,P,kind,x,y,k){const s=season(),a=A(g,x-15,y-90),bl=s===0?[P.fy||P.gold2,P.b2]:s===1?[P.c3,P.fy||P.gold2]:s===2?[P.r2,P.r1]:null;
  if(kind==='saguaro'){a(P.out,11,4,9,27);a(P.l1,12,5,7,26);a(P.l2,13,5,2,25);a(P.out,3,12,6,12);a(P.l1,4,13,4,10);a(P.out,3,22,10,3);a(P.l1,4,22,8,2);a(P.out,21,8,6,10);a(P.l1,22,9,4,8);a(P.out,18,17,9,3);a(P.l1,19,17,7,2);
   if(bl){a(bl[0],13,2,2,2);a(bl[0],16,2,2,2);a(bl[1],5,10,2,2);a(bl[1],23,6,2,2)}return}
  if(kind==='pear'){for(const [px,py] of [[6,18],[14,14],[10,8],[19,9]]){a(P.out,px,py,9,11);a(P.l2,px+1,py+1,7,9);a(P.l3,px+2,py+2,2,3)}if(bl){a(bl[0],12,7,2,2);a(bl[1],21,8,2,2);a(bl[0],16,13,2,2)}return}
  if(kind==='barrel'){a(P.out,8,18,14,12);a(P.l1,9,19,12,11);for(let i=10;i<21;i+=3)a(P.l0||P.g1,i,19,1,11);if(bl){a(bl[0],12,17,2,2);a(bl[1],15,16,2,2);a(bl[0],18,17,2,2)}return}
  a(P.out,7,21,17,9);for(let i=0;i<5;i++){a(P.out,6+i*4,12+Math.abs(2-i)*3,3,12-Math.abs(2-i)*3);a(P.t3,7+i*4,13+Math.abs(2-i)*3,1,11-Math.abs(2-i)*3)}a(P.t2,8,22,15,7)}// agave
 const CACTI=[['agave',280,568],['pear',110,612],['barrel',196,648],['saguaro',300,640],['barrel',350,700],['barrel',262,712],['saguaro',140,722],['pear',222,770],['agave',336,778],['pear',116,786]];
 function drawCityLayer(g,P,tick,front,py){const R=RR,items=[],HP=root.HearthPixel,n=night();
  // bunting strung across the plaza
  items.push({y:300,d:()=>{const flags=['#e8774a','#3fb6b0','#f0c26e','#c65f6e','#7b4fa0','#4a959d'];for(const [x0,y0,x1,y1] of [[430,300,612,336],[708,336,862,300]]){g.strokeStyle=P.out;g.lineWidth=3;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,Math.max(y0,y1)+42,x1,y1);g.stroke();
   for(let k=1;k<10;k++){const t=k/10,x=(1-t)*(1-t)*x0+2*(1-t)*t*(x0+x1)/2+t*t*x1,y=(1-t)*(1-t)*y0+2*(1-t)*t*(Math.max(y0,y1)+42)+t*t*y1,a=A(g,Math.round(x/3)*3-6,Math.round(y/3)*3);a(P.out,0,0,5,5);a(flags[k%6],1,0,3,4);a(flags[k%6],2,4,1,1)}}}});
  // the Sun Kiln, Marisol's pottery
  items.push({y:420,d:()=>{const a=A(g,96,240);a(P.out,0,9,113,52);a(AD[2],1,10,111,51);a(AD[3],1,10,111,3);a(AD[1],1,56,111,5);for(let i=0;i<14;i++)a(AD[1],4+i*8,15+(i%3)*14,3,1);
   a(P.out,-1,6,115,5);a(AD[3],0,7,113,3);a(P.out,38,1,38,6);a(AD[3],39,2,36,4);for(let i=0;i<7;i++){a(P.out,4+i*16,12,5,4);a(P.w1,5+i*16,13,3,2)}// parapet and vigas
   a(P.out,47,32,19,29);a(P.t2,48,33,17,28);a(P.t3,49,34,3,26);a(P.out,47,31,19,2);a(AD[3],49,30,15,1);a(P.gold,61,46,2,2);// the blue door
   for(const wx of [13,82]){a(P.out,wx,22,17,15);a(P.t3,wx+1,23,15,13);a('#2b2c3c',wx+3,25,11,9);if(n)a(P.gold2,wx+3,25,11,9);a(P.out,wx+8,23,1,13)}
   for(let k=0;k<7;k++){a(P.r1,42,22+k*3,3,3);a(P.r2,43,22+k*3,2,2)}a(P.l1,42,20,3,2);// a string of red chillies
   a(P.out,96,0,9,9);a('#4a3b3a',97,1,7,7);a(P.s3,98,2,2,2);a(P.s3,101,3,2,2);a(P.out,99,6,1,3);// the cat, asleep on the parapet
   sign(g,'THE SUN KILN',266,282,{edge:P.out,bg:P.c3,fg:AD[0]})}});
  items.push({y:425,d:()=>{const a=A(g,40,350);a(P.out,0,10,24,15);a(AD[1],1,11,22,14);a(P.out,3,3,18,8);a(AD[1],4,4,16,7);a(P.out,7,0,10,4);a(AD[2],8,1,8,3);a(P.out,8,16,8,9);a(n||minute()<1080?'#e8774a':'#2b2c3c',9,17,6,8)}});// the kiln oven
  items.push({y:432,d:()=>{const a=A(g,314,382);a(P.out,0,0,40,2);a(P.w2,1,0,38,1);a(P.out,0,9,40,2);a(P.w2,1,9,38,1);a(P.out,1,0,2,17);a(P.out,37,0,2,17);const pots=T().pots;
   for(let i=0;i<8;i++){const sh=SHAPES[i%4],gl=GLAZES[(i*3)%4],own=pots.includes(sh[0]+'-'+gl[0]),c=own?gl[2]:'#c47a52',px=4+i*4,py=i<4?-6:3,h=sh[0]==='plate'?2:sh[0]==='vase'?6:4;a(P.out,px-1,py+6-h,5,h+1);a(c,px,py+7-h,3,h)}}});
  // the old bell tower
  items.push({y:440,d:()=>{const a=A(g,566,70);a(P.out,0,82,66,42);a(AD[2],1,83,64,41);a(AD[3],1,83,64,2);a(P.out,24,100,18,24);a('#4a3b3a',25,101,16,23);a(P.out,24,99,18,2);
   a(P.out,12,20,42,63);a(AD[2],13,21,40,62);a(AD[3],13,21,40,2);a(AD[1],47,21,6,62);for(let k=0;k<5;k++)a(AD[1],16+k*7,40+(k%2)*20,4,1);
   a(P.out,21,26,24,22);a(n?'#3b2b3a':'#5a4440',22,27,22,21);a(P.out,32,27,2,4);const sw=Math.round(Math.sin(tick*1.2)*1);a(P.out,26+sw,30,14,13);a(P.gold,27+sw,31,12,11);a(P.gold2,28+sw,31,3,9);a(P.out,32+sw,43,2,2);
   a(P.out,10,16,46,5);a(AD[3],11,17,44,3);a(P.out,18,10,30,7);a(AD[3],19,11,28,5);a(P.out,26,4,14,7);a(AD[3],27,5,12,5);a(P.out,32,-2,2,7);a(P.out,30,-9,6,6);a(P.gold,31,-8,4,4);a(P.gold2,31,-8,2,1);a(P.gold,32,-11,2,1);a(P.gold,28,-7,1,2);a(P.gold,37,-7,1,2);// steps up to a little sun weathervane
   a(P.out,26,56,14,14);a(P.c3,27,57,12,12);a(P.out,32,58,1,5);a(P.out,32,63,4,1)}});// a clock face
  // Zahra's stalls: three striped awnings, sacks of spice and rugs hung to dry
  items.push({y:425,d:()=>{const w=A(g,846,296);w(P.out,0,0,136,26);w(AD[2],1,1,134,25);w(AD[3],1,1,134,2);w(P.out,58,6,18,20);w('#4a3b3a',59,7,16,19);
   const awn=[[P.r2,P.c3],[P.u2||'#7b4fa0',P.c3],[P.gold,P.c3]],rugs=[['#c65f6e','#f0c26e'],['#3fb6b0','#fbf2df'],['#7b4fa0','#e8774a'],['#e8774a','#3b2b3a']];
   for(let s=0;s<3;s++){const a=A(g,862+s*128,330);a(P.out,0,4,2,30);a(P.out,38,4,2,30);
    for(let i=0;i<10;i++){a(P.out,-2+i*4,0,5,8);a(i%2?awn[s][1]:awn[s][0],-1+i*4,1,3,6)}for(let i=0;i<10;i++)a(i%2?awn[s][0]:awn[s][1],-1+i*4,7,3,2);
    a(P.out,1,23,38,9);a(P.w2,2,24,36,7);a(P.w3,2,24,36,1);
    for(let k=0;k<4;k++){const c=[['#c0392b','#e8774a','#f0c26e','#6a8f3a'],['#f0c26e','#c65f6e','#d98c64','#9c4a3c'],['#e8774a','#7b4fa0','#3fb6b0','#f0c26e']][s][k];a(P.out,3+k*9,18,8,6);a(P.linen||P.c2,4+k*9,20,6,4);a(c,4+k*9,18,6,3)}
    const rg=rugs[(s+1)%4];a(P.out,8,8,24,10);for(let r=0;r<8;r++)a(r%2?rg[0]:rg[1],9,9+r,22,1);for(let i=0;i<6;i++)a(P.c3,10+i*4,17,1,2)}
   sign(g,'SPICE & WEAVE',1050,272,{edge:P.out,bg:P.c3,fg:'#7b4fa0'})}});
  // the well in the middle of the plaza
  items.push({y:640,d:()=>{const a=A(g,624,572);a(P.out,0,10,25,14);a(P.s2,1,11,23,12);a(P.s3,1,11,23,2);for(let i=0;i<4;i++)a(P.s1,3+i*6,15,1,7);a(P.out,2,8,21,3);a('#2b3a4a',3,9,19,1);
   a(P.out,1,-8,2,18);a(P.out,22,-8,2,18);a(P.w2,1,-7,1,16);a(P.w2,22,-7,1,16);a(P.out,-1,-12,27,5);a(AD[1],0,-11,25,3);a(P.out,10,-7,1,8);a(P.out,8,0,5,4);a(P.w2,9,1,3,2)}});
  // lanterns, benches, a desert tree or two, and the postcard rack
  for(const [lx,ly] of [[452,486],[868,486],[452,826],[868,826]])items.push({y:ly,d:()=>lantern(g,P,lx,ly,tick)});
  for(const [bx,by] of CITY_BENCH)items.push({y:by,d:()=>{const a=A(g,bx-42,by-24);a(P.out,0,0,28,4);a(AD[3],1,1,26,2);a(P.out,0,5,28,4);a(AD[2],1,6,26,2);a(P.out,2,9,3,3);a(P.out,23,9,3,3)}});
  for(const [tx,ty] of CITY_TREES)items.push({y:ty,d:()=>{const a=A(g,tx-27,ty-108);a(P.out,16,18,4,18);a(P.w1,17,18,2,18);a(P.out,8,10,10,3);a(P.out,18,6,12,3);
   for(const [cx,cy,cw] of [[0,2,16],[10,0,18],[22,4,14],[4,10,12],[20,12,14]]){a(P.out,cx,cy,cw,7);a(P.l1,cx+1,cy+1,cw-2,5);a(season()===0?P.fy||P.gold2:P.l2,cx+2,cy+1,3,2)}}});
  items.push({y:708,d:()=>{const a=A(g,1082,612);a(P.out,5,8,2,24);a(P.out,0,30,12,3);a(P.out,0,0,12,9);a(P.out,0,10,12,9);a(P.out,0,20,12,9);
   for(const [r,cs] of [[0,['#f0c26e','#3fb6b0']],[10,['#e8774a','#c65f6e']],[20,['#7dc0bc','#f6e8cc']]]){a(cs[0],1,r+1,4,7);a(cs[1],7,r+1,4,7)}}});
  // the handsome lizard, sunning himself on a rock
  items.push({y:520,d:()=>{const a=A(g,396,500);a(P.out,0,1,13,6);a(P.s2,1,2,11,4);a(P.s3,2,2,4,1);a(P.out,3,-1,9,3);a('#6a8f3a',4,-1,7,2);a('#6a8f3a',11,-1,3,1);a(P.out,4,-2,1,1)}});
  for(const [k,x,y] of CACTI)items.push({y,d:()=>cactusPlant(g,P,k,x,y,0)});
  // the people of Sunspire
  for(const id of PERSON_IDS){const p=where(id);if(!p)continue;const look=PEOPLE[id];items.push({y:p.y,d:()=>{HP.drawCharacter(g,{name:look.first,skin:look.skin,hair:look.hair,outfit:look.outfit,kind:look.kind,style:look.style},p.x,p.y,'front',false,'happy',tick);
   if(id==='teo'){const a=A(g,p.x-3,p.y-54);a(P.out,0,4,9,10);a(P.w2,1,5,7,8);a('#2b2c3c',3,8,3,3);a(P.out,7,-6,2,11);a(P.w1,7,-5,1,9);a(P.out,7,-8,4,3)}}})}
  // the Skylark waiting on the airstrip, and Skye
  items.push({y:1033,d:()=>drawPlane(g,P,580,908,tick,{big:true})});
  items.push({y:1012,d:()=>HP.drawCharacter(g,{name:'Skye',...SKYE},894,1012,'front',false,'happy',tick)});
  items.push({y:900,d:()=>{const a=A(g,1004,846);a(P.out,7,10,3,8);a(P.w1,8,10,1,8);sign(g,['SUNSPIRE','AIRSTRIP'],1030,822,{edge:P.out,bg:AD[3],fg:AD[0]})}});
  for(const it of items)if(front?it.y>py:it.y<=py)it.d()}
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;return sc===CITY?drawCityGround(g,HP.P,tick):drawPortGround(g,HP.P,tick)}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;return sc===CITY?drawCityLayer(g,HP.P,tick,front,py):drawPortLayer(g,HP.P,tick,front,py)}
 function lamps(sc){if(sc===CITY)return [...[[452,486],[868,486],[452,826],[868,826]].map(([x,y])=>({type:'glow',x,y:y-54,r:12,c:'255,200,120',a:.42,core:true})),
   {type:'glow',x:162,y:328,r:10,c:'255,205,130',a:.3},{type:'glow',x:369,y:328,r:10,c:'255,205,130',a:.3},{type:'glow',x:665,y:178,r:14,c:'255,215,140',a:.25},{type:'glow',x:74,y:405,r:8,c:'255,150,90',a:.4}];
  return [{type:'lamp',x:372,y:700},{type:'lamp',x:790,y:700},{type:'glow',x:700,y:282,r:14,c:'255,215,140',a:.35,core:true},{type:'glow',x:700,y:236,r:5,c:'255,120,110',a:.5},
   {type:'glow',x:466,y:560,r:20,c:'255,205,130',a:.25},...[0,1,2,3,4,5,6,7,8,9].map(k=>({type:'glow',x:-40+k*96+4,y:k%2?100:207,r:4,c:'255,220,140',a:.45}))]}
 // ---------------------------------------------------------------- friends who move to Maplewood
 const waiting=()=>T().movers.find(m=>m.st==='lot');
 const lotTaken=lotId=>T().movers.some(m=>m.st!=='lot'&&m.lot===lotId);
 function lotOffer(l,plot){const m=waiting();if(!m||!l||l.shore||lotTaken(l.id))return false;const p=PEOPLE[m.id];
  api.showModal('sp-lot',`<div class="hh-panel"><header><span class="hh-ico">🏡</span><div><h2>${esc(p.first)}’s house here?</h2><p>${esc(l.name)}</p></div></header>
   <p class="hh-body">A Sunspire house of warm adobe, with a blue door and a flat roof for stargazing. ${esc(p.first)} would live here for good.</p>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-lot-yes" data-id="${esc(l.id)}">🏡 Build ${esc(p.first)}’s house here</button>${plot?`<button data-act="ch-lot-yes" data-id="${esc(l.id)}">${plot.icon} Build the ${esc(plot.short)} here instead</button>`:''}<button class="hh-link" data-act="ch-close">Look at other lots</button></div></div>`);return true}
 function chooseHomeLot(lotId){const m=waiting(),l=lotOf(lotId);if(!m||!l||l.shore||lotTaken(lotId)||!api.lotFree(lotId))return;const p=PEOPLE[m.id];
  Object.assign(m,{st:'building',lot:lotId,due:day()+2});heartsUp(m.id,3);api.save();api.closeModal();api.rebuild();
  api.notify(`🏗️ Builders start on ${p.first}’s house on ${l.name}. Two days, and a little bit of Sunspire comes to Maplewood.`)}
 function home(id){const m=mover(id),p=PEOPLE[id];if(!m||!p||m.st==='lot')return;
  if(m.st==='building'){const left=Math.max(0,m.due-day());return api.showModal('sp-home',`<div class="hh-panel"><header><span class="hh-ico">🏗️</span><div><h2>${esc(p.first)}’s new house</h2><p>${esc(lotOf(m.lot)?.name||'')}</p></div></header>
   <p class="hh-body">Builders are raising thick adobe walls the colour of a Sunspire sunset. ${esc(p.first)} is supervising from a deckchair with a cold drink.</p><p class="hh-note">🏡 ${left?`Ready in ${left} day${left>1?'s':''}.`:'Finished tonight.'}</p></div>`)}
  const d=day(),chatted=m.chat===d,giftReady=d-m.gift>=7,b=api.backing?.(id);
  const line=said||p.home[(d+PERSON_IDS.indexOf(id))%p.home.length];said='';
  api.showModal('sp-home',`<div class="hh-panel"><header><span class="hh-ico">🏡</span><div><h2>${esc(p.name)}</h2><p>Your neighbour from Sunspire · 💗 ${heartsOf(id)}/100</p></div></header>
   <p class="hh-body">${esc(line)}</p>
   <div class="hh-seg hh-wrap"><button data-act="sp-home-chat" data-id="${id}" ${chatted?'disabled':''}>💬 ${chatted?'Chatted today':'Chat'}</button>${giftReady?`<button data-act="sp-home-gift" data-id="${id}">🎁 ${esc(p.first)} has something for you</button>`:''}${b?`<button data-act="sp-back" data-id="${id}">📜 Back the ${esc(b)}</button>`:''}</div>
   <p class="hh-note">🌵 Moved from Sunspire in Year ${year(m.day||d)}.</p></div>`)}
 function homeChat(id){const m=mover(id);if(!m||m.st!=='home'||m.chat===day())return;m.chat=day();heartsUp(id,4);api.changeNeed('social',10);api.save();
  said=PEOPLE[id].home[(day()*5+PERSON_IDS.indexOf(id)+2)%PEOPLE[id].home.length];home(id)}
 function homeGift(id){const m=mover(id),p=PEOPLE[id];if(!m||m.st!=='home'||day()-m.gift<7)return;m.gift=day();const item=p.gift[Math.floor(day()/7)%p.gift.length];api.changeNeed('fun',12);heartsUp(id,2);api.save();api.closeModal();
  api.notify(`🎁 ${p.first} gives you ${item.charAt(0).toLowerCase()+item.slice(1)}. “From one neighbour to another.”`)}
 function backFor(id){if(!mover(id)||mover(id).st!=='home')return;api.closeModal();api.back?.(id)}
 // the Village Charter asks about these when a Sunspire neighbour backs a dream
 const fromId=id=>typeof id==='string'&&id.startsWith(MOVER_PREFIX)?id.slice(MOVER_PREFIX.length):'';
 function person(id){const k=fromId(id),m=k&&mover(k);return m&&m.st==='home'?{id,name:PEOPLE[k].name,hearts:heartsOf(k)}:null}
 // ---------------------------------------------------------------- the Skyport in the village
 const PLANE_MEADOW={x:1700,y:2088},PLANE_FIELD={x:2716,y:1764};
 function townObjects(){const s=T(),d=done(),out=[],o=(type,x,y,extra)=>out.push({type,x,y,...extra});
  if(s.st==='arrived'||(s.st==='building'&&d===0))o('skyplane',PLANE_MEADOW.x,PLANE_MEADOW.y,{action:'sp-skye',id:'skye'});
  if(['building','ready','open'].includes(s.st)){const P=F.port,rw=F.runway;
   o('skyrunway',Math.round((rw.x0+rw.x1)/2),rw.y0,{});
   o('skyport',P.x,P.y,{action:s.st==='open'?'sp-enter':'sp-site',id:'skyport'});
   if(d>=1)o('skyplane',PLANE_FIELD.x,PLANE_FIELD.y,{action:s.st==='open'?'sp-enter':'sp-skye',id:'skye',field:true});
   if(d>=2)o('glow',P.x+171,P.y-249,{r:12,c:'255,120,110',a:.4,core:true});
   if(d>=3){o('glow',P.x-3,P.y-57,{r:16,c:'255,205,130',a:.25});for(let x=rw.x0+30;x<rw.x1;x+=120){o('glow',x,rw.y0+6,{r:4,c:'255,220,140',a:.4});o('glow',x,rw.y1-6,{r:4,c:'255,220,140',a:.4})}}}
  for(const m of s.movers){if(m.st==='lot')continue;const l=lotOf(m.lot);if(!l)continue;o('cityhome',l.x,l.y,{action:'sp-home',id:m.id,built:m.st==='home'});
   if(m.st==='home'){o('glow',l.x-45,l.y-69,{r:8,c:'255,205,130',a:.3});o('glow',l.x+45,l.y-69,{r:8,c:'255,205,130',a:.3})}}
  return out}
 function drawRunway(g,P,o,tick){const R=RR,rw=F.runway,x0=rw.x0,y0=rw.y0,w=rw.x1-rw.x0,h=rw.y1-rw.y0,d=done();
  if(d===0){R(g,P.p2,x0,y0,w,h);for(let i=0;i<70;i++)R(g,i%3?P.p1:P.g2,x0+((i*97)%w),y0+((i*31)%(h-6)),9,6);
   for(let i=0;i<9;i++){const sx=x0+60+i*80+((i*37)%30),sy=y0+12+((i*23)%40);R(g,P.out,sx,sy,21,15);R(g,P.w1,sx+3,sy+3,15,9);R(g,P.w3,sx+6,sy+3,9,3)}// stumps
   const a=A(g,x0+w-120,y0+18);a(P.out,0,0,22,11);a(P.s2,1,1,20,9);a(P.s3,1,1,20,2);a(P.out,20,3,12,2);a(P.w1,21,4,10,1);return}// a stone roller
  if(d<3){R(g,P.g3,x0,y0,w,h);for(let x=x0;x<x0+w;x+=96)R(g,P.g2,x,y0,48,h);for(let x=x0+12;x<x0+w;x+=72){R(g,P.c3,x,y0+3,12,6);R(g,P.c3,x,y0+h-9,12,6)}return}
  R(g,P.out,x0,y0-3,w,h+6);R(g,P.s1,x0,y0,w,h);for(let i=0;i<80;i++)R(g,i%2?P.s0:P.s2,x0+((i*89)%w),y0+3+((i*29)%(h-6)),6,3);
  for(let x=x0+90;x<x0+w-60;x+=66)R(g,P.c3,x,y0+h/2-3,33,6);for(const ex of [x0+9,x0+w-45])for(let k=0;k<5;k++)R(g,P.c3,ex,y0+9+k*12,36,6);
  for(let x=x0+30;x<x0+w;x+=120){R(g,P.out,x-3,y0,9,9);R(g,P.gold,x,y0+3,3,3);R(g,P.out,x-3,y0+h-9,9,9);R(g,P.gold,x,y0+h-6,3,3)}
  const a=A(g,x0+w-24,y0-102),sw=Math.round(Math.sin(tick*1.6)*1.5);a(P.out,0,0,2,34);a(P.iron,0,1,1,32);// the windsock at the far end
  for(let k=0;k<5;k++){const sx=2+k*5,dy=Math.round(k*.7)+(k>2?sw:0),hh=Math.max(2,6-k);a(P.out,sx,1+dy,6,hh+2);a(k%2?P.c3:P.h2,sx,2+dy,5,hh)}}
 function drawPort(g,P,o,tick){const d=done(),s=T(),a=A(g,o.x-210,o.y-270),n=night();
  if(d===0){for(const [sx,sy] of [[6,62],[134,62],[6,86],[134,86]]){a(P.out,sx,sy-6,2,8);a(P.w2,sx,sy-5,1,6)}a('#e8774a',8,57,126,1);a('#e8774a',8,81,126,1);a('#e8774a',7,58,1,24);a('#e8774a',134,58,1,24);
   a(P.out,64,66,2,20);a(P.out,58,84,14,2);a(P.out,62,60,6,7);a(P.s2,63,61,4,5);// a surveyor's tripod
   for(let i=0;i<3;i++){a(P.out,16,78-i*4,30,5);a(P.w1,17,79-i*4,28,3);a(P.w3,17,79-i*4,2,3)}// logs from the clearing
   if(s.paid){a(P.out,82,70,32,18);a(P.c3,83,71,30,17);for(let i=0;i<4;i++)a(P.r2,85+i*7,71,3,17);a(P.out,97,64,2,7)}
   a(P.out,112,74,22,12);a(P.c3,113,75,20,10);a(P.out,122,86,2,4);g.fillStyle=P.out;g.font='bold 9px monospace';g.textAlign='center';g.fillText('SKYPORT',o.x-210+123*3,o.y-270+82*3);g.textAlign='left';return}
  a(P.out,0,86,52,4);a(P.s2,1,87,50,2);a(P.out,54,86,66,4);a(P.s2,55,87,64,2);a(P.out,118,86,20,4);a(P.s2,119,87,18,2);// foundations
  if(d===1){if(s.paid){for(let r=0;r<4;r++){const hw=24-r*2;a(P.out,26-hw,58+r*7,1,28-r*7);a(P.out,26+hw,58+r*7,1,28-r*7)}for(let k=0;k<6;k++){a(P.out,4+k*9,50+Math.abs(3-k)*3,9,2)}
    for(const px of [120,136]){a(P.out,px,30,1,56)}for(let y=34;y<86;y+=10)a(P.out,120,y,17,1)}return}
  // the hangar
  for(let r=0;r<12;r++){const hw=Math.round(26*Math.sqrt(1-((12-r)/12)**2));a(P.out,26-hw-1,50+r,hw*2+2,1);a(r%3?P.s2:P.s3,26-hw,50+r,hw*2,1)}
  a(P.out,0,61,52,25);a(P.s3,1,62,50,24);for(let x=3;x<50;x+=4)a(P.s2,x,62,1,24);a(P.out,7,66,38,20);a('#2b2c3c',8,67,18,19);a(P.s2,26,67,18,19);for(let x=28;x<44;x+=4)a(P.s1,x,67,1,19);a(P.out,14,74,8,6);a(P.gold,15,75,6,4);
  // the control tower
  for(let r=0;r<8;r++){a(P.out,121,24+r*8,14,8);a(r%2?P.c3:P.r2,122,24+r*8,12,8)}a(P.out,116,12,24,12);a(n?P.gold2:(P.gl1||P.t3),117,14,22,8);a(P.out,124,14,1,8);a(P.out,131,14,1,8);a(P.out,115,10,26,3);a(P.t1,116,11,24,1);a(P.out,115,23,26,2);
  a(P.out,127,4,2,6);a(n&&Math.sin(tick*3)>0?P.r3:P.r1,126,3,4,3);
  if(d===2){for(const px of [56,76,96,116]){a(P.out,px,58,1,28)}for(let y=62;y<86;y+=8)a(P.out,56,y,61,1);a(P.c2,57,76,60,10);return}
  // the terminal
  a(P.out,55,61,64,25);a(P.c2,56,62,62,24);a(P.c3,56,62,62,1);a(P.out,54,59,66,3);a(P.t1,55,60,64,1);
  a(P.out,58,65,22,13);a(n?P.gold2:(P.gl1||P.t3),59,66,20,11);for(let x=64;x<79;x+=5)a(P.out,x,66,1,11);
  a(P.out,82,72,11,14);a(P.t2,83,73,9,13);a(P.out,87,73,1,13);for(let i=0;i<4;i++){a(P.out,81+i*3,69,3,4);a(i%2?P.c3:P.r2,82+i*3,70,2,2)}
  a(P.out,96,65,20,12);a('#2b2c3c',97,66,18,10);for(let k=0;k<3;k++)a(k?P.s3:P.gold2,99,68+k*3,8,1);a(P.l3,109,68,5,1);
  if(s.st==='ready'){a(P.r2,78,78,18,1);a(P.r2,85,76,4,4);a(P.r3,86,77,2,2)}
  sign(g,'SKYPORT',o.x-210+87*3,o.y-270+50*3,{edge:P.out,bg:P.t1,fg:P.c3})}
 function drawHome(g,P,o,tick){const a=A(g,o.x-99,o.y-189),id=o.id,p=PEOPLE[id];if(!p)return;
  a(P.p3,6,56,54,6);for(let i=0;i<8;i++)a(P.p2,8+i*7,58,3,2);
  if(!o.built){a(P.out,8,40,50,18);a(AD[2],9,41,48,17);a(AD[3],9,41,48,2);for(const px of [8,32,57]){a(P.out,px,22,1,36)}a(P.out,8,26,50,1);a(P.out,8,36,50,1);
   for(let i=0;i<3;i++){a(P.out,44,50-i*3,12,3);a(AD[1],45,51-i*3,10,1)}return}// adobe bricks stacked by the wall
  a(P.out,8,26,50,32);a(AD[2],9,27,48,31);a(AD[3],9,27,48,2);a(AD[1],9,54,48,4);a(P.out,7,23,52,4);a(AD[3],8,24,50,2);a(P.out,24,19,18,5);a(AD[3],25,20,16,3);
  for(let i=0;i<6;i++){a(P.out,10+i*8,29,4,3);a(P.w1,11+i*8,30,2,1)}
  a(P.out,29,40,10,18);a(P.t2,30,41,8,17);a(P.t3,31,42,2,15);a(P.gold,36,49,1,2);a(P.out,29,39,10,1);
  for(const wx of [13,43]){a(P.out,wx,36,10,9);a(P.t3,wx+1,37,8,7);a(night()?P.gold2:'#2b2c3c',wx+2,38,6,5);a(P.out,wx+5,37,1,7)}
  for(let k=0;k<5;k++)a(P.r2,40,38+k*2,2,2);
  if(id==='marisol'){for(let i=0;i<3;i++){const gl=GLAZES[i];a(P.out,8+i*6,52,5,6);a(gl[2],9+i*6,53,3,5)}a(P.out,50,48,9,10);a(AD[1],51,49,7,9);a('#e8774a',53,54,3,4)}
  if(id==='teo'){a(P.out,46,50,9,8);a(P.w2,47,51,7,2);a(P.out,47,53,1,5);a(P.out,53,53,1,5);a(P.out,48,42,5,7);a(P.w2,49,43,3,5);a(P.out,52,38,1,5)}
  if(id==='zahra'){a(P.out,44,44,14,12);for(let r=0;r<5;r++)a(r%2?'#7b4fa0':'#f0c26e',45,45+r*2,12,2);a(P.out,10,48,12,10);a(P.w2,11,49,10,1);a(P.w2,11,57,10,1);for(let i=12;i<21;i+=2)a('#3fb6b0',i,50,1,7)}
  a(P.out,2,48,5,10);a(P.l1,3,49,3,6);a(P.l2,3,49,1,4);a(P.out,1,56,7,3);a(AD[1],2,56,5,2);// a little potted cactus
  const m=minute();if(m>=480&&m<1200)root.HearthPixel.drawCharacter(g,{name:p.first,skin:p.skin,hair:p.hair,outfit:p.outfit,kind:p.kind,style:p.style},o.x+72,o.y+6,'front',false,'happy',tick)}
 function drawTown(g,o,tick){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P;
  if(o.type==='skyrunway')return drawRunway(g,P,o,tick);if(o.type==='skyport')return drawPort(g,P,o,tick);if(o.type==='cityhome')return drawHome(g,P,o,tick);
  if(o.type==='skyplane'){drawPlane(g,P,o.x-81,o.y-72,tick);const m=minute(),s=T();if(m>=420&&m<1140&&s.st!=='open')HP.drawCharacter(g,{name:'Skye',...SKYE},o.x+108,o.y+6,'front',false,'happy',tick)}}
 const label=o=>o.type==='skyport'?(T().st==='open'?['Maplewood Skyport',300]:T().st==='ready'?['🎀 Maplewood Skyport',300]:['Building: the Skyport',220]):o.type==='cityhome'?[o.built?`${PEOPLE[o.id]?.first}’s house`:`Building: ${PEOPLE[o.id]?.first}’s house`,175]:o.type==='skyplane'?[o.field?'The Skylark':'A little red biplane',100]:null;
 function boardHtml(){const s=T();if(!s.st)return '';
  const port=s.st==='open'?`Open since Year ${year(s.openDay)} · ${s.flights} flight${s.flights===1?'':'s'} so far`:s.st==='building'?`Being built at Skyfield: stage ${s.stage+1} of ${STAGES.length}`:s.st==='ready'?'Finished! Walk over for the opening.':'Skye is waiting by her biplane in Clover Meadow.';
  const rows=s.movers.map(m=>{const p=PEOPLE[m.id];return `<div class="hh-row"><span class="hh-emo">🏡</span><div><b>${esc(p.name)}</b><small>${m.st==='lot'?'Moving from Sunspire: tap an empty lot to choose the spot':m.st==='building'?`House going up on ${esc(lotOf(m.lot)?.name||'')}`:`Lives on ${esc(lotOf(m.lot)?.name||'')}`}</small></div></div>`}).join('');
  return `<p class="hh-section">The Skyport</p><div class="hh-list"><div class="hh-row"><span class="hh-emo">✈️</span><div><b>Maplewood Skyport</b><small>${port}</small></div></div>${rows}</div>`}
 // ---------------------------------------------------------------- buttons
 function handle(action,id){const H={
  'sp-skye':skye,'sp-yes':begin,'sp-site':site,'sp-pay':pay,'sp-help':help,'sp-open-done':finishOpening,'sp-plaque':plaque,'sp-enter':enterPort,
  'sp-dep':departures,'sp-fly':()=>fly(id),'sp-land':land,'sp-go-home':goHome,'sp-fly-home':flyHome,'sp-hangar':hangar,'sp-sight':sight,'sp-skye-port':skyePort,
  'sp-talk':()=>talk(id),'sp-chat':()=>chat(id),'sp-gift':()=>gift(id),'sp-story':()=>story(id),'sp-invite':()=>invite(id),'sp-invite-yes':()=>inviteYes(id),
  'sp-pottery':()=>{pickShape='';pottery()},'sp-shape':()=>shape(id),'sp-glaze':()=>glaze(id),'sp-market':market,'sp-spice':spice,'sp-weave':()=>weave(id),'sp-song':song,
  'sp-send':()=>send(id),'sp-album':album,'sp-lot-yes':()=>chooseHomeLot(id),'sp-home':()=>home(id),'sp-home-chat':()=>homeChat(id),'sp-home-gift':()=>homeGift(id),'sp-back':()=>backFor(id)};
  return H[action]?.()}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,exitTown:true,isOpen:()=>true,state:T,tick,check,apply,
  townObjects,drawTown,label,boardHtml,lotOffer,lotTaken,person,heartsUp:(id,n)=>heartsUp(fromId(id)||id,n),opened:isOpen,done}
}
root.HearthSkyport={setup,clean,CITIES,PEOPLE,STAGES,SHAPES,GLAZES,WOVEN,SONGS,BLOOMS,STARS,UNLOCK_MS,FARE,MOVER_PREFIX,INVITE_AT,CHAPTER_AT};
})(typeof window!=='undefined'?window:globalThis);
