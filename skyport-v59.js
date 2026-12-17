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
// The big cities (meridian-v60.js, coralita-v63.js) add their people here, so hearts, stories and moving work the same everywhere
const MER=root.HearthMeridian,CITY_MODS=[MER,root.HearthCoralita,root.HearthBramblefield].filter(Boolean).map(M=>Object.assign(M,{ID:M.ID||'meridian',PREFIX:M.PREFIX||'sp-mr-',KEY:M.KEY||'mer'}));
for(const M of CITY_MODS)Object.assign(PEOPLE,M.PEOPLE);
const PERSON_IDS=Object.keys(PEOPLE),MOVER_PREFIX='sky-';
const CHAPTER_AT=[20,45,70],INVITE_AT=80;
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
// Friendships grow a little each visit: at most this many 💗 with one person in a day (a little more on festival days).
const DAY_CAP=8,FEST_CAP=12;
// The Handsome Lizard, Sunspire's cantina: Lupe cooks one dish a day.
const DISHES=[['tamales','🫔','Green chile tamales','steamed in corn husks, with a little pot of red sauce'],['posole','🍲','Red posole','hominy, slow pork and a squeeze of lime'],
 ['enchiladas','🌶️','Blue corn enchiladas','stacked flat, the way Lupe’s mother made them, with an egg on top'],['sopapillas','🍯','Sopapillas','puffed up like pillows, with a squeeze bottle of honey'],
 ['calabacitas','🥘','Calabacitas','squash, sweet corn and roasted green chile'],['bizcochitos','🍪','Bizcochitos','little anise cookies, still warm from the oven']];
const DISH_FEE=10,DRINK_FEE=3;
// Four festivals, one each season, on days 5 and 6 of the season. Each has a keepsake to take home once.
const FESTS=[
 {id:'blossom',icon:'🌸',name:'the Blossom Fair',when:'Spring',about:'Paper flowers hang on every string, and the whole town walks the cactus garden in its best hat.',btn:'🌸 Make a flower crown',
  did:'You weave a crown of prickly pear blossoms with the children by the well. Zahra says it suits you “alarmingly well”.',keep:'A cactus-flower wreath'},
 {id:'lantern',icon:'🏮',name:'Lantern Night',when:'Summer',about:'Paper lanterns hang across the plaza, and after dark everyone lets one float up into the stars.',btn:'🏮 Light a paper lantern',
  did:'You fold a paper star and light the candle inside. It wobbles up past the bell tower until it is just one more star.',keep:'A paper star lantern'},
 {id:'roast',icon:'🌶️',name:'the Chile Roast',when:'Autumn',about:'A wire drum turns over the fire in the plaza, and the whole town smells of roasting green chile.',btn:'🌶️ Turn the roasting drum',
  did:'You crank the drum while the chiles pop and blister. Lupe fills a paper sack for you to take home, and ties you a ristra.',keep:'A chile ristra'},
 {id:'luminaria',icon:'🕯️',name:'Luminaria Night',when:'Winter',about:'Little paper-bag lanterns line every wall and rooftop, and glow all night long.',btn:'🕯️ Set out a luminaria',
  did:'You fold down the top of a paper bag, pour in sand and set a candle in it. Your luminaria joins the long glowing line along the plaza wall.',keep:'A luminaria'}];
// Sunspire changes the more often you come.
const GROW=[[3,'cart','Sami, Zahra’s nephew, has set up an agua fresca cart on the plaza.'],[6,'mural','The town has painted the Skylark on the cantina wall, with somebody who looks a lot like you waving from the wing.'],
 [10,'lights','Strings of lights now cross the plaza, and the old bell is rung again at noon.'],[15,'maple','There is a little maple tree in the plaza now, planted “for our friends in Maplewood”.']];
// Things from Sunspire you can place in your cottage.
const KEEPSAKES=[...SHAPES.flatMap(x=>GLAZES.map(g=>({id:`sp-pot-${x[0]}-${g[0]}`,name:`${g[1]} ${x[2].toLowerCase()}`,emoji:x[1],cost:0,keepsake:true}))),
 ...WOVEN.map(w=>({id:'sp-woven-'+w[0],name:w[2],emoji:w[1],cost:0,keepsake:true})),...FESTS.map(f=>({id:'sp-fest-'+f.id,name:f.keep,emoji:f.icon,cost:0,keepsake:true})),...CITY_MODS.flatMap(M=>M.KEEPSAKES)];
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
  postDay:num(r.postDay,0,99999),postcards:num(r.postcards,0,99999),wishDay:num(r.wishDay,0,99999),movers:[],
  earn:{},earnDay:num(r.earnDay,0,99999),visits:num(r.visits??r.flights,0,99999),visitDay:num(r.visitDay,0,99999),grown:num(r.grown,0,GROW.length),
  dishes:ids(r.dishes,x=>DISHES.some(d=>d[0]===x)),dishDay:num(r.dishDay,0,99999),drinkDay:num(r.drinkDay,0,99999),cartDay:num(r.cartDay,0,99999),
  catDay:num(r.catDay,0,99999),loomDay:num(r.loomDay,0,99999),teaDay:num(r.teaDay,0,99999),festDay:num(r.festDay,0,99999),keeps:ids(r.keeps,x=>FESTS.some(f=>f.id===x))};
 for(const M of CITY_MODS)out[M.KEY]=M.clean(r[M.KEY]);
 if(st!=='building'){out.stage=0;out.paid=false;out.due=0}
 const h=obj(r.hearts)?r.hearts:{},c=obj(r.chat)?r.chat:{},g=obj(r.gift)?r.gift:{},ch=obj(r.chapters)?r.chapters:{};
 const e=obj(r.earn)?r.earn:{};
 for(const id of PERSON_IDS){out.earn[id]=num(e[id],0,FEST_CAP);out.hearts[id]=num(h[id],0,100);out.chat[id]=num(c[id],0,99999);out.gift[id]=num(g[id],0,99999);out.chapters[id]=num(ch[id],0,3)}
 const okLot=l=>typeof l==='string'&&(!Array.isArray(lotIds)||lotIds.includes(l)),cities=new Set(),lots=new Set();
 for(const m of Array.isArray(r.movers)?r.movers:[]){if(!obj(m)||!PEOPLE[m.id]||!MOVER_STATES.includes(m.st))continue;const city=PEOPLE[m.id].city;if(cities.has(city))continue;
  const mv={id:m.id,st:m.st,lot:'',due:num(m.due,0,99999),day:num(m.day,0,99999),chat:num(m.chat,0,99999),gift:num(m.gift,0,99999)};
  if(mv.st!=='lot'){if(okLot(m.lot)&&!lots.has(m.lot)){mv.lot=m.lot;lots.add(m.lot)}else mv.st='lot'}
  cities.add(city);out.movers.push(mv)}
 return out}
