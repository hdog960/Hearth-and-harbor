/* Hearth & Harbor v5.0 — The Storybook Library, a room you can walk into.
 * Tall shelves along the back wall, a reading nook by the lamp and Jun at the front desk (9am–6pm).
 * Borrow a book from a shelf, settle into the armchair to read it, and some books lend you a little
 * something for the day. Everything you read goes on your library card. Saved as state.library.
 * A "place" like the Cloverbank Wilds: game.js routes walking, taps and drawing here while scene==='library'. */
(function(root){
'use strict';
const A=3,WW=1000,WH=1100,snap=v=>Math.round(v/A)*A;
const BOOKS=[
 // stories
 {id:'lighthouse',shelf:'stories',title:'The Lighthouse Cat',by:'E. Bramble',perk:'',text:'Every night the cat climbed the hundred steps and sat beside the lamp, as if she too were keeping the boats safe. The keeper never told her she wasn’t needed. She always was.'},
 {id:'paperboat',shelf:'stories',title:'The Paper-Boat Tale',by:'Jun’s favourite',perk:'',text:'Mira folded a boat from her grandmother’s letter and set it on the river. It floated past the mill, past the bridge, past every place her grandmother had ever loved, and Mira felt she’d walked them all with her.'},
 {id:'moonbakery',shelf:'stories',title:'The Moon Bakery',by:'Oliver’s copy',perk:'',text:'The moon opened a bakery that sold only one thing: a slice of quiet. Customers came from every star, and none of them ever complained about the queue.'},
 {id:'lostmitten',shelf:'stories',title:'The Lost Mitten',by:'A winter tale',perk:'',text:'A fox found a red mitten in the snow and wore it as a hat all winter. In spring she left it on a fence post, neatly folded, in case anyone came looking.'},
 // nature
 {id:'smallwings',shelf:'nature',title:'Field Guide to Small Wings',by:'Maplewood Naturalists',perk:'bugs',text:'Approach a resting butterfly from behind and below. Move as the grass moves. A ladybird will always climb before it flies: be ready at the top of the stem.'},
 {id:'seeds',shelf:'nature',title:'Seeds & Seasons',by:'Mabel’s notes inside',perk:'grow',text:'Water at dawn, talk to your carrots at dusk. Nobody can prove the talking helps, but nobody has ever proved it doesn’t.'},
 {id:'willowrun',shelf:'nature',title:'Along the Willowrun',by:'Finn’s grandfather',perk:'',text:'The river is never in a hurry, and it always arrives. Find the slow bends; that is where the big fish think.'},
 // kitchen
 {id:'honeybun',shelf:'kitchen',title:'Honeybun Bakes',by:'Oliver',perk:'cook',text:'Bread is mostly patience. The rest is flour, warm water and a kitchen that smells so good the neighbours find reasons to knock.'},
 {id:'pantry',shelf:'kitchen',title:'A Year of Jams',by:'Rosie',perk:'',text:'Strawberry in June, blackberry in August, quince when the frost first bites. A jar on the shelf is a season you can open in the middle of winter.'},
 // village
 {id:'almanac',shelf:'village',title:'The Neighbourly Almanac',by:'Town Hall',perk:'kind',text:'Ask one more question than you need to. Remember the answer. Next time, ask about it. That is the whole of friendship, give or take a pie.'},
 {id:'longago',shelf:'village',title:'Maplewood Long Ago',by:'Town records',perk:'',text:'The first house in Maplewood was a fisher’s hut by the lake. The second was a bakery, because the fisher was hungry. The village has kept that order of things ever since.'},
 {id:'harbor',shelf:'village',title:'Harbor Lights',by:'Collected poems',perk:'',text:'Lanterns on the water, / one for every wish: / some for coming home again, / and one for a bigger fish.'}
];
const SHELVES=[{id:'stories',name:'Stories',x:200,icon:'📕'},{id:'nature',name:'Nature',x:400,icon:'🌿'},{id:'kitchen',name:'Kitchen',x:600,icon:'🥧'},{id:'village',name:'Village',x:800,icon:'🏘️'}];
const PERKS={bugs:'Bugs in Clover Meadow are easier to catch today.',grow:'Watered crops grow an extra night tonight.',cook:'You feel inspired in the kitchen: +10 Food now.',kind:'Your first chat with each neighbour today means a little more (+5 ♥).'};
const SPOTS=[...SHELVES.map(s=>({id:'shelf-'+s.id,kind:'shelf',shelf:s.id,x:s.x,y:300,ax:s.x,ay:390})),
 {id:'nook',kind:'nook',x:250,y:720,ax:340,ay:770},{id:'desk',kind:'desk',x:740,y:690,ax:740,ay:780},{id:'exit',kind:'exit',x:500,y:1060,ax:500,ay:1000}];
function clean(raw){const r=raw&&typeof raw==='object'?raw:{},n=(v,m=9999)=>Number.isFinite(+v)?Math.max(0,Math.min(m,Math.floor(+v))):0,ids=new Set(BOOKS.map(b=>b.id));
 return {read:Array.isArray(r.read)?[...new Set(r.read.filter(x=>ids.has(x)))]:[],borrowed:ids.has(r.borrowed)?r.borrowed:'',perk:PERKS[r.perk]?r.perk:'',perkDay:n(r.perkDay,99999),readsDay:n(r.readsDay,99999),reads:n(r.reads,9),total:n(r.total)}}
function setup(api){
 const L=()=>{const s=api.getState();if(!s.library)s.library=clean(s.library);if(s.library.readsDay!==s.day){s.library.readsDay=s.day;s.library.reads=0}return s.library};
 const has=sc=>sc==='library';
 const S=()=>({name:'Storybook Library',title:'✦ THE STORYBOOK LIBRARY ✦',prompt:'TAP A SHELF TO BORROW A BOOK · READ IT IN THE ARMCHAIR',W:WW,H:WH,spawn:{x:500,y:980}});
 const bounds=()=>({minx:110,maxx:890,miny:360,maxy:1010});
 const juneHere=()=>{const m=api.getState().minute%1440;return m>=540&&m<1080};
 function walkable(sc,x,y){if(x<110||x>890||y<360||y>1010)return false;
  if(Math.abs(x-282)<105&&y>660&&y<745)return false;          // the armchair and side table
  if(Math.abs(x-740)<110&&y>625&&y<715)return false;         // Jun's desk
  if(Math.abs(x-860)<30&&y>840&&y<940)return false;          // the potted plant
  return true}
 function hit(sc,x,y){for(const s of SPOTS){if(s.kind==='shelf'&&Math.abs(x-s.x)<92&&y>80&&y<320)return s;if(s.kind==='nook'&&Math.abs(x-s.x)<110&&y>600&&y<760)return s;
  if(s.kind==='desk'&&Math.abs(x-s.x)<130&&y>560&&y<720)return s;if(s.kind==='exit'&&Math.abs(x-500)<70&&y>1010)return s}return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(){const l=L();if(!l.total&&!l.read.length)api.notify('📚 The Storybook Library. Pick a shelf, borrow a book, and curl up in the armchair to read.')}
 const book=id=>BOOKS.find(b=>b.id===id);
 // ---------------- the shelves, the armchair, the desk
 function shelf(id){const l=L(),sh=SHELVES.find(s=>s.id===id),list=BOOKS.filter(b=>b.shelf===id);
  api.showModal('lib-shelf',`<div class="hh-panel"><header><span class="hh-ico">${sh.icon}</span><div><h2>${sh.name} shelf</h2><p>${l.borrowed?`You’re holding <b>${book(l.borrowed).title}</b>. Borrowing another puts it back.`:'Borrow one book at a time.'}</p></div></header>
   <div class="hh-list">${list.map(b=>`<div class="hh-row"><div><b>${b.title}</b><small>${b.by}${b.perk?' · ✨ '+({bugs:'helps catch bugs',grow:'helps the garden',cook:'kitchen inspiration',kind:'helps friendships'})[b.perk]:''}${l.read.includes(b.id)?' · ✓ read':''}</small></div>
    ${l.borrowed===b.id?'<span class="hh-tag">Borrowed</span>':`<button data-act="lib-borrow" data-id="${b.id}">Borrow</button>`}</div>`).join('')}</div></div>`)}
 function borrow(id){const l=L(),b=book(id);if(!b)return;l.borrowed=id;api.closeModal();api.save();api.notify(`📖 You borrow “${b.title}”. Sit in the armchair by the lamp to read it.`)}
 function nook(){const l=L();if(!l.borrowed)return api.notify('🛋️ A cosy armchair. Borrow a book from the shelves first.');
  if(l.reads>=2)return api.notify('😌 You’ve read plenty today. The armchair will be here tomorrow.');
  const b=book(l.borrowed);api.showModal('lib-read',`<div class="hh-panel hh-book"><p class="hh-kicker">${b.by}</p><h2>${b.title}</h2><blockquote>${b.text}</blockquote>
   ${b.perk?`<p class="hh-note">✨ ${PERKS[b.perk]}</p>`:''}<button class="hh-primary" data-act="lib-finish">Close the book</button></div>`)}
 function finish(){const l=L(),s=api.getState(),b=book(l.borrowed);if(!b)return api.closeModal();
  const first=!l.read.includes(b.id);if(first)l.read.push(b.id);l.reads++;l.total++;l.borrowed='';
  api.changeNeed('fun',first?18:10);api.changeNeed('energy',5);
  if(b.perk){l.perk=b.perk;l.perkDay=s.day;if(b.perk==='cook')api.changeNeed('hunger',10)}
  if(first&&l.read.length===BOOKS.length){api.coins(60);api.notify('🏅 You’ve read every book in the library! Jun gives you a gold bookmark (+60 coins).')}
  else api.notify(`📚 ${first?'A new book for your library card!':'A lovely reread.'} (${l.read.length}/${BOOKS.length} read)`);
  api.closeModal();api.save()}
 function desk(){const l=L(),s=api.getState(),perk=l.perk&&l.perkDay===s.day?PERKS[l.perk]:'';
  api.showModal('lib-desk',`<div class="hh-panel"><header><span class="hh-ico">🪪</span><div><h2>Your library card</h2><p>${juneHere()?'Jun looks up from a stack of returns and smiles.':'Jun has gone home. The honour shelf is always open.'}</p></div></header>
   <div class="hh-stats"><div><b>${l.read.length}/${BOOKS.length}</b><small>books read</small></div><div><b>${l.borrowed?'1':'0'}</b><small>borrowed</small></div><div><b>${l.total}</b><small>times read</small></div></div>
   ${perk?`<p class="hh-note">✨ Today: ${perk}</p>`:''}
   <div class="hh-chips">${BOOKS.map(b=>`<span class="${l.read.includes(b.id)?'got':''}" title="${b.title}">${l.read.includes(b.id)?'📗':'▫️'}</span>`).join('')}</div>
   ${juneHere()?'<button class="hh-primary" data-act="lib-jun">💬 Chat with Jun</button>':''}</div>`)}
 function act(sc,s){if(s.kind==='shelf')return shelf(s.shelf);if(s.kind==='nook')return nook();if(s.kind==='desk')return desk();if(s.kind==='exit')return api.leave()}
 function handle(action,id){if(action==='lib-borrow')return borrow(id);if(action==='lib-finish')return finish();if(action==='lib-jun'){api.closeModal();return api.talk('jun')}}
 const perkToday=p=>{const l=L();return l.perk===p&&l.perkDay===api.getState().day};
 // ---------------- drawing (world units, pixel canvas)
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P;
  g.fillStyle=P.out;g.fillRect(-300,-300,WW+600,WH+600);
  // back wall: wallpaper stripes, a wainscot and two tall windows letting in the day
  g.fillStyle=P.c2;g.fillRect(60,0,WW-120,330);for(let x=60;x<WW-60;x+=24){g.fillStyle=(x/24|0)%2?P.c2:P.c3;g.fillRect(x,0,12,330)}
  g.fillStyle=P.w1;g.fillRect(60,300,WW-120,36);g.fillStyle=P.w3;g.fillRect(60,300,WW-120,6);
  // floorboards
  for(let y=336;y<WH-30;y+=24){g.fillStyle=(y/24|0)%2?P.w2:P.w3;g.fillRect(60,y,WW-120,24);g.fillStyle=P.w1;for(let x=60+((y/24|0)%3)*60;x<WW-60;x+=180)g.fillRect(x,y,3,24)}
  // side walls and the doorway
  g.fillStyle=P.w0;g.fillRect(36,0,27,WH);g.fillRect(WW-63,0,27,WH);g.fillStyle=P.w0;g.fillRect(36,WH-36,WW-72,36);
  g.fillStyle=P.w2;g.fillRect(440,WH-42,120,42);g.fillStyle=P.gold;g.fillRect(452,WH-30,96,6);
  // rugs: a patterned carpet in the middle (with fringe), a braided round rug in the nook
  rug(g,P,372,552,88,80);braided(g,P,255,801,35,15);
  // sunlight from the windows across the floor (daytime)
  const m=api.getState().minute%1440;if(m>420&&m<1140){g.globalAlpha=.16;g.fillStyle=P.fw;g.beginPath();g.moveTo(330,336);g.lineTo(420,336);g.lineTo(520,700);g.lineTo(380,700);g.fill();g.globalAlpha=1}
  return true}
 // ---- v5.0 polish: furniture drawn on the 3-unit art grid
 const U=3;
 function R(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w*U,h*U)}
 function rug(g,P,x,y,w,h){ // w,h in art px
  for(let i=0;i<w;i+=2){R(g,P.c2,x+i*U,y-2*U,1,2);R(g,P.c2,x+i*U,y+h*U,1,2)} // fringe
  R(g,P.out,x,y,w,h);R(g,P.r1,x+U,y+U,w-2,h-2);R(g,P.r0,x+3*U,y+3*U,w-6,h-6);
  for(let i=4;i<w-4;i++){const c=((i>>1)%2)?P.gold:P.r2;R(g,c,x+i*U,y+4*U,1,1);R(g,c,x+i*U,y+(h-5)*U,1,1)}
  for(let j=4;j<h-4;j++){const c=((j>>1)%2)?P.gold:P.r2;R(g,c,x+4*U,y+j*U,1,1);R(g,c,x+(w-5)*U,y+j*U,1,1)}
  R(g,P.r1,x+6*U,y+6*U,w-12,h-12);
  const cx=w/2,cy=h/2;
  for(let j=6;j<h-6;j++)for(let i=6;i<w-6;i++){const d=Math.abs(i+.5-cx)/(w/2-8)+Math.abs(j+.5-cy)/(h/2-8);
   const c=d<.18?P.gold:d<.3?P.t1:d<.42?P.t2:d<.5?P.c2:d<.58?P.r2:(d>.98&&d<1.1)?P.r2:null;if(c)R(g,c,x+i*U,y+j*U,1,1)}
  for(const [i,j] of [[10,10],[w-11,10],[10,h-11],[w-11,h-11]]){R(g,P.t2,x+(i-1)*U,y+j*U,3,1);R(g,P.t2,x+i*U,y+(j-1)*U,1,3);R(g,P.gold,x+i*U,y+j*U,1,1)}}
 function braided(g,P,cx,cy,rx,ry){const ring=[P.out,P.t1,P.c2,P.t2,P.b2,P.c2,P.t2,P.b2,P.c3];
  for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const e=Math.hypot(i/rx,j/ry);if(e>1)continue;const k=Math.min(ring.length-1,Math.floor((1-e)*ring.length*1.6));R(g,(k>0&&((i+j)&1)&&k<8)?ring[Math.max(1,k-1)]:ring[k],cx+i*U,cy+j*U,1,1)}}
 function armchair(g,P,x,y){ // 32 x 34 art px wingback with tufted back
  g.globalAlpha=.25;R(g,P.out,x+2*U,y+31*U,28,3);g.globalAlpha=1;
  R(g,P.out,x+4*U,y,24,20);R(g,P.r1,x+5*U,y+U,22,19);R(g,P.r2,x+6*U,y+U,20,2);
  for(const [i,j] of [[10,6],[16,6],[22,6],[13,11],[19,11]]){R(g,P.r0,x+i*U,y+(j+1)*U,1,1);R(g,P.r3,x+i*U,y+j*U,1,1)}
  R(g,P.out,x,y+5*U,7,17);R(g,P.r1,x+U,y+6*U,5,15);R(g,P.r2,x+U,y+6*U,2,15);   // left wing
  R(g,P.out,x+25*U,y+5*U,7,17);R(g,P.r0,x+26*U,y+6*U,5,15);R(g,P.r1,x+26*U,y+6*U,3,15); // right wing (shade side)
  R(g,P.out,x+6*U,y+17*U,20,7);R(g,P.r2,x+7*U,y+18*U,18,5);R(g,P.r3,x+7*U,y+18*U,18,1);R(g,P.r1,x+7*U,y+22*U,18,1); // seat cushion
  R(g,P.out,x,y+19*U,8,11);R(g,P.r1,x+U,y+20*U,6,9);R(g,P.r3,x+U,y+20*U,6,2);   // arms with rolled tops
  R(g,P.out,x+24*U,y+19*U,8,11);R(g,P.r1,x+25*U,y+20*U,6,9);R(g,P.r2,x+25*U,y+20*U,6,2);
  R(g,P.out,x+7*U,y+23*U,18,7);R(g,P.r1,x+8*U,y+24*U,16,5);R(g,P.r0,x+8*U,y+27*U,16,2); // skirt
  R(g,P.out,x+2*U,y+29*U,4,4);R(g,P.w1,x+3*U,y+29*U,2,3);R(g,P.out,x+26*U,y+29*U,4,4);R(g,P.w1,x+27*U,y+29*U,2,3)}
 function sideTable(g,P,x,y,book){
  R(g,P.out,x,y,16,4);R(g,P.w2,x+U,y+U,14,2);R(g,P.w3,x+U,y+U,14,1);R(g,P.out,x+6*U,y+4*U,4,11);R(g,P.w1,x+7*U,y+4*U,2,10);R(g,P.out,x+3*U,y+14*U,10,2);R(g,P.w0,x+4*U,y+14*U,8,1);
  R(g,P.out,x+2*U,y-4*U,9,4);R(g,P.t2,x+2*U,y-4*U,9,2);R(g,P.gold,x+2*U,y-2*U,9,1);R(g,P.c3,x+3*U,y-3*U,6,1); // a little stack of books
  R(g,P.out,x+11*U,y-3*U,4,3);R(g,P.c3,x+11*U,y-3*U,3,2);R(g,P.out,x+14*U,y-2*U,1,1); // teacup
  if(book){R(g,P.out,x+2*U,y-7*U,8,3);R(g,P.b2,x+3*U,y-7*U,6,2);R(g,P.fw||P.c3,x+4*U,y-7*U,4,1)}}
 function floorLamp(g,P,x,y,tick){const m=api.getState().minute%1440,night=m<420||m>1140;
  g.globalAlpha=(night?.28:.14)+.03*Math.sin(tick*2);const gr=g.createRadialGradient?g.createRadialGradient(x,y-130,6,x,y-130,110):null;g.fillStyle=gr?(gr.addColorStop(0,P.fy||P.gold),gr.addColorStop(1,'rgba(0,0,0,0)'),gr):(P.fy||P.gold);g.fillRect(x-110,y-240,220,220);g.globalAlpha=1;
  R(g,P.out,x-4*U,y-2*U,9,2);R(g,P.w0,x-3*U,y-2*U,7,1);R(g,P.out,x-U,y-46*U,3,44);R(g,P.gold,x,y-46*U,1,44);
  R(g,P.out,x-7*U,y-54*U,15,9);R(g,P.c2,x-6*U,y-53*U,13,7);R(g,P.c3,x-5*U,y-53*U,4,7);R(g,P.gold,x-6*U,y-47*U,13,1);R(g,P.fy||P.gold,x-3*U,y-46*U,7,1)}
 function shelfArt(g,x,tick){const P=root.HearthPixel.P;g.fillStyle=P.out;g.fillRect(x-90,72,180,234);g.fillStyle=P.w0;g.fillRect(x-84,78,168,222);
  for(let r=0;r<4;r++){const y=96+r*51;g.fillStyle=P.w1;g.fillRect(x-78,y+36,156,6);
   for(let k=0;k<11;k++){const bx=x-75+k*14,h=24+((k*7+r*3+x)%4)*4,c=[P.r1,P.fb||P.a2,P.l2,P.gold,P.c3,P.r2,P.a3][(k+r+x/200|0)%7];g.fillStyle=P.out;g.fillRect(bx,y+36-h,13,h);g.fillStyle=c;g.fillRect(bx+1,y+37-h,10,h-1);g.fillStyle=P.fw;g.fillRect(bx+3,y+42-h,6,2)}}}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P;
  if(!front){
   for(const s of SHELVES){shelfArt(g,s.x,tick);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillStyle=P.c3;g.fillRect(s.x-42,48,84,21);g.fillStyle=P.out;g.fillText(s.name.toUpperCase(),s.x,63);g.textAlign='left'}
  }
  const items=[{y:720,draw:()=>{armchair(g,P,204,624);sideTable(g,P,324,666,L().borrowed);floorLamp(g,P,360,720,tick)}},
   {y:700,draw:()=>{// Jun's desk, with Jun behind it in opening hours
    if(juneHere()&&api.npc('jun'))HP.drawCharacter(g,api.npc('jun'),740,640,'front',false,'happy',tick);
    g.fillStyle=P.out;g.fillRect(624,624,234,90);g.fillStyle=P.w1;g.fillRect(630,630,222,30);g.fillStyle=P.w2;g.fillRect(630,660,222,48);g.fillStyle=P.w3;g.fillRect(630,630,222,6);
    g.fillStyle=P.c3;g.fillRect(654,606,42,24);g.fillStyle=P.r1;g.fillRect(660,612,30,6);g.fillStyle=P.gold;g.fillRect(792,612,24,18);g.fillStyle=P.out;g.fillRect(801,600,6,12)}},
   {y:930,draw:()=>{g.fillStyle=P.out;g.fillRect(840,900,42,36);g.fillStyle=P.r2;g.fillRect(843,903,36,30);for(let k=0;k<5;k++){g.fillStyle=k%2?P.l3:P.l2;g.fillRect(834+k*12,852+(k%2)*9,15,51-(k%2)*9)}}}];
  for(const it of items)if(front?it.y>py:it.y<=py)it.draw();
  if(front){g.fillStyle=P.c3;g.fillRect(452,1038,96,21);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText('↓ OUT',500,1053);g.textAlign='left'}}
 const lamps=()=>[{type:'lamp',x:360,y:625},{type:'lamp',x:200,y:120},{type:'lamp',x:800,y:120}];
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,clean,perkToday,state:L,BOOKS,exitTown:true};
}
root.HearthLibrary={setup,clean,BOOKS,PERKS};
})(typeof window!=='undefined'?window:globalThis);
