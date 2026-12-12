/* Hearth & Harbor v4.5 — the kitchen and the café as real skill games, drawn at pixel resolution.
 * Cooking: every recipe step is a short game that scores 0–100 and feeds the kitchen's existing
 * quality stars, XP and results (kitchen.js). Eight mechanics cover all fifteen step kinds:
 *   chop · stir (drag circles at a steady pace) · flip/grill (golden timing) · bake/steam/simmer
 *   (hold for heat, stay in the zone) · crack/knead/stamp/fill (rhythm) · pour (stop at the line) ·
 *   season/garnish (tap the sprinkles) · thread (build the skewer in order).
 * Café: a 50-second order rush. Customers queue with orders; tap items onto the tray, then tap the
 * customer. Quick, correct service earns tips. Pay and shift records stay in cafe-work-v2524.js. */
(function(root){
'use strict';
const LW=360,LH=300;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(()=>{let s=Date.now()%9973;return ()=>{s=(s*16807)%2147483647;return s/2147483647}})();
const C={wall:'#f3dab2',tile:'#ead0a3',wood:'#c69868',woodD:'#a06d4d',woodL:'#e2c190',out:'#3b2b3a',cream:'#fbf2df',gold:'#f2c14e',goldD:'#c8902e',green:'#579a57',red:'#dc5d58',ink:'#5d4f45',steel:'#9896a8',steelL:'#c0beca',steelD:'#727086'};
function shell(o){
 // o: {showModal, eyebrow, title, hint, step, steps, done(score|result|null)}
 o.showModal(o.id||'cook-step',`<div class="wg kp"><div class="wg-head"><small>${o.eyebrow}</small>${o.steps?`<div class="kp-dots">${Array.from({length:o.steps},(_,j)=>`<span class="${j<o.step?'done':j===o.step?'now':''}"></span>`).join('')}</div>`:''}
  <h2>${o.title}</h2><p id="wgHint">${o.hint}</p></div><canvas id="wgCanvas" class="wg-canvas" width="${LW}" height="${LH}"></canvas>
  <div class="wg-bar"><span id="wgInfo"></span>${o.quit?`<button type="button" data-wg="quit">${o.quit}</button>`:''}</div></div>`);
 const cv=document.getElementById('wgCanvas');root.HearthPixelCanvas?.make(cv,LW,LH);const g=cv.getContext('2d');
 let finished=false,raf=0;
 const fin=v=>{if(finished)return;finished=true;cancelAnimationFrame(raf);setTimeout(()=>o.done(v),v===null?0:900)};
 const q=document.querySelector('[data-wg="quit"]');if(q)q.onclick=e=>{e.stopPropagation();fin(null)};
 const pos=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*LW/r.width,y:(e.clientY-r.top)*LH/r.height}};
 const loop=fn=>{let last=performance.now();const step=now=>{if(finished)return;if(!cv.isConnected){finished=true;return}const dt=Math.min(.05,(now-last)/1000);last=now;fn(dt);root.HearthPixelCanvas?.finish(cv);raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
 const info=t=>{const el=document.getElementById('wgInfo');if(el)el.textContent=t};
 const hint=t=>{const el=document.getElementById('wgHint');if(el)el.textContent=t};
 return {cv,g,fin,pos,loop,info,hint,done:()=>finished};
}
function kitchenBg(g){g.fillStyle=C.wall;g.fillRect(0,0,LW,130);g.fillStyle=C.tile;for(let y=0;y<130;y+=26)for(let x=(y/26%2)*13;x<LW;x+=26)g.fillRect(x,y,24,24);
 g.fillStyle=C.wood;g.fillRect(0,130,LW,170);g.fillStyle=C.woodD;for(let y=150;y<LH;y+=28)g.fillRect(0,y,LW,3);g.fillStyle=C.woodL;g.fillRect(0,130,LW,6)}
function banner(g,lines){const h=40+(lines.length-1)*22;g.fillStyle=C.cream;g.fillRect(40,96,280,h);g.fillStyle=C.out;g.fillRect(40,96,280,3);g.fillRect(40,96+h-3,280,3);g.textAlign='center';
 lines.forEach((t,i)=>{g.font=i?'12px sans-serif':'18px sans-serif';g.fillStyle=i?C.ink:C.out;g.fillText(t,180,i?126+i*22:124)});g.textAlign='left'}
const gradeText=s=>s>=90?'Perfect!':s>=73?'Lovely!':s>=45?'Not bad!':'Oops!';
function meter(g,x,y,w,v,col=C.gold){g.fillStyle=C.out;g.fillRect(x,y,w,10);g.fillStyle=col;g.fillRect(x+2,y+2,(w-4)*clamp(v,0,1),6)}

// ------------------------------------------------------------------ the eight cooking games
function chop(S,col){S.hint('Tap when each dashed line passes under the knife.');
 let x=380,marks=[0,1,2,3,4].map(i=>({off:20+i*30,state:'open'})),chopT=0,res=[],end=0,pieces=[];
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(end)return;chopT=.18;let best=null,bd=999;for(const m of marks){if(m.state!=='open')continue;const d=Math.abs(x+m.off-180);if(d<bd){bd=d;best=m}}
  if(!best||bd>34)return;best.state='cut';const sc=bd<6?100:bd<13?78:bd<22?50:20;res.push(sc);pieces.push({x:x+best.off,y:170,vy:-40,t:0,sc})});
 S.loop(dt=>{if(!end){x-=78*dt;for(const m of marks)if(m.state==='open'&&x+m.off<150){m.state='miss';res.push(0)}if(res.length>=5)end=1}else end+=dt;
  if(chopT>0)chopT-=dt;kitchenBg(g());
  const G=g();G.fillStyle=C.woodL;G.fillRect(40,150,280,70);G.fillStyle=C.woodD;G.fillRect(40,216,280,4);
  G.fillStyle=C.out;G.fillRect(x-3,157,166,40);G.fillStyle=col;G.fillRect(x,160,160,34);G.fillStyle='#ffffff55';G.fillRect(x,160,160,6);
  for(const m of marks){if(m.state==='open'){G.fillStyle=C.out;for(let y=150;y<205;y+=10)G.fillRect(x+m.off-1,y,3,6)}else if(m.state==='cut'){G.fillStyle=C.woodL;G.fillRect(x+m.off-2,158,4,38)}}
  for(const p of pieces){p.t+=dt;G.fillStyle=p.sc>=78?C.green:p.sc>=50?C.gold:C.red;G.font='12px sans-serif';G.textAlign='center';if(p.t<.8)G.fillText(p.sc>=78?'nice!':p.sc>=50?'ok':'wobbly',p.x,140-p.t*30);G.textAlign='left'}
  const ky=chopT>0?150:96;G.fillStyle=C.steelD;G.fillRect(170,ky-62,20,62);G.fillStyle=C.steelL;G.fillRect(173,ky-62,14,58);G.fillStyle=C.woodD;G.fillRect(168,ky-92,24,32);
  S.info('Slices '+res.filter(v=>v>0).length+' / 5');
  if(end>.6)S.fin(Math.round(res.reduce((a,b)=>a+b,0)/5))});
 function g(){return S.g}}