// ---------------------------------------------------------------- the game side
function setup(api){
 const HT=root.HearthTown,SH=root.HearthShops.ART,RR=SH.R,F=HT.SKYFIELD;
 const T=()=>{const s=api.getState();if(!s.skyport||!obj(s.skyport.hearts)||!obj(s.skyport.earn))s.skyport=clean(s.skyport);return s.skyport};
 const st=()=>api.getState(),day=()=>st().day,season=()=>((st().season%4)+4)%4,minute=()=>((st().minute%1440)+1440)%1440,year=d=>Math.floor((Math.max(1,d)-1)/28)+1;
 const PORT='shop-skyport',CITY='city-sunspire',KILN='city-sunspire-kiln',LOOM='city-sunspire-loom',CANT='city-sunspire-cantina',ROOMS=[KILN,LOOM,CANT];
 const has=sc=>sc===PORT||sc===CITY||ROOMS.includes(sc)||!!modOf(sc),isOpen=()=>T().st==='open',inSunspire=sc=>sc===CITY||ROOMS.includes(sc);
 // the hours each room is open, and where you come back out in the plaza
 const ROOM={[KILN]:{name:'The Sun Kiln',open:480,close:1080,door:{x:265,y:470},shut:'🏺 The Sun Kiln is locked up. Marisol works from 8am until 6pm.'},
  [LOOM]:{name:'The Loom House',open:420,close:1140,door:{x:1047,y:472},shut:'🧶 The Loom House is shut for the night. Zahra opens at 7am.'},
  [CANT]:{name:'The Handsome Lizard',open:660,close:1380,door:{x:1119,y:800},shut:'🦎 The Handsome Lizard is closed. Lupe opens at 11 in the morning and pours the last drink at 11 at night.'}};
 const roomOpen=sc=>{const m=minute(),r=ROOM[sc];return !!r&&m>=r.open&&m<r.close};
 const coinsNow=()=>Math.floor(st().coins),night=()=>{const m=minute();return m>=1140||m<330};
 const skyeHere=()=>minute()>=420&&minute()<1140;
 let mer=null,mods=[];const modOf=sc=>mods.find(m=>m.has(sc)),modFor=c=>mods.find(m=>m.ID===c),isMer=id=>!!PEOPLE[id]&&PEOPLE[id].city!=='sunspire',cityMod=id=>modFor(PEOPLE[id]?.city),cityName=c=>CITIES.find(x=>x.id===c)?.name||'Sunspire';
 const ready=c=>!!c&&(c.ready||!!modFor(c.id)?.unlocked());// 7am to 7pm at the Skyport
 const lotOf=id=>HT.LOTS.find(l=>l.id===id);
 const mover=id=>T().movers.find(m=>m.id===id),cityMover=city=>T().movers.find(m=>PEOPLE[m.id].city===city);
 const away=id=>!!mover(id);// once someone has said yes to Maplewood, they are not in their city any more
 const P0=()=>root.HearthPixel?.P;
 let landing=false,pickShape='',said='',backAt=null,fromRoom=false;const seenRooms=new Set();
 // ---------------------------------------------------------------- time passes
 function check(){const s=T();if(s.st||api.playMs()<UNLOCK_MS)return false;s.st='arrived';s.arriveDay=day();api.save();api.refresh();
  api.notify('✈️ A little red biplane just bumped down in Clover Meadow! Its pilot looks like she could use a friendly face.');return true}
 function tick(){const s=T(),d=day();
  if(s.st==='building'&&s.paid&&d>=s.due){s.paid=false;s.stage++;
   if(s.stage>=STAGES.length){s.st='ready';s.stage=0;s.due=0;api.notify('🎀 The Skyport is finished! Walk over to Skyfield for the opening.')}
   else api.notify(`🏗️ The builders finished “${STAGES[s.stage-1][0].toLowerCase()}” at the Skyport. Next: ${STAGES[s.stage][0].toLowerCase()}.`);api.save();api.refresh()}
  for(const m of s.movers)if(m.st==='building'&&d>=m.due){m.st='home';m.day=d;api.save();api.refresh();
   api.notify(`🏡 ${PEOPLE[m.id].first} has moved into a new house on ${lotOf(m.lot)?.name||'a lot in the village'}! Go and say hello.`)}
  for(const m of mods)m.tick();check()}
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
   <div class="hh-list">${CITIES.map(c=>ready(c)?`<div class="hh-row"><span class="hh-emo">${c.icon}</span><div><b>${esc(c.name)}</b><small>${esc(c.blurb)}${s.stamps.includes(c.id)?' · ✓ visited':''}</small></div><button data-act="sp-fly" data-id="${c.id}" ${canFly()&&coinsNow()>=FARE?'':'disabled'}>Fly 🪙 ${FARE}</button></div>`
    :`<div class="hh-row dim"><span class="hh-emo">${c.icon}</span><div><b>${esc(c.name)}</b><small>${esc(c.blurb)} Skye is still mapping the way there.</small></div><span class="hh-tag">Soon</span></div>`).join('')}</div>
   <p class="hh-note">🕖 Flights leave from 7am until 6pm. Skye flies you home whenever you’re ready.</p></div>`)}
 function fly(id){const c=CITIES.find(x=>x.id===id);if(!ready(c)||!canFly())return;if(st().coins<FARE)return api.notify(`The fare is 🪙 ${FARE}.`);
  const s=T();api.coins(-FARE);s.flights++;st().minute+=FLIGHT;api.changeNeed('fun',10);api.save();api.updateUI();
  api.showModal('sp-flying',`<div class="hh-panel hh-letter"><header><span class="hh-ico">✈️</span><div><h2>Up and away</h2><p>The Skylark, bound for ${esc(c.name)}</p></div></header>
   <p class="hh-body">The Skylark rattles down the runway and lifts, and Maplewood shrinks to a toy village below you: the lake, the orchard, your own roof. ${(FLYTXT[c.id]||FLYTXT.sunspire).out}</p>
   <p class="hh-body">${(FLYTXT[c.id]||FLYTXT.sunspire).land}</p>
   <button class="hh-primary" data-act="sp-land" data-id="${c.id}">🛬 Land in ${esc(c.name)}</button></div>`)}
 const FLYTXT={
  sunspire:{out:'Then hills, then more hills going gold, then red rock, and a long straight road through the desert.',land:'Skye shouts over the engine, “There it is!” A little town of rose-coloured walls sits at the foot of a mesa, with a bell tower in the middle like a candle on a cake.',wait:'Skye is sitting on the wing, eating a prickly pear',home:'🛬 Home again. Maplewood smells of grass and rain after the desert.'},
  meridian:{out:'Then farms in neat squares, then a highway, then more and more roofs, until there is nothing below but city.',land:'Skye banks over a wide grey river and points. “Meridian!” Towers glitter in the sun, a train rattles over an iron bridge, and right in the middle there is a little green square with a fountain. Skye brings the Skylark down on the water beside Pier 9, as neat as a duck.',wait:'Skye is sitting on the pier, sharing a pretzel with a pigeon',home:'🛬 Home again. After the city, Maplewood is so quiet you can hear the bees.'},
  coralita:{out:'Then the coast, then nothing below but sea: blue, bluer and bluest, with little white boats like grains of rice.',land:'Skye points at a curl of green in all that blue. “Coralita!” A white lighthouse, a boardwalk of striped awnings, palm trees and a beach the colour of shortbread. Skye sets the Skylark down on the water and taxis up to the end of the old pier.',wait:'Skye is sitting at the end of the pier, boots off, toes in the water',home:'🛬 Home again. There is still sand in your shoes, and Maplewood smells of pine instead of salt.'},
  bramblefield:{out:'Over the hills the land opens out into a patchwork: green squares, gold squares, hedges stitched between them like a quilt.',land:'Skye points down at a red barn and a white water tower. “Bramblefield!” A Main Street of wooden shop fronts, a white gazebo on the green, sheep, beehives and wheat all the way to the sky. Skye sets the Skylark down in a meadow full of wildflowers.',wait:'Skye is lying in the wildflowers by the Skylark, chewing a stalk of grass',home:'🛬 Home again. There is hay in your hair, and you can still hear the fiddle.'}};
 let lastCity='sunspire';
 function land(id){const m=modFor(id);lastCity=m?id:'sunspire';api.closeModal();api.go(m?m.CITY:CITY)}
 function flyHome(){const here=modOf(api.scene?.());if(here)lastCity=here.ID;else if(inSunspire(api.scene?.()))lastCity='sunspire';api.showModal('sp-home-fly',`<div class="hh-panel"><header><span class="hh-ico">🛩️</span><div><h2>Fly home?</h2><p>${(FLYTXT[lastCity]||FLYTXT.sunspire).wait}</p></div></header>
   <p class="hh-body">“Ready when you are! It’s about an hour and a half back to Maplewood.”</p>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-go-home">🛫 Fly home to Maplewood</button><button class="hh-link" data-act="ch-close">Stay a little longer</button></div></div>`)}
 function goHome(){st().minute+=FLIGHT;api.closeModal();landing=true;api.go(PORT);landing=false;api.save();api.notify((FLYTXT[lastCity]||FLYTXT.sunspire).home)}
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
 // ---------------------------------------------------------------- Sunspire through the year
 const dayOfSeason=()=>((day()-1)%7+7)%7;
 const fest=()=>{const k=dayOfSeason();return k===4||k===5?FESTS[season()]:null};
 const nextFest=()=>{const k=dayOfSeason();return k<4?{f:FESTS[season()],n:4-k}:k<6?{f:FESTS[season()],n:0}:{f:FESTS[(season()+1)%4],n:5}};
 const hash=n=>{const h=Math.sin(n*12.9898)*43758.5453;return h-Math.floor(h)};
 function weather(){const k=season(),r=hash(day()*7+3);if(fest())return 'clear';return k===1&&r<.34?'storm':k===3&&r<.4?'snow':k===0&&r<.3?'wind':'clear'}
 const raining=()=>weather()==='storm'&&minute()>=840&&minute()<1020,afterRain=()=>weather()==='storm'&&minute()>=1020&&minute()<1200;
 const grownTo=()=>GROW.filter(x=>T().visits>=x[0]).length,grew=id=>{const x=GROW.find(g=>g[1]===id);return !!x&&T().visits>=x[0]};
 function todayLine(){const f=fest(),w=weather(),m=minute();
  if(f)return `${f.icon} It’s ${f.name} in Sunspire${dayOfSeason()===4?' today and tomorrow':', and today is the last day'}! ${f.about}`;
  if(w==='storm')return m<840?'⛈️ Clouds are piling up over the mesas. Teo says the monsoon rain comes at two o’clock, like a train.':m<1020?'⛈️ The summer monsoon is pouring down, and everybody has squeezed into the cantina.':'🌈 The storm has passed. The desert smells of wet creosote, and there are puddles all over the plaza.';
  if(w==='snow')return '❄️ Snow on the mesas, and a few flakes drifting down over the plaza. Sunspire looks very surprised.';
  if(w==='wind')return '🌬️ A spring wind is blowing, and tumbleweeds keep rolling across the airstrip like they are late for something.';
  const x=nextFest(),name=x.f.name[0].toUpperCase()+x.f.name.slice(1);return `🌵 The air smells of warm stone and cinnamon. ${name} is ${x.n===1?'tomorrow':`in ${x.n} days`}.`}
 // ---------------------------------------------------------------- Sunspire's people
 // where each of them is through the day: the plaza, one of the rooms, or at home asleep
 function spot(id){if(isMer(id)){const m=cityMod(id);return m?m.spot(id):null}if(away(id))return null;const m=minute(),wet=raining();
  if(id==='marisol'){if(m>=720&&m<780)return {sc:CITY,x:556,y:800};if(m>=480&&m<1080)return {sc:KILN,x:480,y:502};if(m>=1080&&m<1260)return {sc:CANT,x:326,y:668};return null}
  if(id==='teo'){if(m>=600&&m<1140&&!wet)return {sc:CITY,x:792,y:652};if((m>=1140&&m<1320)||(wet&&m>=840))return {sc:CANT,x:176,y:424};return null}
  if(id==='zahra'){if(m>=780&&m<960)return {sc:LOOM,x:300,y:660};if(m>=420&&m<1140)return {sc:wet?CANT:CITY,...(wet?{x:640,y:650}:{x:922,y:480})};if(m>=1140&&m<1290)return {sc:CANT,x:640,y:650};return null}
  return null}
 const where=spot;
 const heartsOf=id=>T().hearts[id]||0,capToday=id=>(isMer(id)?cityMod(id)?.fest():fest())?FEST_CAP:DAY_CAP;
 const earned=id=>{const s=T();return s.earnDay===day()?s.earn[id]||0:0};
 // a friendship grows by at most DAY_CAP 💗 a day, so it takes real visits; 'free' is for things outside Sunspire's day
 function heartsUp(id,n,free){const s=T();if(!PEOPLE[id])return 0;if(s.earnDay!==day()){s.earnDay=day();for(const k of PERSON_IDS)s.earn[k]=0}
  if(n>0&&!free){n=Math.min(n,Math.max(0,capToday(id)-(s.earn[id]||0)));s.earn[id]=(s.earn[id]||0)+n}
  const before=s.hearts[id]||0;s.hearts[id]=Math.max(0,Math.min(100,before+n));return s.hearts[id]-before}
 const icon=id=>PEOPLE[id]?.icon||(id==='marisol'?'🏺':id==='teo'?'🎸':'🧺');
 const bar=n=>`<div class="sp-bar"><i style="width:${n}%"></i></div>`;
 const canInvite=id=>!away(id)&&!cityMover(PEOPLE[id].city)&&heartsOf(id)>=INVITE_AT&&T().chapters[id]>=3;
 const storyReady=id=>{const c=T().chapters[id];return c<3&&heartsOf(id)>=CHAPTER_AT[c]};
 function talk(id){const p=PEOPLE[id],s=T();if(!p||!where(id))return;const d=day(),chatted=s.chat[id]===d,gave=s.gift[id]===d,have=api.pantry(p.likes)>0,m=cityMover(p.city);
  const line=said||p.lines[(d+PERSON_IDS.indexOf(id))%p.lines.length];said='';
  const extra=p.extra||{marisol:['sp-pottery','🏺 Throw a pot'],teo:['sp-song','🎸 Ask for a song'],zahra:['sp-market','🧺 Browse the stalls']}[id];
  api.showModal('sp-talk',`<div class="hh-panel"><header><span class="hh-ico">${icon(id)}</span><div><h2>${esc(p.name)}</h2><p>${cityName(p.city)}’s ${esc(p.role)} · 💗 ${heartsOf(id)}/100</p></div></header>
   ${bar(heartsOf(id))}<p class="hh-body">${esc(line)}</p>
   <div class="hh-seg hh-wrap"><button data-act="sp-chat" data-id="${id}" ${chatted?'disabled':''}>💬 ${chatted?'Chatted today':'Chat'}</button>
    <button data-act="sp-gift" data-id="${id}" ${gave||!have?'disabled':''}>🎁 ${gave?'Gift given':have?'Give '+esc(p.likeName):'Loves '+esc(p.likeName)}</button>
    <button data-act="${extra[0]}">${extra[1]}</button></div>
   ${storyReady(id)?`<div class="hh-actions"><button class="hh-primary" data-act="sp-story" data-id="${id}">📖 ${esc(p.first)} wants to tell you something</button></div>`:''}
   ${canInvite(id)?`<div class="hh-actions"><button class="hh-primary" data-act="sp-invite" data-id="${id}">🏡 Ask ${esc(p.first)} to move to Maplewood</button></div>`:''}
   ${!m&&earned(id)>=capToday(id)?`<p class="hh-note">☀️ A lovely day together. Friendships grow a little with every visit, so come back soon.</p>`:''}
   <p class="hh-note">${m?`🏡 ${esc(PEOPLE[m.id].first)} has moved to Maplewood. ${id===m.id?'':`${esc(p.first)} says ${cityName(p.city)} is home, but is glad you visit.`}`:s.chapters[id]>=3?(heartsOf(id)>=INVITE_AT?'💛 Close friends.':`💗 Close friends at ${INVITE_AT}.`):`📖 ${s.chapters[id]}/3 stories heard. The next at 💗 ${CHAPTER_AT[s.chapters[id]]}.`}</p></div>`)}
 // v6.1: friends from away, in the People panel at home
 const SUN_DAY={marisol:'the Sun Kiln 8am to 6pm, lunch in the plaza at noon, and the Handsome Lizard in the evening',teo:'the plaza 10am to 7pm, and the Handsome Lizard in the evening or when it rains',zahra:'the plaza most of the day, the Loom House 1pm to 4pm, and the Handsome Lizard in the evening'};
 const metFriend=id=>{const s=T();return (s.hearts[id]||0)>0||!!s.chat[id]||(s.chapters[id]||0)>0||!!mover(id)};
 function nowLine(id){const m=mover(id);if(m)return m.st==='home'?'Lives in Maplewood now':'Packing up to move to Maplewood';const p=spot(id),c=cityName(PEOPLE[id].city);
  if(!p)return `At home in ${c} for the night`;const n=S(p.sc).name;return p.sc===CITY||mods.some(m=>p.sc===m.CITY)?`Out and about in ${c}`:`At ${n.replace(/^The /,'the ')} in ${c}`}
 function friendsHtml(){const ids=PERSON_IDS.filter(metFriend);if(!ids.length)return '';
  return `<div class="hub-people">${ids.map(id=>{const p=PEOPLE[id];return `<div class="hub-person"><span class="hub-face">${icon(id)}</span><div class="hub-who"><b>${esc(p.first)} <span class="hub-hearts">♥ ${heartsOf(id)}</span></b><small>${esc(cityName(p.city))}’s ${esc(p.role)} · 📖 ${T().chapters[id]||0}/3 stories<br>${esc(nowLine(id))}</small></div><button class="secondary" data-act="sp-friend" data-id="${id}">About</button></div>`}).join('')}</div>`}
 function friendCard(id){const p=PEOPLE[id],s=T();if(!p||!metFriend(id))return;const h=heartsOf(id),c=s.chapters[id]||0,m=mover(id),dayLine=isMer(id)?cityMod(id)?.schedule(id):SUN_DAY[id];
  const next=m?'':c<3?`📖 ${c}/3 stories heard. The next one comes at 💗 ${CHAPTER_AT[c]}.`:h>=INVITE_AT?`💛 Close friends. ${cityMover(p.city)?'':'You can ask '+esc(p.first)+' to move to Maplewood next time you visit.'}`:`📖 All 3 stories heard. Close friends at 💗 ${INVITE_AT}.`;
  api.showModal('sp-friend',`<div class="hh-panel"><header><span class="hh-ico">${icon(id)}</span><div><h2>${esc(p.name)}</h2><p>${cityName(p.city)}’s ${esc(p.role)} · 💗 ${h}/100</p></div></header>${bar(h)}
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">📍</span><div><b>${esc(nowLine(id))}</b><small>${m?esc(p.house||''):`A usual day: ${esc(dayLine||'')}`}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🎁</span><div><b>Loves ${esc(p.likeName)}</b><small>Bring one from your pantry when you fly over</small></div></div>
    <div class="hh-row"><span class="hh-emo">✈️</span><div><b>${m?'Your neighbor now':'Fly from the Skyport to visit'}</b><small>${m?'Find them in the village like any neighbor':`Friendships grow by up to ${DAY_CAP} 💗 a visit, or ${FEST_CAP} on a festival day`}</small></div></div></div>
   ${next?`<p class="hh-note">${next}</p>`:''}</div>`)}
 function chat(id){const p=PEOPLE[id],s=T();if(!p||!where(id)||s.chat[id]===day())return;s.chat[id]=day();heartsUp(id,3);api.changeNeed('social',10);api.save();
  said=p.lines[(day()*7+PERSON_IDS.indexOf(id)*3+1)%p.lines.length];talk(id)}
 function gift(id){const p=PEOPLE[id],s=T();if(!p||!where(id)||s.gift[id]===day()||api.pantry(p.likes)<1)return;api.takeIngredient(p.likes);s.gift[id]=day();heartsUp(id,5);api.save();
  said=`${p.first} lights up. “For me? From Maplewood? Oh, you are a treasure.”`;talk(id)}
 function story(id){const p=PEOPLE[id],s=T();if(!p||!where(id)||!storyReady(id))return;const i=s.chapters[id];s.chapters[id]++;heartsUp(id,2);api.save();
  api.showModal('sp-story',`<div class="hh-panel hh-letter"><header><span class="hh-ico">📖</span><div><h2>${esc(p.first)}’s story</h2><p>Part ${i+1} of 3</p></div></header><p class="hh-body">${esc(p.chapters[i])}</p>
   <button class="hh-primary" data-act="sp-talk" data-id="${id}">💛 Thank you for telling me</button></div>`)}
 function invite(id){const p=PEOPLE[id];if(!p||!where(id)||!canInvite(id))return;
  api.showModal('sp-invite',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">🏡</span><div><h2>Come and live in Maplewood?</h2><p>${esc(p.name)}</p></div></header><p class="hh-body">${esc(p.invite)}</p>
   <p class="hh-note">🪧 Back in Maplewood, tap any empty lot to choose where ${esc(p.first)}’s house goes. The builders take two days.</p>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-invite-yes" data-id="${id}">🏡 “I’ll find you the perfect spot”</button><button class="hh-link" data-act="ch-close">Not just yet</button></div></div>`)}
 function inviteYes(id){const p=PEOPLE[id],s=T();if(!p||!canInvite(id))return;s.movers.push({id,st:'lot',lot:'',due:0,day:0,chat:0,gift:0});heartsUp(id,5,true);api.save();api.closeModal();
  api.memory?.(`${p.first} said yes to moving from ${CITIES.find(c=>c.id===p.city).name} to Maplewood`);
  api.notify(`🏡 ${p.first} is packing! Back in Maplewood, tap an empty lot (look for the little flags) to choose where the house goes.`)}
 // ---------------------------------------------------------------- Sunspire's places
 function pottery(){const s=T(),here=spot('marisol')?.sc===KILN,done=s.potDay===day();
  if(away('marisol'))return api.notify('🏺 The Sun Kiln is quiet. Marisol has moved to Maplewood, and left the wheel to her cousin, who is still learning.');
  if(!here)return api.notify(spot('marisol')?.sc===CITY?'🏺 Marisol is out on the plaza eating her lunch. She’s back at the wheel at one.':'🏺 The Sun Kiln is shut. Marisol throws pots from 8am until 6pm.');
  if(done)return api.notify('🏺 Your pot from today is drying on the shelf. Marisol says one a day is how you learn patience.');
  api.showModal('sp-pottery',`<div class="hh-panel"><header><span class="hh-ico">🏺</span><div><h2>The Sun Kiln</h2><p>Marisol’s pottery · 🪙 ${POT_FEE} for clay and a firing · ${s.pots.length}/16 on your shelf</p></div></header>
   <p class="hh-section">${pickShape?'Choose a glaze':'What will you throw?'}</p>
   <div class="hh-seg hh-wrap">${pickShape?GLAZES.map(g=>`<button data-act="sp-glaze" data-id="${g[0]}"><span style="color:${g[2]}">●</span> ${g[1]}</button>`).join(''):SHAPES.map(x=>`<button data-act="sp-shape" data-id="${x[0]}" ${coinsNow()<POT_FEE?'disabled':''}>${x[1]} ${x[2]}</button>`).join('')}</div>
   <div class="hh-chips">${SHAPES.flatMap(x=>GLAZES.map(g=>`<span title="${x[2]} · ${g[1]}" style="${s.pots.includes(x[0]+'-'+g[0])?`color:${g[2]}`:''}">${s.pots.includes(x[0]+'-'+g[0])?x[1]:'❔'}</span>`)).join('')}</div>
   <p class="hh-note">🏡 Every pot you make can go in your cottage: tap 🪑 Arrange the cottage at home, then Travel keepsakes.</p></div>`)}
 function shape(id){if(!SHAPES.some(x=>x[0]===id)||coinsNow()<POT_FEE)return;pickShape=id;pottery()}
 function glaze(id){const s=T(),g=GLAZES.find(x=>x[0]===id),x=SHAPES.find(y=>y[0]===pickShape);if(!g||!x||s.potDay===day()||spot('marisol')?.sc!==KILN)return;
  if(st().coins<POT_FEE)return api.notify(`Clay and a firing are 🪙 ${POT_FEE}.`);api.coins(-POT_FEE);s.potDay=day();pickShape='';heartsUp('marisol',2);api.changeNeed('fun',12);api.changeNeed('energy',-5);
  const key=x[0]+'-'+g[0];let msg;
  if(!s.pots.includes(key)){s.pots.push(key);msg=`A ${g[1].toLowerCase()} ${x[2].toLowerCase()}! It wobbles only a little. Marisol fires it and wraps it for you (${s.pots.length}/16 on your shelf). It can go in your cottage now.`;
   if(s.pots.length===16){api.coins(100);msg+=' That’s every shape in every glaze! Marisol gives you her old wooden rib tool, and 🪙 100.'}}
  else{api.coins(20);msg=`Another ${g[1].toLowerCase()} ${x[2].toLowerCase()}. You already have one, so Marisol sells it in her window and hands you 🪙 20.`}
  api.save();api.updateUI();api.closeModal();api.notify('🏺 '+msg)}
 function market(){const s=T();if(away('zahra'))return api.notify('🧺 Zahra’s stalls are run by her nephew now. He mostly sells postcards of Zahra.');
  if(minute()<420||minute()>=1140)return api.notify('🧺 The stalls are covered up for the night. Zahra opens at 7am.');
  const sp=s.spiceDay===day(),here=spot('zahra')?.sc===CITY;
  api.showModal('sp-market',`<div class="hh-panel"><header><span class="hh-ico">🧺</span><div><h2>Zahra’s spice and weave</h2><p>Sacks of red, gold and orange${here?'':'. Sami is minding the stalls while Zahra weaves'}. You have 🪙 ${coinsNow()}.</p></div></header>
   <div class="hh-list"><div class="hh-row${sp?' dim':''}"><span class="hh-emo">🌶️</span><div><b>A spice bundle</b><small>herbs and an onion for your pantry, wrapped in paper</small></div>${sp?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-spice" ${coinsNow()<SPICE_FEE?'disabled':''}>🪙 ${SPICE_FEE}</button>`}</div>
   </div><div class="hh-actions"><button class="hh-primary" data-act="sp-room" data-id="loom">🧶 Step inside the Loom House for Zahra’s weavings</button></div></div>`)}
 const wovenRows=s=>WOVEN.map(([id,emo,name,price])=>`<div class="hh-row${s.woven.includes(id)?' dim':''}"><span class="hh-emo">${emo}</span><div><b>${esc(name)}</b><small>${s.woven.includes(id)?'Yours: it can go in your cottage':'Woven by Zahra'}</small></div>${s.woven.includes(id)?'<span class="hh-tag">✓</span>':`<button data-act="sp-weave" data-id="${id}" ${coinsNow()<price?'disabled':''}>🪙 ${price}</button>`}</div>`).join('');
 function weavings(){const s=T();if(away('zahra'))return api.notify('🧶 The loom is covered with a cloth. Zahra took her weaving to Maplewood.');if(minute()<420||minute()>=1140)return api.notify(ROOM[LOOM].shut);
  api.showModal('sp-weavings',`<div class="hh-panel"><header><span class="hh-ico">🧶</span><div><h2>Zahra’s weavings</h2><p>Hung along the wall to show off the colours · ${s.woven.length}/${WOVEN.length} yours · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list">${wovenRows(s)}</div><p class="hh-note">🏡 Whatever you buy can go in your cottage: tap 🪑 Arrange the cottage at home, then Travel keepsakes.</p></div>`)}
 function spice(){const s=T();if(s.spiceDay===day()||away('zahra')||minute()<420||minute()>=1140)return;if(st().coins<SPICE_FEE)return api.notify('Not quite enough coins.');
  api.coins(-SPICE_FEE);s.spiceDay=day();api.addIngredient('herb',2);api.addIngredient('onion',1);heartsUp('zahra',1);api.save();api.updateUI();api.notify('🌶️ Zahra wraps a bundle of herbs and an onion in brown paper. “For your soup. Don’t tell me if you burn it.”');market()}
 function weave(id){const s=T(),w=WOVEN.find(x=>x[0]===id);if(!w||s.woven.includes(id)||away('zahra')||minute()<420||minute()>=1140)return;if(st().coins<w[3])return api.notify('Not quite enough coins.');
  api.coins(-w[3]);s.woven.push(id);heartsUp('zahra',2);api.save();api.updateUI();api.notify(`🧺 ${w[2]}, rolled up and tied with string. (${s.woven.length}/${WOVEN.length}) It can go in your cottage now.`);weavings()}
 function song(){const s=T();if(away('teo'))return api.notify('🎸 The well is quiet. Teo is playing his songs in Maplewood now.');
  const tp=spot('teo');if(!tp)return api.notify('🎸 Teo has gone home. He plays by the well from 10am, and on the cantina stage from 7pm until 10pm.');
  if(tp.sc===CITY&&minute()<1020)return api.notify('🎸 “Songs are for the evening,” says Teo, tuning. “Come back after five, when it cools down.”');
  if(s.songDay===day())return api.notify('🎸 Teo is playing for the plaza now. You hum along.');
  s.songDay=day();const first=s.songs<SONGS.length,x=SONGS[first?s.songs:(day()%SONGS.length)];if(first)s.songs++;heartsUp('teo',2);api.changeNeed('fun',15);api.changeNeed('social',6);api.save();api.closeModal();
  api.notify(`🎸 Teo plays “${x[0]}”, ${x[1]}.${first?` (A new song for your Travel Album: ${s.songs}/${SONGS.length})`:''}`)}
 function tower(){const s=T();if(s.towerDay===day())return api.notify('🔔 One climb up the bell tower a day is plenty for your knees.');const m=minute(),dark=m>=1200||m<300;s.towerDay=day();api.changeNeed('fun',10);api.changeNeed('energy',-6);
  if(dark){const left=STARS.filter(x=>!s.stars.includes(x[0]));let msg;if(left.length){const x=left[day()%left.length];s.stars.push(x[0]);msg=`Up by the bell, the desert sky is thick with stars. You trace ${x[3]}: ${x[2]}! (${s.stars.length}/${STARS.length} desert stars)`}
   else msg='You lie back under the bell and count shooting stars. You get to eleven before you lose count.';api.save();return api.notify('🌌 '+msg)}
  api.save();api.notify(`🔔 From the top of the old bell tower: ${VIEWS[season()]}${grew('lights')?' The bell has a new rope, and somebody rings it every noon.':''}${m>=1020?' Come back after 8pm for the stars.':''}`)}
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
 // ---------------------------------------------------------------- the rooms you can walk into
 function enterRoom(sc){if(!ROOMS.includes(sc))return;if(sc===LOOM&&away('zahra'))return api.notify('🧶 The Loom House is quiet. Zahra took her loom to Maplewood.');
  if(!roomOpen(sc))return api.notify(ROOM[sc].shut);api.closeModal();api.go(sc)}
 function leaveRoom(sc){backAt=ROOM[sc]?.door||null;fromRoom=true;api.go(CITY);backAt=null;fromRoom=false}
 const ROOM_HELLO={[KILN]:'🏺 Warm in here. The kiln ticks as it cools, and your pots sit on the shelf by the window.',[LOOM]:'🧶 The Loom House smells of wool and cardamom. Zahra’s rugs hang along the wall like flags.',
  [CANT]:'🦎 The Handsome Lizard: tiled floor, paper flowers, a little stage, and Lupe behind the counter.'};
 // the Sun Kiln
 function shelf(){const s=T();
  api.showModal('sp-shelf',`<div class="hh-panel"><header><span class="hh-ico">🏺</span><div><h2>Your shelf at the Sun Kiln</h2><p>${s.pots.length}/16 pots · every shape in every glaze</p></div></header>
   <div class="hh-list">${SHAPES.map(x=>`<div class="hh-row"><span class="hh-emo">${x[1]}</span><div><b>${x[2]}s</b><small>${GLAZES.map(g=>s.pots.includes(x[0]+'-'+g[0])?`<span style="color:${g[2]}">●</span> ${g[1]}`:'<span>○</span>').join(' · ')}</small></div></div>`).join('')}</div>
   <p class="hh-note">${s.pots.length?'🏡 Each one can go in your cottage: tap 🪑 Arrange the cottage at home, then Travel keepsakes.':'Throw a pot at the wheel with Marisol, one a day.'}</p></div>`)}
 function kilnFire(){const m=minute(),hot=spot('marisol')?.sc===KILN;api.notify(hot?`🔥 The kiln is ${m<720?'warming up for today’s firing':'roaring. Marisol says you can feel it in your teeth'}. A row of little cones on the shelf tells her when it is hot enough.`:'🔥 The kiln is cooling, ticking like a clock. Tomorrow’s pots wait on the boards beside it.')}
 function cat(){const s=T();if(s.catDay===day())return api.notify('🐈 The kiln cat is asleep again. She has had all the petting she can bear for one day.');s.catDay=day();api.changeNeed('fun',5);api.save();
  api.notify(['🐈 The kiln cat stretches one paw towards you without opening her eyes. That means yes.','🐈 You scratch the kiln cat behind the ears. She purrs like a little engine.','🐈 The kiln cat rolls over to show you her tummy. It is a trap, and you know it is a trap, and you do it anyway.'][day()%3])}
 // the Loom House
 const loomRows=()=>((day()-1)%7+1);// the rug on the big loom grows all week, and a new one goes up every Monday
 function loom(){const s=T(),z=spot('zahra')?.sc===LOOM,done=s.loomDay===day(),k=loomRows(),col=['spring green and rose','turquoise and sun yellow','pumpkin and deep red','midnight blue and snow white'][season()];
  if(!z)return api.notify(`🧶 The big loom: a rug in ${col}, ${k===7?'finished, and waiting to be cut down':`${k} of 7 days woven`}. Zahra weaves here from 1pm until 4pm.`);
  if(done)return api.notify('🧶 Zahra is weaving the row you started. “Your rows are a little wobbly,” she says. “I like them. They’re honest.”');
  s.loomDay=day();heartsUp('zahra',2);api.changeNeed('fun',10);api.save();
  api.notify(`🧶 Zahra shows you how to pass the shuttle and beat the row down. You weave a stripe of ${col} into this week’s rug${k===7?', the very last row':''}.`)}
 function tea(){const s=T();if(spot('zahra')?.sc!==LOOM)return api.notify('🫖 The teapot is cold. Zahra makes mint tea when she sits down to weave, from 1pm.');
  if(s.teaDay===day())return api.notify('🫖 Your little glass is still half full of sweet mint tea.');s.teaDay=day();api.changeNeed('fun',4);api.changeNeed('social',8);api.save();
  api.notify('🫖 Zahra pours mint tea from high up so it foams in the glass. “If it doesn’t splash, you’re doing it wrong.”')}
 // the Handsome Lizard
 const dish=()=>DISHES[day()%DISHES.length];
 function menu(){const s=T(),d=dish(),ate=s.dishDay===day(),drank=s.drinkDay===day();if(!roomOpen(CANT))return api.notify(ROOM[CANT].shut);
  api.showModal('sp-menu',`<div class="hh-panel"><header><span class="hh-ico">🦎</span><div><h2>The Handsome Lizard</h2><p>Lupe’s cantina · open 11am to 11pm · You have 🪙 ${coinsNow()}</p></div></header>
   <p class="hh-body">“Sit, sit,” says Lupe. “One dish a day, and it’s whatever I felt like cooking.”</p>
   <div class="hh-list"><div class="hh-row${ate?' dim':''}"><span class="hh-emo">${d[1]}</span><div><b>Today: ${esc(d[2])}</b><small>${esc(d[3])}</small></div>${ate?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-eat" ${coinsNow()<DISH_FEE?'disabled':''}>🪙 ${DISH_FEE}</button>`}</div>
   <div class="hh-row${drank?' dim':''}"><span class="hh-emo">🍉</span><div><b>Agua fresca</b><small>watermelon and lime, with a lot of ice</small></div>${drank?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-drink" ${coinsNow()<DRINK_FEE?'disabled':''}>🪙 ${DRINK_FEE}</button>`}</div></div>
   <p class="hh-section">Lupe’s dishes you’ve tried · ${s.dishes.length}/${DISHES.length}</p><div class="hh-chips">${DISHES.map(x=>`<span title="${s.dishes.includes(x[0])?esc(x[2]):'Not yet'}">${s.dishes.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
   <button class="hh-link" data-act="sp-notices">📌 The notice board</button></div>`)}
 function eat(){const s=T(),d=dish();if(s.dishDay===day()||!roomOpen(CANT))return;if(st().coins<DISH_FEE)return api.notify(`Today’s dish is 🪙 ${DISH_FEE}.`);
  api.coins(-DISH_FEE);s.dishDay=day();const fresh=!s.dishes.includes(d[0]);if(fresh)s.dishes.push(d[0]);api.changeNeed('hunger',35);api.changeNeed('fun',6);
  const here=PERSON_IDS.filter(id=>spot(id)?.sc===CANT);for(const id of here)heartsUp(id,1);api.save();api.updateUI();api.closeModal();
  api.notify(`${d[1]} ${d[2]}, ${d[3]}.${here.length?` ${PEOPLE[here[0]].first} pulls up a chair and steals a bite.`:''}${fresh?` (${s.dishes.length}/${DISHES.length} of Lupe’s dishes tried)`:''}`)}
 function drink(){const s=T();if(s.drinkDay===day()||!roomOpen(CANT))return;if(st().coins<DRINK_FEE)return;api.coins(-DRINK_FEE);s.drinkDay=day();api.changeNeed('energy',8);api.changeNeed('fun',4);api.save();api.updateUI();api.closeModal();
  api.notify('🍉 A tall glass of watermelon agua fresca, so cold it makes your teeth sing.')}
 function stage(){const t=spot('teo');if(t?.sc===CANT)return song();
  api.notify(away('teo')?'🎤 The little stage is empty. A sign says “Open mic. Teo is in Maplewood, so please be gentle.”':'🎤 The little stage is empty for now. Teo plays here from 7pm until 10pm, and whenever it rains.')}
 function notices(){const s=T(),x=nextFest(),sched=[['🏺','Marisol','the Sun Kiln 8am to 6pm, lunch on the plaza at noon, the cantina 6pm to 9pm'],['🎸','Teo','the well 10am to 7pm, the cantina stage 7pm to 10pm'],['🧺','Zahra','her stalls 7am to 7pm, the Loom House 1pm to 4pm, the cantina 7pm to 9:30pm']];
  const g=grownTo(),nxt=GROW[g];
  api.showModal('sp-notices',`<div class="hh-panel"><header><span class="hh-ico">📌</span><div><h2>The notice board</h2><p>Pinned up by the cantina door, mostly in Lupe’s handwriting</p></div></header>
   <p class="hh-body">${esc(todayLine())}</p>
   <p class="hh-section">Festivals · days 5 and 6 of every season</p><div class="hh-list">${FESTS.map(f=>`<div class="hh-row"><span class="hh-emo">${f.icon}</span><div><b>${esc(f.name[0].toUpperCase()+f.name.slice(1))} · ${f.when}</b><small>${x.f.id===f.id?(x.n===0?'On now!':x.n===1?'Tomorrow':`In ${x.n} days`):esc(f.about.split(',')[0])}${s.keeps.includes(f.id)?' · ✓ keepsake':''}</small></div></div>`).join('')}</div>
   <p class="hh-section">Who’s where</p><div class="hh-list">${sched.filter(r=>!away(r[1].toLowerCase())).map(r=>`<div class="hh-row"><span class="hh-emo">${r[0]}</span><div><b>${r[1]}</b><small>${r[2]}</small></div></div>`).join('')}</div>
   <p class="hh-section">Sunspire lately · ${s.visits} visit${s.visits===1?'':'s'}</p><div class="hh-list">${GROW.slice(0,g).map(r=>`<div class="hh-row"><span class="hh-emo">✨</span><div><small>${esc(r[2])}</small></div></div>`).join('')}
    ${nxt?`<div class="hh-row dim"><span class="hh-emo">🔨</span><div><small>Something is being planned for your ${nxt[0]}th visit.</small></div></div>`:''}</div></div>`)}
 // the plaza: Sami's cart, the maple, and the festival booth
 function cart(){const s=T();if(!grew('cart'))return;const m=minute();if(m<600||m>=1140)return api.notify('🍉 Sami’s cart is covered with a cloth. He sells agua fresca from 10am until 7pm.');
  if(s.cartDay===day())return api.notify('🍉 Sami waves. “Come back tomorrow, I’m trying cucumber next.”');if(st().coins<DRINK_FEE)return api.notify(`An agua fresca is 🪙 ${DRINK_FEE}.`);
  api.coins(-DRINK_FEE);s.cartDay=day();api.changeNeed('energy',8);api.changeNeed('fun',4);api.save();api.updateUI();
  api.notify(`🍉 Sami ladles you a cup of ${['hibiscus','watermelon','horchata','cantaloupe'][day()%4]} agua fresca from a big glass jar. “On the house next time,” he says. He says that every time.`)}
 function maple(){if(!grew('maple'))return;api.notify(`🍁 A little maple tree in a ring of painted stones, ${['in its first spring leaves','in full green leaf','turning red and gold','bare, but tied with a red ribbon'][season()]}. The plaque says “For our friends in Maplewood”.`)}
 function booth(){const s=T(),f=fest();if(!f)return;const m=minute(),open=m>=540&&m<1380,done=s.festDay===day(),kept=s.keeps.includes(f.id);
  if(!open)return api.notify(`${f.icon} The festival booth opens at 9 in the morning.`);
  api.showModal('sp-fest',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">${f.icon}</span><div><h2>${esc(f.name[0].toUpperCase()+f.name.slice(1))}</h2><p>Sunspire’s ${f.when.toLowerCase()} festival · ${dayOfSeason()===4?'today and tomorrow':'last day today'}</p></div></header>
   <p class="hh-body">${esc(f.about)}</p>
   <div class="hh-actions">${done?'<span class="hh-tag">✓ You joined in today</span>':`<button class="hh-primary" data-act="sp-fest-do">${esc(f.btn)}</button>`}</div>
   <p class="hh-note">${kept?`🏡 ${esc(f.keep)} is yours, and can go in your cottage.`:`🎁 Join in to take home ${esc(f.keep.toLowerCase())}, to put in your cottage.`} Everyone you see today is a little happier to see you.</p></div>`)}
 function festDo(){const s=T(),f=fest();if(!f||s.festDay===day())return;s.festDay=day();api.changeNeed('fun',15);api.changeNeed('social',10);
  for(const id of PERSON_IDS)if(!isMer(id)&&spot(id))heartsUp(id,2);const fresh=!s.keeps.includes(f.id);if(fresh)s.keeps.push(f.id);
  if(f.id==='roast')api.addIngredient('herb',1);api.save();api.closeModal();
  api.notify(`${f.icon} ${f.did}${fresh?` You take home ${f.keep.toLowerCase()}: tap 🪑 Arrange the cottage at home to put it out.`:''}`)}
 // ---------------------------------------------------------------- the Travel Album
 function album(){const s=T(),chips=(list,have)=>list.map(x=>`<span title="${have(x)?esc(x[2]||x[3]||''):'Not yet'}">${have(x)?x[1]:'❔'}</span>`).join('');
  api.showModal('sp-album',`<div class="hh-panel"><header><span class="hh-ico">📔</span><div><h2>Travel Album</h2><p>${s.flights} flight${s.flights===1?'':'s'} with Skye${s.visits?` · ${s.visits} day${s.visits===1?'':'s'} in Sunspire`:''}${mods.map(m=>m.M().visits?` · ${m.M().visits} in ${cityName(m.ID)}`:'').join('')}${s.postcards?` · ${s.postcards} postcard${s.postcards===1?'':'s'} home`:''}</p></div></header>
   <p class="hh-section">Passport stamps</p><div class="hh-chips">${CITIES.map(c=>`<span title="${esc(c.name)}">${s.stamps.includes(c.id)?c.icon:'❔'}</span>`).join('')}</div>
   <p class="hh-section">Friends far away</p><div class="hh-list">${PERSON_IDS.filter(id=>!isMer(id)||(s.stamps.includes(PEOPLE[id].city)&&!!cityMod(id))).map(id=>{const p=PEOPLE[id],m=mover(id);return `<div class="hh-row"><span class="hh-emo">${icon(id)}</span><div><b>${esc(p.name)}</b><small>${m?(m.st==='home'?'Lives in Maplewood now':'Moving to Maplewood'):cityName(p.city)} · 💗 ${heartsOf(id)}/100 · 📖 ${s.chapters[id]}/3</small></div></div>`}).join('')}</div>
   <p class="hh-section">Pottery · ${s.pots.length}/16</p><div class="hh-chips">${SHAPES.flatMap(x=>GLAZES.map(g=>`<span style="${s.pots.includes(x[0]+'-'+g[0])?`color:${g[2]}`:''}">${s.pots.includes(x[0]+'-'+g[0])?x[1]:'❔'}</span>`)).join('')}</div>
   <p class="hh-section">Woven treasures · ${s.woven.length}/${WOVEN.length}</p><div class="hh-chips">${chips(WOVEN,x=>s.woven.includes(x[0]))}</div>
   <p class="hh-section">Desert blooms · ${s.blooms.length}/${BLOOMS.length}</p><div class="hh-chips">${BLOOMS.map(b=>`<span title="${s.blooms.includes(b[1])?esc(b[3]):SEASONS[b[0]]}">${s.blooms.includes(b[1])?b[2]:'❔'}</span>`).join('')}</div>
   <p class="hh-section">Desert stars · ${s.stars.length}/${STARS.length}</p><div class="hh-chips">${chips(STARS,x=>s.stars.includes(x[0]))}</div>
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">🎸</span><div><b>Teo’s songs</b><small>${s.songs}/${SONGS.length}${s.songs?': '+SONGS.slice(0,s.songs).map(x=>esc(x[0])).join(' · '):''}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🦎</span><div><b>Lupe’s dishes</b><small>${s.dishes.length}/${DISHES.length}${s.dishes.length?': '+DISHES.filter(x=>s.dishes.includes(x[0])).map(x=>esc(x[2])).join(' · '):' at the Handsome Lizard'}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🎉</span><div><b>Festival keepsakes</b><small>${s.keeps.length}/${FESTS.length}${s.keeps.length?': '+FESTS.filter(f=>s.keeps.includes(f.id)).map(f=>esc(f.keep)).join(' · '):' · one festival each season, days 5 and 6'}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🌤️</span><div><b>Maplewood from the air</b><small>${SEASONS.filter((x,i)=>s.sights.includes(String(i))).join(' · ')||'Take a sightseeing flight from the hangar'} (${s.sights.length}/4)</small></div></div></div>
   ${mods.map(m=>m.albumHtml()||'').join('')}
   <p class="hh-note">🏡 Pots, weavings, ${mer&&s.stamps.includes('meridian')?'mugs, posters, books, ':''}${modFor('coralita')&&s.stamps.includes('coralita')?'shells, a jigsaw, ':''}${modFor('bramblefield')&&s.stamps.includes('bramblefield')?'pressed flowers, a quilt ':''}and festival keepsakes can all go in your cottage: tap 🪑 Arrange the cottage at home.</p>
   ${isOpen()?'<button class="hh-link" data-act="sp-plaque">🪧 Who founded the Skyport</button>':''}</div>`)}
 // ---------------------------------------------------------------- Skye at the Skyport
 const SKYE_AT={x:578,y:430};
 function skyePort(){const s=T();if(!skyeHere())return api.notify('🌙 Skye has gone home for the night. She flies again at 7am.');
  const lines=['“Morning! The Skylark’s fuelled and fussy, which means she’s happy.”','“I’ve flown over a lot of towns. Maplewood is the only one that waves back.”','“Sunspire is my favourite hop. Bring a hat, and bring an appetite.”',mer?.unlocked()?'“Meridian is the noisiest place I land, and I love every honk of it. Try Iris’s lattes.”':'“I’m mapping the way to a big city next. Lots of tall buildings to not bump into.”',modFor('coralita')?.unlocked()?'“Coralita is the only place I land where I take my boots off. Ask Lulu for a shaved ice.”':'“Next I want to find an island. Somewhere with a lighthouse, and nobody in a hurry.”',modFor('bramblefield')?.unlocked()?'“Bramblefield is where I go to slow down. Go to the hoedown, and let Ada swing you round.”':'“There’s farm country past the hills. Red barns and fields of gold. I’m working out where to land.”','“See this goggle-shaped tan line? Fifteen years of flying. I’m very proud of it.”'];
  api.showModal('sp-skye',`<div class="hh-panel"><header><span class="hh-ico">🛩️</span><div><h2>Skye Marlow</h2><p>Pilot of the Skylark</p></div></header><p class="hh-body">${esc(lines[(day()+s.flights)%lines.length])}</p>
   <div class="hh-seg hh-wrap"><button data-act="sp-dep">🛫 Departures</button><button data-act="sp-hangar">🌤️ Sightseeing</button><button data-act="sp-album">📔 Travel Album</button></div></div>`)}
 // ---------------------------------------------------------------- the two scenes
 const PW=960,PH=900,CW=1320,CH=1080,RW=960,RH=900;
 const CANT_AT={x:966,y:572},RACK={x:940,y:772},BOOTH={x:540,y:702},CART={x:520,y:530},MAPLE={x:800,y:528},DRUM={x:660,y:792};
 const ROOM_PROMPT={[KILN]:'THE WHEEL · THE KILN · YOUR SHELF · THE KILN CAT · ↓ OUT',[LOOM]:'THE BIG LOOM · THE WEAVINGS · THE SPICE JARS · MINT TEA · ↓ OUT',[CANT]:'THE COUNTER · THE STAGE · THE NOTICE BOARD · ↓ OUT'};
 const S=sc=>modOf(sc)?modOf(sc).S(sc):sc===CITY?{name:'Sunspire',title:'✦ SUNSPIRE ✦',prompt:'THE SUN KILN · THE BELL TOWER · THE LOOM HOUSE · THE HANDSOME LIZARD · THE SKYLARK HOME',W:CW,H:CH,spawn:backAt||{x:660,y:905}}
  :ROOMS.includes(sc)?{name:ROOM[sc].name,title:`✦ ${ROOM[sc].name.toUpperCase()} ✦`,prompt:ROOM_PROMPT[sc],W:RW,H:RH,spawn:{x:480,y:806}}
  :{name:'Maplewood Skyport',title:'✦ MAPLEWOOD SKYPORT ✦',prompt:'THE DEPARTURES BOARD · THE SKYLARK · THE HANGAR · THE TRAVEL ALBUM',W:PW,H:PH,spawn:landing?{x:604,y:452}:{x:480,y:820}};
 const box=(x,y,a,b,c,d)=>x>a&&x<c&&y>b&&y<d;
 const CITY_TREES=[[120,975],[60,862],[1230,1000]],CITY_BENCH=[[490,770],[830,770]],CANT_TABLES=[[230,640],[480,734],[740,624]];
 function walkable(sc,x,y){if(modOf(sc))return modOf(sc).walkable(sc,x,y);
  if(sc===CITY){if(x<50||x>1270||y<440||y>1050)return false;if(box(x,y,75,528,377,808))return false;if(Math.hypot(x-660,(y-622)*1.6)<64)return false;
   if(box(x,y,575,948,852,1034)||box(x,y,962,694,1272,778)||box(x,y,RACK.x-24,RACK.y-34,RACK.x+24,RACK.y+4))return false;for(const [tx,ty] of CITY_TREES)if(Math.hypot(x-tx,(y-ty)*2)<26)return false;for(const [bx,by] of CITY_BENCH)if(box(x,y,bx-42,by-20,bx+42,by+2))return false;
   if(fest()&&box(x,y,BOOTH.x-62,BOOTH.y-30,BOOTH.x+62,BOOTH.y+4))return false;if(grew('cart')&&box(x,y,CART.x-48,CART.y-24,CART.x+48,CART.y+4))return false;if(grew('maple')&&Math.hypot(x-MAPLE.x,(y-MAPLE.y)*2)<24)return false;if(fest()?.id==='roast'&&box(x,y,DRUM.x-54,DRUM.y-30,DRUM.x+54,DRUM.y+4))return false;return true}
  if(ROOMS.includes(sc)){if(x<96||x>864||y<372||y>852)return false;
   if(sc===KILN)return !(box(x,y,96,356,290,432)||box(x,y,428,470,532,530)||box(x,y,698,460,866,532)||box(x,y,674,644,866,704)||box(x,y,158,686,252,718));
   if(sc===LOOM)return !(box(x,y,168,536,432,608)||box(x,y,698,550,866,614)||box(x,y,498,688,622,732));
   if(box(x,y,292,356,708,488)||box(x,y,84,340,278,458))return false;for(const [tx,ty] of CANT_TABLES)if(box(x,y,tx-58,ty-30,tx+58,ty+8))return false;return true}
  if(x<60||x>900||y<215||y>860)return false;if(y>466&&y<642&&(x<335||(x>395&&x<765)))return false;if(box(x,y,258,332,526,394))return false;
  if(Math.hypot(x-860,(y-400)*2)<22||box(x,y,116,698,224,770)||box(x,y,812,742,900,782))return false;for(const bx of [330,640])if(box(x,y,bx-42,786,bx+42,808))return false;return true}
 const bounds=sc=>modOf(sc)?modOf(sc).bounds(sc):sc===CITY?{minx:50,maxx:1270,miny:440,maxy:1050}:ROOMS.includes(sc)?{minx:90,maxx:870,miny:366,maxy:858}:{minx:60,maxx:900,miny:215,maxy:860};
 const personAt=(sc,x,y)=>{for(const id of PERSON_IDS){const p=spot(id);if(p&&p.sc===sc&&Math.abs(x-p.x)<30&&y>p.y-95&&y<p.y+10)return sc===CITY?{kind:'person',id,ax:p.x+(p.x<660?48:-48),ay:p.y+16}:{kind:'person',id,ax:id==='teo'&&sc===CANT?p.x:p.x+60,ay:id==='teo'&&sc===CANT?492:p.y+20}}return null};
 function hit(sc,x,y){if(modOf(sc))return modOf(sc).hit(sc,x,y);
  if(sc===CITY){const who=personAt(sc,x,y);if(who)return who;
   if(box(x,y,560,895,850,1045))return {kind:'plane',ax:700,ay:905};
   if(fest()&&box(x,y,BOOTH.x-72,BOOTH.y-150,BOOTH.x+72,BOOTH.y+8))return {kind:'booth',ax:BOOTH.x,ay:BOOTH.y+36};
   if(fest()?.id==='roast'&&box(x,y,DRUM.x-60,DRUM.y-90,DRUM.x+60,DRUM.y+6))return {kind:'booth',ax:DRUM.x,ay:DRUM.y+34};
   if(grew('cart')&&box(x,y,CART.x-54,CART.y-96,CART.x+54,CART.y+6))return {kind:'cart',ax:CART.x,ay:CART.y+34};
   if(grew('maple')&&box(x,y,MAPLE.x-42,MAPLE.y-120,MAPLE.x+42,MAPLE.y+8))return {kind:'maple',ax:MAPLE.x+52,ay:MAPLE.y+20};
   if(box(x,y,95,170,435,445))return {kind:'kiln',ax:265,ay:468};
   if(box(x,y,560,40,762,445))return {kind:'tower',ax:660,ay:470};
   if(box(x,y,990,215,1110,445))return {kind:'loom',ax:1047,ay:472};
   if(box(x,y,850,215,1250,445))return {kind:'market',ax:986,ay:474};
   if(Math.hypot(x-660,y-600)<66)return {kind:'well',ax:660,ay:686};
   if(box(x,y,72,520,380,812))return {kind:'cactus',ax:400,ay:668};
   if(box(x,y,RACK.x-34,RACK.y-112,RACK.x+28,RACK.y+6))return {kind:'rack',ax:RACK.x-6,ay:RACK.y+32};
   if(box(x,y,966,500,1266,780))return {kind:'cantina',ax:1119,ay:804};
   return null}
  if(ROOMS.includes(sc)){if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};const who=personAt(sc,x,y);if(who)return who;
   if(sc===KILN){if(box(x,y,420,460,540,576))return {kind:'wheel',ax:480,ay:606};if(box(x,y,88,130,294,434))return {kind:'fire',ax:312,ay:452};if(box(x,y,666,70,880,346))return {kind:'shelf',ax:772,ay:404};
    if(box(x,y,692,410,870,534))return {kind:'bins',ax:676,ay:498};if(box(x,y,668,590,870,706))return {kind:'table',ax:770,ay:734};if(box(x,y,148,640,264,722))return {kind:'cat',ax:290,ay:704};return null}
   if(sc===LOOM){if(box(x,y,164,380,436,612))return {kind:'loomwork',ax:452,ay:600};if(box(x,y,78,40,612,334))return {kind:'weavings',ax:340,ay:402};if(box(x,y,712,40,902,340))return {kind:'spices',ax:800,ay:420};
    if(box(x,y,692,500,870,616))return {kind:'blankets',ax:780,ay:642};if(box(x,y,490,650,630,736))return {kind:'tea',ax:560,ay:762};return null}
   if(box(x,y,80,290,282,460))return {kind:'stage',ax:190,ay:488};if(box(x,y,712,80,892,300))return {kind:'notices',ax:800,ay:420};if(box(x,y,292,200,708,490))return {kind:'menu',ax:500,ay:514};return null}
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
 function enter(sc){if(modOf(sc))return modOf(sc).enter(sc);const s=T();
  if(ROOMS.includes(sc)){if(!seenRooms.has(sc)){seenRooms.add(sc);api.notify(ROOM_HELLO[sc])}return}
  if(sc===CITY){if(fromRoom)return;if(s.visitDay!==day()){s.visitDay=day();s.visits++}
   const g=grownTo(),news=g>s.grown?GROW[g-1][2]:'';if(g>s.grown)s.grown=g;
   if(!s.stamps.includes('sunspire')){s.stamps.push('sunspire');api.save();
    return api.notify('🌵 Welcome to Sunspire! Your Travel Album gets its first passport stamp. Skye will wait by the Skylark until you’re ready to fly home.')}
   api.save();return api.notify(news?`✨ Something’s new in Sunspire: ${news}`:todayLine())}
  if(landing)return;if(!s.seen){s.seen=true;api.save();api.notify('✈️ Welcome to Maplewood Skyport! The departures board is on the terminal wall, and Skye is usually by the Skylark.')}}
 const say=t=>()=>api.notify(t);
 function act(sc,s){if(modOf(sc))return modOf(sc).act(sc,s);if(s.kind==='exit')return ROOMS.includes(sc)?leaveRoom(sc):api.leave();if(s.kind==='person')return talk(s.id);
  ({skye:skyePort,plane:sc===CITY?flyHome:departures,sock:windsock,album,plaque,hangar,board:departures,tower,market,well:wish,cactus,rack,booth,cart,maple,
   kiln:()=>enterRoom(KILN),loom:()=>enterRoom(LOOM),cantina:()=>enterRoom(CANT),wheel:()=>{pickShape='';pottery()},fire:kilnFire,shelf,cat,
   bins:say('🪣 Three bins of clay: Sunspire red from the mesas, a pale buff from the creek, and a grey one Marisol calls “the difficult one”.'),
   table:()=>api.notify(T().potDay===day()?'🏺 Your pot from today is drying on the boards, next to Marisol’s. Yours is the one leaning very slightly to the left.':'🏺 Rows of pale, unfired pots drying on the boards. They go in the kiln tomorrow.'),
   loomwork:loom,weavings,spices:say('🫙 Jars of saffron, cumin, cardamom, dried rose and chile, all labelled in Zahra’s curly writing. Spice bundles are sold at the stalls outside.'),
   blankets:say('🧺 A tall stack of folded blankets, each one a whole season of weaving. Zahra knows every one by name.'),tea,menu,stage,notices})[s.kind]?.()}
 const navSig=sc=>modOf(sc)?modOf(sc).navSig(sc):sc===CITY?`${fest()?1:0}|${grownTo()}`:'';
 // ---------------------------------------------------------------- art helpers
 const AD=['#8c4f3a','#b9694a','#d98c64','#f0b48a','#f8d2ac'];// Sunspire adobe, dark to light
 const A=(g,ox,oy)=>(c,x,y,w,h)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(ox+x*3,oy+y*3,w*3,h*3)};
 const sign=(g,t,cx,top,o)=>root.HearthHarbor?.plaque?.(g,t,cx,top,o);
 const kit={T,PEOPLE,heartsUp,away,talk,flyHome,drawPlane,SKYE,esc,A,sign,SH,RR};mods=CITY_MODS.map(M=>Object.assign(M.setup(api,kit),{ID:M.ID,PREFIX:M.PREFIX}));mer=modFor('meridian')||null;// the cities run inside the Skyport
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
   const fly=canFly(),blink=Math.sin(tick*4)>0;['SUNSPIRE','MERIDIAN','CORALITA','BRAMBLE','NEON HVN'].forEach((name,i)=>{flap(a,name,75,6+i*6,!ready(CITIES[i])?P.s2:P.gold2);
    a(!ready(CITIES[i])?P.s1:fly?(blink?P.l3:P.l2):P.gold,110,7+i*6,3,3)});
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
 function skyBands(){const m=minute(),w=weather();if(w==='storm'&&m>=780&&m<1050)return ['#4a5470','#5a6680','#6f7a90','#8a90a0','#a8a6a8'];if(w==='snow'&&m>=420&&m<1050)return ['#9fb4c8','#b4c4d4','#c8d4de','#dce4ea','#ece8e4'];if(m>=420&&m<1050)return ['#6fbbe0','#8fcbe6','#b4dcea','#d9ecdf','#f4e6c6'];
  if((m>=1050&&m<1170)||(m>=330&&m<420))return ['#3f4377','#7a5287','#c9696d','#ec9a5c','#f6cd84'];return ['#121731','#191f3d','#212649','#2a2c52','#34315a']}
 function mesa(g,x,top,w,cols){const R=RR,base=300;// flat top, sheer cliffs, then a skirt of rubble
  R(g,P0().out,x-3,top-3,w+6,base-top+3);R(g,cols[1],x,top,w,base-top);R(g,cols[2],x,top,w,9);R(g,cols[0],x+w-24,top+9,24,base-top-9);
  for(let k=1;k<5;k++)R(g,cols[0],x,top+k*Math.round((base-top)/5),w,3);
  for(let k=0;k<6;k++){const s=(k+1)*9;R(g,cols[k%2?0:1],x-s,base-30+k*5,s,30-k*5);R(g,cols[k%2?1:0],x+w,base-30+k*5,s,30-k*5)}
  if(season()===3){R(g,'#f4f1ea',x,top,w,9);for(let k=0;k<w;k+=12)R(g,'#f4f1ea',x+k,top+9,Math.min(12,w-k),[3,9,6,12,3,6,0,9][((k/12|0)*5+(x&7))%8]);R(g,'#dfe6ee',x+w-24,top+3,24,6)}}
 function drawCityGround(g,P,tick){const R=RR,m=minute(),dark=m>=1170||m<330,dusk=!dark&&(m>=1050||m<420);
  const b=skyBands();for(let i=0;i<5;i++){R(g,b[i],-300,-300+i*120,CW+600,120);if(i<4)for(let x=-300;x<CW+300;x+=12)R(g,b[i+1],x+((x/12|0)%2?6:0),-300+i*120+114,6,6)}
  if(dark){for(let i=0;i<STAR_AT.length;i++){const [x,y,big]=STAR_AT[i];if(Math.sin(tick*1.7+i*2.3)>-.6)R(g,i%5?'#f6f0d8':'#ffe6a8',x,y,big?6:3,big?6:3)}
   for(let y=-6;y<6;y++){const w=Math.round(Math.sqrt(36-(y+.5)**2)),c=Math.round(Math.sqrt(Math.max(0,30-(y+1.5)**2)));R(g,'#f3ecd2',318-w*3,88+y*3,w*6,3);if(c)R(g,b[3],330-c*3,88+y*3,c*6,3)}}// stars and a crescent moon
  else if(!(weather()==='storm'&&m>=780&&m<1050)&&weather()!=='snow'){const sx=dusk?(m>=1050?1110:150):980,sy=dusk?150:-170;for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(144-(r-6)**2)*3.4);R(g,dusk?'#ffcf7a':'#fff1b8',sx-w,sy+r*6-36,w*2,6)}}
  if(afterRain()&&!dark){g.globalAlpha=.5;['#e8574a','#f0a03a','#f0d24a','#6abf5a','#4a8fd0','#7b5fb0'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=9;g.beginPath();g.arc(700,330,520-i*9,Math.PI*1.08,Math.PI*1.92);g.stroke()});g.globalAlpha=1}// a rainbow over the mesas
  const cols=dark?['#2a1f35','#3b2b3a','#4a3546']:dusk?['#7a3a44','#a34f4c','#c86f58']:['#9c4a3c','#c9673f','#e38a52'];
  mesa(g,-160,140,400,cols);mesa(g,420,215,150,cols);mesa(g,760,110,470,cols);mesa(g,1270,175,260,cols);
  R(g,dark?'#4b3a3f':P.p1,-300,282,CW+600,24);// distant scrub
  R(g,dark?'#b98f6c':P.p3,-300,300,CW+600,CH+600);for(let i=0;i<260;i++){const x=((i*157)%(CW+500))-250,y=310+((i*89)%(CH+150));R(g,i%4?P.p2:P.p4,x,y,i%3?6:9,3)}
  for(let i=0;i<30;i++){const x=((i*263)%(CW+400))-200,y=330+((i*131)%(CH-200));if(box(x,y,420,440,920,900)||box(x,y,180,870,1140,1060))continue;R(g,P.out,x,y,9,6);R(g,P.s2,x+3,y,6,3)}// pebbles
  if(season()===3&&weather()==='snow')for(let i=0;i<120;i++)R(g,i%3?'#f4f1ea':'#dfe6ee',((i*211)%(CW+400))-200,320+((i*97)%(CH-100)),i%4?12:21,6);
  // the plaza, in terracotta tiles, and the path down to the airstrip
  R(g,AD[0],426,446,478,388);for(let y=449;y<830;y+=48)for(let x=429;x<900;x+=48)R(g,((x+y)/48|0)%2?'#e3a173':'#d9946a',x,y,45,45);
  R(g,AD[0],606,830,108,64);for(let y=833;y<890;y+=48)for(let x=609;x<712;x+=48)R(g,((x+y)/48|0)%2?'#e3a173':'#d9946a',x,y,45,Math.min(45,890-y));
  for(const [x,y] of [[666,640],[618,604],[702,604]])R(g,AD[1],x-24,y-3,48,6);
  if(raining()||afterRain()){const sky=skyBands();for(const [x,y,w] of [[470,520,60],[560,736,84],[790,560,48],[720,790,66],[850,700,42],[640,860,54]]){R(g,'#8a6a5a',x-3,y-3,w+6,15);R(g,sky[1],x,y,w,9);R(g,sky[3],x+6,y+3,w/3|0,3)}}// puddles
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
  items.push({y:300,d:()=>{const flags=fest()?FEST_COLS[fest().id]:['#e8774a','#3fb6b0','#f0c26e','#c65f6e','#7b4fa0','#4a959d'];for(const [x0,y0,x1,y1] of [[430,300,612,336],[708,336,862,300]]){g.strokeStyle=P.out;g.lineWidth=3;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,Math.max(y0,y1)+42,x1,y1);g.stroke();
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
  items.push({y:425,d:()=>{const w=A(g,846,296);w(P.out,0,0,136,26);w(AD[2],1,1,134,25);w(AD[3],1,1,134,2);w(P.out,58,10,18,16);const lc=LOOM_COLS[season()];for(let r=0;r<15;r++)w(lc[(r/3|0)%3],59,11+r,16,1);for(let k=0;k<4;k++)w(lc[1],61+k*4,16,2,2);w(P.out,66,11,1,15);if(season()===3)w('#f4f1ea',0,0,136,2);
   const awn=[[P.r2,P.c3],[P.u2||'#7b4fa0',P.c3],[P.gold,P.c3]],rugs=[['#c65f6e','#f0c26e'],['#3fb6b0','#fbf2df'],['#7b4fa0','#e8774a'],['#e8774a','#3b2b3a']];
   for(const s of [0,2]){const a=A(g,862+s*128,330);a(P.out,0,4,2,30);a(P.out,38,4,2,30);
    for(let i=0;i<10;i++){a(P.out,-2+i*4,0,5,8);a(i%2?awn[s][1]:awn[s][0],-1+i*4,1,3,6)}for(let i=0;i<10;i++)a(i%2?awn[s][0]:awn[s][1],-1+i*4,7,3,2);
    a(P.out,1,23,38,9);a(P.w2,2,24,36,7);a(P.w3,2,24,36,1);
    for(let k=0;k<4;k++){const c=[['#c0392b','#e8774a','#f0c26e','#6a8f3a'],['#f0c26e','#c65f6e','#d98c64','#9c4a3c'],['#e8774a','#7b4fa0','#3fb6b0','#f0c26e']][s][k];a(P.out,3+k*9,18,8,6);a(P.linen||P.c2,4+k*9,20,6,4);a(c,4+k*9,18,6,3)}
    const rg=rugs[(s+1)%4];a(P.out,8,8,24,10);for(let r=0;r<8;r++)a(r%2?rg[0]:rg[1],9,9+r,22,1);for(let i=0;i<6;i++)a(P.c3,10+i*4,17,1,2)}
   sign(g,'SPICE & WEAVE',1050,272,{edge:P.out,bg:P.c3,fg:'#7b4fa0'});sign(g,'LOOM HOUSE',1047,300,{edge:P.out,bg:'#7b4fa0',fg:P.c3})}});
  // the well in the middle of the plaza
  items.push({y:640,d:()=>{const a=A(g,624,572);a(P.out,0,10,25,14);a(P.s2,1,11,23,12);a(P.s3,1,11,23,2);for(let i=0;i<4;i++)a(P.s1,3+i*6,15,1,7);a(P.out,2,8,21,3);a('#2b3a4a',3,9,19,1);
   a(P.out,1,-8,2,18);a(P.out,22,-8,2,18);a(P.w2,1,-7,1,16);a(P.w2,22,-7,1,16);a(P.out,-1,-12,27,5);a(AD[1],0,-11,25,3);a(P.out,10,-7,1,8);a(P.out,8,0,5,4);a(P.w2,9,1,3,2)}});
  // lanterns, benches, a desert tree or two, and the postcard rack
  for(const [lx,ly] of [[452,486],[868,486],[452,826],[868,826]])items.push({y:ly,d:()=>lantern(g,P,lx,ly,tick)});
  for(const [bx,by] of CITY_BENCH)items.push({y:by,d:()=>{const a=A(g,bx-42,by-24);a(P.out,0,0,28,4);a(AD[3],1,1,26,2);a(P.out,0,5,28,4);a(AD[2],1,6,26,2);a(P.out,2,9,3,3);a(P.out,23,9,3,3)}});
  for(const [tx,ty] of CITY_TREES)items.push({y:ty,d:()=>{const a=A(g,tx-27,ty-108);a(P.out,16,18,4,18);a(P.w1,17,18,2,18);a(P.out,8,10,10,3);a(P.out,18,6,12,3);
   const lf=[[P.l1,P.fy||P.gold2],[P.l1,P.l2],['#c9673f','#f0a03a'],['#7f8a6c','#f4f1ea']][season()];for(const [cx,cy,cw] of [[0,2,16],[10,0,18],[22,4,14],[4,10,12],[20,12,14]]){a(P.out,cx,cy,cw,7);a(lf[0],cx+1,cy+1,cw-2,5);a(lf[1],cx+2,cy+1,season()===3?cw-4:3,2)}}});
  items.push({y:RACK.y,d:()=>{const a=A(g,RACK.x-18,RACK.y-99);a(P.out,5,8,2,24);a(P.out,0,30,12,3);a(P.out,0,0,12,9);a(P.out,0,10,12,9);a(P.out,0,20,12,9);
   for(const [r,cs] of [[0,['#f0c26e','#3fb6b0']],[10,['#e8774a','#c65f6e']],[20,['#7dc0bc','#f6e8cc']]]){a(cs[0],1,r+1,4,7);a(cs[1],7,r+1,4,7)}}});
  // the handsome lizard, sunning himself on a rock
  items.push({y:520,d:()=>{const a=A(g,396,500);a(P.out,0,1,13,6);a(P.s2,1,2,11,4);a(P.s3,2,2,4,1);a(P.out,3,-1,9,3);a('#6a8f3a',4,-1,7,2);a('#6a8f3a',11,-1,3,1);a(P.out,4,-2,1,1)}});
  for(const [k,x,y] of CACTI)items.push({y,d:()=>cactusPlant(g,P,k,x,y,0)});
  items.push({y:CANT_AT.y+206,d:()=>cantinaOut(g,P,tick)});
  if(fest())items.push({y:BOOTH.y,d:()=>boothArt(g,P,tick)});
  if(fest()?.id==='roast')items.push({y:DRUM.y,d:()=>roastDrum(g,P,tick)});
  if(fest()?.id==='luminaria')for(const [x,y] of LUMI_AT)items.push({y,d:()=>luminaria(g,P,x,y,tick)});
  if(fest()?.id==='lantern')PAPER_LANTERNS.forEach(([x,y],i)=>items.push({y,d:()=>paperLantern(g,P,x,y,tick,FEST_COLS.lantern[i%3])}));
  if(fest()?.id==='blossom')items.push({y:641,d:()=>{const a=A(g,621,560);for(let k=0;k<9;k++){a(P.out,k*3,0+Math.abs(4-k),3,3);a(FEST_COLS.blossom[k%4],k*3,Math.abs(4-k),2,2)}}});
  if(grew('cart')){items.push({y:CART.y,d:()=>cartArt(g,P,tick)});const m=minute();if(m>=600&&m<1140)items.push({y:CART.y-2,d:()=>HP.drawCharacter(g,SAMI,CART.x+66,CART.y-2,'front',false,'happy',tick)})}
  if(grew('maple'))items.push({y:MAPLE.y,d:()=>mapleArt(g,P,tick)});
  if(season()===3){items.push({y:421,d:()=>{RR(g,'#f4f1ea',93,258,345,6);RR(g,'#f4f1ea',210,243,114,6)}});items.push({y:441,d:()=>{RR(g,'#f4f1ea',596,118,138,6);RR(g,'#f4f1ea',620,100,90,6);RR(g,'#f4f1ea',644,82,42,6)}})}
  // the people of Sunspire
  for(const id of PERSON_IDS){const p=where(id);if(!p||p.sc!==CITY)continue;const look=PEOPLE[id];items.push({y:p.y,d:()=>{HP.drawCharacter(g,{name:look.first,skin:look.skin,hair:look.hair,outfit:look.outfit,kind:look.kind,style:look.style},p.x,p.y,'front',false,'happy',tick);
   if(id==='teo'){const a=A(g,p.x-3,p.y-54);a(P.out,0,4,9,10);a(P.w2,1,5,7,8);a('#2b2c3c',3,8,3,3);a(P.out,7,-6,2,11);a(P.w1,7,-5,1,9);a(P.out,7,-8,4,3)}}})}
  // the Skylark waiting on the airstrip, and Skye
  items.push({y:1033,d:()=>drawPlane(g,P,580,908,tick,{big:true})});
  items.push({y:1012,d:()=>HP.drawCharacter(g,{name:'Skye',...SKYE},894,1012,'front',false,'happy',tick)});
  items.push({y:900,d:()=>{const a=A(g,1004,846);a(P.out,7,10,3,8);a(P.w1,8,10,1,8);sign(g,['SUNSPIRE','AIRSTRIP'],1030,822,{edge:P.out,bg:AD[3],fg:AD[0]})}});
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();if(front){festSky(g,P,tick);weatherFx(g,P,tick)}}
 // ---------------------------------------------------------------- the rooms: adobe walls, a ceiling of sticks and beams, terracotta tiles
 const LUPE={name:'Lupe',skin:'#c99070',hair:'#d9d3ca',outfit:'#3a7a5a',kind:'apron',style:2},SAMI={name:'Sami',skin:'#a8714f',hair:'#2a1d18',outfit:'#e8774a',kind:'sweater',style:0};
 const lookOf=id=>{const p=PEOPLE[id];return {name:p.first,skin:p.skin,hair:p.hair,outfit:p.outfit,kind:p.kind,style:p.style}};
 function adobeRoom(g,P,band){const R=RR;R(g,P.out,-300,-300,RW+600,RH+600);
  R(g,AD[4],60,0,RW-120,336);for(let i=0;i<90;i++){const x=66+((i*97)%(RW-150)),y=66+((i*53)%228);R(g,AD[3],x,y,(i%3+1)*6,3)}// hand-smoothed plaster
  for(let x=60;x<RW-60;x+=12)R(g,(x/12|0)%2?P.w2:P.w1,x,0,12,42);R(g,AD[0],60,39,RW-120,3);// a ceiling of peeled latillas
  for(let x=96;x<RW-96;x+=108){R(g,P.out,x-3,36,36,27);R(g,P.w1,x,39,30,21);R(g,P.w2,x+3,42,15,9);R(g,'#5a3a2a',x+9,48,12,6)}// round viga ends
  if(band){R(g,band[0],60,252,RW-120,12);for(let x=63;x<RW-60;x+=24){R(g,band[1],x,255,12,6);R(g,P.out,x+12,258,3,3)}}// a painted band of tiles
  R(g,AD[2],60,300,RW-120,36);R(g,AD[3],60,300,RW-120,6);R(g,AD[1],60,330,RW-120,6);// the banco along the wall
  for(let y=336;y<RH-36;y+=48)for(let x=60;x<RW-60;x+=48){R(g,'#a85f42',x,y,48,48);R(g,((x+y)/48|0)%2?'#e3a173':'#d9946a',x+3,y+3,42,42);R(g,'#ecb592',x+3,y+3,42,3)}
  R(g,AD[0],36,0,27,RH);R(g,AD[0],RW-63,0,27,RH);R(g,AD[1],60,0,6,RH-36);R(g,AD[1],RW-66,0,6,RH-36);R(g,AD[0],36,RH-36,RW-72,36);R(g,P.out,414,RH-42,132,42);R(g,P.w1,420,RH-39,120,39);R(g,P.gold,432,RH-30,96,6)}
 function sunBeam(g,P,x0,x1){const m=minute();if(m<450||m>=1110||raining())return;g.globalAlpha=.13;g.fillStyle=P.fw||P.c3;g.beginPath();g.moveTo(x0,336);g.lineTo(x1,336);g.lineTo(x1+90,700);g.lineTo(x0+60,700);g.fill();g.globalAlpha=1}
 // an arched adobe window with whatever the sky is doing outside
 function archWin(g,P,x,y){const a=A(g,x,y),b=skyBands(),dark=night();
  a(P.out,0,6,34,38);a(P.out,3,2,28,5);a(P.out,7,0,20,3);a(AD[1],1,7,32,36);a(AD[1],4,3,26,5);a(AD[1],8,1,18,3);
  a(b[1],4,8,26,30);a(b[0],6,4,22,5);a(b[0],9,2,16,3);a(b[3],4,28,26,10);
  const mc=dark?'#3b2b3a':'#c9673f';a(mc,4,29,11,9);a(mc,18,31,12,7);a(dark?'#4a3546':'#e38a52',4,29,11,2);a(dark?'#4a3546':'#e38a52',18,31,12,2);a(dark?'#b98f6c':P.p3,4,36,26,2);
  if(season()===3){a('#f4f1ea',4,29,11,1);a('#f4f1ea',18,31,12,1)}
  if(dark){a('#f6f0d8',10,10,1,1);a('#f6f0d8',23,14,1,1);a('#ffe6a8',16,7,1,1);a('#f6f0d8',27,20,1,1)}
  if(raining())for(let i=0;i<8;i++)a('#c8dcf0',5+i*3,10+((i*7)%14),1,3);
  a(P.out,16,1,2,37);a(P.out,4,20,26,2);a(P.out,-2,38,38,3);a(AD[3],-1,38,36,2);a(AD[4],-1,38,36,1)}
 function hangLamp(g,P,x,len,tick){const a=A(g,x-9,42);a(P.out,4,0,1,len);a(P.out,0,len,10,2);a(P.out,1,len+2,8,9);a(night()||minute()<420?P.gold2:P.iron2||P.s3,2,len+3,6,7);a(P.out,4,len+3,2,7);a(P.out,2,len+11,6,2)}
 // ---------------- the Sun Kiln
 function potArt(a,shape,col,x,y){// a small pot standing on y (its foot), 7 art pixels wide
  const lo=shade(col);if(shape==='bowl'){a(P0().out,x,y-4,8,4);a(col,x+1,y-4,6,3);a(lo,x+1,y-2,6,1);a(P0().out,x+2,y,4,1)}
  else if(shape==='vase'){a(P0().out,x+1,y-9,6,9);a(P0().out,x+2,y-11,4,2);a(col,x+2,y-8,4,7);a(col,x+3,y-10,2,2);a(lo,x+5,y-8,1,7)}
  else if(shape==='jug'){a(P0().out,x+1,y-7,6,7);a(P0().out,x+2,y-9,3,2);a(col,x+2,y-6,4,5);a(col,x+3,y-8,1,2);a(P0().out,x+7,y-6,1,4);a(lo,x+5,y-6,1,5)}
  else{a(P0().out,x-1,y-2,10,2);a(col,x,y-2,8,1);a(lo,x+1,y-1,6,1)}}
 const shade=c=>{const n=parseInt(String(c).slice(1),16);if(!(n>=0))return c;const r=(n>>16)*.7|0,gg=((n>>8)&255)*.7|0,b=(n&255)*.7|0;return '#'+((1<<24)+(r<<16)+(gg<<8)+b).toString(16).slice(1)};
 function kilnGround(g,P,tick){adobeRoom(g,P,['#3fb6b0','#e8774a']);sunBeam(g,P,432,528);
  const R=RR;for(const [x,y] of [[560,470],[300,780],[760,790]])R(g,'#c9673f',x,y,24,6);// clay dust on the tiles
  return true}
 function kilnLayer(g,P,tick,front,py){const items=[],HP=root.HearthPixel,s=T(),hot=spot('marisol')?.sc===KILN;
  // the beehive kiln, with its chimney up through the ceiling
  items.push({y:432,d:()=>{const a=A(g,96,150);a(P.out,28,-36,8,38);a(AD[1],29,-36,6,38);a(AD[0],33,-36,2,38);
   for(let r=0;r<63;r++){const w=Math.round(Math.sqrt(Math.max(0,1-((62-r)/62)**2))*31);if(!w)continue;a(P.out,31-w,r,2*w+2,1);a(AD[2],32-w,r,2*w,1);a(AD[3],32-w,r,Math.max(1,w/3|0),1);a(AD[1],32+w-Math.max(2,w/4|0),r,Math.max(2,w/4|0),1)}
   for(let r=8;r<62;r+=8)for(let k=0;k<6;k++){const w=Math.round(Math.sqrt(Math.max(0,1-((62-r)/62)**2))*31);if(w>6)a(AD[1],32-w+3+((k*11+r)%(2*w-6)),r,3,1)}
   a(P.out,0,62,64,31);a(AD[2],1,63,62,29);a(AD[3],1,63,62,2);for(let r=68;r<92;r+=6)for(let c=(r%12?1:7);c<62;c+=12)a(AD[1],c,r,10,1);
   a(P.out,21,66,22,24);a(AD[1],22,67,20,23);a(P.out,23,69,18,21);a(hot?'#7a2a1a':'#2b2224',24,70,16,20);
   if(hot){const f=Math.sin(tick*9)>0;a('#e8774a',25,78,14,12);a('#f0c26e',27+(f?1:0),82,10,8);a('#fff1b8',30,85+(f?0:1),4,4);a('#e8774a',28,75-(f?1:0),3,3);a('#e8774a',34,76+(f?1:0),3,3)}
   else{a('#5a3a2a',26,86,12,3);a('#e8774a',29,87,2,1)}
   a(P.out,8,58,48,3);a(AD[3],9,58,46,2);for(let k=0;k<4;k++){a(P.out,12+k*4,54,2,4);a(k<(hot?4:1)?'#f0c26e':'#e6c08c',12+k*4,55,1,3)}// the witness cones
   const L=A(g,290,366);for(let k=0;k<4;k++){L(P.out,0,k*5,22,5);L(P.w1,1,k*5+1,20,3);L(P.w2,2,k*5+1,3,3);L(P.w2,17,k*5+1,3,3)}}});// a stack of firewood
  // your shelf: a row for each shape, a slot for each glaze
  items.push({y:330,d:()=>{const a=A(g,676,96);a(P.out,0,0,64,76);a(AD[1],1,1,62,74);a(AD[0],1,1,62,3);
   for(let r=0;r<4;r++){const by=18+r*18;a(P.out,0,by,64,3);a(P.w1,1,by,62,2);a(P.w2,1,by,62,1);
    for(let c=0;c<4;c++){const sh=SHAPES[r][0],gl=GLAZES[c],own=s.pots.includes(sh+'-'+gl[0]),x=4+c*15;if(own){const ox=692+c*45,oy=96+by*3;potArt((col,px,pyy,w,h)=>{if(w<=0||h<=0)return;g.fillStyle=col;g.fillRect(ox+px*4,oy+pyy*4,w*4,h*4)},sh,gl[2],0,0)}else{a(AD[0],x+1,by-1,6,1);a(AD[0],x+3,by-3,2,1)}}}
   a(P.out,27,-5,10,5);a('#c47a52',28,-4,8,3);a('#9a5a3a',29,-2,6,1);a(P.out,33,-6,2,1);// Marisol's first lopsided bowl
   sign(g,'YOUR SHELF',772,334,{edge:P.out,bg:P.c3,fg:AD[0]})}});
  items.push({y:300,d:()=>{archWin(g,P,429,96);const a=A(g,546,102);a(P.out,1,0,1,6);for(let k=0;k<9;k++){a(P.r1,0,6+k*3,3,3);a(P.r2,1,6+k*3,1,2)}a(P.l1,0,4,3,2)}});// window and a ristra
  for(const lx of [312,640])items.push({y:120,d:()=>hangLamp(g,P,lx,18,tick)});
  // the wheel
  items.push({y:572,d:()=>{const a=A(g,444,440);a(P.out,3,12,18,8);a(P.w1,4,13,16,6);a(P.w2,4,13,16,1);a(P.out,0,9,24,4);a(P.s2,1,10,22,2);a(P.s3,1,10,22,1);
   const sp=Math.floor(tick*12)%4;a(P.s1,3+sp*5,10,2,1);a(P.out,10,4,1,5);a(P.out,13,4,1,5);
   if(hot){const w=Math.round(Math.sin(tick*3)*1);a(P.out,7,2,10,8);a('#c4724a',8,3,8,6);a('#d98c64',9,3,2,5);a('#9a5a3a',14,4+w,1,4)}else{a(P.out,8,6,8,4);a('#c4724a',9,6,6,3)}
   a(P.out,0,20,24,3);a(P.w1,1,20,22,2);a(P.out,17,13,6,6);a('#7a8a9a',18,14,4,4);a('#5a6a7a',18,16,4,2)}});// the bucket of slip
  // the clay bins
  items.push({y:532,d:()=>{const a=A(g,700,456);for(let i=0;i<3;i++){const x=i*18;a(P.out,x,6,17,20);a(P.w1,x+1,7,15,18);a(P.w2,x+1,7,15,2);a(P.w2,x+1,15,15,1);a(['#c4724a','#d8c4a0','#8a8f96'][i],x+2,4,13,4);a(P.out,x+2,3,13,1)}
   a(P.out,10,-2,1,6);a(P.s2,8,-3,5,2)}});
  // the drying table of unfired pots, and today's pot if you made one
  items.push({y:704,d:()=>{const a=A(g,676,624);a(P.out,0,10,64,5);a(P.w1,1,11,62,3);a(P.w2,1,11,62,1);a(P.out,3,15,3,12);a(P.out,58,15,3,12);a(P.w1,4,15,1,12);a(P.w1,59,15,1,12);
   ['bowl','vase','jug','plate','vase','bowl'].forEach((sh,i)=>potArt(a,sh,'#e6c8a8',3+i*10,10));if(s.potDay===day())potArt(a,'jug','#d9946a',54,10)}});
  // the kiln cat, asleep on a woven mat
  items.push({y:718,d:()=>{const a=A(g,160,694);a(P.out,0,4,30,6);for(let k=0;k<6;k++)a(k%2?'#3fb6b0':'#e8774a',1,5+k%2,28,1);a('#f0c26e',1,7,28,1);a(P.out,1,9,28,1);
   const br=Math.sin(tick*2)>0?1:0;a(P.out,9,-1-br,14,6+br);a('#4a3b3a',10,-br,12,5+br);a(P.s3,12,0,3,1);a(P.out,20,-3-br,5,4);a('#4a3b3a',21,-2-br,3,2);a(P.out,21,-4-br,1,1);a(P.out,23,-4-br,1,1);a('#4a3b3a',7,3,4,2);a(P.out,6,3,1,2)}});
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc===KILN)items.push({y:p.y,d:()=>HP.drawCharacter(g,lookOf(id),p.x,p.y,'front',false,'happy',tick)})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 // ---------------- the Loom House
 const LOOM_COLS=[['#8bc07a','#e87aa0','#fbf2df'],['#3fb6b0','#f0c26e','#fbf2df'],['#e8774a','#a8323a','#f0c26e'],['#2f4a8a','#fbf2df','#7dc0bc']];
 function weaveArt(a,id,x,y,P){// one of Zahra's weavings hanging from the rail at (x,y), 24 art pixels wide
  if(id==='blanket'){a(P.out,x,y,24,46);for(let r=0;r<44;r++)a(['#c65f6e','#fbf2df','#3b2b3a','#c65f6e','#f0c26e'][(r/3|0)%5],x+1,y+1+r,22,1);for(let k=0;k<6;k++)a(P.c3,x+2+k*4,y+46,1,3)}
  else if(id==='rug'){a(P.out,x,y,24,40);a('#e8774a',x+1,y+1,22,38);a('#f0c26e',x+3,y+3,18,34);a('#e8774a',x+5,y+5,14,30);a('#fbf2df',x+9,y+15,6,10);a('#f0c26e',x+11,y+11,2,18);a('#f0c26e',x+7,y+19,10,2);for(let k=0;k<6;k++)a(P.c3,x+2+k*4,y+40,1,3)}
  else if(id==='basket'){a(P.out,x+11,y,2,6);a(P.out,x+3,y+6,18,16);for(let r=0;r<7;r++)a(r%2?'#d8b47a':'#b98a4a',x+4,y+7+r*2,16,2);a('#a8323a',x+4,y+11,16,1)}
  else if(id==='cushion'){a(P.out,x+11,y,2,5);a(P.out,x+2,y+5,20,18);a('#7b4fa0',x+3,y+6,18,16);a('#f0c26e',x+5,y+8,14,12);a('#7b4fa0',x+8,y+11,8,6);for(const [cx,cy] of [[1,4],[21,4],[1,22],[21,22]]){a(P.out,x+cx,y+cy,2,3);a('#f0c26e',x+cx,y+cy+1,2,2)}}
  else if(id==='hanging'){a(P.out,x+1,y,22,52);a('#2f4a8a',x+2,y+1,20,50);for(let k=0;k<4;k++){a('#f0c26e',x+11-k,y+10+k,2*k+2,1);a('#f0c26e',x+11-k,y+19-k,2*k+2,1)}a('#f0c26e',x+6,y+14,12,2);for(let k=0;k<5;k++)a('#fbf2df',x+4+k*4,y+30+(k%2)*6,1,1);for(let k=0;k<5;k++)a('#f0c26e',x+3+k*4,y+51,1,4)}
  else{a(P.out,x+8,y,8,60);for(let r=0;r<58;r++)a(r%8<4?'#c65f6e':'#e87aa0',x+9,y+1+r,6,1);for(let k=0;k<3;k++)a('#c65f6e',x+9+k*2,y+60,1,4)}}
 function loomGround(g,P,tick){adobeRoom(g,P,['#7b4fa0','#f0c26e']);sunBeam(g,P,630,720);
  const a=A(g,500,440);a(P.out,0,0,64,40);a('#a8323a',1,1,62,38);a('#f0c26e',3,3,58,34);a('#a8323a',4,4,56,32);// a kilim rug on the floor
  for(let k=0;k<5;k++){const cx=8+k*12;for(let r=0;r<5;r++){a('#fbf2df',cx+r,18-r,1,1);a('#fbf2df',cx+r,18+r,1,1);a('#fbf2df',cx+8-r,18-r,1,1);a('#fbf2df',cx+8-r,18+r,1,1)}a('#2f4a8a',cx+3,17,3,3)}
  for(let k=0;k<16;k++){a(P.c3,1+k*4,-2,1,2);a(P.c3,1+k*4,40,1,2)}return true}
 function loomLayer(g,P,tick,front,py){const items=[],HP=root.HearthPixel,s=T(),zh=spot('zahra')?.sc===LOOM;
  // the rail of weavings on the back wall
  items.push({y:330,d:()=>{const a=A(g,84,60);a(P.out,0,0,176,3);a(P.w1,1,1,174,1);a(P.out,-2,-1,3,5);a(P.out,175,-1,3,5);
   WOVEN.forEach((w,i)=>{weaveArt(a,w[0],4+i*29,3,P);if(s.woven.includes(w[0])){a(P.out,22+i*29,4,5,5);a(P.gold,23+i*29,5,3,3)}})}});
  // spice jars, and the window
  items.push({y:330,d:()=>{archWin(g,P,616,84);const a=A(g,758,66);a(P.out,0,0,46,80);a(P.w1,1,1,44,78);a(P.w0||AD[0],1,1,44,2);
   const SP=['#e8a03a','#a8743a','#c0392b','#e8c02a','#8a2f4a','#e07a9a','#7a9a4a','#d9c49a'];
   for(let r=0;r<4;r++){const by=18+r*19;a(P.out,0,by,46,3);a(P.w2,1,by,44,1);for(let c=0;c<5;c++){const x=2+c*9,col=SP[(r*5+c)%SP.length];a(P.out,x,by-11,7,11);a('#d8e6e8',x+1,by-10,5,1);a(col,x+1,by-8,5,8);a(P.w2,x+1,by-12,5,2)}}}});
  for(const lx of [732])items.push({y:120,d:()=>{const a=A(g,lx-12,42);a(P.out,7,0,1,14);a(P.out,3,14,9,3);a(P.out,2,17,11,13);a(night()?'#f0c26e':'#b9a37a',3,18,9,11);for(let k=0;k<3;k++)a(P.out,4+k*3,18,1,11);a(P.out,4,30,7,2);a(P.gold,3,16,9,1)}});// brass lanterns
  // the big loom: the rug grows all week in this season's colours
  items.push({y:608,d:()=>{const a=A(g,170,380),c=LOOM_COLS[season()],rows=Math.min(44,6*loomRows());
   a(P.out,0,0,5,76);a(P.out,83,0,5,76);a(P.w1,1,1,3,74);a(P.w1,84,1,3,74);a(P.out,0,2,88,6);a(P.w1,1,3,86,4);a(P.out,0,62,88,6);a(P.w1,1,63,86,4);a(P.out,-2,74,92,3);
   for(let x=7;x<82;x+=3)a('#e8dcc4',x,8,1,54);
   for(let r=0;r<rows;r++){const y=61-r,band=(r/4|0)%3,col=c[band];a(col,6,y,77,1);if(band===2)for(let x=10;x<80;x+=12){const d=Math.abs((r%8)-4);a(c[0],x+d,y,2,1);a(c[0],x+8-d,y,2,1)}}
   const top=61-rows;a(P.out,30,top-2,26,3);a(P.w2,31,top-1,24,1);a('#c65f6e',40,top-2,6,1);// the shuttle and beater
   a(P.out,10,76,22,4);a(P.w1,11,76,20,2)}});
  // blankets and cushions waiting to be sold
  items.push({y:612,d:()=>{const a=A(g,700,526);const B=[['#c65f6e','#fbf2df'],['#3fb6b0','#f0c26e'],['#7b4fa0','#e8774a'],['#e8774a','#3b2b3a']];
   B.forEach((b,i)=>{const y=22-i*6;a(P.out,0+(i%2)*2,y,44,7);a(b[0],1+(i%2)*2,y+1,42,5);a(b[1],1+(i%2)*2,y+3,42,1)});
   a(P.out,46,18,10,10);a('#7b4fa0',47,19,8,8);a('#f0c26e',49,21,4,4);a(P.out,48,8,10,10);a('#3fb6b0',49,9,8,8);a('#fbf2df',51,11,4,4)}});
  // mint tea on a brass tray
  items.push({y:732,d:()=>{const a=A(g,500,690);a(P.out,2,8,36,6);a(P.gold,3,9,34,3);a(P.gold2||'#f6d27a',3,9,34,1);a(P.out,8,14,3,6);a(P.out,29,14,3,6);a(P.out,6,19,28,2);
   a(P.out,15,1,9,8);a('#c8ccd0',16,2,7,6);a('#e8ecee',17,2,2,4);a(P.out,24,3,3,2);a(P.out,18,-1,3,2);for(const x of [6,29]){a(P.out,x,4,4,5);a(zh?'#8fbf5a':'#e8ecee',x+1,5,2,3)}}});
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc===LOOM)items.push({y:p.y,d:()=>HP.drawCharacter(g,lookOf(id),p.x,p.y,'front',false,'happy',tick)})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 // ---------------- the Handsome Lizard
 function cantGround(g,P,tick){adobeRoom(g,P,['#3fb6b0','#c65f6e']);
  const f=fest(),cols=f?{blossom:['#f4a7c0','#fbf2df','#f0c26e','#e86f9a'],lantern:['#e8774a','#f0c26e','#c65f6e','#fbf2df'],roast:['#c0392b','#6a8f3a','#f0c26e','#fbf2df'],luminaria:['#fbf2df','#f0c26e','#d8c4a0','#3fb6b0']}[f.id]:['#e8774a','#3fb6b0','#f0c26e','#c65f6e','#7b4fa0','#7dc0bc'];
  for(let row=0;row<2;row++)for(let x=72;x<RW-90;x+=30){const y=66+row*30+Math.round(Math.sin((x/RW)*Math.PI)*12);g.fillStyle=P.out;g.fillRect(x,y-3,30,3);const c=cols[((x/30|0)+row)%cols.length];g.fillRect(x+3,y,24,21);g.fillStyle=c;g.fillRect(x+6,y,18,18);g.fillStyle=P.out;g.fillRect(x+12,y+6,6,6);g.fillRect(x+9,y+15,3,3);g.fillRect(x+18,y+15,3,3)}// papel picado
  return true}
 function table(g,P,tx,ty,cloth){const a=A(g,tx-36,ty-48);
  for(const cx of [0,60]){a(P.out,cx,4,12,4);a(P.w1,cx+1,5,10,2);a(P.out,cx+1,8,10,3);a('#d8b47a',cx+2,8,8,2);a(P.out,cx+1,11,2,6);a(P.out,cx+9,11,2,6)}// chairs with woven seats
  a(P.out,8,4,56,9);a(cloth,9,5,54,7);a(shade(cloth),9,10,54,2);a(P.c3,9,5,54,1);for(let k=0;k<6;k++)a(P.c3,12+k*9,11,3,2);a(P.out,33,13,6,4);a(P.w1,34,13,4,4);a(P.out,30,16,12,2);
  a(P.out,32,-1,8,6);a('#d8e6e8',33,0,6,4);a(night()||minute()>=1080?'#f0c26e':P.c3,35,0,2,3)}
 function cantLayer(g,P,tick,front,py){const items=[],HP=root.HearthPixel,open=roomOpen(CANT);
  // the handsome lizard himself, painted big on the wall, and the stage below him
  items.push({y:300,d:()=>{const a=A(g,96,84);a(P.out,0,0,58,46);a('#f0c26e',1,1,56,44);a('#e8a03a',1,36,56,9);a(P.c3,4,4,6,3);a(P.c3,40,8,8,3);
   a(P.out,10,22,36,8);a('#6a8f3a',11,23,34,6);a('#8fbf5a',13,23,24,2);a(P.out,42,18,10,8);a('#6a8f3a',43,19,8,6);a(P.out,49,20,2,2);a('#f6f0d8',48,20,1,1);a(P.out,46,25,6,1);a('#c65f6e',51,25,3,1);// head, eye and a little tongue
   a(P.out,2,25,10,3);a('#6a8f3a',3,26,8,1);a(P.out,0,27,4,3);for(const [lx,ly] of [[14,30],[22,30],[32,30],[38,30],[14,20],[36,20]]){a(P.out,lx,ly,3,3);a('#6a8f3a',lx+1,ly+1,1,1)}
   for(let k=0;k<5;k++)a('#3b2b3a',16+k*5,24,2,2);a(P.out,30,10,6,4);a('#3b2b3a',31,11,4,2);a(P.out,29,13,8,1)}});// a bow tie, because he is handsome
  items.push({y:400,d:()=>{const a=A(g,84,394);a(P.out,0,0,64,20);a(P.w1,1,1,62,18);a(P.w2,1,1,62,2);for(let k=0;k<6;k++)a(P.w0||'#6a4a3a',1+k*11,3,1,16);a(P.out,0,18,64,2);
   for(let k=0;k<8;k++){a(['#e8774a','#3fb6b0','#f0c26e','#c65f6e'][k%4],2+k*8,-2,5,4);a(P.out,4+k*8,-1,1,1)}// paper flowers along the edge
   a(P.out,50,-14,2,15);a(P.out,48,-16,6,3);a(P.s3,49,-15,4,1);// the microphone
   if(spot('teo')?.sc!==CANT){a(P.out,24,-8,10,9);a(P.w2,25,-7,8,7);a(P.out,26,-1,2,2);a(P.out,30,-1,2,2)}}});// an empty stool
  // shelves of jars and bottles, and the chalkboard menu
  items.push({y:330,d:()=>{const a=A(g,310,96);a(P.out,0,30,128,4);a(P.w1,1,31,126,2);a(P.out,0,60,128,4);a(P.w1,1,61,126,2);
   const J=['#e8774a','#3fb6b0','#c0392b','#f0c26e','#8fbf5a','#e87aa0','#d8c4a0'];for(const by of [30,60])for(let k=0;k<12;k++){if(k>=4&&k<8&&by===30)continue;const x=3+k*10+(k>=8?2:0),h=6+(k*5+by)%5,c=J[(k+by)%J.length];a(P.out,x,by-h,7,h);a(c,x+1,by-h+2,5,h-2);a(P.c3,x+2,by-h+1,1,1)}
   a(P.out,40,-2,48,30);a(P.w1,41,-1,46,28);a('#2e3a34',42,0,44,26);flap(a,'MENU',51,3,'#f4f1ea');const d=dish();a('#f4f1ea',47,12,34,1);a('#f0c26e',52,15,24,6);a('#f4f1ea',50,21,28,2);a(d[0]==='bizcochitos'?'#d8b47a':'#c0392b',58,15,12,4)}});// today's plate, drawn in chalk
  // the counter, tiled on top, with Lupe behind it
  if(open)items.push({y:452,d:()=>HP.drawCharacter(g,LUPE,520,452,'front',false,'happy',tick)});
  items.push({y:488,d:()=>{const a=A(g,296,420);a(P.out,0,0,138,24);a(AD[2],1,6,136,17);a(AD[3],1,6,136,2);a(P.out,0,0,138,6);
   for(let k=0;k<34;k++){a(k%2?'#fbf2df':'#3f7fa6',1+k*4,1,4,4);a(k%2?'#3f7fa6':'#fbf2df',2+k*4,2,2,2)}
   for(let k=0;k<11;k++){a('#3f7fa6',6+k*12,12,8,8);a('#fbf2df',8+k*12,14,4,4);a('#f0c26e',9+k*12,15,2,2)}
   a(P.out,10,-10,12,10);a('#e87aa0',11,-8,10,8);a('#d8e6e8',11,-9,10,1);a(P.out,14,-12,6,2);// a jar of agua fresca
   a(P.out,100,-6,16,6);a('#d8b47a',101,-5,14,4);a('#f0c26e',102,-6,4,2);a('#f0c26e',108,-6,4,2);// a basket of sopapillas
   a(P.out,124,-12,6,12);a('#3fb6b0',125,-11,4,10);for(const [fx,fy,fc] of [[122,-16,'#e8774a'],[127,-18,'#f0c26e'],[130,-15,'#c65f6e']]){a(P.out,fx,fy,4,4);a(fc,fx+1,fy+1,2,2)}}});
  // the notice board by the door
  items.push({y:300,d:()=>{const a=A(g,726,96);a(P.out,0,0,52,54);a(P.w1,1,1,50,52);a('#c89a62',3,3,46,48);
   const papers=[[5,6,14,12,'#fbf2df'],[22,5,12,10,'#f6e08a'],[37,8,10,12,'#f4a7c0'],[6,22,12,14,'#d8f0e8'],[21,19,16,12,'#fbf2df'],[39,24,8,10,'#fbf2df'],[9,38,18,10,'#f6e08a'],[30,34,14,14,'#fbf2df']];
   for(const [x,y,w,h,c] of papers){a(P.out,x-1,y-1,w+2,h+2);a(c,x,y,w,h);for(let r=2;r<h-1;r+=2)a('#9a8a7a',x+2,y+r,w-4,1);a('#c0392b',x+w/2|0,y-1,1,1)}
   const f=nextFest().f;a(P.out,22,20,14,10);a({blossom:'#f4a7c0',lantern:'#e8774a',roast:'#c0392b',luminaria:'#f0c26e'}[f.id],23,21,12,8)}});
  for(const [i,[tx,ty]] of CANT_TABLES.entries())items.push({y:ty+8,d:()=>table(g,P,tx,ty,['#e8774a','#3fb6b0','#7b4fa0'][i])});
  items.push({y:820,d:()=>{for(const px of [360,600]){const a=A(g,px-12,764);a(P.out,4,24,16,10);a('#c4724a',5,25,14,8);a(P.out,8,8,8,17);a(P.l1,9,9,6,16);a(P.l2,10,9,2,15);a(P.out,4,12,4,6);a(P.l1,5,13,3,4);a(P.out,16,10,4,7);a(P.l1,16,11,3,5)}}});// potted cacti by the door
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc===CANT)items.push({y:p.y,d:()=>{HP.drawCharacter(g,lookOf(id),p.x,p.y,'front',false,'happy',tick);
   if(id==='teo'){const a=A(g,p.x-3,p.y-54);a(P.out,0,4,9,10);a(P.w2,1,5,7,8);a('#2b2c3c',3,8,3,3);a(P.out,7,-6,2,11);a(P.w1,7,-5,1,9);a(P.out,7,-8,4,3)}}})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function roomLamps(sc){const hot=spot('marisol')?.sc===KILN;
  if(sc===KILN)return [{type:'glow',x:192,y:410,r:12,c:'255,150,80',a:hot?.35:.12},{type:'glow',x:318,y:116,r:6,c:'255,210,140',a:.35,core:true},{type:'glow',x:646,y:116,r:6,c:'255,210,140',a:.35,core:true}];
  if(sc===LOOM)return [{type:'glow',x:743,y:112,r:6,c:'255,200,120',a:.35,core:true}];
  return [{type:'glow',x:180,y:300,r:9,c:'255,210,140',a:spot('teo')?.sc===CANT?.22:.08},...CANT_TABLES.map(([x,y])=>({type:'glow',x:x+72,y:y-42,r:4,c:'255,200,110',a:.35,core:true})),
   ...[0,1,2,3,4,5,6,7].map(k=>({type:'glow',x:110+k*104,y:84+Math.round(Math.sin(((110+k*104)/RW)*Math.PI)*12),r:5,c:'255,220,150',a:.4}))]}
 // ---------------------------------------------------------------- Sunspire over the year: festivals, weather, and the things that grow
 const FEST_COLS={blossom:['#f4a7c0','#fbf2df','#f0c26e','#e86f9a','#8fbf5a','#f4a7c0'],lantern:['#e8774a','#f0c26e','#c65f6e','#e8774a','#f0c26e','#7b4fa0'],roast:['#c0392b','#6a8f3a','#f0c26e','#c0392b','#e8774a','#6a8f3a'],luminaria:['#fbf2df','#f0c26e','#d8c4a0','#3fb6b0','#fbf2df','#f0c26e']};
 const LUMI_AT=[...[0,1,2,3,4,5,6,7,8].map(k=>[440+k*56,842]),...[0,1,2,3,4,5].map(k=>[426,480+k*62]),...[0,1,2,3,4,5].map(k=>[902,480+k*62])];
 const PAPER_LANTERNS=[[470,330],[520,348],[570,346],[750,346],[800,348],[850,330]];
 function luminaria(g,P,x,y,tick){const a=A(g,x-9,y-21);a(P.out,0,0,7,8);a('#d8b47a',1,1,5,7);a('#c89a62',1,1,5,1);a(night()?'#f0c26e':'#e6c890',2,3,3,4);if(night()&&Math.sin(tick*5+x)>-.4)a('#fff1b8',3,4,1,2);a(P.out,0,7,7,1)}
 function paperLantern(g,P,x,y,tick,c){const a=A(g,x-9,y),sw=Math.round(Math.sin(tick*1.4+x*.01));a(P.out,3+sw,0,1,3);a(P.out,0+sw,3,7,8);a(c,1+sw,4,5,6);a(night()?'#fff1b8':P.c3,2+sw,5,3,1);a(P.out,1+sw,11,5,1)}
 // the cantina from outside: a long adobe front with arched windows and a lizard on the parapet
 function cantinaOut(g,P,tick){const a=A(g,CANT_AT.x,CANT_AT.y),n=night(),open=roomOpen(CANT),snow=season()===3;
  a(P.out,0,10,100,59);a(AD[2],1,11,98,58);a(AD[3],1,11,98,3);a(AD[1],1,64,98,5);for(let i=0;i<18;i++)a(AD[1],4+((i*13)%92),18+((i*7)%40),3,1);
  a(P.out,-1,7,102,5);a(AD[3],0,8,100,3);a(P.out,34,1,32,7);a(AD[3],35,2,30,5);a(P.out,44,-3,12,5);a(AD[3],45,-2,10,4);if(snow){a('#f4f1ea',0,7,100,2);a('#f4f1ea',35,1,30,2);a('#f4f1ea',45,-3,10,2)}
  for(let i=0;i<8;i++){a(P.out,4+i*13,13,5,4);a(P.w1,5+i*13,14,3,2)}// vigas
  // the handsome lizard himself, sunning on the parapet
  const tl=Math.round(Math.sin(tick*1.5));a(P.out,40,-1,15,4);a('#6a8f3a',41,0,13,2);a('#8fbf5a',43,0,8,1);a(P.out,52,-2,5,3);a('#6a8f3a',53,-1,3,1);a(P.out,55,-1,1,1);a(P.out,36,1+tl,5,2);a('#6a8f3a',37,1+tl,3,1);a(P.out,47,-2,4,1);
  for(const wx of [7,74]){a(P.out,wx,27,19,17);a(P.out,wx+2,25,15,3);a(P.out,wx+5,24,9,2);a(open||n?'#f0c26e':'#2b2c3c',wx+1,28,17,15);a(open||n?'#f0c26e':'#2b2c3c',wx+3,26,13,2);a(n||open?'#fff1b8':'#3b3c4c',wx+3,30,4,10);a(P.out,wx+9,26,1,17);a(P.out,wx+1,35,17,1);a(P.out,wx-1,43,21,2);a(AD[3],wx,43,19,1);
   for(let k=0;k<4;k++){a(P.out,wx+1+k*5,45,4,4);a('#c4724a',wx+2+k*5,46,2,3);a(['#e8774a','#f0c26e','#c65f6e','#3fb6b0'][k],wx+1+k*5,44,3,2)}}// flower boxes
  // the door, with a little papel picado over it
  a(P.out,42,37,17,32);a(P.out,44,35,13,3);a(P.w1,43,38,15,31);a(P.w2,44,38,6,31);a(P.w2,51,38,6,31);a(P.out,50,38,1,31);a(P.gold,48,53,1,2);a(P.gold,52,53,1,2);
  if(open){a('#f0c26e',45,40,4,10);a('#f0c26e',52,40,4,10)}for(let k=0;k<5;k++){a(P.out,40+k*4,32,4,4);a(['#e8774a','#3fb6b0','#f0c26e','#c65f6e','#7b4fa0'][k],41+k*4,32,2,3)}
  a(P.out,40,68,21,2);a(AD[3],41,68,19,1);
  if(grew('mural')){// the Skylark, painted big on the wall, with you waving from the wing
   a(P.out,62,47,36,17);a('#8fcbe6',63,48,34,15);a('#fbf2df',66,50,8,2);a('#fbf2df',86,51,7,2);a('#e8a03a',63,59,34,4);
   a(P.out,70,53,20,4);a('#d8453f',71,54,18,2);a(P.out,74,51,14,1);a('#fbf2df',75,50,12,1);a(P.out,89,52,2,6);a(P.out,68,51,3,5);a('#d8453f',69,52,1,3);a(P.out,77,49,3,3);a('#f1c6a2',78,49,1,1);a(P.out,80,47,1,3)}
  else{for(let k=0;k<3;k++){a(P.out,66+k*10,58,7,10);a(P.l1,67+k*10,58,5,9);a(P.l2,68+k*10,58,1,8);a(P.out,64+k*10,66,11,3);a('#c4724a',65+k*10,66,9,2)}}// potted cacti
  a(P.out,3,49,34,14);a(P.w2,4,50,32,12);a(P.w3,4,50,32,2);for(let k=0;k<4;k++)a(P.out,6+k*8,52,5,9);a(P.w1,4,60,32,2);// a bench of rough planks
  if(grew('lights')||fest()){for(let k=0;k<17;k++){const sag=Math.round(Math.sin((k/16)*Math.PI)*2);a(P.out,2+k*6,17+sag,2,2);a(n?['#fff1b8','#f0c26e','#e8774a'][k%3]:'#e6d8b8',2+k*6,17+sag,1,1)}}
  sign(g,'THE HANDSOME LIZARD',CANT_AT.x+150,CANT_AT.y+54,{edge:P.out,bg:'#2e3a34',fg:'#f0c26e'})}
 function boothArt(g,P,tick){const f=fest();if(!f)return;const a=A(g,BOOTH.x-60,BOOTH.y-144),c=FEST_COLS[f.id];
  a(P.out,1,8,2,40);a(P.out,37,8,2,40);a(P.w1,1,9,1,38);a(P.w1,37,9,1,38);
  for(let i=0;i<11;i++){a(P.out,-1+i*4,0,5,9);a(i%2?c[1]:c[0],i*4,1,3,7)}for(let i=0;i<10;i++){a(P.out,i*4,8,4,3);a(i%2?c[0]:c[1],i*4,8,3,2);a(i%2?c[0]:c[1],i*4+1,10,1,1)}
  a(P.out,0,34,40,14);a(P.w2,1,35,38,12);a(P.w3,1,35,38,2);a(c[0],1,39,38,2);for(let k=0;k<5;k++)a(c[k%2?2:1],3+k*7,41,4,4);
  if(f.id==='blossom')for(let k=0;k<4;k++){const x=4+k*9;a(P.out,x,28,8,7);a('#6a8f3a',x+1,29,6,5);a('#8fbf5a',x+2,30,4,3);a(c[k%2?0:3],x+3,28,2,2);a(c[2],x+1,32,2,2)}
  if(f.id==='lantern')for(let k=0;k<4;k++){const x=4+k*9;a(P.out,x,26,7,9);a(c[k%3],x+1,27,5,7);a('#fff1b8',x+2,29,3,2)}
  if(f.id==='roast')for(let k=0;k<3;k++){const x=4+k*12;a(P.out,x+3,16,2,19);for(let j=0;j<5;j++){a(P.out,x+2,18+j*3,5,4);a('#c0392b',x+3,19+j*3,3,2)}}
  if(f.id==='luminaria')for(let k=0;k<5;k++){const x=3+k*7;a(P.out,x,27,6,8);a('#d8b47a',x+1,28,4,7);a(night()?'#f0c26e':'#e6c890',x+2,30,2,4)}
  a(P.out,15,13,10,8);a(P.c3,16,14,8,6);a(c[0],18,15,4,4)}// a little painted sign with the festival's colour
 function roastDrum(g,P,tick){const a=A(g,DRUM.x-51,DRUM.y-69),sp=Math.floor(tick*6)%3;a(P.out,0,10,4,10);a(P.out,30,10,4,10);a(P.out,4,4,26,16);a('#6a6f78',5,5,24,14);for(let k=0;k<6;k++)a('#3a3f48',5+((k*4+sp)%24),5,1,14);
  for(let k=0;k<8;k++)a(k%2?'#6a8f3a':'#8fbf5a',6+((k*3+sp*2)%22),8+(k%3)*3,3,2);a(P.out,30,8,6,2);a(P.out,35,8,2,6);a(P.out,2,20,30,3);a('#e8774a',4,18,26,2);a('#f0c26e',8+sp*4,17,4,2);
  g.globalAlpha=.35;for(let k=0;k<4;k++){const t=(tick*.6+k*.25)%1;g.fillStyle='#e6e2da';g.fillRect(DRUM.x-6+Math.round(Math.sin(t*6+k)*9),DRUM.y-84-t*120,18-k*2,12)}g.globalAlpha=1}
 function cartArt(g,P,tick){const a=A(g,CART.x-45,CART.y-90),open=minute()>=600&&minute()<1140;
  a(P.out,2,16,2,14);a(P.out,26,16,2,14);for(let i=0;i<8;i++){a(P.out,-1+i*4,10,5,7);a(i%2?'#f0c26e':'#3fb6b0',i*4,11,3,5)}a(P.out,0,10,30,1);
  a(P.out,0,24,30,10);a('#e87aa0',1,25,28,8);a('#f4a7c0',1,25,28,2);for(let k=0;k<3;k++){a(P.out,3+k*9,13+(open?0:4),7,11-(open?0:4));if(open){a('#d8e6e8',4+k*9,14,5,9);a(['#e8778a','#c0392b','#f4f1ea'][k],4+k*9,17,5,6)}}
  if(!open){a(P.out,1,18,28,6);a('#c8b89a',2,19,26,4)}a(P.out,3,32,7,7);a(P.s2,4,33,5,5);a(P.out,21,32,7,7);a(P.s2,22,33,5,5);a(P.out,29,26,6,2)}
 function mapleArt(g,P,tick){const a=A(g,MAPLE.x-30,MAPLE.y-120),s=season(),leaf=[['#9fd27a','#c8e8a0'],['#4f9a4a','#7cc06a'],['#d8452f','#f0a03a'],null][s];
  for(let k=0;k<6;k++){a(P.out,4+k*4,36,4,4);a(['#e8774a','#3fb6b0','#f0c26e','#fbf2df','#c65f6e','#7b4fa0'][k],5+k*4,37,2,2)}
  a(P.out,13,16,4,22);a(P.w1,14,16,2,22);a(P.out,9,12,5,2);a(P.out,16,9,6,2);
  if(leaf){for(const [cx,cy,cw] of [[2,4,12],[10,0,12],[17,4,11],[5,10,10],[15,11,10]]){a(P.out,cx,cy,cw,7);a(leaf[0],cx+1,cy+1,cw-2,5);a(leaf[1],cx+2,cy+1,3,2)}}
  else{a(P.out,6,8,10,1);a(P.out,15,4,9,1);a('#f4f1ea',6,7,10,1);a('#f4f1ea',15,3,9,1);a('#c0392b',13,15,4,2);a('#c0392b',12,17,2,3)}// a red ribbon in winter
  a(P.out,8,30,14,6);a(P.gold,9,31,12,4);a(P.out,11,32,8,1)}
 // weather drawn over everything outside
 function weatherFx(g,P,tick){const w=weather(),R=RR;
  if(raining()){g.fillStyle='rgba(40,50,80,.22)';g.fillRect(-300,-300,CW+600,CH+600);g.fillStyle='rgba(200,220,240,.55)';
   for(let i=0;i<180;i++){const x=((i*97+tick*40*(1+i%3))%(CW+200))-100,y=((i*61+tick*620*(1+(i%4)*.2))%(CH+100))-50;g.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,15)}
   for(let i=0;i<24;i++){const x=440+((i*113)%440),y=470+((i*71)%340),t=(tick*2+i*.37)%1;g.globalAlpha=.4*(1-t);g.strokeStyle='#c8dcf0';g.lineWidth=2;g.strokeRect(x-t*10,y-t*3,t*20,t*6);g.globalAlpha=1}return}
  if(w==='snow'){g.fillStyle='rgba(240,244,255,.9)';for(let i=0;i<110;i++){const x=((i*131+Math.sin(tick*.7+i)*30)%(CW+100)+CW+100)%(CW+100)-50,y=((i*53+tick*40*(1+(i%3)*.3))%(CH+60))-30;R(g,'#f4f6fb',Math.round(x/3)*3,Math.round(y/3)*3,i%4?3:6,i%4?3:6)}return}
  if(w==='wind'){for(let i=0;i<3;i++){const t=((tick*.09+i*.37)%1),x=-80+t*(CW+160),y=[930,1010,760][i]-Math.abs(Math.sin(t*28+i))*18,a=A(g,Math.round(x/3)*3,Math.round(y/3)*3),r=Math.floor(tick*8+i)%2;
    a(P.out,1,0,8,10);a(P.out,0,1,10,8);a('#c8a878',1,1,8,8);a('#a88858',2+r,2,1,6);a('#a88858',6-r,2,1,6);a('#a88858',2,4+r,6,1);a('#e6d0a8',2,1,3,1)}
   g.globalAlpha=.3;g.fillStyle='#e6d0a8';for(let i=0;i<14;i++){const x=((i*173+tick*260)%(CW+200))-100,y=420+((i*83)%600);g.fillRect(Math.round(x/3)*3,y,24,3)}g.globalAlpha=1}}
 function festSky(g,P,tick){const f=fest();if(!f||!night())return;
  if(f.id==='lantern')for(let i=0;i<16;i++){const t=(tick*.025+i/16)%1,x=200+((i*163)%920)+Math.round(Math.sin(tick*.5+i)*12),y=540-t*640,a=A(g,Math.round(x/3)*3,Math.round(y/3)*3);g.globalAlpha=Math.min(1,(1-t)*1.6);a(P.out,0,0,5,6);a('#f0c26e',1,1,3,4);a('#fff1b8',2,2,1,2);g.globalAlpha=1}}
 function drawGround(g,sc,tick){if(modOf(sc))return modOf(sc).drawGround(g,sc,tick);const HP=root.HearthPixel;if(!HP?.ready)return false;return sc===CITY?drawCityGround(g,HP.P,tick):sc===KILN?kilnGround(g,HP.P,tick):sc===LOOM?loomGround(g,HP.P,tick):sc===CANT?cantGround(g,HP.P,tick):drawPortGround(g,HP.P,tick)}
 function drawLayer(g,sc,tick,front,py){if(modOf(sc))return modOf(sc).drawLayer(g,sc,tick,front,py);const HP=root.HearthPixel;if(!HP?.ready)return;return sc===CITY?drawCityLayer(g,HP.P,tick,front,py):sc===KILN?kilnLayer(g,HP.P,tick,front,py):sc===LOOM?loomLayer(g,HP.P,tick,front,py):sc===CANT?cantLayer(g,HP.P,tick,front,py):drawPortLayer(g,HP.P,tick,front,py)}
 function lamps(sc){if(modOf(sc))return modOf(sc).lamps(sc);if(ROOMS.includes(sc))return roomLamps(sc);if(sc===CITY){const f=fest(),out=[];
   out.push({type:'glow',x:CANT_AT.x+48,y:CANT_AT.y+100,r:20,c:'255,205,130',a:roomOpen(CANT)?.42:.15,core:true},{type:'glow',x:CANT_AT.x+250,y:CANT_AT.y+100,r:20,c:'255,205,130',a:roomOpen(CANT)?.42:.15,core:true});
   if(grew('lights')||f)for(let k=0;k<17;k++)out.push({type:'glow',x:CANT_AT.x+6+k*18,y:CANT_AT.y+51,r:4,c:'255,220,150',a:.45});
   if(grew('lights'))for(const [x0,y0,x1,y1] of [[430,300,612,336],[708,336,862,300]])for(let k=1;k<10;k++){const t=k/10,x=(1-t)*(1-t)*x0+2*(1-t)*t*(x0+x1)/2+t*t*x1,y=(1-t)*(1-t)*y0+2*(1-t)*t*(Math.max(y0,y1)+42)+t*t*y1;out.push({type:'glow',x,y:y+6,r:4,c:'255,225,160',a:.45})}
   if(f?.id==='luminaria')for(const [x,y] of LUMI_AT)out.push({type:'glow',x,y:y-12,r:8,c:'255,190,110',a:.45,core:true});
   if(f?.id==='lantern')for(const [x,y] of PAPER_LANTERNS)out.push({type:'glow',x,y:y+18,r:10,c:'255,180,100',a:.45,core:true});
   if(f?.id==='roast')out.push({type:'glow',x:DRUM.x,y:DRUM.y-12,r:16,c:'255,140,70',a:.5,core:true});
   return [...out,...[[452,486],[868,486],[452,826],[868,826]].map(([x,y])=>({type:'glow',x,y:y-54,r:12,c:'255,200,120',a:.42,core:true})),
   {type:'glow',x:162,y:328,r:10,c:'255,205,130',a:.3},{type:'glow',x:369,y:328,r:10,c:'255,205,130',a:.3},{type:'glow',x:665,y:178,r:14,c:'255,215,140',a:.25},{type:'glow',x:74,y:405,r:8,c:'255,150,90',a:.4}];}
  return [{type:'lamp',x:372,y:700},{type:'lamp',x:790,y:700},{type:'glow',x:700,y:282,r:14,c:'255,215,140',a:.35,core:true},{type:'glow',x:700,y:236,r:5,c:'255,120,110',a:.5},
   {type:'glow',x:466,y:560,r:20,c:'255,205,130',a:.25},...[0,1,2,3,4,5,6,7,8,9].map(k=>({type:'glow',x:-40+k*96+4,y:k%2?100:207,r:4,c:'255,220,140',a:.45}))]}
 // ---------------------------------------------------------------- friends who move to Maplewood
 const waiting=()=>T().movers.find(m=>m.st==='lot');
 const lotTaken=lotId=>T().movers.some(m=>m.st!=='lot'&&m.lot===lotId);
 function lotOffer(l,plot){const m=waiting();if(!m||!l||l.shore||lotTaken(l.id))return false;const p=PEOPLE[m.id];
  api.showModal('sp-lot',`<div class="hh-panel"><header><span class="hh-ico">🏡</span><div><h2>${esc(p.first)}’s house here?</h2><p>${esc(l.name)}</p></div></header>
   <p class="hh-body">${isMer(m.id)&&p.house?esc(p.house):'A Sunspire house of warm adobe, with a blue door and a flat roof for stargazing.'} ${esc(p.first)} would live here for good.</p>
   <div class="hh-actions"><button class="hh-primary" data-act="sp-lot-yes" data-id="${esc(l.id)}">🏡 Build ${esc(p.first)}’s house here</button>${plot?`<button data-act="ch-lot-yes" data-id="${esc(l.id)}">${plot.icon} Build the ${esc(plot.short)} here instead</button>`:''}<button class="hh-link" data-act="ch-close">Look at other lots</button></div></div>`);return true}
 function chooseHomeLot(lotId){const m=waiting(),l=lotOf(lotId);if(!m||!l||l.shore||lotTaken(lotId)||!api.lotFree(lotId))return;const p=PEOPLE[m.id];
  Object.assign(m,{st:'building',lot:lotId,due:day()+2});heartsUp(m.id,3);api.save();api.closeModal();api.rebuild();
  api.notify(`🏗️ Builders start on ${p.first}’s house on ${l.name}. Two days, and a little bit of ${cityName(p.city)} comes to Maplewood.`)}
 function home(id){const m=mover(id),p=PEOPLE[id];if(!m||!p||m.st==='lot')return;
  if(m.st==='building'){const left=Math.max(0,m.due-day());return api.showModal('sp-home',`<div class="hh-panel"><header><span class="hh-ico">🏗️</span><div><h2>${esc(p.first)}’s new house</h2><p>${esc(lotOf(m.lot)?.name||'')}</p></div></header>
   <p class="hh-body">${p.city==='coralita'?'Builders are planing pale boards and fixing a little porch, and someone has already hung up a wind chime.':p.city==='bramblefield'?'Builders are nailing up boards and battens, with a deep porch and a tin roof, and a rocking chair is already waiting on it.':isMer(id)?'Builders are laying red bricks in neat rows, with a green front door waiting on the grass.':'Builders are raising thick adobe walls the colour of a Sunspire sunset.'} ${esc(p.first)} is supervising from a deckchair with a cold drink.</p><p class="hh-note">🏡 ${left?`Ready in ${left} day${left>1?'s':''}.`:'Finished tonight.'}</p></div>`)}
  const d=day(),chatted=m.chat===d,giftReady=d-m.gift>=7,b=api.backing?.(id);
  const line=said||p.home[(d+PERSON_IDS.indexOf(id))%p.home.length];said='';
  api.showModal('sp-home',`<div class="hh-panel"><header><span class="hh-ico">🏡</span><div><h2>${esc(p.name)}</h2><p>Your neighbour from ${cityName(p.city)} · 💗 ${heartsOf(id)}/100</p></div></header>
   <p class="hh-body">${esc(line)}</p>
   <div class="hh-seg hh-wrap"><button data-act="sp-home-chat" data-id="${id}" ${chatted?'disabled':''}>💬 ${chatted?'Chatted today':'Chat'}</button>${giftReady?`<button data-act="sp-home-gift" data-id="${id}">🎁 ${esc(p.first)} has something for you</button>`:''}${b?`<button data-act="sp-back" data-id="${id}">📜 Back the ${esc(b)}</button>`:''}</div>
   <p class="hh-note">${CITIES.find(c=>c.id===p.city)?.icon||'🌵'} Moved from ${cityName(p.city)} in Year ${year(m.day||d)}.</p></div>`)}
 function homeChat(id){const m=mover(id);if(!m||m.st!=='home'||m.chat===day())return;m.chat=day();heartsUp(id,4,true);api.changeNeed('social',10);api.save();
  said=PEOPLE[id].home[(day()*5+PERSON_IDS.indexOf(id)+2)%PEOPLE[id].home.length];home(id)}
 function homeGift(id){const m=mover(id),p=PEOPLE[id];if(!m||m.st!=='home'||day()-m.gift<7)return;m.gift=day();const item=p.gift[Math.floor(day()/7)%p.gift.length];api.changeNeed('fun',12);heartsUp(id,2,true);api.save();api.closeModal();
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
 function drawHome(g,P,o,tick){if(isMer(o.id)){const M=CITY_MODS.find(x=>x.ID===PEOPLE[o.id].city);return M?M.drawHome(g,P,o,tick,{A,night}):undefined}const a=A(g,o.x-99,o.y-189),id=o.id,p=PEOPLE[id];if(!p)return;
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
  const rows=s.movers.map(m=>{const p=PEOPLE[m.id];return `<div class="hh-row"><span class="hh-emo">🏡</span><div><b>${esc(p.name)}</b><small>${m.st==='lot'?`Moving from ${cityName(p.city)}: tap an empty lot to choose the spot`:m.st==='building'?`House going up on ${esc(lotOf(m.lot)?.name||'')}`:`Lives on ${esc(lotOf(m.lot)?.name||'')}`}</small></div></div>`}).join('');
  return `<p class="hh-section">The Skyport</p><div class="hh-list"><div class="hh-row"><span class="hh-emo">✈️</span><div><b>Maplewood Skyport</b><small>${port}</small></div></div>${rows}</div>`}
 // ---------------------------------------------------------------- buttons
 function handle(action,id){const hm=typeof action==='string'&&mods.find(m=>action.startsWith(m.PREFIX));if(hm)return hm.handle(action,id);const H={
  'sp-skye':skye,'sp-yes':begin,'sp-site':site,'sp-pay':pay,'sp-help':help,'sp-open-done':finishOpening,'sp-plaque':plaque,'sp-enter':enterPort,
  'sp-dep':departures,'sp-fly':()=>fly(id),'sp-land':()=>land(id),'sp-go-home':goHome,'sp-fly-home':flyHome,'sp-hangar':hangar,'sp-sight':sight,'sp-skye-port':skyePort,
  'sp-talk':()=>talk(id),'sp-friend':()=>friendCard(id),'sp-chat':()=>chat(id),'sp-gift':()=>gift(id),'sp-story':()=>story(id),'sp-invite':()=>invite(id),'sp-invite-yes':()=>inviteYes(id),
  'sp-pottery':()=>{pickShape='';pottery()},'sp-shape':()=>shape(id),'sp-glaze':()=>glaze(id),'sp-market':market,'sp-spice':spice,'sp-weave':()=>weave(id),'sp-song':song,
  'sp-send':()=>send(id),'sp-album':album,'sp-room':()=>enterRoom({kiln:KILN,loom:LOOM,cantina:CANT}[id]),'sp-weavings':weavings,'sp-eat':eat,'sp-drink':drink,'sp-menu':menu,
  'sp-notices':notices,'sp-fest':booth,'sp-fest-do':festDo,'sp-cart':cart,'sp-shelf':shelf,'sp-loom':loom,'sp-tea':tea,'sp-lot-yes':()=>chooseHomeLot(id),'sp-home':()=>home(id),'sp-home-chat':()=>homeChat(id),'sp-home-gift':()=>homeGift(id),'sp-back':()=>backFor(id)};
  return H[action]?.()}
 // the keepsakes you own, by furniture kind, for the cottage
 const keepsakes=()=>{const s=T();return [...s.pots.map(k=>'sp-pot-'+k),...s.woven.map(k=>'sp-woven-'+k),...s.keeps.map(k=>'sp-fest-'+k),...mods.flatMap(m=>m.keepsakes())]};
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,exitTown:true,isOpen:()=>true,state:T,tick,check,apply,navSig,keepsakes,spot,fest,weather,heartsToday:earned,meridian:()=>mer,coralita:()=>modFor('coralita')||null,bramblefield:()=>modFor('bramblefield')||null,cities:()=>mods,
  townObjects,drawTown,label,boardHtml,friendsHtml,lotOffer,lotTaken,person,heartsUp:(id,n)=>heartsUp(fromId(id)||id,n,true),opened:isOpen,done}
}
// ---------------------------------------------------------------- keepsakes in your cottage (x,y is where it stands on the floor)
function drawKeepsake(g,kind,x,y){const KM=typeof kind==='string'&&CITY_MODS.find(M=>kind.startsWith(M.PREFIX));if(KM)return KM.drawKeepsake(g,kind,x,y);const HP=root.HearthPixel,P=HP?.P;if(!P||typeof kind!=='string'||!kind.startsWith('sp-'))return false;
 const a=(c,ax,ay,w,h)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(x+ax*3,y+ay*3,w*3,h*3)};
 const sh=(r,o)=>{g.fillStyle=`rgba(53,94,75,${o||.2})`;g.beginPath();g.ellipse(x,y+2,r,r*.28,0,0,Math.PI*2);g.fill()};
 const dk=c=>{const n=parseInt(String(c).slice(1),16);if(!(n>=0))return c;return '#'+((1<<24)+(((n>>16)*.68|0)<<16)+((((n>>8)&255)*.68|0)<<8)+((n&255)*.68|0)).toString(16).slice(1)};
 const lt=c=>{const n=parseInt(String(c).slice(1),16);if(!(n>=0))return c;const f=v=>Math.min(255,v+(255-v)*.45|0);return '#'+((1<<24)+(f(n>>16)<<16)+(f((n>>8)&255)<<8)+f(n&255)).toString(16).slice(1)};
 const [,group,...rest]=kind.split('-'),id=rest.join('-');
 if(group==='pot'){const [shape,glaze]=id.split('-'),gl=GLAZES.find(x=>x[0]===glaze);if(!gl||!SHAPES.some(s=>s[0]===shape))return false;const c=gl[2],d=dk(c),l=lt(c);sh(30);
  a(P.out,-9,-12,18,12);a(P.w1,-8,-11,16,11);a(P.w2,-8,-11,16,2);a(P.w0||dk(P.w1),-8,-2,16,2);a('#f0c26e',-8,-7,16,1);// a little wooden stand with a painted stripe
  if(shape==='bowl'){a(P.out,-8,-19,16,7);a(c,-7,-19,14,5);a(d,-6,-14,12,1);a(l,-6,-18,3,2);a(P.out,-4,-13,8,1);a(d,-7,-19,14,1);a('#fbf2df',-3,-17,6,1)}
  else if(shape==='vase'){a(P.out,-6,-33,12,21);a(c,-5,-32,10,19);a(P.out,-3,-37,6,5);a(c,-2,-36,4,4);a(P.out,-4,-38,8,2);a(d,2,-31,3,17);a(l,-4,-30,2,10);a('#fbf2df',-5,-24,10,1);a('#fbf2df',-5,-21,10,1)}
  else if(shape==='jug'){a(P.out,-6,-28,12,16);a(c,-5,-27,10,14);a(P.out,-3,-33,5,6);a(c,-2,-32,3,5);a(P.out,-4,-34,7,2);a(P.out,6,-27,3,9);a(c,6,-26,1,7);a(d,2,-26,3,12);a(l,-4,-25,2,8);a('#fbf2df',-5,-20,10,1)}
  else{a(P.out,-1,-30,2,18);a(P.w1,0,-29,1,17);a(P.out,-11,-31,22,20);a(c,-10,-30,20,18);a(d,-10,-13,20,1);a(l,-7,-27,14,12);a(c,-5,-25,10,8);a('#fbf2df',-2,-22,4,2)}
  return true}
 if(group==='woven'){
  if(id==='rug'){a(P.out,-24,-12,48,24);a('#e8774a',-23,-11,46,22);a('#f0c26e',-20,-8,40,16);a('#e8774a',-17,-5,34,10);a('#fbf2df',-6,-2,12,4);a('#f0c26e',-2,-4,4,8);for(let k=0;k<12;k++){a(P.c3,-23+k*4,-13,1,1);a(P.c3,-23+k*4,12,1,1)}return true}
  if(id==='blanket'){sh(34);a(P.out,-12,-40,3,40);a(P.out,9,-40,3,40);a(P.w1,-11,-39,1,38);a(P.w1,10,-39,1,38);for(let k=0;k<3;k++){a(P.out,-12,-33+k*11,24,2);a(P.w2,-11,-33+k*11,22,1)}
   a(P.out,-10,-38,20,26);for(let r=0;r<24;r++)a(['#c65f6e','#fbf2df','#3b2b3a','#c65f6e','#f0c26e'][(r/3|0)%5],-9,-37+r,18,1);for(let k=0;k<5;k++)a(P.c3,-8+k*4,-12,1,3);return true}
  if(id==='basket'){sh(24);a(P.out,-9,-18,18,18);for(let r=0;r<8;r++)a(r%2?'#d8b47a':'#b98a4a',-8,-17+r*2,16,2);a('#a8323a',-8,-11,16,1);a('#a8323a',-8,-6,16,1);a(P.out,-10,-19,20,2);a('#d8b47a',-9,-19,18,1);
   a(P.out,-6,-23,12,4);a('#e87aa0',-5,-22,4,2);a('#f0c26e',0,-23,4,3);return true}
  if(id==='cushion'){sh(28,.16);a(P.out,-11,-10,22,10);a('#7b4fa0',-10,-9,20,8);a('#f0c26e',-8,-8,16,6);a('#7b4fa0',-5,-6,10,3);for(const cx of [-12,10]){a(P.out,cx,-10,2,2);a('#f0c26e',cx,-9,2,2);a(P.out,cx,-2,2,2);a('#f0c26e',cx,-1,2,2)}return true}
  if(id==='hanging'){sh(26);a(P.out,-10,-50,2,50);a(P.out,8,-50,2,50);a(P.w1,-9,-49,1,49);a(P.w1,9,-49,1,49);a(P.out,-12,-52,24,3);a(P.w2,-11,-51,22,1);a(P.out,-11,-2,6,2);a(P.out,5,-2,6,2);
   a(P.out,-7,-49,14,36);a('#2f4a8a',-6,-48,12,34);for(let k=0;k<4;k++){a('#f0c26e',-k-1,-43+k,2*k+2,1);a('#f0c26e',-k-1,-34-k,2*k+2,1)}a('#f0c26e',-4,-39,8,1);for(let k=0;k<4;k++)a('#fbf2df',-5+k*3,-24+(k%2)*3,1,1);for(let k=0;k<4;k++)a('#f0c26e',-5+k*3,-14,1,3);return true}
  if(id==='scarf'){sh(22);a(P.out,-1,-48,3,46);a(P.w1,0,-47,1,45);a(P.out,-6,-3,13,3);a(P.w2,-5,-2,11,1);a(P.out,-6,-50,13,3);a(P.w2,-5,-49,11,1);
   a(P.out,-5,-47,4,30);a(P.out,2,-47,4,24);for(let r=0;r<28;r++)a(r%8<4?'#c65f6e':'#e87aa0',-4,-46+r,2,1);for(let r=0;r<22;r++)a(r%8<4?'#c65f6e':'#e87aa0',3,-46+r,2,1);a('#c65f6e',-4,-18,1,3);a('#c65f6e',3,-24,1,3);return true}
  return false}
 if(group==='fest'){
  if(id==='blossom'){sh(24);a(P.out,-1,-30,2,30);a(P.w1,0,-29,1,29);a(P.out,-6,-2,12,2);
   for(let k=0;k<12;k++){const t=k/12*Math.PI*2,cx=Math.round(Math.cos(t)*8),cy=Math.round(Math.sin(t)*8)-34;a(P.out,cx-2,cy-2,4,4);a(k%3?'#6a8f3a':'#8fbf5a',cx-1,cy-1,2,2)}
   for(let k=0;k<6;k++){const t=k/6*Math.PI*2+.3,cx=Math.round(Math.cos(t)*8),cy=Math.round(Math.sin(t)*8)-34,c=['#f4a7c0','#f0c26e','#e86f9a'][k%3];a(P.out,cx-2,cy-2,5,5);a(c,cx-1,cy-1,3,3);a('#fbf2df',cx,cy,1,1)}
   a('#e86f9a',-2,-26,4,2);a('#e86f9a',-3,-24,2,3);a('#e86f9a',1,-24,2,3);return true}
  if(id==='lantern'){sh(20);a(P.out,-1,-44,2,44);a(P.w1,0,-43,1,43);a(P.out,-5,-2,10,2);a(P.out,0,-45,8,2);a(P.out,7,-44,1,4);
   const lit=1;a(P.out,2,-41,12,12);a('#e8774a',3,-40,10,10);a('#f0c26e',5,-38,6,6);a('#fff1b8',7,-36,2,2);for(const [sx,sy] of [[7,-44],[7,-29],[0,-36],[14,-36]]){a(P.out,sx,sy,2,2);a('#e8774a',sx,sy,1,1)}a('#c65f6e',7,-28,2,4);return lit>0}
  if(id==='roast'){sh(18);a(P.out,-1,-48,2,48);a(P.w1,0,-47,1,47);a(P.out,-5,-2,10,2);a(P.out,0,-48,6,2);a(P.out,5,-48,1,4);
   for(let k=0;k<10;k++){const cx=3+(k%2)*2,cy=-43+k*3;a(P.out,cx-1,cy,5,4);a(k%3?'#c0392b':'#a8323a',cx,cy,3,3);a('#e8774a',cx,cy,1,1)}a('#6a8f3a',4,-45,3,2);a('#d8b47a',3,-14,1,3);a('#d8b47a',6,-14,1,3);return true}
  if(id==='luminaria'){sh(26,.14);for(const [bx,h] of [[-10,10],[-2,12],[6,10]]){a(P.out,bx-1,-h-1,8,h+1);a('#d8b47a',bx,-h,6,h);a('#c89a62',bx,-h,6,2);a('#f0c26e',bx+1,-h+4,4,h-5);a('#fff1b8',bx+2,-h+5,2,2);a(P.out,bx-1,0,8,1)}return true}
  return false}
 return false}
root.HearthSkyport={setup,clean,CITIES,PEOPLE,STAGES,SHAPES,GLAZES,WOVEN,SONGS,BLOOMS,STARS,UNLOCK_MS,FARE,MOVER_PREFIX,INVITE_AT,CHAPTER_AT,DAY_CAP,FEST_CAP,DISHES,DISH_FEE,DRINK_FEE,FESTS,GROW,KEEPSAKES,drawKeepsake,MERIDIAN:MER||null,CORALITA:root.HearthCoralita||null,BRAMBLEFIELD:root.HearthBramblefield||null,CITY_MODS};
})(typeof window!=='undefined'?window:globalThis);
