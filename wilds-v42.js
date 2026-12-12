/* Hearth & Harbor v4.2 — Cloverbank Wilds.
 * The three signs in Cloverbank Grove now lead somewhere: three small walkable places, each with
 * its own map, things to find, a skill game (wilds-games-v42.js) and rewards that matter elsewhere.
 *   Berry Hollow      — berry bushes that regrow each day (berries go to the pantry), wild herbs,
 *                       a honey tree, and a fairy ring on lucky days.
 *   Whispering Brook  — stone skipping from the flat rock, pretty stones in the shallows, brook critters.
 *   Sunbeam Lookout   — a spyglass over the valley: spot animals for the field journal; bench; wildflowers.
 * Drawn on the same pixel grid as the village (1 art px = 3 world units). Saved as state.wilds. */
(function(root){
'use strict';
const A=3;
const hash=(a,b=0,c=0)=>{const x=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return x-Math.floor(x)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const snap=v=>Math.round(v/A)*A;
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/l;t=clamp(t,0,1);return Math.hypot(px-ax-t*dx,py-ay-t*dy)}
function lineDist(pts,x,y){let d=1e9;for(let i=1;i<pts.length;i++)d=Math.min(d,segDist(x,y,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1]));return d}

// ------------------------------------------------------------------ places
const BERRY_KIND=[{name:'strawberries',c:['#dc5d58','#f08b84']},{name:'blueberries',c:['#4a6fb8','#77a4de']},{name:'blackberries',c:['#3d3056','#7f679e']},{name:'frost berries',c:['#b9e0e6','#ffffff']}];
const SCENES={
 hollow:{name:'Berry Hollow',title:'✦ BERRY HOLLOW ✦',prompt:'PICK RIPE BERRIES · FORAGE HERBS AND HONEY',W:960,H:1200,
  spawn:{x:480,y:1040},paths:[[[[480,1220],[480,1010],[440,860],[480,700],[555,575],[520,430],[470,330]],46],[[[470,720],[330,660],[240,590]],34],[[[540,600],[690,560],[760,470]],34]],
  water:[],
  props:[['tree',120,300,0],['tree',230,210,1],['tree',380,170,2],['tree',600,170,0],['tree',760,220,1],['tree',870,330,2],['tree',100,560,1],['tree',880,640,0],['tree',90,860,2],['tree',880,900,1],['tree',150,1100,0],['tree',820,1120,2],
   ['flower',300,900,1],['flower',640,950,2],['flower',380,500,3],['flower',600,380,0],['lamp',420,1000,0],['lamp',560,560,0],['bench',640,820,0]],
  spots:[
   {id:'b0',kind:'bush',x:300,y:760},{id:'b1',kind:'bush',x:220,y:660},{id:'b2',kind:'bush',x:330,y:560},{id:'b3',kind:'bush',x:650,y:690},
   {id:'b4',kind:'bush',x:770,y:560},{id:'b5',kind:'bush',x:690,y:450},{id:'b6',kind:'bush',x:360,y:400},{id:'b7',kind:'bush',x:610,y:300},
   {id:'herb1',kind:'herb',x:250,y:930},{id:'herb2',kind:'herb',x:720,y:1010},
   {id:'honey',kind:'honey',x:820,y:420},
   {id:'fairy',kind:'fairy',x:470,y:240},
   {id:'exit',kind:'exit',x:480,y:1160,label:'Cloverbank trail'}]},
 brook:{name:'Whispering Brook',title:'✦ WHISPERING BROOK ✦',prompt:'SKIP STONES · SEARCH THE SHALLOWS · WATCH FOR CRITTERS',W:1000,H:1250,
  spawn:{x:500,y:1080},paths:[[[[500,1270],[500,1000],[470,860],[520,760]],44],[[[520,560],[560,420],[640,330]],38]],
  water:[[[[-60,520],[160,600],[330,640],[520,660],[700,640],[860,580],[1060,560]],62]],
  bridge:{x0:470,x1:570,y0:560,y1:760},
  props:[['tree',90,260,1],['tree',250,190,2],['tree',820,200,0],['tree',940,330,1],['tree',80,900,0],['tree',920,920,2],['tree',160,1130,1],['tree',850,1150,0],
   ['tree',380,250,0],['flower',300,900,2],['flower',700,860,1],['flower',760,380,3],['lamp',430,880,0],['lamp',600,460,0],['bench',260,420,0]],
  spots:[
   {id:'skip',kind:'skip',x:300,y:770,label:'Skipping rock'},
   {id:'sh1',kind:'shallow',x:170,y:690},{id:'sh2',kind:'shallow',x:720,y:720},{id:'sh3',kind:'shallow',x:820,y:500},
   {id:'frog',kind:'critter',x:390,y:640,critter:'frog'},{id:'cray',kind:'critter',x:660,y:640,critter:'crayfish'},{id:'king',kind:'critter',x:880,y:450,critter:'kingfisher'},{id:'drag',kind:'critter',x:220,y:600,critter:'dragonfly'},
   {id:'exit',kind:'exit',x:500,y:1200,label:'Cloverbank trail'}]},
 lookout:{name:'Sunbeam Lookout',title:'✦ SUNBEAM LOOKOUT ✦',prompt:'USE THE SPYGLASS · REST ON THE BENCH · PICK WILDFLOWERS',W:960,H:1150,
  spawn:{x:480,y:980},paths:[[[[480,1170],[480,900],[430,720],[480,560],[480,420]],46],[[[480,470],[300,470]],30]],
  water:[],vista:360,
  props:[['tree',100,520,0],['tree',860,520,2],['tree',90,780,1],['tree',880,800,0],['tree',150,1040,2],['tree',820,1060,1],
   ['fence',190,410,0],['fence',280,410,0],['fence',370,410,0],['fence',590,410,0],['fence',680,410,0],['fence',770,410,0],
   ['flower',640,650,0],['flower',330,820,3],['lamp',560,640,0]],
  spots:[
   {id:'spy',kind:'spyglass',x:480,y:430,label:'Spyglass'},{id:'bench',kind:'bench',x:300,y:500,label:'Sunny bench'},
   {id:'flowers',kind:'flowers',x:690,y:560,label:'Wildflowers'},
   {id:'exit',kind:'exit',x:480,y:1110,label:'Cloverbank trail'}]}
};
const SITE_OF={berries:'hollow',brook:'brook',lookout:'lookout'};
const CRITTERS={frog:{name:'Spotted Frog',icon:'🐸',when:(m,s)=>s<3,note:'Sunning on a lily pad.'},crayfish:{name:'Brook Crayfish',icon:'🦞',when:()=>true,note:'Tucked under a mossy stone.'},
 kingfisher:{name:'Kingfisher',icon:'🐦',when:m=>m>=360&&m<660,note:'A flash of blue, mornings only.'},dragonfly:{name:'Jewel Dragonfly',icon:'🪰',when:(m,s)=>s===1&&m>=600&&m<1080,note:'Summer afternoons over the reeds.'}};
const STONES=[{id:'pebble',name:'River pebble',icon:'🪨',w:40},{id:'quartz',name:'Milky quartz',icon:'💎',w:20},{id:'heart',name:'Heart stone',icon:'💗',w:12},{id:'jade',name:'River jade',icon:'💚',w:10},{id:'amber',name:'Amber drop',icon:'🟠',w:8},{id:'fossil',name:'Tiny fossil',icon:'🐚',w:6},{id:'star',name:'Star stone',icon:'⭐',w:4}];

function clean(raw){
 const r=raw&&typeof raw==='object'?raw:{},n=(v,max=9999)=>Number.isFinite(+v)?clamp(Math.floor(+v),0,max):0;
 const ids=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&ok(x)))].slice(0,60):[];
 const stones={};for(const s of STONES)if(r.stones&&r.stones[s.id])stones[s.id]=n(r.stones[s.id],999);
 return {v:1,day:n(r.day),taken:ids(r.taken,x=>/^[a-z0-9]{2,8}$/.test(x)),stones,critters:ids(r.critters,x=>!!CRITTERS[x]),
  seen:ids(r.seen,x=>/^[a-z]{2,14}$/.test(x)),best:n(r.best,40),throws:n(r.throws,99),looks:n(r.looks,9),
  berries:n(r.berries,99999),fairy:n(r.fairy,999),visits:ids(r.visits,x=>!!SCENES[x])};
}

