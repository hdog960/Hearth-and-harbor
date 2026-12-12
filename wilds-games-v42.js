/* Hearth & Harbor v4.2 — the Cloverbank Wilds skill games, drawn at pixel resolution.
 *  berries(o): a bush full of berries ripening and spoiling; tap the ripe ones before the robin does.
 *  skip(o):    stone skipping: set the angle, then hold for power and let go. Count the skips.
 *  spy(o):     a spyglass over the valley: pan with a drag, tap animals while they are in view.
 * Every game calls o.done(result) once (null if the player leaves early). */
(function(root){
'use strict';
const LW=360,LH=300;
const hash=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function shell(o,id,eyebrow,title,hint){
 o.showModal(id,`<div class="wg"><div class="wg-head"><small>${eyebrow}</small><h2>${title}</h2><p id="wgHint">${hint}</p></div>
  <canvas id="wgCanvas" class="wg-canvas" width="${LW}" height="${LH}"></canvas>
  <div class="wg-bar"><span id="wgInfo"></span><button type="button" data-wg="quit">Leave</button></div></div>`);
 const cv=document.getElementById('wgCanvas');root.HearthPixelCanvas?.make(cv,LW,LH);
 const g=cv.getContext('2d');let finished=false,raf=0;
 const fin=res=>{if(finished)return;finished=true;cancelAnimationFrame(raf);o.done(res);setTimeout(()=>o.closeModal(),res?1500:0)};
 document.querySelector('[data-wg="quit"]').onclick=e=>{e.stopPropagation();fin(null)};
 const pos=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*LW/r.width,y:(e.clientY-r.top)*LH/r.height}};
 const loop=fn=>{let last=performance.now();const step=now=>{if(finished)return;if(!cv.isConnected){fin(null);return}const dt=Math.min(.05,(now-last)/1000);last=now;fn(dt);root.HearthPixelCanvas?.finish(cv);raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
 const info=t=>{const el=document.getElementById('wgInfo');if(el)el.textContent=t};
 const hintEl=t=>{const el=document.getElementById('wgHint');if(el)el.textContent=t};
 return {cv,g,fin,pos,loop,info,hint:hintEl,done:()=>finished};
}
function panel(g,lines,y=100){const h=44+(lines.length-1)*24;g.fillStyle='#fbf2df';g.fillRect(40,y,280,h);g.fillStyle='#3b2b3a';g.fillRect(40,y,280,3);g.fillRect(40,y+h-3,280,3);g.textAlign='center';
 lines.forEach((t,i)=>{g.font=i===0?'18px sans-serif':'12px sans-serif';g.fillStyle=i===0?'#3b2b3a':'#5d4f45';g.fillText(t,180,i===0?y+30:y+34+i*24)});g.textAlign='left'}

// ------------------------------------------------------------------ berries
function berries(o){
 const k=o.kind,S=shell(o,'wild-berries','BERRY HOLLOW · '+k.name.toUpperCase(),'Pick the ripe berries','Tap berries when they turn ripe. Green ones squish, and the robin steals ripe ones you leave too long.');
 const {g}=S,T=14;let t=0,picked=0,lost=0,squish=0,over=false,flash=[];
 const slots=[];for(let i=0;i<16;i++){const a=i*2.39996,r=30+Math.sqrt(i/16)*85;slots.push({x:180+Math.cos(a)*r*1.2,y:165+Math.sin(a)*r*.75,state:'green',t:.4+hash(i,3)*4.5,ripe:0})}
 const robin={x:-30,y:60,target:null,mode:'away',wait:3};
 function ripen(b){b.state='ripe';b.ripe=2.3}
 S.cv.addEventListener('pointerdown',e=>{if(over)return;const p=S.pos(e);
  if(robin.mode!=='away'&&Math.hypot(p.x-robin.x,p.y-robin.y)<22){robin.mode='leave';flash.push({x:robin.x,y:robin.y,t:.5,txt:'shoo!'});return}
  let best=null,bd=20;for(const b of slots){if(b.state!=='ripe'&&b.state!=='green')continue;const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<bd){bd=d;best=b}}
  if(!best)return;
  if(best.state==='ripe'){best.state='picked';picked++;flash.push({x:best.x,y:best.y,t:.6,txt:'+1'})}
  else{best.state='squished';squish++;flash.push({x:best.x,y:best.y,t:.6,txt:'squish'})}});
 S.loop(dt=>{
  if(!over){t+=dt;
   for(const b of slots){if(b.state==='green'){b.t-=dt;if(b.t<=0)ripen(b)}else if(b.state==='ripe'){b.ripe-=dt;if(b.ripe<=0){b.state='fallen';lost++}}else if((b.state==='picked'||b.state==='squished'||b.state==='fallen')&&t<T-3){b.regrow=(b.regrow||0)+dt;if(b.regrow>2.5+hash(b.x)*2){b.state='green';b.t=1+hash(b.y,t)*2.5;b.regrow=0}}}
   if(robin.mode==='away'){robin.wait-=dt;if(robin.wait<=0){const ripe=slots.filter(b=>b.state==='ripe');if(ripe.length){robin.target=ripe[Math.floor(hash(t)*ripe.length)];robin.mode='fly';robin.x=t%2<1?-20:380;robin.y=50}else robin.wait=.8}}
   else if(robin.mode==='fly'){const b=robin.target,dx=b.x-robin.x,dy=b.y-8-robin.y,d=Math.hypot(dx,dy);if(b.state!=='ripe'){robin.mode='leave'}else if(d<6){b.state='fallen';lost++;flash.push({x:b.x,y:b.y,t:.6,txt:'stolen!'});robin.mode='leave'}else{const sp=120*dt/d;robin.x+=dx*sp;robin.y+=dy*sp}}
   else if(robin.mode==='leave'){robin.y-=160*dt;robin.x+=(robin.x<180?-1:1)*90*dt;if(robin.y<-30){robin.mode='away';robin.wait=1.8+hash(t,9)*2}}
   if(t>=T){over=true;S.info('');setTimeout(()=>S.fin({picked,lost,squish}),1300)}
   S.info('Picked '+picked+' · '+Math.max(0,Math.ceil(T-t))+'s');
  }
  // draw
  g.fillStyle='#b5def0';g.fillRect(0,0,LW,LH);g.fillStyle='#7db862';g.fillRect(0,230,LW,70);g.fillStyle='#579a57';g.fillRect(0,230,LW,6);
  for(let i=0;i<9;i++){g.fillStyle=i%2?'#3e7a52':'#549a56';g.beginPath();g.ellipse(180+Math.cos(i*.7)*95,165+Math.sin(i*1.3)*55,70,52,0,0,Math.PI*2);g.fill()}
  g.fillStyle='#2d5a47';g.beginPath();g.ellipse(180,215,120,26,0,0,Math.PI*2);g.fill();
  for(let i=0;i<26;i++){g.fillStyle='#82c068';g.fillRect(70+hash(i,1)*220,95+hash(i,2)*130,9,6)}
  for(const b of slots){if(b.state==='picked'||b.state==='fallen')continue;
   const col=b.state==='green'?['#9ccd6c','#c9e89a']:b.state==='squished'?['#7a4f3e','#a06d4d']:k.c;const pulse=b.state==='ripe'&&b.ripe<.8&&Math.floor(b.ripe*8)%2;
   g.fillStyle='#3b2b3a';g.fillRect(b.x-8,b.y-8,16,16);g.fillStyle=pulse?'#fbeab8':col[0];g.fillRect(b.x-5,b.y-5,10,10);g.fillStyle=col[1];g.fillRect(b.x-5,b.y-5,4,4)}
  if(robin.mode!=='away'){const x=robin.x,y=robin.y,w=Math.floor(t*10)%2;g.fillStyle='#3b2b3a';g.fillRect(x-11,y-8,22,16);g.fillStyle='#7a4f3e';g.fillRect(x-8,y-6,16,12);g.fillStyle='#ee9a4b';g.fillRect(x-8,y,10,6);g.fillStyle='#e9b84f';g.fillRect(x+8,y-3,6,3);g.fillStyle='#523530';g.fillRect(x-14,y-8-(w?6:0),9,6)}
  for(const f of flash){f.t-=dt;g.fillStyle=f.txt==='+1'?'#3e7a52':'#984258';g.font='13px sans-serif';g.textAlign='center';g.fillText(f.txt,f.x,f.y-14-(.6-f.t)*30);g.textAlign='left'}
  flash=flash.filter(f=>f.t>0);
  g.fillStyle='#3b2b3a';g.fillRect(20,14,320,12);g.fillStyle='#f2c14e';g.fillRect(23,17,Math.max(0,314*(1-t/T)),6);
  if(over)panel(g,[picked+' '+k.name+'!',lost?'The robin got '+lost+'.':'Not one lost to the robin!','Into the basket they go.']);
 });
}

// ------------------------------------------------------------------ stone skipping
function skip(o){
 const S=shell(o,'wild-skip','WHISPERING BROOK · BEST '+o.best,'Skip a stone','Tap when the arrow is low and flat, then hold to charge and let go near the top of the bar.');
 const {g}=S;let phase='angle',t=0,angle=0,power=0,holding=false,throwT=0,skips=0,bounces=[],result=null,rip=[];
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(phase==='angle'){phase='power';S.hint('Now hold to charge… and let go!')}else if(phase==='power'){holding=true}});
 const release=()=>{if(phase==='power'&&holding){holding=false;launch()}};
 S.cv.addEventListener('pointerup',release);S.cv.addEventListener('pointercancel',release);S.cv.addEventListener('pointerleave',release);
 function launch(){
  phase='fly';throwT=0;const aq=clamp(1-Math.abs(angle-14)/18,0,1),pq=clamp(1-Math.abs(power-.86)/.4,0,1);
  skips=angle>34?0:Math.max(0,Math.round((aq*.55+pq*.45)*12*(.88+hash(power*97,angle)*.24)));
  let x=70,step=36+power*34;bounces=[];for(let i=0;i<skips;i++){x+=step;step*=.82;if(x>345)break;bounces.push(x)}skips=bounces.length;
  result={skips,far:skips>=8};
 }
 S.loop(dt=>{
  t+=dt;
  if(phase==='angle')angle=22+Math.sin(t*2.4)*22;
  if(phase==='power'&&holding){power+=dt*.9*(power>1?-1:1);if(power>1.12)power=1.12}
  if(phase==='power'&&!holding)power=Math.max(0,power-dt*.4);
  // scene
  g.fillStyle='#b5def0';g.fillRect(0,0,LW,LH);g.fillStyle='#e2f3f6';g.fillRect(0,100,LW,20);
  g.fillStyle='#4c8f4d';g.fillRect(0,120,LW,26);for(let i=0;i<12;i++){g.fillStyle='#3e7a52';g.beginPath();g.ellipse(i*34+10,118,20,16,0,0,Math.PI*2);g.fill()}
  g.fillStyle='#4a9aad';g.fillRect(0,146,LW,110);g.fillStyle='#7bc6c6';for(let i=0;i<16;i++){const wx=(i*53+t*12)%380-10;g.fillRect(wx,160+(i%5)*18,18,3)}
  g.fillStyle='#549a56';g.fillRect(318,190,30,9);g.fillStyle='#ee8eaf';g.fillRect(330,186,6,6);
  g.fillStyle='#727086';g.fillRect(0,236,110,64);g.fillStyle='#9896a8';g.fillRect(0,236,100,8);
  // Poppy on the rock
  g.fillStyle='#3b2b3a';g.fillRect(36,190,18,46);g.fillStyle='#ef96ae';g.fillRect(39,208,12,22);g.fillStyle='#f3c3a0';g.fillRect(39,194,12,12);g.fillStyle='#54382d';g.fillRect(37,190,16,7);
  if(phase==='angle'||phase==='power'){const a=angle*Math.PI/180,len=46;g.strokeStyle='#3b2b3a';g.lineWidth=5;g.beginPath();g.moveTo(58,218);g.lineTo(58+Math.cos(a)*len,218-Math.sin(a)*len);g.stroke();
   g.strokeStyle='#3e7a52';g.lineWidth=3;g.beginPath();g.moveTo(58,218);g.lineTo(58+Math.cos(.17)*30,218-Math.sin(.17)*30);g.stroke();
   g.fillStyle='#fbf2df';g.font='12px sans-serif';g.fillText(Math.round(angle)+'°',100,200)}
  if(phase==='power'){g.fillStyle='#3b2b3a';g.fillRect(320,20,22,110);g.fillStyle='#579a57';g.fillRect(323,23+104*(1-.95),16,104*.2);g.fillStyle='#f2c14e';const ph=clamp(power,0,1);g.fillRect(323,23+104*(1-ph),16,104*ph);g.fillStyle='#fbf2df';g.font='12px sans-serif';g.fillText('POWER',286,146)}
  if(phase==='fly'){throwT+=dt;const sp=230;const dist=throwT*sp;let x=70+dist,y=226;
   let last=70,hop=0;for(const b of bounces){if(x>b){last=b;hop++}else break}
   const next=bounces[hop]??(last+30),frac=clamp((x-last)/(next-last||1),0,1);y=170-Math.sin(frac*Math.PI)*(hop===0?40:18*(1-hop/14));
   if(hop>rip.length-1&&hop<=bounces.length){for(let i=rip.length;i<hop;i++)rip.push({x:bounces[i],t:0})}
   for(const r of rip){r.t+=dt;g.strokeStyle='#c2ebde';g.lineWidth=3;g.globalAlpha=Math.max(0,1-r.t);g.beginPath();g.ellipse(r.x,172,6+r.t*26,3+r.t*8,0,0,Math.PI*2);g.stroke();g.globalAlpha=1}
   const end=bounces.length?bounces[bounces.length-1]+25:130;
   if(x<end){g.fillStyle='#3b2b3a';g.fillRect(x-6,y-4,12,8);g.fillStyle='#c0beca';g.fillRect(x-3,y-2,6,4)}
   g.fillStyle='#fbf2df';g.font='18px sans-serif';g.textAlign='center';g.fillText(String(Math.min(hop,skips)),180,60);g.textAlign='left';
   if(x>=end+40&&phase==='fly'){phase='done';setTimeout(()=>S.fin(result),1200)}}
  if(phase==='done')panel(g,[skips?skips+' skip'+(skips>1?'s':'')+'!':'Plunk!',skips>=8?'All the way to the lily pad!':skips>o.best?'A new personal best!':angle>34?'Too steep. Keep it low and flat.':'Low and flat skips farthest.']);
  S.info(phase==='angle'?'Step 1: the angle':phase==='power'?'Step 2: the power':'');
 });
}

