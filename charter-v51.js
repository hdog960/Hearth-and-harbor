/* Hearth & Harbor v5.1 — The Village Charter: Maplewood grows, slowly, over years.
 *
 * New places arrive one at a time, never fast:
 *   1. a dream    — a neighbour starts talking about something the village is missing (talk to them to hear it)
 *   2. backing    — you ask other neighbours who know you well enough to back the idea
 *   3. a plot     — you choose one of the empty lots around the village and stand there to say "here"
 *   4. building   — three stages; you chip in coins for each, the builders take a couple of days, you can lend a hand
 *   5. opening    — ribbon cutting, and a brass plaque by the door: "Founded by Poppy · Year 2"
 * The first new place can be dreamt of in the village's first autumn; after each opening, two whole seasons pass
 * before anyone dreams again. Places are grouped in eras; later eras wait for earlier ones.
 * Saved as state.charter. Draws the empty lots, building sites and finished shop fronts in the village. */
(function(root){
'use strict';
const FIRST_DAY=15,GAP=14,YEAR=28;
const ERAS={1:'Settling In',2:'A Growing Village',3:'The Town',4:'The Harbor'};
const PLACES=[
 {id:'bakery',era:2,name:'Crumb & Kettle Bakery',short:'bakery',icon:'🥐',host:'oliver',keeper:'Hazel',ready:true,
  dream:'Oliver dusts the flour off his apron. “The café oven can’t keep up any more. I keep dreaming of a real bakery: warm loaves in the window, a little bell over the door, something new every season. Maplewood deserves one, don’t you think?”',
  gives:'Fresh bakes every morning, a Pastry Book to fill across the seasons, and baking with Hazel.',
  stages:[['Laying the foundation',120,2],['Raising the timber frame',160,2],['Ovens, windows and a painted sign',200,2]]},
 {id:'flowers',era:2,name:'Petal & Stem',short:'flower shop',icon:'💐',host:'mabel',keeper:'Ivy',ready:true,
  dream:'Mabel turns a rose over in her hands. “I grow more flowers than I know what to do with. Wouldn’t it be lovely to have a real flower shop? Buckets by the door, bouquets for birthdays, a little greenhouse out back… I can almost smell it.”',
  gives:'Seasonal flowers, bouquets you arrange and send to neighbours, and a pressed-flower album.',
  stages:[['Clearing and levelling the plot',140,2],['Framing the shop and greenhouse',180,2],['Glass, shelves and flower buckets',230,2]]},
 {id:'tailor',era:2,name:'Thimble & Thread',short:'tailor',icon:'🧵',host:'rosie',keeper:'Margot',ready:true,
  dream:'Rosie tugs at her old apron. “I’ve patched this thing so many times there’s more patch than apron! Wouldn’t a proper tailor be wonderful? Bolts of fabric in every colour, something new to wear each season, clothes for the little ones as they grow…”',
  gives:'Seasonal fabrics, new outfits for the whole family, and sewing gifts with Margot.',stages:[['Laying the foundation',160,2],['Raising the frame',210,2],['Windows, shelves and a mannequin',260,2]]},
 {id:'studio',era:2,name:'The Sparkle Studio',short:'diamond painting studio',icon:'💎',host:'bea',keeper:'Opal',ready:true,
  dream:'Bea holds a tiny glittering bead up to the light. “Have you ever tried diamond painting? Thousands of little sparkles, one at a time, until a whole picture shines. I’d love a studio where the whole village could sit and make them together.”',
  gives:'Diamond painting kits of every size, framing for your home, and studio nights with friends.',stages:[['Laying the foundation',170,2],['Raising the frame',220,2],['Big windows and long tables',280,2]]},
 {id:'school',era:2,name:'Maplewood Schoolhouse',short:'schoolhouse',icon:'🏫',host:'jun',keeper:'Mr. Alder',ready:true,
  dream:'Jun taps a stack of books. “The children of Maplewood learn from whoever happens to be nearby. They deserve a real schoolhouse: desks, a blackboard, and a bell that rings in the morning.”',
  gives:'School days that help your children grow, helping in class, and evening classes for grown-ups.',stages:[['Foundation',180,3],['Frame and bell tower',240,2],['Desks, chalkboards and a bell',300,2]]},
 {id:'toys',era:2,name:'The Toy Tinker',short:'toy shop',icon:'🧸',host:'finn',keeper:'Tobias',ready:true,
  dream:'Finn spins a little wooden top on the table and watches it wobble. “I carve these for fun, you know. What if Maplewood had a whole toy shop? Wind-up birds, kites, a tin train going round and round…”',
  gives:'Seasonal toys to collect and give, and a tinkering bench full of wind-up surprises.',stages:[['Foundation',170,2],['Frame',220,2],['Shelves full of toys',270,2]]}
,
 // ---------------------------------------------------------------- Era 3: The Town
 // v5.8: the Harbor is built on the old landing by Mirror Lake (a shore lot of its own, see HearthTown.LANDING)
 {id:'harbor',era:3,shore:true,name:'Maplewood Harbor',short:'harbor',icon:'⚓',host:'finn',keeper:'Captain Moss',ready:true,
  dream:'Finn skims a flat stone across Mirror Lake and counts the hops. “Did you know Maplewood was nearly called Harbor? My grandad said there used to be boats here, a landing, a little light on the water. The old posts are still there, down in the reeds. What if we built it back? A real harbor, with a lighthouse and everything.”',
  gives:'A quay with Captain Moss’s fish market, a boat of your own to build and sail, trips to the island, messages in bottles, and a lighthouse to climb.',
  stages:[['Driving new piles into the lake',200,2],['Decking the quay and the long pier',260,3],['The harbormaster’s house and the lighthouse lamp',320,3]]},
 {id:'theatre',era:3,name:'The Lantern Theatre',short:'theatre',icon:'🎭',host:'bea',keeper:'Calliope',ready:true,
  dream:'Bea is practising a dramatic bow in the square. “Maplewood is full of stories. We need a stage! Velvet curtains, footlights, a show every evening, and a play the whole village can be in.”',
  gives:'A show every evening, two plays a season to collect, and rehearsals that end in your own opening night.',stages:[['A deep foundation',220,3],['Raising the hall and the stage',280,3],['Velvet curtains and footlights',340,2]]},
 {id:'market',era:3,name:'The Market Hall',short:'market hall',icon:'🧺',host:'rosie',keeper:'Rosie',ready:true,
  dream:'Rosie looks at her little stall and laughs. “Travelling sellers keep asking where they can set up, and I keep saying ‘nowhere, sorry!’ What if we built a proper market hall? Saturday markets, with everybody?”',
  gives:'Saturday market days with travelling sellers: rare seeds, pantry bundles, fabrics and toys from other seasons.',stages:[['Clearing and footings',200,2],['A long timber frame',260,3],['Stalls, awnings and lanterns',300,2]]},
 {id:'icecream',era:3,name:'The Scoop',short:'ice cream parlour',icon:'🍨',host:'oliver',keeper:'Sunny',ready:true,
  dream:'Oliver fans himself with a menu. “It’s so hot today. You know what this village needs? An ice cream parlour. Seasonal flavours, sundaes with silly names, a striped awning…”',
  gives:'Seasonal ice cream, sundaes to build and name, and treats for friends.',stages:[['Foundation',190,2],['Frame and freezer room',240,2],['Striped awning and a cone sign',290,2]]},
 {id:'bathhouse',era:3,name:'Willow Springs Bathhouse',short:'bathhouse',icon:'♨️',host:'mabel',keeper:'Mrs. Kaya',ready:true,
  dream:'Mabel rubs her back after a long day in the garden. “There’s a warm spring under the old willow, did you know? We could build a little bathhouse over it. A soak at the end of the day… heaven.”',
  gives:'A long warm soak every day, neighbours to chat with in the water, and the children splashing in the shallows.',stages:[['Piping the spring',230,3],['Stone pool and timber walls',280,3],['A blue roof and lanterns',320,2]]},
 {id:'observatory',era:3,name:'The Stargazer’s Dome',short:'observatory',icon:'🔭',host:'jun',keeper:'Professor Orrin',ready:true,
  dream:'Jun lies back in the grass, pointing up. “I’ve been reading about the stars. If we built a dome with a real telescope, we could map every constellation over Maplewood, season by season.”',
  gives:'Constellations to trace each night, a star journal to fill, and meteor showers to wish on.',stages:[['Foundation',240,3],['The round tower',300,3],['The dome and the telescope',360,3]]},
 {id:'gazebo',era:3,name:'The Rose Gazebo',short:'rose gazebo',icon:'🌹',host:'finn',keeper:'',ready:true,
  dream:'Finn clears his throat and turns pink. “I was thinking… everyone should have somewhere beautiful to get married. A white gazebo, with climbing roses. Somewhere to come back to every anniversary.”',
  gives:'A place for your own wedding, quiet moments with your partner, and anniversaries each year.',stages:[['Levelling the lawn',150,2],['A white frame',200,2],['Climbing roses',240,3]]},
 {id:'carousel',era:3,name:'The Painted Carousel',short:'carousel',icon:'🎠',host:'bea',keeper:'Mr. Tumble',ready:true,
  dream:'Bea sketches a wooden horse with flowers in its mane. “Imagine a carousel! Painted animals going round and round, music playing, the children laughing. I’d paint every single one.”',
  gives:'A ride every day on a new painted animal, and free rides for the children.',stages:[['The round platform',220,2],['The centre pole and canopy',260,3],['Painted animals and music',320,3]]}
];
const FRIENDS=['mabel','rosie','oliver','jun','bea','finn'],BACKERS=3,BACK_HEARTS=12,LANDING_ID='harbor-landing';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b,d=0)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.round(+v))):d;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const STATES=['dream','backing','plot','building','ready','open'];
const yearOf=day=>Math.floor((Math.max(1,day)-1)/YEAR)+1;
const SEASONS=['Spring','Summer','Autumn','Winter'],seasonOf=day=>SEASONS[Math.floor((Math.max(1,day)-1)/7)%4];
function clean(raw,lotIds){
 const r=obj(raw)?raw:{},out={places:{},lastOpen:num(r.lastOpen,0,99999),lent:num(r.lent,0,99999),told:num(r.told,0,99999)},used=new Set();
 for(const p of PLACES){const q=obj(r.places)?r.places[p.id]:null;if(!obj(q)||!STATES.includes(q.st))continue;
  const c={st:q.st,dreamDay:num(q.dreamDay,0,99999),backers:Array.isArray(q.backers)?[...new Set(q.backers.filter(id=>(FRIENDS.includes(id)||/^sky-[a-z]+$/.test(id))&&id!==p.host))].slice(0,BACKERS):[]};
  if(['building','ready','open'].includes(q.st)){const fits=p.shore?q.lot===LANDING_ID:lotIds.includes(q.lot)&&q.lot!==LANDING_ID;if(!fits||used.has(q.lot)){c.st='plot'}else{c.lot=q.lot;used.add(q.lot)}}
  if(c.st==='building'){c.stage=num(q.stage,0,p.stages.length-1);c.paid=q.paid===true;c.due=num(q.due,0,99999)}
  if(c.st==='open'){c.openDay=num(q.openDay,1,99999,1);c.founder=String(q.founder||'Poppy').slice(0,24)}
  out.places[p.id]=c}
 return out}
