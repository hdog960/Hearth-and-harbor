/* Hearth & Harbor v4.4 — Pip, for real.
 * Time with Pip is something you play, not a menu of sentences:
 *   Hide and seek — in the real village. Pip hides by a tree, stall or bench; a warmer/colder chip
 *                   and the odd giggle guide you. Walk close or tap Pip to find them.
 *   Kite flying   — hold to lift, let go to drop; keep the kite in the drifting breeze.
 *   Fishing       — Pip walks with you to the pond; your next catch together counts double.
 * A 10-heart bond with milestones that change the world:
 *   ❤2 Pip can walk with you outdoors · ❤3 a little gift each morning · ❤5 offer Pip a home ·
 *   ❤7 Pip waters your garden each morning (once Pip lives with you) · ❤10 best friends.
 * Saved as state.pipPlay. Pip's older systems (growth, home routines) keep running underneath. */
(function(root){
'use strict';
const PIP={id:'pip',name:'Pip',skin:'#d69e7c',hair:'#58424c',outfit:'#eab16e',kind:'overalls',style:3};
const MILESTONES=[[20,'🚶','Pip can walk with you around Maplewood and the woods'],[30,'🎁','Pip leaves you a little gift each morning'],[50,'🏡','You can offer Pip a home in your cottage'],[70,'💧','Pip waters your garden every morning'],[100,'⭐','Best friends forever']];
const PLAYS={seek:{icon:'🔍',name:'Hide and seek',line:'Count to ten! No peeking!'},kite:{icon:'🪁',name:'Fly a kite',line:'The wind is perfect today!'},fish:{icon:'🎣',name:'Go fishing together',line:'I’ll be super quiet. Promise.'}};
const LINES=['Hi Poppy! Can we play?','I found a really round pebble today!','Mabel says the tulips like it when you sing to them.','Did you know frogs can sleep with their eyes open? Maybe.','I’m not tired. Not even a little.','Finn taught me a whistle. *fweeee*','Can we do something fun? Please please please?'];
const hash=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function clean(raw){const r=raw&&typeof raw==='object'?raw:{},n=(v,max=99999)=>Number.isFinite(+v)?clamp(Math.floor(+v),0,max):0;
 return {v:1,bond:n(r.bond,100),day:n(r.day),today:n(r.today,9),total:n(r.total),seek:n(r.seek),kite:n(r.kite),fish:n(r.fish),best:n(r.best,999),kiteBest:n(r.kiteBest,100),walk:r.walk===true,gift:n(r.gift),water:n(r.water),told:Array.isArray(r.told)?r.told.filter(x=>Number.isInteger(x)&&x>=0&&x<=100).slice(0,8):[]}}
function setup(api){
 const S=()=>{const s=api.getState();if(!s.pipPlay||s.pipPlay.v!==1)s.pipPlay=clean(s.pipPlay);const r=s.pipPlay;if(r.day!==s.day){r.day=s.day;r.today=0}return r};
 const hearts=()=>Math.floor(S().bond/10);
 const awake=()=>{const m=api.getState().minute%1440;return m>=420&&m<1230};
 const lives=()=>api.pipData()?.guardian==='player';
 const wish=()=>['seek','kite','fish'][Math.floor(hash(api.getState().day,21)*3)];
 let seek=null,buddy=false,comp=null,chip=null,lastLine=0;
 // ------------------------------------------------ bond
 function gain(kind,base){const r=S(),w=kind===wish()&&r.today===0?Math.round(base*.5):0,amt=Math.min(100-r.bond,base+w),before=hearts();
  r.bond+=amt;r.today++;r.total++;r[kind]++;api.save();
  const after=hearts();let msg='';if(after>before){const m=MILESTONES.find(([b])=>b===after*10&&!r.told.includes(b));msg=' ❤ '+after+(after===1?' heart!':' hearts!')+(m?' '+m[2]+'.':'');if(m)r.told.push(m[0])}
  if(w)msg=' Pip’s wish today! (+'+w+')'+msg;return msg}
 // ------------------------------------------------ the card
 function heartsRow(){const h=hearts();return '<span class="pp-hearts" aria-label="'+h+' of 10 hearts">'+'❤'.repeat(h)+'<span class="pp-empty">'+'♡'.repeat(10-h)+'</span></span>'}
 function card(){
  const r=S(),next=MILESTONES.find(([b])=>r.bond<b),tired=r.today>=3,line=awake()?LINES[(api.getState().day+r.total)%LINES.length]:'Zzz… (Pip is fast asleep. Come play tomorrow!)';
  const w=wish(),plays=Object.entries(PLAYS).map(([k,p])=>`<button class="pp-play${k===w&&r.today===0?' pp-wish':''}" data-act="pp-${k}" ${!awake()||tired?'disabled':''}><span>${p.icon}</span><b>${p.name}</b>${k===w&&r.today===0?'<small>Pip’s wish today</small>':''}</button>`).join('');
  const extras=[];
  if(r.bond>=20)extras.push(`<button data-act="pp-walk">${r.walk?'🚶 Walking together · tap to stop':'🚶 Walk together'}</button>`);
  if(r.bond>=50&&!lives())extras.push(`<button class="pp-home" data-act="pp-home">🏡 Offer Pip a home</button>`);
  api.showModal('pip-card',`<div class="pp"><div class="pp-top"><canvas id="ppFace" width="40" height="40"></canvas><div><h2>Pip</h2><p class="pp-line">“${line}”</p></div></div>
   <div class="pp-bond">${heartsRow()}<small>${next?'Next at ❤ '+next[0]/10+': '+next[2]:'Best friends forever ⭐'}</small></div>
   <div class="pp-plays">${plays}</div>
   ${tired&&awake()?'<p class="pp-note">Pip is happily worn out. Play again tomorrow!</p>':''}
   ${extras.length?'<div class="pp-extras">'+extras.join('')+'</div>':''}
   ${lives()?'<p class="pp-note">Pip lives with you in the cottage. 🏡</p>':''}</div>`);
  drawFace();
 }
 function drawFace(){const c=document.getElementById('ppFace'),HP=root.HearthPixel;if(!c||!HP?.ready)return;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const k=HP.charKey?HP.charKey(PIP,'front',0,'happy'):null;// draw via a scratch canvas through drawCharacter at small scale
  g.save();g.scale(1/3,1/3);g.translate(60,108);HP.drawCharacter(g,PIP,0,0,'front',false,'happy',0);g.restore();c.style.imageRendering='pixelated'}
 // ------------------------------------------------ hide and seek (in the village)
 function startSeek(){
  api.closeModal();if(api.scene()!=='town'){api.goScene('town')}
  const p=api.player(),spots=api.objects().filter(o=>['tree','shrub','stall','bench','flowerbed','board','lamp'].includes(o.type)).map(o=>({o,d:Math.hypot(o.x-p.x,o.y-p.y)})).filter(x=>x.d>380&&x.d<1150);
  if(!spots.length)return api.notify('Pip can’t find a good hiding spot here. Try again in a moment!');
  const pick=spots[Math.floor(hash(api.getState().day*7+S().total,5)*spots.length)].o;
  let pos={x:pick.x+(hash(pick.x)>.5?26:-26),y:pick.y-6};if(!api.isWalkable(pos.x,pos.y+12,'town',true)){const nw=api.nearestWalkable({x:pick.x,y:pick.y+30},'town',true);if(nw)pos=nw}
  seek={x:pos.x,y:pos.y,t:0,count:3,giggle:5,done:false};buddy=false;showChip();
  api.notify('🙈 Pip runs off to hide… count to ten!');
 }
 function showChip(){if(!chip){chip=document.createElement('div');chip.id='seekChip';chip.className='seek-chip';document.body.appendChild(chip)}chip.classList.remove('hidden');updateChip()}
 function hideChip(){if(chip)chip.classList.add('hidden')}
 function warmth(){const p=api.player(),d=Math.hypot(p.x-seek.x,p.y-seek.y);return d<170?['Right here! 🔥🔥','hot']:d<330?['Hot! 🔥','hot']:d<560?['Warm','warm']:d<850?['Cold','cold']:['Freezing ❄️','cold']}
 function updateChip(){if(!chip||!seek)return;if(seek.count>0){chip.textContent='🙈 Counting… '+Math.ceil(seek.count);chip.dataset.w='';return}
  const [t,cls]=warmth();chip.textContent='🔍 Find Pip! · '+t+' · '+Math.max(0,Math.ceil(75-seek.t))+'s';chip.dataset.w=cls}
 function found(late){const r=S(),secs=Math.round(seek.t);seek=null;hideChip();
  if(late){const msg=gain('seek',5);api.showResult('🙈','Pip wins!','“Hee hee! I was right by the '+'tree the whole time!” Pip races back to you.'+msg);return}
  const base=clamp(15-Math.floor(secs/8),7,15),best=!r.best||secs<r.best;if(best)r.best=secs;const msg=gain('seek',base);
  api.showResult('🔍','Found you!','“Aww, you found me in '+secs+' seconds!”'+(best&&r.seek>1?' A new record!':'')+msg)}
 // ------------------------------------------------ kite flying (a pixel mini-game)
 function startKite(){
  const r=S(),LW=360,LH=300,T=30;
  api.showModal('pip-kite',`<div class="wg"><div class="wg-head"><small>WITH PIP · BEST ${r.kiteBest}</small><h2>Fly a kite</h2><p>Hold to pull the kite up, let go to let it drift down. Keep it inside the glowing breeze, and catch the sparkles.</p></div>
   <canvas id="wgCanvas" class="wg-canvas" width="${LW}" height="${LH}"></canvas><div class="wg-bar"><span id="wgInfo"></span><button type="button" data-wg="quit">Leave</button></div></div>`);
  const cv=document.getElementById('wgCanvas');root.HearthPixelCanvas?.make(cv,LW,LH);const g=cv.getContext('2d');
  let t=0,ky=150,vy=0,kx=200,hold=false,score=0,over=false,done=false,sparks=[],nextSpark=1,tangle=0,raf=0;
  const fin=ok=>{if(done)return;done=true;cancelAnimationFrame(raf);if(!ok){api.closeModal();return}
   const pts=Math.round(score);if(pts>r.kiteBest)r.kiteBest=pts;const msg=gain('kite',clamp(Math.round(5+pts/9),5,15));
   setTimeout(()=>api.showResult('🪁',pts>=70?'What a flight!':pts>=40?'Up, up and away!':'A wobbly but happy flight','“'+(pts>=70?'It touched the clouds! Did you see?!':'Again! Again! …Tomorrow?')+'” Score '+pts+'.'+msg),1300)};
  document.querySelector('[data-wg="quit"]').onclick=e=>{e.stopPropagation();fin(false)};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();hold=true});['pointerup','pointercancel','pointerleave'].forEach(ev=>cv.addEventListener(ev,()=>hold=false));
  let last=performance.now();
  const step=now=>{if(done)return;if(!cv.isConnected){fin(false);return}const dt=Math.min(.05,(now-last)/1000);last=now;
   if(!over){t+=dt;const band=110+Math.sin(t*.55)*55+Math.sin(t*1.3)*15,gust=Math.sin(t*.9)*40+Math.sin(t*2.3)*20;
    vy+=(hold?-150:95)*dt;vy*=.96;ky=clamp(ky+vy*dt,40,240);kx=200+gust*.8;
    if(tangle>0)tangle-=dt;else if(ky>228){tangle=1.2;score=Math.max(0,score-6)}
    const inBand=Math.abs(ky-band)<26;if(inBand&&tangle<=0)score=Math.min(100,score+dt*3.4);
    nextSpark-=dt;if(nextSpark<=0){sparks.push({x:380,y:band+(hash(t)-.5)*40});nextSpark=1.4+hash(t,2)}
    for(const s of sparks){s.x-=70*dt;if(Math.hypot(s.x-kx,s.y-ky)<20&&!s.got){s.got=true;score=Math.min(100,score+6)}}
    sparks=sparks.filter(s=>s.x>-20&&!s.got);
    if(t>=T){over=true;setTimeout(()=>{fin(true)},400)}
    document.getElementById('wgInfo').textContent='Breeze '+Math.round(score)+' · '+Math.max(0,Math.ceil(T-t))+'s';
    // draw
    g.fillStyle='#8cc7e3';g.fillRect(0,0,LW,LH);g.fillStyle='#b5def0';g.fillRect(0,0,LW,60);
    for(let i=0;i<4;i++){const cx=(i*130-t*12)%480-60;g.fillStyle='#f7f1e6';g.fillRect(cx,30+i*18,60,12);g.fillRect(cx+12,24+i*18,36,6)}
    g.fillStyle='#d9f0e8';g.fillRect(0,band-26,LW,52);g.fillStyle='#f4d05c';for(let x=(t*40)%24-24;x<LW;x+=24){g.fillRect(x,band-27,12,3);g.fillRect(x+12,band+24,12,3)}
    for(const s of sparks){g.fillStyle='#f4d05c';g.fillRect(s.x-6,s.y-2,12,4);g.fillRect(s.x-2,s.y-6,4,12)}
    g.fillStyle='#579a57';g.fillRect(0,250,LW,50);for(let i=0;i<8;i++){g.fillStyle='#3e7a52';g.beginPath();g.ellipse(i*52+10,250,26,18,0,0,Math.PI*2);g.fill()}
    // Pip holding the string
    const px=110,py=262;g.fillStyle='#3b2b3a';g.fillRect(px-8,py-30,16,30);g.fillStyle='#eab16e';g.fillRect(px-6,py-18,12,14);g.fillStyle='#d69e7c';g.fillRect(px-6,py-28,12,10);g.fillStyle='#58424c';g.fillRect(px-7,py-31,14,5);
    g.strokeStyle='#f7f1e6';g.lineWidth=3;g.beginPath();g.moveTo(px+6,py-22);g.quadraticCurveTo((px+kx)/2,ky+40,kx,ky+12);g.stroke();
    const wob=tangle>0?Math.sin(t*30)*4:0;if(Math.abs(ky-band)<26&&tangle<=0){g.fillStyle='#fbeab8';g.fillRect(kx-20,ky-22,40,44)}g.fillStyle='#3b2b3a';g.beginPath();g.moveTo(kx+wob,ky-18);g.lineTo(kx+15+wob,ky);g.lineTo(kx+wob,ky+18);g.lineTo(kx-15+wob,ky);g.fill();
    g.fillStyle='#ee8eaf';g.beginPath();g.moveTo(kx+wob,ky-14);g.lineTo(kx+11+wob,ky);g.lineTo(kx+wob,ky+14);g.lineTo(kx-11+wob,ky);g.fill();g.fillStyle='#f4d05c';g.fillRect(kx-2+wob,ky-14,4,28);
    for(let i=0;i<4;i++){g.fillStyle=i%2?'#77a4de':'#dc5d58';g.fillRect(kx-3+Math.sin(t*6+i)*4,ky+20+i*8,6,4)}
    g.fillStyle='#3b2b3a';g.fillRect(20,14,320,10);g.fillStyle='#f2c14e';g.fillRect(22,16,316*score/100,6);
   }
   root.HearthPixelCanvas?.finish(cv);raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);
 }
 // ------------------------------------------------ fishing together
 function startFish(){api.closeModal();buddy=true;api.goFish();api.notify('🎣 Pip skips along beside you to Lily Pond.')}
 function onCatch(){if(!buddy)return;buddy=false;const msg=gain('fish',13);setTimeout(()=>api.showResult('🎣','We caught one!','Pip squeals and does a little dance. “Can we name it? I’m naming it Bubbles.”'+msg),600)}
 // ------------------------------------------------ walking together
 function companionActive(){return awake()&&(buddy||S().walk)&&!seek&&['town','grove','hollow','brook','lookout'].includes(api.scene())}
 function update(dt){
  if(seek){if(api.scene()!=='town'){seek=null;hideChip();return}
   if(seek.count>0){seek.count-=dt;updateChip();return}
   seek.t+=dt;seek.giggle-=dt;const p=api.player();
   if(Math.hypot(p.x-seek.x,p.y-seek.y)<95)return found(false);
   if(seek.t>=75)return found(true);
   if(Math.floor(seek.t*3)!==Math.floor((seek.t-dt)*3))updateChip()}
  if(companionActive()){const p=api.player();if(!comp||comp.scene!==api.scene())comp={x:p.x-50,y:p.y+10,scene:api.scene(),facing:'front',moving:false};
   const tx=p.x+(p.facing==='left'?60:-60),ty=p.y+8,dx=tx-comp.x,dy=ty-comp.y,d=Math.hypot(dx,dy);comp.moving=d>14;
   if(d>14){const sp=Math.min(d,(d>200?520:260)*dt);comp.x+=dx/d*sp;comp.y+=dy/d*sp;comp.facing=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'back':'front')}}
  else comp=null;
 }
 // Pip is drawn here (instead of by the older systems) while hiding or walking with you
 function overriding(){return !!seek||!!comp}
 function pose(){if(seek)return {x:seek.x,y:seek.y,facing:'front',moving:false,hiding:true};if(comp)return {x:comp.x,y:comp.y,facing:comp.facing,moving:comp.moving};return null}
 function draw(g,tick){const p=pose(),HP=root.HearthPixel;if(!p||!HP?.ready)return;
  if(p.hiding&&seek.count>0)return;
  HP.drawCharacter(g,PIP,p.x,p.y,p.facing,p.moving,'happy',tick);
  if(p.hiding&&seek.giggle<=0){seek.giggle=7+hash(seek.t)*4;seek.bubble=1.4}
  if(p.hiding&&seek.bubble>0){seek.bubble-=1/60;g.fillStyle='#fbf2df';g.fillRect(p.x-30,p.y-117,60,21);g.fillStyle='#3b2b3a';g.font='12px sans-serif';g.textAlign='center';g.fillText('hee hee',p.x,p.y-102);g.textAlign='left'}}
 function tap(wx,wy){const p=pose();if(!p)return false;if(Math.hypot(wx-p.x,wy-(p.y-40))<60){if(seek){if(seek.count>0)return true;api.goTo(api.nearestWalkable({x:p.x-50,y:p.y+30},'town',true)||{x:p.x,y:p.y+40},()=>{if(seek)found(false)});return true}card();return true}return false}
 // ------------------------------------------------ each morning
 function nextDay(){const r=S(),s=api.getState();
  if(r.bond>=30&&r.gift!==s.day){r.gift=s.day;const roll=hash(s.day,9);
   if(roll<.35){const c=10+Math.floor(hash(s.day,2)*16);api.coins(c);api.notify('🎁 Pip left you '+c+' shiny coins they “found”. Hmm.')}
   else if(roll<.65){api.addIngredient('berry',2);api.notify('🎁 Pip left a handful of berries on your doorstep. +2 berries')}
   else if(roll<.85){api.addIngredient('herb',2);api.notify('🎁 Pip picked you some wild herbs. +2 herbs')}
   else{api.coins(25);api.notify('🎁 Pip drew you a picture of the two of you fishing. It’s wonderful. (+25 coins of joy)')}}
  if(r.bond>=70&&lives()){const n=api.waterGarden();if(n){r.water++;setTimeout(()=>api.notify('💧 Pip watered '+n+' garden plot'+(n>1?'s':'')+' before breakfast!'),2500)}}
  api.save()}
 function handle(action){
  if(action==='pp-seek'){if(S().today>=3)return card();return startSeek()}
  if(action==='pp-kite'){if(S().today>=3)return card();return startKite()}
  if(action==='pp-fish'){if(S().today>=3)return card();return startFish()}
  if(action==='pp-walk'){const r=S();r.walk=!r.walk;api.save();api.closeModal();return api.notify(r.walk?'🚶 Pip takes your hand. Off we go!':'Pip waves and skips back to the square. 👋')}
  if(action==='pp-home'){if(S().bond<50||lives())return card();api.adopt();api.save();api.closeModal();return api.notify('🏡 Pip is moving in! You’ll find Pip at your cottage from now on.')}
  if(action==='pp-card')return card();
 }
 return {card,handle,update,overriding,pose,draw,tap,onCatch,nextDay,companionActive,hearts,state:S,PIP,MILESTONES};
}
root.HearthPipPlay={setup,clean,MILESTONES,PLAYS};
})(typeof window!=='undefined'?window:globalThis);