// ------------------------------------------------------------------ spyglass
const SPECIES=[
 {id:'rabbit',name:'Meadow Rabbit',hab:'meadow',when:(m,s)=>m>=360&&m<1140,w:10,spr:['..#.#...','..#.#...','.#####..','########','.######.','.#.##.#.'],c:['#a06d4d','#e2c190']},
 {id:'deer',name:'Red Deer',hab:'edge',when:m=>(m>=300&&m<540)||(m>=1020&&m<1260),w:7,spr:['#.#.....','.#......','.##.....','.########','..######.','..#....#.','..#....#.'],c:['#ab6a39','#f0c26e']},
 {id:'fox',name:'Little Fox',hab:'meadow',when:m=>m>=960&&m<1320,w:6,spr:['#.#.......','###.......','####.....#','.########.','.#######..','.#.#..#.#.'],c:['#ee9a4b','#f7f1e6']},
 {id:'hawk',name:'Soaring Hawk',hab:'sky',when:m=>m>=480&&m<1080,w:7,spr:['#.......#','##.....##','.###.###.','...###...','....#....'],c:['#7a4f3e','#e2c190']},
 {id:'heron',name:'Grey Heron',hab:'lake',when:m=>m>=360&&m<720,w:6,spr:['.##..','####.','.#...','.#...','.##..','.###.','.##..','.#.#.'],c:['#9896a8','#e3e1e8']},
 {id:'squirrel',name:'Red Squirrel',hab:'forest',when:(m,s)=>s!==3&&m>=420&&m<1080,w:8,spr:['.....##','#....###','##..###.','.#####..','.####...','.#..#...'],c:['#c65f2e','#f0c26e']},
 {id:'hedgehog',name:'Hedgehog',hab:'meadow',when:(m,s)=>s!==3&&m>=1080&&m<1380,w:6,spr:['.#.#.#..','#######.','########','.#....#.'],c:['#7a4f3e','#e2c190']},
 {id:'owl',name:'Tawny Owl',hab:'forest',when:m=>m>=1200||m<300,w:7,spr:['#....#','######','#.##.#','######','.####.','.#..#.'],c:['#a06d4d','#f4d05c']},
 {id:'butterfly',name:'Butterfly Cloud',hab:'meadow',when:(m,s)=>s===1&&m>=540&&m<1080,w:6,spr:['#.#...#.#','.#.....#.','...#.#...','#.#...#.#'],c:['#ee8eaf','#f4d05c']},
 {id:'snowhare',name:'Snow Hare',hab:'meadow',when:(m,s)=>s===3,w:8,spr:['..#.#...','..#.#...','.#####..','########','.######.','.#.##.#.'],c:['#e3e1e8','#ffffff']},
 {id:'bearcub',name:'Bear Cub',hab:'edge',when:(m,s)=>s<2&&m>=540&&m<1020,w:1.5,spr:['#....#..','######..','#######.','########','########','.#....#.'],c:['#523530','#a06d4d']},
 {id:'whitestag',name:'White Stag',hab:'edge',when:m=>m>=300&&m<450,w:1,spr:['#.#.#....','.###.....','..#......','..##.....','..#########','...#######.','...#.....#.','...#.....#.'],c:['#f7f1e6','#c0beca']}
];
const HAB={sky:[[120,60],[420,50],[700,70],[300,90]],forest:[[90,175],[230,160],[560,165],[820,175]],edge:[[170,205],[480,200],[760,208]],meadow:[[140,245],[330,250],[520,240],[690,252],[860,246]],lake:[[600,232],[650,240]]};
const PW=900;
function spy(o){
 const S=shell(o,'wild-spy','SUNBEAM LOOKOUT · FIELD JOURNAL '+o.seen.length+'/'+SPECIES.length,'Look through the spyglass','Drag to look around. When an animal pops up, tap it while it’s inside the lens. Different animals come out at different times of day.');
 const {g}=S,T=28;let t=0,cam=300,drag=null,spotted=[],live=[],next=1.2,over=false,pops=[];
 const avail=SPECIES.filter(a=>a.when(o.minute,o.season));
 S.cv.addEventListener('pointerdown',e=>{const p=S.pos(e);drag={x:p.x,cam,moved:0,start:p}});
 S.cv.addEventListener('pointermove',e=>{if(!drag)return;const p=S.pos(e);drag.moved=Math.max(drag.moved,Math.abs(p.x-drag.start.x));cam=clamp(drag.cam-(p.x-drag.x),0,PW-LW)});
 S.cv.addEventListener('pointerup',e=>{const p=S.pos(e),wasTap=drag&&drag.moved<8;drag=null;if(!wasTap||over)return;
  if(Math.hypot(p.x-180,p.y-150)>120)return;
  for(const a of live){if(a.got)continue;const sx=a.x-cam,sy=a.y;if(Math.hypot(p.x-sx,p.y-sy)<22&&a.alpha>.4){a.got=true;if(!spotted.includes(a.sp.id))spotted.push(a.sp.id);pops.push({x:sx,y:sy,t:1.2,txt:a.sp.name+(o.seen.includes(a.sp.id)?'':' · NEW!')});break}}});
 function spawn(){if(!avail.length)return;const tot=avail.reduce((s,a)=>s+a.w,0);let r=hash(t*13,live.length)*tot,sp=avail[0];for(const a of avail){r-=a.w;if(r<=0){sp=a;break}}
  const spots=HAB[sp.hab],pt=spots[Math.floor(hash(t,7)*spots.length)];live.push({sp,x:pt[0]+(hash(t,3)-.5)*40,y:pt[1],life:3.4,alpha:0,got:false})}
 S.loop(dt=>{
  if(!over){t+=dt;next-=dt;if(next<=0){spawn();next=1.6+hash(t,1)*1.6}
   for(const a of live){a.life-=dt;a.alpha=a.got?Math.max(0,a.alpha-dt*2):a.life<.6?a.life/.6:Math.min(1,a.alpha+dt*3)}
   live=live.filter(a=>a.life>0&&!(a.got&&a.alpha<=0));
   if(t>=T){over=true;setTimeout(()=>S.fin({spotted}),1500)}
   S.info('Spotted '+spotted.length+' · '+Math.max(0,Math.ceil(T-t))+'s');}
  const night=o.minute>=1200||o.minute<300,dusk=!night&&(o.minute>=1050||o.minute<420);
  g.fillStyle=night?'#2b3a5c':dusk?'#e8a87c':o.season===3?'#c9d5e2':'#8cc7e3';g.fillRect(0,0,LW,LH);
  g.fillStyle=night?'#3d3056':o.season===2?'#8f8a45':o.season===3?'#e3ebf2':'#4c8f4d';
  for(let x=0;x<LW;x+=6){const wx=x+cam;const h=120+Math.sin(wx/80)*24+Math.sin(wx/33)*8;g.fillRect(x,h,6,LH)}
  g.fillStyle=night?'#28503f':o.season===3?'#c9d5e2':'#3e7a52';for(let x=0;x<LW;x+=6){const wx=x+cam;const h=168+Math.sin(wx/41+1)*10+(Math.floor(wx/18)%2)*6;g.fillRect(x,h,6,LH)}
  g.fillStyle=night?'#3a714e':o.season===2?'#b5a453':o.season===3?'#f7fbff':'#7db862';g.fillRect(0,215,LW,LH);
  {const lx=560-cam;g.fillStyle=night?'#2b4868':'#4a9aad';g.beginPath();g.ellipse(lx+60,240,70,14,0,0,Math.PI*2);g.fill()}
  for(const a of live){const sx=a.x-cam;if(sx<-30||sx>LW+30)continue;g.globalAlpha=a.alpha;const spr=a.sp.spr,pw=3;
   for(let r=0;r<spr.length;r++)for(let c=0;c<spr[r].length;c++)if(spr[r][c]==='#'){g.fillStyle='#3b2b3a';g.fillRect(sx+(c-spr[r].length/2)*pw-1,a.y+(r-spr.length)*pw-1,pw+2,pw+2)}
   for(let r=0;r<spr.length;r++)for(let c=0;c<spr[r].length;c++)if(spr[r][c]==='#'){g.fillStyle=r<2?a.sp.c[1]:a.sp.c[0];g.fillRect(sx+(c-spr[r].length/2)*pw,a.y+(r-spr.length)*pw,pw,pw)}
   g.globalAlpha=1}
  // lens
  g.fillStyle='rgba(30,22,32,.86)';g.beginPath();g.rect(0,0,LW,LH);g.arc(180,150,120,0,Math.PI*2,true);g.fill();
  g.strokeStyle='#e9b84f';g.lineWidth=6;g.beginPath();g.arc(180,150,121,0,Math.PI*2);g.stroke();
  // hints toward animals outside the lens
  for(const a of live){if(a.got)continue;const sx=a.x-cam;if(sx>60&&sx<300)continue;const left=sx<=60;g.fillStyle='#f2c14e';const ax=left?66:294,ay=150;g.beginPath();g.moveTo(ax+(left?-10:10),ay);g.lineTo(ax,ay-8);g.lineTo(ax,ay+8);g.fill()}
  for(const p of pops){p.t-=dt;g.fillStyle='#fbf2df';g.font='13px sans-serif';g.textAlign='center';g.fillText(p.txt,clamp(p.x,90,270),p.y-28-(1.2-p.t)*14);g.textAlign='left'}
  pops=pops.filter(p=>p.t>0);
  g.fillStyle='#3b2b3a';g.fillRect(20,280,320,10);g.fillStyle='#f2c14e';g.fillRect(22,282,Math.max(0,316*(1-t/T)),6);
  if(over)panel(g,[spotted.length?'Spotted '+spotted.length+'!':'Quiet out there…',spotted.filter(x=>!o.seen.includes(x)).length?'New entries for your field journal.':avail.length<3?'Try a different time of day.':'Keep watching for rare visitors.'],100);
 });
}
root.HearthWildsGames={berries,skip,spy,SPECIES};
})(typeof window!=='undefined'?window:globalThis);
