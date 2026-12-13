/* Hearth & Harbor v5.6 — the Maplewood Schoolhouse (Mr. Alder) and the Toy Tinker (Tobias). Village Charter places.
 * Schoolhouse
 *   · your children of school age (child and teen) go on weekdays; each school day nudges who they're becoming
 *   · once a day you can help in class: a nature walk (brave), art (creative), reading (curious) or a kindness
 *     circle (kind), which helps every one of your school-age children
 *   · evening classes for grown-ups (once a day): cooking (Food +), gardening (the farm grows extra tomorrow),
 *     music (Fun +) and the history of Maplewood, which tells you a little of the village's past
 * Toy Tinker
 *   · sixteen toys, four each season, to collect; give one to a child in the family (bond +) or a neighbour (♥)
 *   · the tinkering bench: once a day, put together a wind-up toy from a base, a body and a topper. Eight special
 *     combinations have names, waiting to be found.
 * Saved as state.school and state.toys. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const LESSONS=[['walk','🌿','A nature walk','brave'],['art','🎨','Art class','creative'],['reading','📖','Reading time','curious'],['circle','💗','Kindness circle','kind']];
const EVENING=[['cooking','🍲','Cooking class'],['gardening','🌱','Gardening class'],['music','🎻','Music class'],['history','📜','The history of Maplewood']];
const HISTORY=['Mr. Alder taps the old map. “Maplewood began as six cottages and a well. The well is still under the plaza, you know.”','“The Willowrun used to flood every spring until the first bridge was built, by hand, by everyone in the village.”',
 '“There’s an old story about a stranger in a grey cloak who brings luck to people who are kind. Nobody knows who they are.”','“The festival meadow up Festival Lane was a hay field once. The first festival was just a picnic that got out of hand.”',
 '“The lake has a little island. Folk say someone planted those trees there on purpose, a long, long time ago.”','“Every family who has lived here left something behind. That’s what a village is, really: everyone’s somethings, all together.”'];
const TOYS=[{id:'kite',s:0,name:'Rainbow kite',icon:'🪁',price:16},{id:'duck',s:0,name:'Wooden duck',icon:'🦆',price:12},{id:'blocks',s:0,name:'Alphabet blocks',icon:'🧱',price:14},{id:'bunnytoy',s:0,name:'Velvet bunny',icon:'🐰',price:18},
 {id:'boat',s:1,name:'Sail boat',icon:'⛵',price:16},{id:'ball',s:1,name:'Beach ball',icon:'🏐',price:10},{id:'yoyo',s:1,name:'Yo-yo',icon:'🪀',price:10},{id:'bucket',s:1,name:'Sand bucket',icon:'🪣',price:12},
 {id:'top',s:2,name:'Spinning top',icon:'🌀',price:12},{id:'bear',s:2,name:'Teddy bear',icon:'🧸',price:20},{id:'puzzle',s:2,name:'Jigsaw puzzle',icon:'🧩',price:14},{id:'drum',s:2,name:'Little drum',icon:'🥁',price:16},
 {id:'train',s:3,name:'Tin train',icon:'🚂',price:22},{id:'sled',s:3,name:'Toy sled',icon:'🛷',price:14},{id:'snowglobe',s:3,name:'Snow globe',icon:'🔮',price:20},{id:'doll',s:3,name:'Rag doll',icon:'🪆',price:18}];
const PARTS={base:[['wheels','🛞','Wheels'],['legs','🦵','Wobbly legs'],['rocker','🌙','Rocker']],body:[['bear','🐻','Bear'],['robot','🤖','Robot'],['bird','🐦','Bird']],top:[['hat','🎩','Top hat'],['propeller','🌀','Propeller'],['bell','🔔','Bell']]};
const COMBOS={'wheels|robot|propeller':'Zippy the Robo-Copter','legs|bear|hat':'Sir Waddles','rocker|bird|bell':'Chime-Chick','wheels|bear|bell':'Ding-Dong Bear','legs|robot|hat':'Mr. Clank',
 'rocker|bear|propeller':'Dreamy Drifter','wheels|bird|hat':'Captain Peep','legs|bird|propeller':'Whirligig'};
function cleanSchool(raw){const r=obj(raw)?raw:{};return {helpDay:num(r.helpDay,0,99999),eveDay:num(r.eveDay,0,99999),history:num(r.history,0,99),last:num(r.last,0,99999),days:num(r.days,0,99999)}}
function cleanToys(raw){const r=obj(raw)?raw:{},ids=new Set(TOYS.map(t=>t.id));return {owned:Array.isArray(r.owned)?[...new Set(r.owned.filter(x=>ids.has(x)))]:[],gifts:num(r.gifts,0,99999),tinkerDay:num(r.tinkerDay,0,99999),named:Array.isArray(r.named)?r.named.filter(k=>COMBOS[k]).slice(0,8):[],made:num(r.made,0,9999)}}
function setup(api){
 const SH=root.HearthShops.ART,day=()=>api.getState().day,season=()=>api.getState().season%4,minute=()=>api.getState().minute%1440;
 const SC=()=>{const s=api.getState();if(!s.school||!Number.isFinite(s.school.days))s.school=cleanSchool(s.school);return s.school};
 const TY=()=>{const s=api.getState();if(!s.toys||!Array.isArray(s.toys.owned))s.toys=cleanToys(s.toys);return s.toys};
 const weekday=()=>day()%7<5,schoolOpen=()=>minute()>=420&&minute()<1260;
 const has=sc=>sc==='shop-school'||sc==='shop-toys',kind=sc=>sc.slice(5);
 const S=sc=>kind(sc)==='school'?{name:'Maplewood Schoolhouse',title:'✦ MAPLEWOOD SCHOOLHOUSE ✦',prompt:'TAP THE BLACKBOARD TO HELP IN CLASS · THE DESK FOR EVENING CLASSES',W:SH.WW,H:SH.WH,spawn:{x:480,y:820}}
  :{name:'The Toy Tinker',title:'✦ THE TOY TINKER ✦',prompt:'TOYS ON THE COUNTER · THE BENCH TO TINKER',W:SH.WW,H:SH.WH,spawn:{x:480,y:820}};
 const walkable=(sc,x,y)=>kind(sc)==='school'?!(x<90||x>SH.WW-90||y<520||y>850||(y>560&&y<720&&((x>150&&x<330)||(x>630&&x<810))))
  :SH.walkable(x,y,(x,y)=>Math.abs(x-200)<110&&y>540&&y<610);
 const bounds=()=>({minx:90,maxx:SH.WW-90,miny:500,maxy:850});
 function hit(sc,x,y){if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};if(Math.abs(x-660)<60&&y>140&&y<260)return {kind:'plaque',ax:640,ay:540};
  if(kind(sc)==='school'){if(x>250&&x<710&&y>60&&y<330)return {kind:'board',ax:480,ay:540};if(Math.abs(x-820)<100&&y>380&&y<560)return {kind:'desk',ax:800,ay:580};if(y>540&&y<760)return {kind:'kids',ax:480,ay:760};return null}
  if(Math.abs(x-480)<180&&y>300&&y<560)return {kind:'counter',ax:480,ay:560};if(Math.abs(x-200)<130&&y>440&&y<620)return {kind:'bench',ax:210,ay:640};if(x>720&&y>60&&y<320)return {kind:'shelf',ax:790,ay:560};return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(sc){if(kind(sc)==='school')api.notify(weekday()&&schoolOpen()?'🔔 Mr. Alder nods to you over a stack of slates. Lessons are on.':'🏫 The schoolhouse is quiet today. Mr. Alder is marking papers.');else if(!TY().owned.length)api.notify('🧸 Tobias winds up a tin frog and sets it hopping across the counter. “Welcome!”')}
 function act(sc,s){const k=kind(sc);if(s.kind==='exit')return api.leave();if(s.kind==='plaque')return api.plaque(k);
  if(k==='school'){if(s.kind==='board'||s.kind==='kids')return help();if(s.kind==='desk')return evening()}
  if(s.kind==='counter')return counter();if(s.kind==='bench')return bench();if(s.kind==='shelf')return collection()}
 // ---------------------------------------------------------------- school
 const pupils=()=>api.kids().filter(k=>k.stage===1||k.stage===2);
 function schoolDay(){const sc=SC();if(sc.last===day()||!api.isOpen('school'))return;sc.last=day();if(!weekday())return;const list=pupils();if(!list.length)return;sc.days++;
  for(const k of list){const t=LESSONS[(day()+k.name.length)%4][3];api.growTrait(k.id,t,1)}api.save()}
 function help(){const sc=SC(),list=pupils();
  if(!weekday()||!schoolOpen())return api.notify('🏫 No lessons right now. School runs weekdays, 7am to 9pm.');
  if(sc.helpDay===day())return api.notify('📚 You’ve helped in class today. Mr. Alder says thank you!');
  api.showModal('sc-help',`<div class="hh-panel"><header><span class="hh-ico">🏫</span><div><h2>Help in class</h2><p>${list.length?`${list.map(k=>esc(k.name)).join(' and ')} ${list.length>1?'wave':'waves'} from the front row.`:'Mr. Alder would love an extra pair of hands.'}</p></div></header>
   <div class="hh-list">${LESSONS.map(([k,e,n,t])=>`<div class="hh-row"><span class="hh-emo">${e}</span><div><b>${n}</b><small>Helps children grow ${t}</small></div><button data-act="sc-lesson" data-id="${k}">Help</button></div>`).join('')}</div></div>`)}
 function lesson(k){const l=LESSONS.find(x=>x[0]===k),sc=SC();if(!l||sc.helpDay===day())return;sc.helpDay=day();for(const kid of pupils()){api.growTrait(kid.id,l[3],2);api.bond(kid.id,3)}api.changeNeed('fun',8);api.changeNeed('social',6);api.save();api.closeModal();
  api.notify(`${l[1]} ${pupils().length?'The children loved it. ':''}Mr. Alder says you’re a natural.`)}
 function evening(){const sc=SC();if(minute()<1080||minute()>=1260)return api.notify('🌙 Evening classes are from 6 to 9pm.');if(sc.eveDay===day())return api.notify('🌙 One evening class a day. See you tomorrow!');
  api.showModal('sc-eve',`<div class="hh-panel"><header><span class="hh-ico">🌙</span><div><h2>Evening classes</h2><p>Mr. Alder teaches grown-ups after the children go home.</p></div></header>
   <div class="hh-list">${EVENING.map(([k,e,n])=>`<div class="hh-row"><span class="hh-emo">${e}</span><div><b>${n}</b></div><button data-act="sc-eve" data-id="${k}">Join</button></div>`).join('')}</div></div>`)}
 function eveClass(k){const sc=SC();if(sc.eveDay===day())return;sc.eveDay=day();api.closeModal();
  if(k==='cooking'){api.changeNeed('hunger',20);api.notify('🍲 You learn a proper stock. Dinner tonight is the best yet.')}
  else if(k==='gardening'){api.growExtra?.();api.notify('🌱 Mr. Alder shares his compost secret. Your crops will grow extra tomorrow.')}
  else if(k==='music'){api.changeNeed('fun',18);api.notify('🎻 Everyone plays the village song together, slightly out of tune.')}
  else{const i=sc.history%HISTORY.length;sc.history++;api.notify('📜 '+HISTORY[i])}api.save()}
 // ---------------------------------------------------------------- toys
 function counter(){const t=TY(),coins=Math.floor(api.getState().coins),now=TOYS.filter(x=>x.s===season());
  api.showModal('ty-counter',`<div class="hh-panel"><header><span class="hh-ico">🧸</span><div><h2>This season’s toys</h2><p>Tobias: “Each one made by hand. Every season, new ones!” You have 🪙 ${coins}.</p></div></header>
   <div class="hh-list">${now.map(x=>`<div class="hh-row"><span class="hh-emo">${x.icon}</span><div><b>${esc(x.name)}</b><small>${t.owned.includes(x.id)?'✓ In your collection':'New'}</small></div><button data-act="ty-buy" data-id="${x.id}" ${coins<x.price?'disabled':''}>🪙 ${x.price}</button></div>`).join('')}</div>
   <p class="hh-note">🎁 A bought toy can go straight to someone you love. Collection: ${t.owned.length}/${TOYS.length}.</p></div>`)}
 function buy(id){const x=TOYS.find(t=>t.id===id),t=TY();if(!x||x.s!==season())return;if(api.getState().coins<x.price)return api.notify('Not quite enough coins.');api.coins(-x.price);const first=!t.owned.includes(id);if(first)t.owned.push(id);api.save();api.updateUI();
  const kids=api.kids().filter(k=>k.stage<3);
  api.showModal('ty-give',`<div class="hh-panel"><header><span class="hh-ico">${x.icon}</span><div><h2>${esc(x.name)}</h2><p>${first?'A new toy for your collection! ':''}Who is it for?</p></div></header>
   <div class="hh-seg hh-wrap">${kids.map(k=>`<button class="on" data-act="ty-give" data-id="k:${k.id}">${esc(k.name)}</button>`).join('')}${api.friends().map(n=>`<button data-act="ty-give" data-id="n:${n.id}">${esc(n.name)}</button>`).join('')}<button data-act="ch-close">Keep it on the shelf</button></div></div>`)}
 function give(arg){const [type,id]=String(arg).split(':'),t=TY();t.gifts++;api.closeModal();api.save();
  if(type==='k'){api.bond(id,8);api.notify(`🎁 ${api.kids().find(k=>k.id===id)?.name||'They'} won’t put it down all day (bond +8).`)}else{api.relationUp(id,6);api.notify(`🎁 ${api.npcName(id)} laughs and plays with it right there (+6♥).`)}}
 function collection(){const t=TY();api.showModal('ty-shelf',`<div class="hh-panel"><header><span class="hh-ico">🧸</span><div><h2>Your toy shelf</h2><p>${t.owned.length}/${TOYS.length} toys · ${t.made} wind-ups made · ${t.gifts} given</p></div></header>
   <div class="hh-chips">${TOYS.map(x=>`<span class="${t.owned.includes(x.id)?'got':''}" title="${esc(x.name)}">${t.owned.includes(x.id)?x.icon:'▫️'}</span>`).join('')}</div>
   <p class="hh-section">Named wind-ups · ${t.named.length}/8</p><div class="hh-list">${Object.entries(COMBOS).map(([k,n])=>`<div class="hh-row${t.named.includes(k)?'':' dim'}"><span class="hh-emo">${t.named.includes(k)?'⚙️':'❔'}</span><div><b>${t.named.includes(k)?esc(n):'Not yet built'}</b></div></div>`).join('')}</div></div>`)}
 let pick={};
 function bench(){const t=TY();if(t.tinkerDay===day())return api.notify('⚙️ The bench is covered in today’s springs. Tinker again tomorrow!');
  api.showModal('ty-bench',`<div class="hh-panel"><header><span class="hh-ico">⚙️</span><div><h2>The tinkering bench</h2><p>Pick a base, a body and something on top.</p></div></header>
   ${Object.entries(PARTS).map(([slot,list])=>`<p class="hh-section">${slot==='top'?'On top':slot[0].toUpperCase()+slot.slice(1)}</p><div class="hh-seg hh-wrap">${list.map(([k,e,n])=>`<button class="${pick[slot]===k?'on':''}" data-act="ty-part" data-id="${slot}:${k}">${e} ${n}</button>`).join('')}</div>`).join('')}
   <button class="hh-primary" data-act="ty-wind" ${pick.base&&pick.body&&pick.top?'':'disabled'}>🔑 Wind it up!</button></div>`)}
 function wind(){const t=TY();if(t.tinkerDay===day()||!(pick.base&&pick.body&&pick.top))return;const key=[pick.base,pick.body,pick.top].join('|'),name=COMBOS[key];t.tinkerDay=day();t.made++;const first=name&&!t.named.includes(key);if(first)t.named.push(key);
  api.changeNeed('fun',12);if(first&&t.named.length===8){api.coins(100)}api.save();pick={};api.closeModal();
  api.notify(name?`⚙️ It whirs to life… it’s ${name}!${first?' A new named wind-up!':''}${t.named.length===8&&first?' Every one found! Tobias gives you his golden key (+100 coins).':''}`:'⚙️ It wobbles across the bench and falls over, then gets up again. Tobias applauds.')}
 // ---------------------------------------------------------------- drawing
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P,R=SH.R;
  if(kind(sc)==='school'){SH.room(g,P,'#e9efe0','#dfe8d2',P.w2,P.w3);R(g,P.out,250,60,460,230);R(g,'#2f4a3a',258,68,444,214);R(g,P.w1,250,282,460,12);
   const lines=['Today: '+LESSONS[day()%4][2],'2 + 2 = 4','The Willowrun flows north'];g.fillStyle='#e3e1e8';g.font='18px sans-serif';lines.forEach((l,i)=>g.fillText(l,280,110+i*46));SH.plaque(g,P,780,220);
   R(g,P.out,120,90,90,90);R(g,'#7dc0bc',126,96,78,78);R(g,'#7db862',140,110,40,30);R(g,P.w1,162,180,6,30)}
  else{SH.room(g,P,'#fbe7d9','#f7dcc9',P.w2,P.w3);SH.plaque(g,P,660,220);for(let r=0;r<3;r++){R(g,P.w1,740,90+r*80,180,8);for(let k=0;k<4;k++){const t=TOYS[(r*4+k)%16];g.font='26px sans-serif';g.fillText(t.icon,748+k*44,84+r*80)}}
   const t=(tick*.25)%1;R(g,P.s1,100,700,300,6);g.font='28px sans-serif';g.fillText('🚂',100+t*260,700)}
  return true}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P,R=SH.R,k=kind(sc),items=[];
  if(k==='school'){const teacher={name:'Mr. Alder',skin:'#e8b48f',hair:'#c0beca',outfit:'#7a9a4f',kind:'sweater',style:0};items.push({y:520,d:()=>{if(schoolOpen())HP.drawCharacter(g,teacher,480,510,'front',false,'happy',tick)}});
   for(const [dx,dy] of [[200,600],[280,600],[680,600],[760,600],[200,690],[280,690],[680,690],[760,690]])items.push({y:dy+20,d:()=>{R(g,P.out,dx-34,dy,68,30);R(g,P.w2,dx-31,dy+3,62,12);R(g,P.w1,dx-28,dy+15,6,18);R(g,P.w1,dx+22,dy+15,6,18);R(g,'#fbf2df',dx-14,dy-2,24,8)}});
   if(weekday()&&schoolOpen())pupils().forEach((kid,i)=>items.push({y:610+i,d:()=>api.drawKid(g,kid.id,[200,280,680,760][i%4],606,tick)}));
   items.push({y:560,d:()=>{R(g,P.out,760,480,130,60);R(g,P.w2,764,484,122,22);R(g,P.w1,770,506,10,40);R(g,P.w1,870,506,10,40);R(g,'#fbf2df',790,470,40,14)}})}
  else{items.push({y:520,d:()=>{if(SH.isOpen(api))HP.drawCharacter(g,{name:'Tobias',skin:'#8e5943',hair:'#453536',outfit:'#e8bc65',kind:'overalls',style:2},480,470,'front',false,'happy',tick);SH.counter(g,P,P.w2,P.w1,P.w3);g.font='22px sans-serif';g.fillText('🧸',360,480);g.fillText('🪀',420,480);g.fillText('🪁',560,480)}},
   {y:610,d:()=>{R(g,P.out,96,540,210,60);R(g,P.w2,102,546,198,26);R(g,P.w1,112,572,10,34);R(g,P.w1,282,572,10,34);g.font='20px sans-serif';g.fillText('⚙️',140,560);g.fillText('🔩',190,562);g.fillText('🔧',240,560)}})}
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,k==='school'?schoolOpen():SH.isOpen(api),k==='school'?'CLOSED · OPENS AT 7':undefined)}
 const lamps=()=>[];
 function handle(action,id){if(action==='sc-lesson')return lesson(id);if(action==='sc-eve')return eveClass(id);if(action==='ty-buy')return buy(id);if(action==='ty-give')return give(id);
  if(action==='ty-part'){const [s,k]=String(id).split(':');if(PARTS[s]?.some(p=>p[0]===k))pick[s]=k;return bench()}if(action==='ty-wind')return wind()}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,exitTown:true,isOpen:sc=>sc==='shop-toys'?SH.isOpen(api):schoolOpen(),schoolDay,school:SC,toys:TY}
}
root.HearthSchoolToys={setup,cleanSchool,cleanToys,TOYS,COMBOS,LESSONS};
})(typeof window!=='undefined'?window:globalThis);