function stir(S,col){S.hint('Drag around the bowl in steady circles. Not too fast, or it splashes!');
 let drag=null,ang=0,prog=0,speed=0,inBand=0,active=0,t=0,splash=[],done=0;
 const at=p=>Math.atan2(p.y-175,p.x-180);
 S.cv.addEventListener('pointerdown',e=>{const p=S.pos(e);drag={a:at(p),p}});
 S.cv.addEventListener('pointermove',e=>{if(!drag||done)return;const p=S.pos(e),a=at(p);let d=a-drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;drag.a=a;drag.p=p;ang+=d;prog=Math.min(1,prog+Math.abs(d)/(Math.PI*2*5));speed=speed*.8+Math.abs(d)*60*.2});
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>S.cv.addEventListener(ev,()=>drag=null));
 S.loop(dt=>{t+=dt;speed*=Math.pow(.2,dt);const moving=speed>.6;if(moving&&!done){active+=dt;if(speed>=2.2&&speed<=7.5)inBand+=dt;if(speed>9.5&&rnd()<dt*6)splash.push({x:180+(rnd()-.5)*160,y:120+rnd()*30,t:0})}
  if(prog>=1&&!done)done=t;const G=S.g;kitchenBg(G);
  G.fillStyle=C.out;G.beginPath();G.ellipse(180,190,112,62,0,0,Math.PI*2);G.fill();G.fillStyle='#f7f1e6';G.beginPath();G.ellipse(180,186,106,56,0,0,Math.PI*2);G.fill();
  G.fillStyle=col;G.beginPath();G.ellipse(180,178,86,40,0,0,Math.PI*2);G.fill();
  G.strokeStyle='#fff4e6';G.lineWidth=4;for(let i=0;i<3;i++){G.beginPath();G.ellipse(180,178,20+i*22,9+i*10,0,ang+i,ang+i+2.2);G.stroke()}
  for(const s of splash){s.t+=dt;G.fillStyle=col;G.fillRect(s.x,s.y+s.t*40,6,6)}splash=splash.filter(s=>s.t<.8);
  if(drag){G.fillStyle=C.woodD;G.fillRect(drag.p.x-4,drag.p.y-60,8,60);G.fillStyle=C.wood;G.fillRect(drag.p.x-9,drag.p.y-8,18,12)}
  meter(G,20,16,320,prog);const sp=clamp(speed/10,0,1);G.fillStyle=C.out;G.fillRect(20,34,320,8);G.fillStyle=C.green;G.fillRect(20+320*.22,36,320*.53,4);G.fillStyle=C.cream;G.fillRect(18+320*sp,30,6,16);
  G.font='12px sans-serif';G.fillStyle=C.out;G.fillText(speed>9.5?'Too fast!':moving?(speed<2.2?'A bit faster':'Lovely pace'):'Stir!',140,62);
  S.info('Mixed '+Math.round(prog*100)+'%');
  if((done&&t-done>.4)||t>14)S.fin(Math.round(clamp((active?inBand/active:0)*100*.8+prog*20,0,100)*(prog>=1?1:prog)))})}