// ------------------------------------------------------------------ pixel ground
const groundCache={};
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);
 const a=hash(xi,yi,1),b=hash(xi+1,yi,1),c=hash(xi,yi+1,1),d=hash(xi+1,yi+1,1);return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}
function rgb(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function ground(id,season){
 const key=id+season;if(groundCache[key])return groundCache[key];
 const S=SCENES[id],HP=root.HearthPixel,P=HP.P,SE=HP.SEASONS[season%4],G=SE.g.map(rgb);
 const w=Math.ceil(S.W/A),h=Math.ceil(S.H/A),c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d'),img=g.createImageData(w,h),d=img.data;
 const pc=['p0','p1','p2','p3','p4'].map(k=>rgb(P[k])),wa=['a0','a1','a2','a3','a4'].map(k=>rgb(P[k])),st=['s1','s2','s3'].map(k=>rgb(P[k]));
 const sky=season===3?['#b7c7d9','#d6e2ee','#eef3f8']:['#8cc7e3','#b5def0','#e2f3f6'],hill=season===2?['#8f8a45','#b5a453']:season===3?['#c9d5e2','#e3ebf2']:['#4c8f4d','#7db862'];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)*A,y=(j+.5)*A;let col;
  const n=vnoise(i/7,j/7)*.7+vnoise(i/2.5,j/2.5)*.3;// soft grass patches, like the village
  col=n<.3?G[1]:n<.62?G[2]:n<.86?G[3]:G[4];
  if(hash(i,j,3)>.992)col=rgb(SE.dots[(i+j)%3]);
  // dark woodland edge so nothing ever looks like the end of the world
  const edge=Math.min(x,S.W-x,y-(S.vista||0),S.H-y);if(edge<70&&!(S.vista&&y<S.vista))col=edge<35?G[0]:(hash(i,j,9)>.5?G[0]:G[1]);
  for(const [pts,pw] of S.paths){const dd=lineDist(pts,x,y);if(dd<pw){col=dd>pw-7?pc[1]:hash(i>>1,j>>1,5)>.8?pc[2]:pc[3];if(hash(i,j,11)>.97)col=pc[4]}}
  for(const [pts,ww] of S.water){const dd=lineDist(pts,x,y);if(dd<ww+14)col=dd<ww?(dd>ww-9?wa[2]:((j+(i>>3))%9===0&&hash(i>>2,j,2)>.5?wa[3]:wa[1])):st[hash(i,j,4)>.5?1:2]}
  if(S.bridge&&x>S.bridge.x0&&x<S.bridge.x1&&y>S.bridge.y0+40&&y<S.bridge.y1-40){const plank=Math.floor(y/12)%2;col=rgb(plank?P.w2:P.w3);if(x<S.bridge.x0+9||x>S.bridge.x1-9)col=rgb(P.w1)}
  if(S.vista&&y<S.vista){// the valley view from the lookout
   const t=y/S.vista;col=rgb(t<.35?sky[0]:t<.6?sky[1]:sky[2]);
   const ridge=150+Math.sin(x/90)*22+Math.sin(x/37)*9;if(y>ridge)col=rgb(hill[0]);
   const near=225+Math.sin(x/70+2)*16;if(y>near)col=rgb(hill[1]);
   {const cell=Math.floor(x/48),cx=cell*48+24,base=near+30;if(hash(cell,3)>.45&&Math.abs(x-cx)<15&&y<base){// a far-off cottage: walls and a pitched roof
    const roofTop=base-30,eave=base-15;if(y>=eave)col=rgb(Math.abs(x-cx)<4&&y>base-9?P.w1:P.c2);else if(y>=roofTop+Math.abs(x-cx))col=rgb(cell%2?P.r2:P.t2)}}
   if(y>300){col=rgb(P.w1);if(y>318)col=G[2]}
   if(y>40&&y<70&&Math.floor((x+season*40)/120)%3===0&&Math.abs((x%120)-60)<40-Math.abs(y-55))col=[255,255,255];
  }
  const k=(j*w+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255;
 }
 g.putImageData(img,0,0);groundCache[key]=c;return c;
}

