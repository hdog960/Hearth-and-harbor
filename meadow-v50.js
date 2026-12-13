/* Hearth & Harbor v5.0 — Clover Meadow: bug catching you do with your feet.
 * A wildflower meadow opens off Pond Lane beside the Meadow Net stand. Butterflies, ladybirds, beetles,
 * dragonflies and moths live there, each moving its own way: flutterers wander, hoppers spring away when you
 * get close, scuttlers run, perchers sit still until the last moment, darters zip about. Tap a bug and Poppy
 * runs after it; reach it and she sweeps the net. Catches go in the same Meadow Net journal as before
 * (state.nature.bugHunt), so museum donations keep working. */
(function(root){
'use strict';
const A=3,snap=v=>Math.round(v/A)*A,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const MODES={flutter:{speed:38,flee:95,run:130,scare:70},hop:{speed:0,flee:150,run:260,scare:85},scuttle:{speed:22,flee:120,run:150,scare:75},
 perch:{speed:0,flee:220,run:300,scare:48},dart:{speed:90,flee:180,run:330,scare:95},float:{speed:26,flee:80,run:110,scare:60}};
function setup(api){
 const HB=()=>root.HearthBugHunt;              // species list + record cleaner from bug-v252.js
 const M=()=>api.meadow();                      // {x0,x1,y0,y1} in village units
 const inMeadow=(x,y,m=0)=>{const r=M();return x>r.x0+m&&x<r.x1-m&&y>r.y0+m&&y<r.y1-80-m};// the bottom edge stays clear of the treetops
 let bugs=[],chase=null,swing=0,lastSpawn=0;
 const record=()=>{const s=api.getState().nature;s.bugHunt=HB().safeRecord(s.bugHunt);return s.bugHunt};
 const minute=()=>api.getState().minute%1440,season=()=>api.getState().season%4;
 function available(){const m=minute(),night=m<300||m>=1230;return HB().insects.filter(i=>(i.season<0||i.season===season())&&(night?i.mode==='float'||/moth/.test(i.id):!/moth/.test(i.id)||m>1080))}
 function spawn(){const list=available();if(!list.length)return;const r=M(),sp=list[Math.floor(Math.random()*list.length)];
  bugs.push({sp,x:r.x0+40+Math.random()*(r.x1-r.x0-80),y:r.y0+40+Math.random()*(r.y1-r.y0-160),vx:0,vy:0,t:Math.random()*9,rest:1+Math.random()*3,fleeing:0,id:Math.random().toString(36).slice(2,7)})}
 function update(dt){
  if(api.scene()!=='town'){chase=null;return}
  const want=available().length?6:0;lastSpawn-=dt;if(bugs.length<want&&lastSpawn<=0){spawn();lastSpawn=2.5}
  bugs=bugs.filter(b=>available().includes(b.sp));
  const p=api.player(),easy=api.perk('bugs');
  for(const b of bugs){const md=MODES[b.sp.mode]||MODES.flutter;b.t+=dt;
   const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);
   if(d<md.scare*(easy?.6:1)&&b.fleeing<=0&&Math.random()<dt*6){b.fleeing=.45+Math.random()*.4;const a=Math.atan2(dy,dx)+(Math.random()-.5)*1.4,sp=md.run*(easy?.7:1);b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp}
   if(b.fleeing>0){b.fleeing-=dt;if(b.fleeing<=0){b.vx*=.2;b.vy*=.2;b.rest=1+Math.random()*2}}
   else{b.rest-=dt;if(b.rest<=0&&md.speed){const a=Math.random()*Math.PI*2;b.vx=Math.cos(a)*md.speed;b.vy=Math.sin(a)*md.speed;b.rest=1.5+Math.random()*2.5}
    if(!md.speed){b.vx=0;b.vy=0}}
   b.x+=b.vx*dt;b.y+=b.vy*dt;
   const r=M();if(!inMeadow(b.x,b.y,24)){b.x=clamp(b.x,r.x0+24,r.x1-24);b.y=clamp(b.y,r.y0+24,r.y1-104);b.vx*=-1;b.vy*=-1}}
  // the chase: keep steering towards the bug, and sweep the net once close enough
  if(chase){const b=bugs.find(x=>x.id===chase.id);if(!b||!api.player().target&&chase.t>.2){chase=null}else{chase.t+=dt;
    if(Math.hypot(b.x-p.x,b.y-p.y)<(easy?42:32)){catchBug(b);chase=null}
    else if(chase.t-chase.last>.18){chase.last=chase.t;api.walkTo({x:b.x,y:b.y+6})}
    if(chase&&chase.t>9){chase=null;api.notify('😮‍💨 It got away. Bugs pause sometimes: try again when it settles.')}}}
  if(swing>0)swing-=dt}
 function catchBug(b){swing=.35;const r=record(),first=!r.counts[b.sp.id];r.counts[b.sp.id]=Math.min(99,(r.counts[b.sp.id]||0)+1);r.total=Math.min(9999,(r.total||0)+1);
  const stars=b.fleeing>0?3:b.sp.mode==='dart'||b.sp.mode==='hop'?3:2;r.best[b.sp.id]=Math.max(r.best[b.sp.id]||0,stars);
  bugs=bugs.filter(x=>x!==b);api.changeNeed('fun',6);if(first)api.coins(15);api.save();
  api.notify(`🦋 You caught a ${b.sp.name}!${first?' New in your Meadow Net journal (+15 coins).':` (${r.counts[b.sp.id]} caught)`}`)}
 // tap a bug to chase it
 function tap(wx,wy){if(api.scene()!=='town')return false;let best=null,bd=56;for(const b of bugs){const d=Math.hypot(wx-b.x,wy-(b.y-24));if(d<bd){bd=d;best=b}}
  if(!best)return false;chase={id:best.id,t:0,last:-1};api.walkTo({x:best.x,y:best.y+6});return true}
 function draw(g,tick){if(!bugs.length&&swing<=0)return;const P=root.HearthPixel?.P;if(!P)return;
  for(const b of bugs){const fly=b.sp.mode==='flutter'||b.sp.mode==='float'||b.sp.mode==='dart',x=snap(b.x),y=snap(b.y-18+(fly?Math.sin(b.t*4)*6-14:0)),flap=Math.floor(b.t*(b.fleeing>0?18:8))%2;
   g.fillStyle='rgba(40,30,20,.22)';g.fillRect(snap(b.x)-9,snap(b.y),18,4);
   g.save();g.translate(x,y);g.scale(1.6,1.6);
   g.fillStyle=P.out;g.fillRect(-3,-4,6,11);
   if(b.sp.mode==='flutter'||b.sp.mode==='float'){const w=flap?9:6;g.fillStyle=P.out;g.fillRect(-4-w,-7,w+1,11);g.fillRect(3,-7,w+1,11);g.fillStyle=b.sp.color;g.fillRect(-3-w,-6,w,9);g.fillRect(3,-6,w,9);g.fillStyle=P.fw;g.fillRect(-w,-4,3,3);g.fillRect(w-3,-4,3,3)}
   else if(b.sp.mode==='dart'){g.fillStyle=b.sp.color;g.fillRect(-2,-3,4,16);g.fillStyle=P.a4;g.fillRect(-12,-3,10,3);g.fillRect(2,-3,10,3);if(flap){g.fillRect(-12,1,10,3);g.fillRect(2,1,10,3)}}
   else{g.fillStyle=P.out;g.fillRect(-7,-4,14,11);g.fillStyle=b.sp.color;g.fillRect(-6,-3,12,9);g.fillStyle=P.out;g.fillRect(-1,-3,2,9);g.fillStyle=P.fw;g.fillRect(-4,-2,2,2);if(b.sp.mode==='hop'){g.fillStyle=P.out;g.fillRect(-9,3,3,6);g.fillRect(6,3,3,6)}}
   g.restore();
   if(chase?.id===b.id){g.fillStyle=P.fy;g.fillRect(x-2,y-24,4,4)}}
  if(swing>0){const p=api.player(),k=1-swing/.35;g.strokeStyle=P.fw;g.lineWidth=3;g.beginPath();g.arc(p.x,p.y-50,46,-Math.PI*.9+k*1.4,-Math.PI*.3+k*1.4);g.stroke()}}
 function journal(){const r=record(),list=HB().insects,av=available();
  api.showModal('meadow-net',`<div class="hh-panel"><header><span class="hh-ico">🦋</span><div><h2>The Meadow Net</h2><p>Walk into Clover Meadow, tap a bug and Poppy will chase it with her net. Some sit still, some hop, some dart: watch how each one moves.</p></div></header>
   <div class="hh-stats"><div><b>${list.filter(i=>r.counts[i.id]).length}/${list.length}</b><small>species</small></div><div><b>${r.total||0}</b><small>caught</small></div><div><b>${av.length}</b><small>out now</small></div></div>
   <div class="hh-list">${list.map(i=>{const got=r.counts[i.id]>0,here=av.includes(i);return `<div class="hh-row ${got?'':'dim'}"><div><b>${got?i.name:'Not caught yet'}</b><small>${['Spring','Summer','Autumn','Winter'][i.season]||'All year'} · ${({flutter:'flutters about',hop:'hops away',scuttle:'scuttles off',perch:'sits very still',dart:'darts fast',float:'drifts at dusk'})[i.mode]}${here?' · <i>in the meadow now</i>':''}</small></div><span class="hh-tag">${got?'×'+r.counts[i.id]:'?'}</span></div>`}).join('')}</div></div>`)}
 return {update,draw,tap,journal,bugs:()=>bugs,inMeadow};
}
root.HearthMeadow={setup};
})(typeof window!=='undefined'?window:globalThis);