function flip(S,col,skewer){S.hint('Tap to flip when the color hits the golden band. Twice!');
 let side=0,c=0,scores=[],flipT=0,end=0;
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(end||flipT>0)return;doFlip()});
 function doFlip(){const sc=Math.round(clamp(100-Math.abs(c-.9)*230,0,100));scores.push(sc);flipT=.5;c=0;side++;if(side>=2)end=.01}
 S.loop(dt=>{if(!end&&flipT<=0){c+=dt/3.1;if(c>1.45)doFlip()}if(flipT>0)flipT-=dt;if(end)end+=dt;const G=S.g;kitchenBg(G);
  G.fillStyle=C.out;G.fillRect(60,190,240,22);G.fillStyle=C.steelD;G.fillRect(64,192,232,16);G.fillStyle=C.woodD;G.fillRect(296,196,60,8);
  const shade=c<.6?'#f6e8cc':c<.8?'#f0c26e':c<1.05?'#d6954d':c<1.25?'#ab6a39':'#523530';
  const lift=flipT>0?Math.sin((.5-flipT)/.5*Math.PI)*70:0;
  if(skewer){G.fillStyle=C.steelL;G.fillRect(80,178-lift,200,4);for(let i=0;i<5;i++){G.fillStyle=C.out;G.fillRect(94+i*38,164-lift,30,30);G.fillStyle=[shade,col,shade,'#82c068',shade][i];G.fillRect(97+i*38,167-lift,24,24)}}
  else{G.fillStyle=C.out;G.beginPath();G.ellipse(180,186-lift,84,20,0,0,Math.PI*2);G.fill();G.fillStyle=shade;G.beginPath();G.ellipse(180,183-lift,78,16,0,0,Math.PI*2);G.fill();if(c>.7){G.fillStyle='#ffffff55';G.fillRect(140,176-lift,30,4)}}
  G.fillStyle=C.out;G.fillRect(30,40,300,22);const gr=['#f6e8cc','#f0c26e','#d6954d','#ab6a39','#523530'];for(let i=0;i<5;i++){G.fillStyle=gr[i];G.fillRect(32+i*59.2,42,59,18)}
  G.fillStyle=C.gold;G.fillRect(32+296*(.82/1.45),38,296*(.16/1.45),3);G.fillRect(32+296*(.82/1.45),61,296*(.16/1.45),3);
  G.fillStyle=C.cream;G.fillRect(30+296*clamp(c/1.45,0,1),34,6,34);
  S.info('Side '+Math.min(2,side+1)+' of 2'+(scores.length?' · '+gradeText(scores[scores.length-1]):''));
  if(end>.6)S.fin(Math.round((scores[0]+scores[1])/2))})}