// ------------------------------------------------------------------ setup
function setup(api){
 const W=()=>{const s=api.getState();if(!s.wilds||s.wilds.v!==1)s.wilds=clean(s.wilds);const r=s.wilds;if(r.day!==s.day){r.day=s.day;r.taken=[];r.throws=0;r.looks=0}return r};
 const has=sc=>!!SCENES[sc];
 const S=sc=>SCENES[sc];
 const season=()=>api.getState().season%4;
 const minute=()=>api.getState().minute%1440;
 const taken=id=>W().taken.includes(id);
 const fairyDay=()=>hash(api.getState().day,13)<.35;
 function visible(sp){
  if(sp.kind==='fairy')return fairyDay()&&!taken(sp.id);
  if(sp.kind==='critter'){const c=CRITTERS[sp.critter];return c&&c.when(minute(),season())}
  return true;
 }
 function walkable(sc,x,y){
  const s=S(sc);if(x<60||x>s.W-60||y<(s.vista?s.vista+60:60)||y>s.H-35)return false;
  if(s.bridge&&x>s.bridge.x0+12&&x<s.bridge.x1-12&&y>s.bridge.y0&&y<s.bridge.y1)return true;
  for(const [pts,ww] of s.water)if(lineDist(pts,x,y)<ww+8)return false;
  for(const [type,px,py] of s.props){const r=type==='tree'?34:type==='fence'?30:type==='bench'?30:type==='lamp'?12:0;if(r&&Math.abs(x-px)<r&&y>py-26&&y<py+10)return false}
  for(const sp of s.spots)if(sp.kind==='bush'&&Math.hypot(x-sp.x,(y-sp.y)*1.6)<34)return false;
  return true;
 }
 function bounds(sc){const s=S(sc);return {minx:60,maxx:s.W-60,miny:s.vista?s.vista+60:60,maxy:s.H-35}}
 function hit(sc,x,y){
  for(const sp of S(sc).spots){if(!visible(sp))continue;const r=sp.kind==='exit'?90:sp.kind==='bush'?62:58;if(Math.hypot(x-sp.x,y-(sp.y-28))<r)return sp}
  return null;
 }
 function approach(sc,sp){
  const cands=[[0,50],[0,62],[-60,30],[60,30],[0,-50],[-75,0],[75,0]];
  for(const [dx,dy] of cands){const p={x:sp.x+dx,y:sp.y+dy};if(walkable(sc,p.x,p.y))return p}
  return S(sc).spawn;
 }
 function enter(sc){const r=W();if(!r.visits.includes(sc)){r.visits.push(sc);api.notify(S(sc).name+' — a new place to explore! ✨')}api.save()}
 // ---------------- interactions
 function act(sc,sp){
  const r=W(),s=api.getState();
  if(sp.kind==='exit')return api.leave(sc);
  if(sp.kind==='bush'){
   if(taken(sp.id))return api.notify('This bush is picked clean. It will be full again tomorrow. 🌱');
   const kind=BERRY_KIND[season()];
   return root.HearthWildsGames.berries({showModal:api.showModal,closeModal:api.closeModal,kind,done:res=>{
    if(!res)return;r.taken.push(sp.id);const n=Math.max(1,Math.round(res.picked/3));r.berries+=n;api.addIngredient('berry',n);api.changeNeed('fun',4);
    api.notify('🍓 You picked '+res.picked+' '+kind.name+(res.lost?' (the robin got '+res.lost+')':'')+'. +'+n+' berries in your pantry.');api.save()}});
  }
  if(sp.kind==='herb'){if(taken(sp.id))return api.notify('You already gathered herbs here today.');r.taken.push(sp.id);api.addIngredient('herb',2);api.notify('🌿 Fragrant wild herbs! +2 herbs in your pantry.');api.save();return}
  if(sp.kind==='honey'){if(taken(sp.id))return api.notify('The bees are busy refilling the comb. Come back tomorrow. 🐝');
   if(season()===3)return api.notify('The bees are tucked in for winter. Come back in spring. ❄️');
   r.taken.push(sp.id);api.addIngredient('honey',2);api.notify('🍯 A drip of golden honey from the old oak. +2 honey.');api.save();return}
  if(sp.kind==='fairy'){r.taken.push(sp.id);r.fairy++;const c=15+Math.floor(hash(s.day,5)*20);api.coins(c);api.changeNeed('fun',8);
   api.notify('🍄 A fairy ring! You make a wish… and find '+c+' coins in the moss.');api.save();return}
  if(sp.kind==='skip')return root.HearthWildsGames.skip({showModal:api.showModal,closeModal:api.closeModal,best:r.best,throws:r.throws,done:res=>{
    if(!res)return;r.throws++;api.changeNeed('fun',3);let msg='💧 '+res.skips+' skip'+(res.skips===1?'':'s')+'!';
    if(res.skips>r.best){const prize=res.skips>=5?(res.skips-r.best)*6:0;msg+=' A new personal best'+(prize?' (+'+prize+' coins)':'')+'!';r.best=res.skips;if(prize)api.coins(prize)}
    api.notify(msg);api.save()}});
  if(sp.kind==='shallow'){if(taken(sp.id))return api.notify('You have already searched these shallows today.');r.taken.push(sp.id);
   const tot=STONES.reduce((a,b)=>a+b.w,0);let roll=hash(s.day,sp.x,sp.y)*tot,pick=STONES[0];for(const st of STONES){roll-=st.w;if(roll<=0){pick=st;break}}
   const first=!r.stones[pick.id];r.stones[pick.id]=(r.stones[pick.id]||0)+1;if(first)api.coins(10);
   api.notify(pick.icon+' You found a '+pick.name.toLowerCase()+' in the shallows'+(first?' — new for your collection! (+10 coins)':'.'));api.save();return}
  if(sp.kind==='critter'){const c=CRITTERS[sp.critter],first=!r.critters.includes(sp.critter);if(first){r.critters.push(sp.critter);api.coins(12)}
   api.notify(c.icon+' '+c.name+'. '+c.note+(first?' New in your Brook Journal! (+12 coins)':''));api.changeNeed('fun',2);api.save();return}
  if(sp.kind==='spyglass'){if(r.looks>=3)return api.notify('Your eyes need a rest. The spyglass will be here tomorrow. 🔭');
   return root.HearthWildsGames.spy({showModal:api.showModal,closeModal:api.closeModal,season:season(),minute:minute(),seen:r.seen,done:res=>{
    if(!res)return;r.looks++;const fresh=res.spotted.filter(x=>!r.seen.includes(x));r.seen.push(...fresh);api.changeNeed('fun',6);
    if(fresh.length)api.coins(fresh.length*20);
    api.notify(res.spotted.length?'🔭 You spotted '+res.spotted.length+' animal'+(res.spotted.length>1?'s':'')+(fresh.length?', '+fresh.length+' new for your field journal (+'+fresh.length*20+' coins)!':'.'):'🔭 Nothing showed itself this time. Try another hour of the day.');api.save()}});}
  if(sp.kind==='bench'){api.changeNeed('energy',8);api.changeNeed('fun',4);return api.notify('☀️ Poppy soaks up the view for a while. A little more rested.')}
  if(sp.kind==='flowers'){if(taken(sp.id))return api.notify('You already picked a posy today. 🌸');r.taken.push(sp.id);api.changeNeed('fun',6);api.changeNeed('social',3);
   return api.notify('🌸 A little posy of wildflowers. It brightens the whole walk home.')}
 }
 // ---------------- drawing (world units, on the pixel canvas)
 function drawGround(g,sc,tick){
  const s=S(sc),HP=root.HearthPixel;if(!HP?.ready)return false;
  g.fillStyle=HP.P.g0;g.fillRect(-400,-400,s.W+800,s.H+800);
  g.drawImage(ground(sc,season()),0,0,Math.ceil(s.W/A)*A,Math.ceil(s.H/A)*A);
  if(s.water.length)drawWaterLife(g,s,tick);
  if(s.bridge)drawBridgeRails(g,s);
  return true;
 }
 function drawWaterLife(g,s,tick){const HP=root.HearthPixel,P=HP.P;
  for(const [x,y] of [[260,628],[640,660],[880,585]]){g.fillStyle=P.l2;g.fillRect(snap(x-12),snap(y-3),24,9);g.fillStyle=P.l3;g.fillRect(snap(x-9),snap(y-6),12,6);if(season()<3&&(x|0)%2===0){g.fillStyle=P.fp;g.fillRect(snap(x+3),snap(y-6),6,6)}}
  for(let i=0;i<9;i++){const ph=(tick*.6+i*.37)%1,x=(i*131+tick*24)%(s.W+120)-60,y=lineY(s.water[0][0],x);g.fillStyle=P.a4;g.globalAlpha=1-ph;g.fillRect(snap(x),snap(y-8+i%3*9),9,3);g.globalAlpha=1}
 }
 function lineY(pts,x){for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i];if(x>=ax&&x<=bx)return ay+(by-ay)*(x-ax)/(bx-ax||1)}return pts[0][1]}
 function drawBridgeRails(g,s){const P=root.HearthPixel.P,b=s.bridge;g.fillStyle=P.w0;for(const x of [b.x0+3,b.x1-9]){g.fillRect(x,b.y0+40,6,b.y1-b.y0-80);for(let y=b.y0+40;y<b.y1-40;y+=36)g.fillRect(x-3,y,12,12)}}
 const entities=sc=>[...S(sc).props.map(([type,x,y,kind])=>({prop:true,type,x,y,kind})),...S(sc).spots.filter(sp=>sp.kind!=='exit'&&visible(sp)).map(sp=>({spot:sp,x:sp.x,y:sp.y}))];
 function drawLayer(g,sc,tick,front,py){// props and spots, y-sorted around the player
  const HP=root.HearthPixel;if(!HP?.ready)return;
  const list=entities(sc).filter(e=>front?e.y>py:e.y<=py).sort((a,b)=>a.y-b.y);
  for(const e of list){if(e.prop)HP.drawProp(g,{type:e.type,x:e.x,y:e.y,kind:e.kind},season(),tick);else drawSpot(g,sc,e.spot,tick)}
  if(front)drawExit(g,S(sc));
 }
 function drawExit(g,s){const P=root.HearthPixel.P,e=s.spots.find(x=>x.kind==='exit');if(!e)return;
  g.fillStyle=P.w1;g.fillRect(snap(e.x-3),snap(e.y-60),6,48);g.fillStyle=P.c3;g.fillRect(snap(e.x-63),snap(e.y-84),126,30);g.fillStyle=P.w1;g.fillRect(snap(e.x-63),snap(e.y-57),126,3);
  g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText('↓ '+e.label.toUpperCase(),e.x,e.y-63);g.textAlign='left'}
 function drawSpot(g,sc,sp,tick){
  const HP=root.HearthPixel,P=HP.P,x=snap(sp.x),y=snap(sp.y),bob=Math.round(Math.sin(tick*3+sp.x)*1)*A;
  if(sp.kind==='bush'){HP.drawProp(g,{type:'shrub',x,y,kind:sp.x%2},season(),tick);
   if(!taken(sp.id)){const k=BERRY_KIND[season()];for(let i=0;i<7;i++){const bx=x-27+Math.floor(hash(sp.x,i)*54/A)*A,by=y-48+Math.floor(hash(sp.y,i)*33/A)*A;g.fillStyle=P.out;g.fillRect(bx-3,by-3,12,12);g.fillStyle=k.c[0];g.fillRect(bx,by,6,6);g.fillStyle=k.c[1];g.fillRect(bx,by,3,3)}}
   return}
  if(sp.kind==='herb'){if(taken(sp.id))return;for(let i=0;i<5;i++){const hx=x-15+i*6,hh=12+((i*7)%3)*6;g.fillStyle=P.l1;g.fillRect(hx,y-hh,3,hh);g.fillStyle=i%2?P.l3:P.l4;g.fillRect(hx-3,y-hh,9,6)}return}
  if(sp.kind==='honey'){HP.drawProp(g,{type:'tree',x,y,kind:2},season(),tick);if(season()<3&&!taken(sp.id)){g.fillStyle=P.out;g.fillRect(x+6,y-93,27,30);g.fillStyle=P.gold;g.fillRect(x+9,y-90,21,24);g.fillStyle=P.gold2;g.fillRect(x+12,y-87,9,6);g.fillStyle=P.h1;g.fillRect(x+9,y-75,21,3);
    for(let i=0;i<3;i++){const a=tick*4+i*2.1;g.fillStyle=P.fy;g.fillRect(snap(x+20+Math.cos(a)*24),snap(y-80+Math.sin(a*1.3)*15),6,3)}}return}
  if(sp.kind==='fairy'){for(let i=0;i<7;i++){const a=i/7*Math.PI*2,mx=snap(x+Math.cos(a)*42),my=snap(y+Math.sin(a)*18);g.fillStyle=P.c3;g.fillRect(mx-3,my-9,6,9);g.fillStyle=P.fr;g.fillRect(mx-9,my-15,18,9);g.fillStyle=P.fw;g.fillRect(mx-3,my-12,3,3)}
   g.fillStyle=P.warm2;g.globalAlpha=.5+.5*Math.sin(tick*3);g.fillRect(snap(x-3),snap(y-30)+bob,6,6);g.globalAlpha=1;return}
  if(sp.kind==='skip'){g.fillStyle=P.s1;g.fillRect(x-45,y-12,90,21);g.fillStyle=P.s3;g.fillRect(x-39,y-18,78,15);g.fillStyle=P.s4;g.fillRect(x-30,y-18,30,3);
   for(let i=0;i<3;i++){g.fillStyle=P.s2;g.fillRect(x+48+i*12,y-3-(i%2)*6,9,6)}return}
  if(sp.kind==='shallow'){if(taken(sp.id))return;const tw=(Math.floor(tick*4+sp.x)%4);g.fillStyle=P.fw;if(tw<2){g.fillRect(x-3,y-15,6,18);g.fillRect(x-9,y-9,18,6)}else g.fillRect(x-3,y-9,6,6);return}
  if(sp.kind==='critter'){const c=sp.critter;
   if(c==='frog'){g.fillStyle=P.out;g.fillRect(x-12,y-15,24,15);g.fillStyle=P.l3;g.fillRect(x-9,y-12,18,9);g.fillStyle=P.fw;g.fillRect(x-9,y-18,6,6);g.fillRect(x+3,y-18,6,6);g.fillStyle=P.eye;g.fillRect(x-6,y-15,3,3);g.fillRect(x+6,y-15,3,3)}
   if(c==='crayfish'){g.fillStyle=P.s2;g.fillRect(x-21,y-15,42,15);g.fillStyle=P.fr;g.fillRect(x-6+Math.round(Math.sin(tick*2))*3,y-6,15,6);g.fillRect(x-12,y-9,6,3)}
   if(c==='kingfisher'){g.fillStyle=P.w1;g.fillRect(x-24,y-45,48,6);g.fillStyle=P.out;g.fillRect(x-9,y-63,21,18);g.fillStyle=P.fb;g.fillRect(x-6,y-60,15,9);g.fillStyle=P.fo;g.fillRect(x-6,y-51,15,6);g.fillStyle=P.out;g.fillRect(x+12,y-57,9,3)}
   if(c==='dragonfly'){const dx=Math.round(Math.sin(tick*1.7)*8)*A,dy=Math.round(Math.cos(tick*2.3)*4)*A;g.fillStyle=P.t2;g.fillRect(x+dx-12,y+dy-45,24,3);g.fillStyle=P.a4;g.fillRect(x+dx-9,y+dy-51,6,6);g.fillRect(x+dx+3,y+dy-51,6,6)}
   return}
  if(sp.kind==='spyglass'){g.fillStyle=P.w0;g.fillRect(x-3,y-45,6,45);g.fillRect(x-15,y-3,30,6);g.fillStyle=P.out;g.fillRect(x-24,y-63,48,18);g.fillStyle=P.gold;g.fillRect(x-21,y-60,42,12);g.fillStyle=P.gold2;g.fillRect(x-18,y-60,24,3);g.fillStyle=P.a3;g.fillRect(x-30,y-60,9,12);return}
  if(sp.kind==='bench'){HP.drawProp(g,{type:'bench',x,y,kind:0},season(),tick);return}
  if(sp.kind==='flowers'){if(taken(sp.id))return;const cs=[P.fp,P.fy,P.fl,P.fw,P.fo];for(let i=0;i<9;i++){const fx=x-36+Math.floor(hash(i,4)*72/A)*A,fy=y-6-Math.floor(hash(i,9)*24/A)*A;g.fillStyle=P.l1;g.fillRect(fx+3,fy,3,9);g.fillStyle=cs[i%5];g.fillRect(fx,fy-6,9,6)}return}
 }
 function lamps(sc){return S(sc).props.filter(p=>p[0]==='lamp').map(([type,x,y])=>({type,x,y}))}
 function siteToScene(site){return SITE_OF[site]||null}
 function sceneToSite(sc){return Object.keys(SITE_OF).find(k=>SITE_OF[k]===sc)}
 function journal(){const r=W();return {
  berries:r.berries,fairy:r.fairy,best:r.best,
  stones:STONES.map(s=>({...s,count:r.stones[s.id]||0})),
  critters:Object.entries(CRITTERS).map(([id,c])=>({id,...c,seen:r.critters.includes(id)})),
  animals:root.HearthWildsGames?root.HearthWildsGames.SPECIES.map(a=>({...a,seen:r.seen.includes(a.id)})):[]}}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,siteToScene,sceneToSite,journal,clean,state:W};
}
root.HearthWilds={setup,clean,SCENES,STONES,CRITTERS,BERRY_KIND};
})(typeof window!=='undefined'?window:globalThis);