function setup(api){
 const HT=root.HearthTown,LOTS=HT.LOTS,lotIds=(HT.allLots?HT.allLots():LOTS).map(l=>l.id);
 const S=()=>{const s=api.getState();if(!s.charter||!s.charter.places)s.charter=clean(s.charter,lotIds);return s.charter};
 const day=()=>api.getState().day,place=id=>PLACES.find(p=>p.id===id),rec=id=>S().places[id];
 const active=()=>PLACES.find(p=>{const r=rec(p.id);return r&&r.st!=='open'});
 const LANDING=HT.LANDING||null,lotOf=id=>LOTS.find(l=>l.id===id)||(LANDING&&LANDING.id===id?LANDING:undefined),placeOnLot=lotId=>PLACES.find(p=>rec(p.id)?.lot===lotId);
 const allLots=()=>LANDING?[...LOTS,LANDING]:LOTS,fitsLot=(p,l)=>!!p&&!!l&&!!p.shore===!!l.shore;
 const whereTo=p=>p.shore?'Walk down to the old landing on Mirror Lake and tap it.':'Walk to an empty lot (look for the little flags) and tap it to choose.';
 const nameOf=id=>api.npc(id)?.name||id;
 const isOpen=id=>rec(id)?.st==='open';
 const eraNow=()=>{for(const e of [2,3,4]){const list=PLACES.filter(p=>p.era===e);if(!list.every(p=>isOpen(p.id)))return e}return 4};
 // ------------------------------------------------------------- time passes
 function tick(){const c=S(),d=day();
  for(const p of PLACES){const r=rec(p.id);if(r?.st==='building'&&r.paid&&d>=r.due){r.paid=false;r.stage++;if(r.stage>=p.stages.length){r.st='ready';delete r.stage;delete r.due;delete r.paid;api.notify(`🎀 The ${p.short} is finished! Walk over to ${lotOf(r.lot).name} for the opening.`)}
    else api.notify(`🏗️ The builders finished “${p.stages[r.stage-1][0]}” at the ${p.short}. Next: ${p.stages[r.stage][0].toLowerCase()}.`);api.refresh()}}
  if(active()||d<FIRST_DAY||d<c.lastOpen+GAP)return;
  const next=PLACES.find(p=>p.ready&&!rec(p.id)&&p.era<=eraNow());if(!next)return;
  c.places[next.id]={st:'dream',dreamDay:d,backers:[]};api.save();
  api.notify(`💭 ${nameOf(next.host)} has seemed lost in thought lately. Maybe stop and talk?`)}
 // ------------------------------------------------------------- talking it through
 function talkOption(npcId){const p=active();if(!p)return null;const r=rec(p.id);
  if(npcId===p.host&&r.st==='dream')return ['ch-dream',`💭 ${nameOf(npcId)}’s big idea`];
  if(npcId===p.host&&r.st==='plot')return ['ch-board',`📍 Where should the ${p.short} go?`];
  if(r.st==='backing'&&FRIENDS.includes(npcId)&&npcId!==p.host&&!r.backers.includes(npcId))return ['ch-back',`📜 Back the ${p.short}?`];
  return null}
 function hearDream(){const p=active();if(!p||rec(p.id).st!=='dream')return;
  api.showModal('ch-dream',`<div class="hh-panel"><header><span class="hh-ico">${p.icon}</span><div><h2>A ${esc(p.short)} for Maplewood?</h2><p>${esc(nameOf(p.host))}’s big idea</p></div></header>
   <p class="hh-body">${esc(p.dream)}</p><p class="hh-note">✨ ${esc(p.gives)}</p>
   <p class="hh-section">How it happens</p><ol class="hh-steps-list"><li>Ask ${BACKERS} neighbours who know you well to back it</li><li>Choose an empty lot in the village</li><li>Help build it in three stages</li></ol>
   <div class="hh-actions"><button class="hh-primary" data-act="ch-dream-yes">“Let’s make it happen!”</button><button class="hh-link" data-act="ch-close">Maybe another time</button></div></div>`)}
 function startBacking(){const p=active(),r=p&&rec(p.id);if(!r||r.st!=='dream')return;r.st='backing';api.closeModal();api.save();
  api.notify(`📜 You promise ${nameOf(p.host)} you’ll help. Ask ${BACKERS} neighbours to back the ${p.short}: look for 📜 when you talk to them.`)}
 function back(npcId){const p=active(),r=p&&rec(p.id);if(!r||r.st!=='backing'||!(FRIENDS.includes(npcId)||api.extraBacker?.(npcId))||npcId===p.host||r.backers.includes(npcId))return;
  const hearts=api.relation(npcId);
  if(hearts<BACK_HEARTS){api.say(npcId,`“A ${p.short}? It sounds lovely… but I’d like to get to know you a little better before I put my name to it.”`);
   return api.notify(`💗 ${nameOf(npcId)} needs to know you a little better first (${hearts}/${BACK_HEARTS} ♥).`)}
  r.backers.push(npcId);api.relationUp(npcId,2);
  if(r.backers.length>=BACKERS){r.st='plot';api.save();api.say(npcId,`“Count me in! That makes ${BACKERS}. Now, where should it go?”`);
   return api.notify(`📜 The ${p.short} has all the backing it needs! ${whereTo(p)}`)}
  api.save();api.say(npcId,`“A ${p.short}? Yes! Put my name down.”`);api.notify(`📜 ${nameOf(npcId)} backs the ${p.short} (${r.backers.length}/${BACKERS}).`)}
 // ------------------------------------------------------------- lots, sites and shops in the village
 function lotTap(lotId){const l=lotOf(lotId);if(!l)return;const p=active(),r=p&&rec(p.id);
  if(l.shore&&!(r?.st==='plot'&&p.shore))return api.landing?api.landing():api.showModal('ch-lot',`<div class="hh-panel"><header><span class="hh-ico">⚓</span><div><h2>The old landing</h2><p>${esc(l.name)}</p></div></header><p class="hh-body">A few old posts stand in the reeds where boats once tied up. Only a harbor could go here.</p><button class="hh-link" data-act="ch-board">📜 The Village Charter</button></div>`);
  if(r?.st==='plot'&&p.shore)return api.showModal('ch-lot',`<div class="hh-panel"><header><span class="hh-ico">⚓</span><div><h2>A harbor needs the water</h2><p>${esc(l.name)}</p></div></header><p class="hh-body">This lot is a long way from the lake. Finn says the old landing on Mirror Lake, by the dock, is where the boats always tied up.</p><button class="hh-link" data-act="ch-close">Off to the lake</button></div>`);
  if(!l.shore&&api.lotOffer?.(l,r?.st==='plot'&&!p.shore?p:null))return;// v5.9: a friend from Sunspire is waiting for a spot
  if(r?.st==='plot')return api.showModal('ch-lot',`<div class="hh-panel"><header><span class="hh-ico">📍</span><div><h2>Build the ${esc(p.short)} here?</h2><p>${esc(l.name)}</p></div></header>
   <p class="hh-body">The builders will stake out the ground here. Once it’s built, it stays here for every generation to come.</p>
   <div class="hh-actions"><button class="hh-primary" data-act="ch-lot-yes" data-id="${l.id}">${p.icon} Build it here</button><button class="hh-link" data-act="ch-close">Look at other lots</button></div></div>`);
  api.showModal('ch-lot',`<div class="hh-panel"><header><span class="hh-ico">🪧</span><div><h2>An empty lot</h2><p>${esc(l.name)}</p></div></header>
   <p class="hh-body">Roped off and waiting. When a neighbour dreams up something new for Maplewood and the village backs it, you can choose to build it here.</p>
   <button class="hh-link" data-act="ch-board">📜 The Village Charter</button></div>`)}
 function chooseLot(lotId){const p=active(),r=p&&rec(p.id);if(r?.st!=='plot'||!fitsLot(p,lotOf(lotId))||placeOnLot(lotId)||api.lotTaken?.(lotId))return;
  Object.assign(r,{st:'building',lot:lotId,stage:0,paid:false,due:0});api.closeModal();api.refresh();api.save();api.notify(`🏗️ Stakes go in on ${lotOf(lotId).name}. Chip in for the foundation to get the builders started.`);site(p.id)}
 function site(id){const p=place(id),r=rec(id);if(!p||!r)return;
  if(r.st==='ready')return opening(id);
  if(r.st!=='building')return;const st=p.stages[r.stage],left=Math.max(0,r.due-day()),c=S(),coins=Math.floor(api.getState().coins);
  const pips=p.stages.map((s,i)=>`<div class="hh-row${i<r.stage?' dim':''}"><span class="hh-emo">${i<r.stage?'✅':i===r.stage?'🏗️':'◻️'}</span><div><b>${esc(s[0])}</b><small>${i<r.stage?'Done':i===r.stage?(r.paid?(left?`Builders at work · ${left} day${left>1?'s':''} to go`:'Finishing up tonight'):`Needs 🪙 ${s[1]} to begin`):`🪙 ${s[1]}`}</small></div></div>`).join('');
  api.showModal('ch-site',`<div class="hh-panel"><header><span class="hh-ico">${p.icon}</span><div><h2>${esc(p.name)}</h2><p>Building site · ${esc(lotOf(r.lot).name)}</p></div></header>
   <div class="hh-list">${pips}</div>
   ${r.paid?(c.lent===day()?'<p class="hh-note">💪 You helped the builders today. Come back tomorrow.</p>':`<div class="hh-actions"><button class="hh-primary" data-act="ch-help" data-id="${id}">💪 Lend a hand (saves a day)</button></div>`)
    :`<p class="hh-note">You have 🪙 ${coins}.</p><div class="hh-actions"><button class="hh-primary" data-act="ch-pay" data-id="${id}" ${coins<st[1]?'disabled':''}>Chip in 🪙 ${st[1]}</button></div>`}
   <button class="hh-link" data-act="ch-board">📜 The Village Charter</button></div>`)}
 function pay(id){const p=place(id),r=rec(id);if(r?.st!=='building'||r.paid)return;const cost=p.stages[r.stage][1];
  if(api.getState().coins<cost)return api.notify('Not quite enough coins yet. A café shift or a village trade will help.');
  api.coins(-cost);r.paid=true;r.due=day()+p.stages[r.stage][2];api.save();api.updateUI();api.refresh();api.notify(`🔨 The builders get started: ${p.stages[r.stage][0].toLowerCase()}.`);site(id)}
 function help(id){const p=place(id),r=rec(id),c=S();if(r?.st!=='building'||!r.paid||c.lent===day())return;
  c.lent=day();r.due=Math.max(day(),r.due-1);api.changeNeed('energy',-12);api.changeNeed('fun',5);api.save();
  api.notify(`💪 You carry planks and pass up nails all afternoon. The ${p.short} is a day closer!`);site(id)}
 function opening(id){const p=place(id),r=rec(id);if(r?.st!=='ready')return;const d=day(),founder=api.founder();
  api.showModal('ch-open',`<div class="hh-panel hh-opening"><header><span class="hh-ico">🎀</span><div><h2>Opening day!</h2><p>${esc(p.name)}</p></div></header>
   <p class="hh-body">The whole village gathers on ${esc(lotOf(r.lot).name)}. ${esc(nameOf(p.host))} hands you the big scissors, ${esc(p.keeper)} beams from the doorway, and the ribbon falls to cheering.</p>
   <div class="hh-plaque"><small>THIS ${esc(p.short.toUpperCase())} WAS FOUNDED BY</small><b>${esc(founder)}</b><small>Year ${yearOf(d)} · ${seasonOf(d)}</small></div>
   <p class="hh-note">✨ ${esc(p.gives)}</p><button class="hh-primary" data-act="ch-open-done" data-id="${id}">✂️ Cut the ribbon</button></div>`)}
 function finishOpening(id){const p=place(id),r=rec(id),c=S();if(r?.st!=='ready')return;
  Object.assign(r,{st:'open',openDay:day(),founder:api.founder()});c.lastOpen=day();api.changeNeed('fun',20);api.changeNeed('social',15);
  for(const n of [p.host,...r.backers])api.relationUp(n,4);api.coins(40);api.closeModal();api.refresh();api.save();
  api.notify(`🎉 ${p.name} is open! The village gave you 🪙 40 as thanks. Step inside any time.`)}
 // when you walk into the village and a building is finished, the opening happens
 function arrive(){const p=PLACES.find(x=>rec(x.id)?.st==='ready');if(p)opening(p.id)}
 // ------------------------------------------------------------- the charter board
 function board(){const c=S(),d=day(),p=active(),r=p&&rec(p.id),era=eraNow();
  let now='';
  if(!p){const wait=Math.max(FIRST_DAY-d,c.lastOpen+GAP-d);now=`<p class="hh-note">🌱 ${wait>0?`Nobody is dreaming of anything new just yet. Maplewood is settling in. Give it ${wait>7?Math.ceil(wait/7)+' seasons':wait+' day'+(wait>1?'s':'')}.`:'Keep talking to your neighbours. Someone may have a new idea soon.'}</p>`}
  else{const step={dream:`💭 ${esc(nameOf(p.host))} has an idea. Talk to them to hear it.`,backing:`📜 Ask neighbours to back it: ${r.backers.length}/${BACKERS}${r.backers.length?' ('+r.backers.map(nameOf).join(', ')+')':''}. They need at least ${BACK_HEARTS} ♥ with you.`,
   plot:p.shore?'📍 Choose where it goes: walk down to the old landing on Mirror Lake and tap it.':'📍 Choose where it goes: walk to an empty lot (look for the flags) and tap it.',building:`🏗️ Being built on ${esc(lotOf(r.lot)?.name)}: stage ${r.stage+1} of ${p.stages.length}. Tap the site to help.`,ready:'🎀 Finished! Walk over for the opening.'}[r.st];
   now=`<div class="hh-row"><span class="hh-emo">${p.icon}</span><div><b>${esc(p.name)}</b><small>${step}</small></div></div>`}
  const founded=PLACES.filter(x=>isOpen(x.id)).map(x=>{const q=rec(x.id);return `<div class="hh-row"><span class="hh-emo">${x.icon}</span><div><b>${esc(x.name)}</b><small>Founded by ${esc(q.founder)} · Year ${yearOf(q.openDay)} · ${esc(lotOf(q.lot)?.name)}</small></div></div>`}).join('');
  const ahead=PLACES.filter(x=>!rec(x.id)).map(x=>`<span title="${x.era>era?'A later era':'Someday'}">${x.era>era?'❔':x.icon}</span>`).join('');
  const free=LOTS.filter(l=>!placeOnLot(l.id)&&!api.lotTaken?.(l.id)).length;
  api.showModal('ch-board',`<div class="hh-panel"><header><span class="hh-ico">📜</span><div><h2>The Village Charter</h2><p>Year ${yearOf(d)} · Era ${era}: ${ERAS[era]}. New places come slowly, one at a time.</p></div></header>
   <p class="hh-section">Right now</p>${now}
   ${founded?`<p class="hh-section">Founded</p><div class="hh-list">${founded}</div>`:''}
   <p class="hh-section">Still to come</p><div class="hh-chips">${ahead||'✨'}</div>
   <p class="hh-note">🪧 ${free} empty lot${free===1?'':'s'} left in the village.</p>${api.extraBoard?api.extraBoard():''}</div>`)}
 // ------------------------------------------------------------- village objects
 function objFor(lotId){const l=lotOf(lotId),p=placeOnLot(lotId),r=p&&rec(p.id),shore=!!l.shore;
  if(!r)return {type:'lot',x:l.x,y:l.y,lotId,placeId:'',stage:0,action:'ch-lot',id:lotId,shore};
  if(r.st==='open')return {type:'shop',x:l.x,y:l.y,lotId,placeId:p.id,stage:3,action:'ch-enter',id:p.id,shore};
  return {type:'site',x:l.x,y:l.y,lotId,placeId:p.id,stage:r.st==='ready'?3:r.stage,action:'ch-site',id:p.id,shore}}
 const taken=l=>!!api.lotTaken?.(l.id),objects=()=>allLots().filter(l=>!taken(l)).map(l=>objFor(l.id));// v5.9: a lot with a Sunspire friend's house on it
 const sig=()=>allLots().map(l=>taken(l)?'h':objFor(l.id).type[0]).join('');
 function handle(action,id,npcId){
  if(action==='ch-board')return board();if(action==='ch-dream')return hearDream();if(action==='ch-dream-yes')return startBacking();
  if(action==='ch-back')return back(npcId);if(action==='ch-lot')return lotTap(id);if(action==='ch-lot-yes')return chooseLot(id);
  if(action==='ch-site')return site(id);if(action==='ch-pay')return pay(id);if(action==='ch-help')return help(id);if(action==='ch-open-done')return finishOpening(id)}
 // ------------------------------------------------------------- drawing
 function draw(g,o,tick){const HP=root.HearthPixel;if(!HP?.P)return;const P=HP.P,U=3,x0=o.x-99,y0=o.y-189;
  const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x0+x*U,y0+y*U,w*U,h*U)};
  const p=place(o.placeId),choosing=!!active()&&rec(active().id).st==='plot'&&!!active().shore===!!o.shore;
  if(o.shore){root.HearthHarbor?.drawLanding(g,o,tick,{R,P,choosing,sign:p?p.short:''});return}
  if(o.type==='lot'){// roped-off grass with a little sign
   g.globalAlpha=.35;R(P.p2,3,16,60,46);g.globalAlpha=1;
   for(const [sx,sy] of [[3,16],[62,16],[3,61],[62,61]]){R(P.out,sx-1,sy-6,3,7);R(P.w2,sx,sy-6,1,6)}
   for(let i=4;i<62;i+=2){R(P.c2,i,12+((i>>1)%2),1,1);R(P.c2,i,57+((i>>1)%2),1,1)}for(let j=11;j<57;j+=2){R(P.c2,3,j,1,1);R(P.c2,62,j,1,1)}
   const bob=choosing?Math.round(Math.sin(tick*4)*1.5):0;for(const [fx,fy] of [[3,10],[62,10]]){R(P.out,fx,fy-8+bob,1,8);R(choosing?P.gold:P.r2,fx+1,fy-8+bob,4,3)}
   R(P.out,27,49,12,9);R(P.w3,28,50,10,6);R(P.w1,29,52,8,1);R(P.out,32,58,2,5);
   return}
  if(o.type==='site'){const s=o.stage;
   g.globalAlpha=.45;R(P.p1,3,18,60,44);g.globalAlpha=1;
   R(P.out,6,54,54,8);R(P.s2,7,55,52,6);R(P.s3,7,55,52,1);for(let i=9;i<58;i+=7)R(P.s1,i,57,1,4);// foundation stones
   if(s>=1){for(const px of [8,24,40,56]){R(P.out,px-1,20,4,35);R(P.w2,px,21,2,34)}R(P.out,6,19,54,4);R(P.w1,7,20,52,2);R(P.out,6,36,54,3);R(P.w1,7,37,52,1);
    R(P.out,10,4,46,3);for(let i=0;i<10;i++){R(P.w1,10+i*2,19-i*1.5|0,2,2);R(P.w1,54-i*2,19-i*1.5|0,2,2)}}
   if(s>=2){R(P.c2,9,38,46,16);R(P.c3,9,38,46,2);R(P.t2,14,42,8,7);R(P.out,30,40,8,14);// walls going up, a window, a door gap
    for(const sx of [1,61]){R(P.out,sx,8,2,48);R(P.w3,sx,8,1,48)}for(const sy of [20,36]){R(P.out,0,sy,66,2);R(P.w3,0,sy,66,1)}}
   if(s>=3&&p){drawShop(R,P,p.id,tick,o);R(P.r2,20,42,26,2);R(P.r1,31,40,4,5);return}
   // a sign out front, and a builder's barrow
   R(P.out,46,58,16,10);R(P.c3,47,59,14,7);g.fillStyle=P.out;g.font='9px sans-serif';g.textAlign='center';g.fillText(p?p.short.toUpperCase():'SOON',x0+54*U,y0+65*U);g.textAlign='left';
   R(P.out,4,60,10,5);R(P.w1,5,61,8,3);R(P.s1,4,65,2,2);return}
  if(o.type==='shop'&&p)drawShop(R,P,p.id,tick,o)}
 function drawShop(R,P,id,tick,o){
  if(id==='bakery'){
   R(P.out,46,0,8,14);R(P.s2,47,1,6,12);const t=(tick*.8)%1;for(let k=0;k<3;k++){const f=(t+k/3)%1;R(P.c3,49+Math.round(Math.sin(f*6+k)*2),-3-Math.round(f*14),2+Math.round(f*2),2)}
   R(P.out,1,9,64,20);for(let r=0;r<6;r++)R(r%2?P.r1:P.r2,2+r,10+r*3,62-r*2,3);for(let i=0;i<16;i++)R(P.r0,3+i*4,27,2,1);
   R(P.out,3,28,60,33);R(P.c2,4,29,58,31);R(P.c3,4,29,58,2);for(const bx of [4,33,61])R(P.w1,bx,29,1,31);R(P.w1,4,44,58,1);
   R(P.out,7,38,22,16);R(P.t3,8,39,20,14);R(P.w2,8,49,20,4);for(let i=0;i<4;i++){R(P.gold,9+i*5,46,4,3);R(P.w3,10+i*5,46,2,1)}R(P.c3,9,40,3,5);
   for(let i=0;i<6;i++)R(i%2?P.c3:P.r2,6+i*4,34,4,4);R(P.out,6,38,24,1);
   R(P.out,38,36,14,25);R(P.w1,39,37,12,24);R(P.w2,40,38,10,22);R(P.gold,48,48,2,2);R(P.t2,42,40,6,6);
   R(P.out,54,36,9,10);R(P.c3,55,37,7,8);R(P.gold,56,39,5,3);R(P.w2,57,40,3,1);R(P.out,58,32,1,4);
   R(P.out,2,60,62,3);R(P.s2,3,60,60,2);R(P.gold,34,56,3,3);// brass plaque by the door
   return}
  if(id==='flowers'){
   R(P.out,1,8,64,21);for(let r=0;r<6;r++)R(r%2?P.b1:P.b2,2+r,9+r*3,62-r*2,3);R(P.b0,3,27,60,1);
   R(P.out,3,28,60,33);R(P.l2,4,29,58,31);R(P.l3,4,29,58,2);R(P.c3,4,29,58,1);for(const bx of [4,61])R(P.c3,bx,29,1,31);
   R(P.out,6,36,28,20);R(P.t3,7,37,26,18);R(P.c3,7,46,26,1);R(P.c3,20,37,1,18);
   for(let i=0;i<6;i++){R(P.w1,8+i*4,51,3,3);R([P.b2,P.gold,P.fw||P.c3,P.r2,P.u2||P.b1,P.fy||P.gold][i],8+i*4,48,3,3);R(P.l1,9+i*4,50,1,1)}
   R(P.out,39,35,14,26);R(P.c3,40,36,12,25);R(P.l1,41,37,10,23);R(P.b2,43,40,6,6);R(P.gold,49,48,2,2);
   R(P.out,55,33,8,10);R(P.c3,56,34,6,8);R(P.b1,57,36,4,4);R(P.l2,58,40,2,2);
   for(let i=0;i<5;i++){const bx=5+i*7+(i>2?28:0);R(P.out,bx,57,6,4);R(P.s2,bx+1,57,4,3);for(let k=0;k<3;k++)R([P.b2,P.gold,P.r2,P.c3,P.u2||P.b1][(i+k)%5],bx+k*2,53+(k%2),2,3)}
   for(let k=0;k<5;k++){R(P.l1,0,30+k*6,2,4);R(P.b2,1,32+k*6,1,1);R(P.l1,64,30+k*6,2,4)}
   R(P.out,2,60,62,3);R(P.s2,3,60,60,2);R(P.gold,36,56,2,3);
   return}
  // every other place has its own front (places-v57.js)
  if(root.HearthTown57){root.HearthTown57.front(id,R,P,tick);return}
  R(P.out,1,10,64,19);R(P.s1,2,11,62,17);R(P.out,3,28,60,33);R(P.c2,4,29,58,31);R(P.out,38,36,14,25);R(P.w1,39,37,12,24)}
 // v5.9: neighbours from other towns can back a dream too
 const backingFor=npcId=>{const p=active(),r=p&&rec(p.id);return r&&r.st==='backing'&&!r.backers.includes(npcId)?p:null};
 return {PLACES,ERAS,tick,arrive,talkOption,handle,board,objects,objFor,sig,draw,state:S,isOpen,place,rec,yearOf,seasonOf,lots:()=>LOTS,lotOf,backingFor,backAs:id=>back(id),onLot:placeOnLot}
}
root.HearthCharter={setup,clean,PLACES,ERAS,yearOf,seasonOf,FIRST_DAY,GAP};
})(typeof window!=='undefined'?window:globalThis);