function heat(S,col,kind){S.hint('Hold to turn up the heat, let go to cool. Keep the needle in the green zone until it’s done.');
 let h=.2,hold=false,prog=0,t=0,inZ=0,zc=.6,end=0;
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();hold=true});['pointerup','pointercancel','pointerleave'].forEach(ev=>S.cv.addEventListener(ev,()=>hold=false));
 S.loop(dt=>{if(!end){t+=dt;h=clamp(h+(hold?.55:-.42)*dt,0,1);zc=.58+Math.sin(t*.8)*.14;const ok=Math.abs(h-zc)<.11;if(ok){inZ+=dt;prog+=dt/5.5}if(prog>=1||t>13)end=.01}else end+=dt;
  const G=S.g;kitchenBg(G);
  if(kind==='bake'){G.fillStyle=C.out;G.fillRect(70,60,200,170);G.fillStyle=C.steelD;G.fillRect(76,66,188,158);G.fillStyle=C.out;G.fillRect(96,92,148,96);
   const glow=Math.floor(h*4);G.fillStyle=['#5d3a2e','#8a4a2e','#c56a35','#ee9a4b','#f4d05c'][glow];G.fillRect(100,96,140,88);G.fillStyle=col;G.fillRect(130,150,80,22);G.fillStyle='#ffffff66';G.fillRect(136,152,30,4)}
  else{G.fillStyle=C.out;G.fillRect(90,120,180,100);G.fillStyle=kind==='steam'?'#e2c190':C.steelL;G.fillRect(94,124,172,92);G.fillStyle=C.steelD;G.fillRect(90,112,180,12);
   G.fillStyle=h>.25?'#f4d05c':'#727086';for(let i=0;i<5;i++)G.fillRect(110+i*30,226,18,6);
   const puffs=Math.floor(h*6);G.fillStyle='#f7f1e6';for(let i=0;i<puffs;i++){const px=120+i*24,py=96-((t*40+i*17)%60);G.fillRect(px,py,14,10)}}
  G.fillStyle=C.out;G.fillRect(310,40,26,200);G.fillStyle='#f6c4c4';G.fillRect(314,44,18,192);
  G.fillStyle=C.green;G.fillRect(314,44+192*(1-zc-.11),18,192*.22);G.fillStyle=C.red;G.fillRect(310,40+196*(1-h),26,5);
  meter(G,20,16,270,prog);S.info(prog>=1?'Done!':Math.abs(h-zc)<.11?'Just right…':h>zc?'Too hot!':'Too cool');
  if(end>.6)S.fin(Math.round(clamp(t?inZ/t*100*1.15:0,0,100)*(prog>=1?1:.6+prog*.4)))})}
function rhythm(S,col,kind){const labels={crack:'eggs',knead:'dough',stamp:'cookies',fill:'pastries'};S.hint('Tap the side whose ring closes in, right as it reaches the circle.');
 const beats=Array.from({length:6},(_,i)=>({side:kind==='crack'||kind==='knead'?i%2:Math.floor(rnd()*2),t:.9+i*.8,res:null}));let t=0,end=0,pops=[];
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(end)return;const p=S.pos(e),side=p.x<180?0:1;
  const b=beats.find(b=>b.res===null&&Math.abs(t-b.t)<.45);if(!b)return;const err=Math.abs(t-b.t);b.res=b.side!==side?0:err<.08?100:err<.17?76:err<.3?45:15;pops.push({side:b.side,t:0,v:b.res})});
 S.loop(dt=>{t+=dt;for(const b of beats)if(b.res===null&&t>b.t+.45)b.res=0;if(!end&&beats.every(b=>b.res!==null))end=.01;if(end)end+=dt;
  const G=S.g;kitchenBg(G);
  for(const side of [0,1]){const cx=side?250:110,cy=190;G.fillStyle=C.out;G.beginPath();G.ellipse(cx,cy,52,30,0,0,Math.PI*2);G.fill();G.fillStyle=kind==='crack'?'#f7f1e6':col;G.beginPath();G.ellipse(cx,cy-3,46,24,0,0,Math.PI*2);G.fill();
   if(kind==='crack'){G.fillStyle='#f4d05c';G.fillRect(cx-8,cy-8,16,10)}G.strokeStyle=C.out;G.lineWidth=3;G.beginPath();G.ellipse(cx,cy-60,30,30,0,0,Math.PI*2);G.stroke()}
  for(const b of beats){if(b.res!==null)continue;const k=(b.t-t);if(k>1||k<-.45)continue;const cx=b.side?250:110,r=30+Math.max(0,k)*70;G.strokeStyle=k<.12&&k>-.12?C.green:C.gold;G.lineWidth=5;G.beginPath();G.ellipse(cx,130,r,r,0,0,Math.PI*2);G.stroke()}
  for(const p of pops){p.t+=dt;if(p.t<.7){G.fillStyle=p.v>=76?C.green:p.v>=45?C.goldD:C.red;G.font='12px sans-serif';G.textAlign='center';G.fillText(p.v>=76?'perfect':p.v>=45?'good':'miss',p.side?250:110,80-p.t*30);G.textAlign='left'}}
  S.info(beats.filter(b=>b.res>0).length+' / 6 '+labels[kind]);
  if(end>.6)S.fin(Math.round(beats.reduce((a,b)=>a+b.res,0)/6))})}
function pour(S,col){S.hint('Hold to pour. Let go right at the line. It keeps trickling for a moment!');
 const target=.55+rnd()*.25;let f=0,hold=false,released=false,rt=0,flow=0,end=0;
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(!released)hold=true});['pointerup','pointercancel','pointerleave'].forEach(ev=>S.cv.addEventListener(ev,()=>{if(hold){hold=false;released=true}}));
 S.loop(dt=>{flow=hold?Math.min(1,flow+dt*4):Math.max(0,flow-dt*5);f+=flow*dt*.32;if(released){rt+=dt;if(rt>.7&&!end)end=.01}if(f>1.05&&!end){end=.01}if(end)end+=dt;
  const G=S.g;kitchenBg(G);G.fillStyle=C.out;G.fillRect(120,90,120,150);G.fillStyle='#e3f1f4';G.fillRect(126,96,108,138);
  G.fillStyle=col;G.fillRect(126,96+138*(1-clamp(f,0,1)),108,138*clamp(f,0,1));G.fillStyle='#ffffff55';G.fillRect(126,96+138*(1-clamp(f,0,1)),108,4);
  G.fillStyle=C.red;const ty=96+138*(1-target);G.fillRect(112,ty-2,136,4);G.fillStyle=C.out;for(let i=1;i<5;i++)G.fillRect(126,96+i*27,10,3);
  G.fillStyle=C.steelD;G.fillRect(150,30,70,40);G.fillStyle=C.steelL;G.fillRect(154,34,62,32);if(flow>0){G.fillStyle=col;G.fillRect(176,70,6+flow*6,ty>96?(96+138*(1-clamp(f,0,1)))-70:20)}
  S.info(f>1?'Overflow!':'Fill to the red line');
  if(end>.6){const e=Math.abs(f-target);S.fin(f>1.02?10:Math.round(clamp(100-e*420,0,100)))}})}
function sprinkle(S,col,kind){S.hint(kind==='garnish'?'Tap each spot as it sparkles to place a topping.':'Tap the sparkles to sprinkle fresh herbs.');
 let t=0,spawned=0,next=.4,live=[],hits=0,placed=[],end=0;
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=S.pos(e);for(const s of live){if(!s.hit&&Math.hypot(p.x-s.x,p.y-s.y)<26){s.hit=true;hits++;placed.push({x:s.x,y:s.y,q:s.life});break}}});
 S.loop(dt=>{t+=dt;next-=dt;if(spawned<7&&next<=0){spawned++;next=.62;const a=rnd()*Math.PI*2,r=rnd()*70;live.push({x:180+Math.cos(a)*r*1.3,y:180+Math.sin(a)*r*.5,life:1.25})}
  for(const s of live)s.life-=dt;live=live.filter(s=>s.life>0&&!s.hit);if(spawned>=7&&!live.length&&!end)end=.01;if(end)end+=dt;
  const G=S.g;kitchenBg(G);G.fillStyle=C.out;G.beginPath();G.ellipse(180,185,130,58,0,0,Math.PI*2);G.fill();G.fillStyle='#f7f1e6';G.beginPath();G.ellipse(180,182,124,52,0,0,Math.PI*2);G.fill();
  G.fillStyle=col;G.beginPath();G.ellipse(180,178,92,34,0,0,Math.PI*2);G.fill();
  for(const p of placed){if(kind==='garnish'){G.fillStyle=C.out;G.fillRect(p.x-7,p.y-7,14,14);G.fillStyle=C.red;G.fillRect(p.x-5,p.y-5,10,10);G.fillStyle='#82c068';G.fillRect(p.x-2,p.y-9,4,4)}else{G.fillStyle='#3e7a52';G.fillRect(p.x-6,p.y-2,4,4);G.fillRect(p.x+2,p.y+1,4,4);G.fillStyle='#82c068';G.fillRect(p.x-1,p.y-5,4,4)}}
  for(const s of live){const tw=Math.floor(s.life*8)%2;G.fillStyle=tw?C.gold:'#fff4b8';G.fillRect(s.x-9,s.y-2,18,4);G.fillRect(s.x-2,s.y-9,4,18)}
  S.info(hits+' / 7 placed');if(end>.5)S.fin(Math.round(hits/7*100))})}
function thread(S){S.hint('Thread the pieces onto the skewer in the order shown at the top.');
 const kinds=[['#ee9a4b','carrot'],['#82c068','pepper'],['#f6e8cc','onion'],['#dc5d58','tomato'],['#d6954d','potato']];
 const order=Array.from({length:5},()=>Math.floor(rnd()*5));let idx=0,miss=0,t=0,shake=0,end=0;
 const slot=i=>({x:36+i*72,y:250});
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(end)return;const p=S.pos(e);for(let i=0;i<5;i++){const s=slot(i);if(Math.abs(p.x-s.x)<30&&Math.abs(p.y-s.y)<30){if(i===order[idx]){idx++;if(idx>=5)end=.01}else{miss++;shake=.3}return}}});
 S.loop(dt=>{if(!end){t+=dt;if(t>22)end=.01}else end+=dt;if(shake>0)shake-=dt;const G=S.g;kitchenBg(G);
  G.fillStyle=C.cream;G.fillRect(20,14,320,48);order.forEach((k,i)=>{G.fillStyle=C.out;G.fillRect(36+i*62,22,34,34);G.fillStyle=kinds[k][0];G.fillRect(39+i*62,25,28,28);if(i<idx){G.fillStyle=C.green;G.fillRect(39+i*62,50,28,4)}});
  const sx=shake>0?Math.sin(t*60)*5:0;G.fillStyle=C.steelL;G.fillRect(50+sx,150,260,5);G.fillStyle=C.woodD;G.fillRect(300+sx,146,20,13);
  for(let i=0;i<idx;i++){G.fillStyle=C.out;G.fillRect(62+i*44+sx,134,36,36);G.fillStyle=kinds[order[i]][0];G.fillRect(65+i*44+sx,137,30,30)}
  for(let i=0;i<5;i++){const s=slot(i);G.fillStyle=C.out;G.fillRect(s.x-26,s.y-26,52,52);G.fillStyle=C.woodL;G.fillRect(s.x-23,s.y-23,46,46);G.fillStyle=C.out;G.fillRect(s.x-15,s.y-15,30,30);G.fillStyle=kinds[i][0];G.fillRect(s.x-12,s.y-12,24,24)}
  S.info(idx+' / 5 · '+miss+' slip'+(miss===1?'':'s'));if(end>.5)S.fin(Math.round(clamp(100-miss*16-Math.max(0,t-6)*5,15,100)))})}
const GAME={chop:(S,c)=>chop(S,c),stir:(S,c)=>stir(S,c),flip:(S,c)=>flip(S,c,false),grill:(S,c)=>flip(S,c,true),bake:(S,c)=>heat(S,c,'bake'),steam:(S,c)=>heat(S,c,'steam'),simmer:(S,c)=>heat(S,c,'simmer'),
 crack:(S,c)=>rhythm(S,c,'crack'),knead:(S,c)=>rhythm(S,c,'knead'),stamp:(S,c)=>rhythm(S,c,'stamp'),fill:(S,c)=>rhythm(S,c,'fill'),pour:(S,c)=>pour(S,c),season:(S,c)=>sprinkle(S,c,'season'),garnish:(S,c)=>sprinkle(S,c,'garnish'),thread:S=>thread(S)};
// Hook into kitchen.js: each recipe step becomes one of these games.
function install(){const K=root.HearthKitchen;if(!K||K.__kp)return false;K.__kp=true;
 const R=K.RECIPES,STEP=K.STEP;if(!R||!STEP)return false;
 K.prototype.renderStep=function(){const s=this.session;if(!s)return;const r=R[s.id],kind=r.steps[s.index],info=STEP[kind]||[kind,''],play=GAME[kind];
  if(!play)return this.complete(75);
  const self=this;const S=shell({showModal:this.a.showModal,id:'cook-step',eyebrow:'THE HEARTH KITCHEN · '+r.name.toUpperCase(),title:info[0],hint:info[1],step:s.index,steps:r.steps.length,quit:'Stop cooking',
   done:score=>{if(score===null){self.abandon?.();return}if(self.session===s)self.complete(clamp(score,0,100))}});
  this.craft=null;play(S,r.color||'#edb47b');};
 return true}
// ------------------------------------------------------------------ the café rush
const MENU=[{id:'coffee',name:'Coffee',c:['#7a4f3e','#f7f1e6']},{id:'tea',name:'Tea',c:['#82c068','#f7f1e6']},{id:'croissant',name:'Croissant',c:['#d6954d','#f0c26e']},{id:'bun',name:'Berry bun',c:['#ee8eaf','#f0c26e']},{id:'cake',name:'Cake slice',c:['#fad0da','#f6e8cc']}];
const LOOKS=[['#f3c3a0','#54382d','#ee8eaf'],['#d69e7c','#2b2236','#77a4de'],['#f3c3a0','#e9b84f','#82c068'],['#8d5a3b','#2b2236','#ee9a4b'],['#f3c3a0','#984258','#a68dd4'],['#c58c63','#523530','#4a959d']];
function cafeRush(o){
 const T=50,S=shell({showModal:o.showModal,id:'cafe-rush',eyebrow:'HONEYBUN CAFÉ · '+(o.paid?'TODAY’S PAID SHIFT':'PRACTICE'),title:'The morning rush',hint:'Tap items to put them on the tray, then tap the customer who ordered them. Tap the tray to clear it.',quit:'End shift',done:o.done});
 const G=S.g,spots=[70,180,290];let t=0,tray=[],cust=[null,null,null],next=.6,served=0,lost=0,earned=0,tips=0,end=0,pops=[],shake=0;
 const station=i=>({x:36+i*72,y:262});
 function spawn(){const free=[0,1,2].filter(i=>!cust[i]);if(!free.length)return;const i=free[Math.floor(rnd()*free.length)],n=t<15?1:t<32?(rnd()<.5?1:2):(rnd()<.35?3:2);
  const order=Array.from({length:n},()=>Math.floor(rnd()*5)).sort();const pat=(n===1?13:n===2?16:19);cust[i]={order,pat,left:pat,look:LOOKS[Math.floor(rnd()*LOOKS.length)],leave:0,happy:false}}
 const same=(a,b)=>a.length===b.length&&a.slice().sort().every((v,i)=>v===b.slice().sort()[i]);
 S.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(end)return;const p=S.pos(e);
  for(let i=0;i<5;i++){const s=station(i);if(Math.abs(p.x-s.x)<32&&Math.abs(p.y-s.y)<32){if(tray.length<3)tray.push(i);return}}
  if(p.y>170&&p.y<225&&Math.abs(p.x-180)<70){tray=[];return}
  for(let i=0;i<3;i++){const c=cust[i];if(!c||c.leave)continue;if(Math.abs(p.x-spots[i])<45&&p.y<160){
   if(same(tray,c.order)){const pay=c.order.length*4,tip=Math.round(c.left/c.pat*c.order.length*3);earned+=pay;tips+=tip;served++;c.leave=.8;c.happy=true;tray=[];pops.push({x:spots[i],t:0,txt:'+'+(pay+tip)})}
   else{shake=.35;pops.push({x:spots[i],t:0,txt:'not quite'})}return}}});
 S.loop(dt=>{if(!end){t+=dt;next-=dt;if(next<=0){spawn();next=t<15?3.4:t<32?2.6:2.1}
   for(let i=0;i<3;i++){const c=cust[i];if(!c)continue;if(c.leave){c.leave-=dt;if(c.leave<=0)cust[i]=null;continue}c.left-=dt;if(c.left<=0){c.leave=.8;lost++;pops.push({x:spots[i],t:0,txt:'left…'})}}
   if(t>=T){end=.01}}else end+=dt;if(shake>0)shake-=dt;
  G.fillStyle='#f6c4c4';G.fillRect(0,0,LW,170);G.fillStyle='#e7909a';for(let x=0;x<LW;x+=30)G.fillRect(x,0,15,170);G.fillStyle='#fbf2df';G.fillRect(0,0,LW,26);G.fillStyle=C.out;G.font='12px sans-serif';G.textAlign='center';G.fillText('HONEYBUN CAFÉ',180,18);G.textAlign='left';
  for(let i=0;i<3;i++){const c=cust[i];if(!c)continue;const x=spots[i],bob=c.leave?(c.happy?-Math.sin(c.leave*12)*4:8*(1-c.leave)):0,y=150+bob,[sk,hr,cl]=c.look;
   G.fillStyle=C.out;G.fillRect(x-20,y-60,40,62);G.fillStyle=cl;G.fillRect(x-17,y-32,34,32);G.fillStyle=sk;G.fillRect(x-14,y-56,28,24);G.fillStyle=hr;G.fillRect(x-16,y-60,32,10);
   G.fillStyle=C.out;G.fillRect(x-8,y-46,4,4);G.fillRect(x+4,y-46,4,4);if(c.happy){G.fillRect(x-4,y-38,8,3)}
   if(!c.leave){const bw=c.order.length*26+10;G.fillStyle=C.out;G.fillRect(x-bw/2-2,36,bw+4,34);G.fillStyle=C.cream;G.fillRect(x-bw/2,38,bw,30);
    c.order.forEach((k,j)=>{const ix=x-bw/2+8+j*26;G.fillStyle=MENU[k].c[0];G.fillRect(ix,44,18,18);G.fillStyle=MENU[k].c[1];G.fillRect(ix+3,46,8,5)});
    G.fillStyle=C.out;G.fillRect(x-22,74,44,6);G.fillStyle=c.left/c.pat>.4?C.green:C.red;G.fillRect(x-21,75,42*clamp(c.left/c.pat,0,1),4)}}
  G.fillStyle=C.wood;G.fillRect(0,160,LW,140);G.fillStyle=C.woodL;G.fillRect(0,160,LW,6);G.fillStyle=C.woodD;G.fillRect(0,228,LW,3);
  const sx=shake>0?Math.sin(t*70)*4:0;G.fillStyle=C.out;G.fillRect(110+sx,176,140,42);G.fillStyle=C.steelL;G.fillRect(113+sx,179,134,36);
  tray.forEach((k,j)=>{const ix=128+j*42+sx;G.fillStyle=C.out;G.fillRect(ix-2,183,30,28);G.fillStyle=MENU[k].c[0];G.fillRect(ix,185,26,24);G.fillStyle=MENU[k].c[1];G.fillRect(ix+4,188,12,6)});
  for(let i=0;i<5;i++){const s=station(i);G.fillStyle=C.out;G.fillRect(s.x-28,s.y-28,56,56);G.fillStyle=C.cream;G.fillRect(s.x-25,s.y-25,50,50);G.fillStyle=MENU[i].c[0];G.fillRect(s.x-14,s.y-16,28,26);G.fillStyle=MENU[i].c[1];G.fillRect(s.x-9,s.y-12,14,8)}
  for(const p of pops){p.t+=dt;if(p.t<.9){G.fillStyle=p.txt[0]==='+'?'#3e7a52':C.red;G.font='13px sans-serif';G.textAlign='center';G.fillText(p.txt,p.x,32-p.t*10+130);G.textAlign='left'}}pops=pops.filter(p=>p.t<.9);
  meter(G,16,286,328,1-t/T);
  S.info('Served '+served+' · tips '+tips+' · '+Math.max(0,Math.ceil(T-t))+'s');
  if(end){banner(G,[served+' happy customer'+(served===1?'':'s')+'!','Earned '+earned+' + '+tips+' in tips',lost?lost+' got tired of waiting':'Nobody had to wait too long!']);if(end>1.6)S.fin({served,lost,earned,tips})}})}
root.HearthKitchenPlay={install,cafeRush,GAME,MENU};
if(root.document){const go=()=>install();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}
})(typeof window!=='undefined'?window:globalThis);
