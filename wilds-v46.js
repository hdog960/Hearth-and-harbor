/* Hearth & Harbor v4.6 — the Cloverbank Wilds as one big loop.
 * A horseshoe of wild country wraps around the grove trail. Each grove sign opens onto its part:
 *   Berry Hollow sign      → the west woods (berry bushes, herbs, the honey oak, a fairy ring)
 *   Sunbeam Lookout sign   → the heights across the top (spyglass, Moss's camp, the wishing well)
 *   Whispering Brook sign  → the river valley down the east side (skipping rock, shallows, critters,
 *                            a quiet fishing bend)
 * …and you can walk the whole way round. New to the loop: Moss the wandering forager (buys your finds,
 * sells rare seeds), three buried-treasure dig spots a day, a wishing well with daily blessings,
 * fireflies after dark, a campfire for roasting snacks, and river fishing.
 * Same pixel grid as the village (1 art px = 3 units). Saved as state.wilds (v1 fields kept). */
(function(root){
'use strict';
const A=3,WW=2200,WH=1900;
const hash=(a,b=0,c=0)=>{const x=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return x-Math.floor(x)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const snap=v=>Math.round(v/A)*A;
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/l;t=clamp(t,0,1);return Math.hypot(px-ax-t*dx,py-ay-t*dy)}
function lineDist(pts,x,y){let d=1e9;for(let i=1;i<pts.length;i++)d=Math.min(d,segDist(x,y,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1]));return d}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);
 const a=hash(xi,yi,1),b=hash(xi+1,yi,1),c=hash(xi,yi+1,1),d=hash(xi+1,yi+1,1);return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];

// ------------------------------------------------------------------ the map
const CORE={x0:720,x1:1480,y0:730};          // the grove itself, seen from outside as deep forest
const VISTA={x0:820,x1:1380,y:290};           // the valley view north of the heights
const PATHS=[
 [[[330,1900],[330,1600],[380,1200],[330,850],[400,560],[620,430],[900,450],[1100,470],[1350,440],[1600,470],[1660,700],[1620,1050],[1650,1400],[1620,1900]],46],
 [[[1100,720],[1100,470]],40],[[[1100,470],[1100,330]],36],[[[700,430],[700,330]],30],[[[1500,450],[1500,390]],28],[[[1620,1700],[1720,1720]],26]];
const RIVER=[[[1880,-60],[1860,300],[1900,620],[1860,950],[1880,1300],[1850,1650],[1870,1980]],78];
const BRANCH=[[[1880,1150],[1700,1160],[1560,1150],[1440,1170]],34];
const BRIDGES=[{x0:1580,x1:1680,y0:1100,y1:1210,dir:'v'}];
const BERRY_KIND=[{name:'strawberries',c:['#dc5d58','#f08b84']},{name:'blueberries',c:['#4a6fb8','#77a4de']},{name:'blackberries',c:['#3d3056','#7f679e']},{name:'frost berries',c:['#b9e0e6','#ffffff']}];
const SPOTS=[
 // the west woods
 ...[[200,1500],[500,1420],[200,1240],[540,1150],[170,980],[520,920],[230,760],[560,660]].map(([x,y],i)=>({id:'b'+i,kind:'bush',x,y})),
 {id:'herb1',kind:'herb',x:480,y:1660},{id:'herb2',kind:'herb',x:150,y:1370},{id:'honey',kind:'honey',x:620,y:1290},{id:'fairy',kind:'fairy',x:250,y:560},
 // the heights
 {id:'spy',kind:'spyglass',x:1100,y:330,label:'Spyglass'},{id:'bench',kind:'bench',x:950,y:380},{id:'flowers',kind:'flowers',x:1290,y:400},
 {id:'moss',kind:'moss',x:700,y:330,label:'Moss’s camp'},{id:'fire',kind:'fire',x:790,y:395,label:'Campfire'},{id:'well',kind:'well',x:1500,y:380,label:'Wishing well'},{id:'easel',kind:'easel',x:1200,y:385,label:'Postcard easel'},
 // the river valley
 {id:'skip',kind:'skip',x:1720,y:1000,label:'Skipping rock'},{id:'fish',kind:'fishing',x:1745,y:1730,label:'Quiet bend'},
 {id:'sh1',kind:'shallow',x:1770,y:760},{id:'sh2',kind:'shallow',x:1770,y:1390},{id:'sh3',kind:'shallow',x:1765,y:1560},
 {id:'frog',kind:'critter',x:1830,y:1260,critter:'frog'},{id:'cray',kind:'critter',x:1760,y:1480,critter:'crayfish'},{id:'king',kind:'critter',x:1745,y:600,critter:'kingfisher'},{id:'drag',kind:'critter',x:1520,y:1120,critter:'dragonfly'},
 // the three ways back to the grove trail
 {id:'exitB',kind:'exit',x:330,y:1850,site:'berries',label:'Grove trail'},{id:'exitL',kind:'exit',x:1100,y:700,site:'lookout',label:'Grove trail'},{id:'exitR',kind:'exit',x:1620,y:1850,site:'brook',label:'Grove trail'}];
const ENTRY={berries:{x:330,y:1760},lookout:{x:1100,y:610},brook:{x:1620,y:1760}};
const DIGS=[[260,1680],[460,1300],[120,1100],[600,1020],[350,690],[150,420],[520,280],[900,560],[1260,560],[1650,300],[1960,420],[1570,860],[1560,1300],[1700,1600],[440,1500],[1350,320]];
const FLIES=[[300,1050],[480,1250],[250,700],[880,520],[1230,600],[1420,520],[1580,960],[1560,1500],[420,880],[1000,560]];
// props, laid out procedurally so the woods feel thick and the edges never end in nothing
function buildProps(){const P=[],tree=(x,y,k)=>P.push(['tree',x,y,k]);
 for(let y=820;y<WH+60;y+=105){tree(CORE.x0+40,y,(y/105|0)%3);tree(CORE.x1-40,y+50,(y/105|0)%3)}
 for(let x=CORE.x0+40;x<CORE.x1;x+=110)tree(x,CORE.y0+60+(x%3)*14,(x/110|0)%3);
 for(let y=200;y<WH+60;y+=120){tree(70,y,(y/120|0)%3);}
 for(let x=120;x<VISTA.x0-40;x+=120)tree(x,170,(x/120|0)%3);for(let x=VISTA.x1+60;x<1780;x+=120)tree(x,170,(x/120|0)%3);
 for(let y=200;y<WH+60;y+=115)tree(2080,y,(y/115|0)%3);
 for(let i=0;i<28;i++){const x=110+hash(i,2)*(WW-220),y=180+hash(i,5)*(WH-260);if(!(x>CORE.x0-60&&x<CORE.x1+60&&y>CORE.y0-40)&&lineDist(PATHS[0][0],x,y)>80&&lineDist(RIVER[0],x,y)>120)P.push(['flower',x,y,i%5])}
 for(const x of [VISTA.x0+40,VISTA.x0+130,VISTA.x0+220,VISTA.x1-220,VISTA.x1-130,VISTA.x1-40])P.push(['fence',x,VISTA.y+20,0]);
 for(const [x,y] of [[380,1560],[360,1000],[520,470],[1300,470],[1590,760],[1600,1450]])P.push(['lamp',x,y,0]);
 return P}
const PROPS=buildProps();
const CRITTERS={frog:{name:'Spotted Frog',icon:'🐸',when:(m,s)=>s<3,note:'Sunning on a lily pad.'},crayfish:{name:'Brook Crayfish',icon:'🦞',when:()=>true,note:'Tucked under a mossy stone.'},
 kingfisher:{name:'Kingfisher',icon:'🐦',when:m=>m>=360&&m<660,note:'A flash of blue, mornings only.'},dragonfly:{name:'Jewel Dragonfly',icon:'🪰',when:(m,s)=>s===1&&m>=600&&m<1080,note:'Summer afternoons over the reeds.'}};
const STONES=[{id:'pebble',name:'River pebble',icon:'🪨',w:40,price:3},{id:'quartz',name:'Milky quartz',icon:'💎',w:20,price:10},{id:'heart',name:'Heart stone',icon:'💗',w:12,price:18},{id:'jade',name:'River jade',icon:'💚',w:10,price:24},{id:'amber',name:'Amber drop',icon:'🟠',w:8,price:30},{id:'fossil',name:'Tiny fossil',icon:'🐚',w:6,price:40},{id:'star',name:'Star stone',icon:'⭐',w:4,price:60}];
const RELICS=[{id:'coin',name:'Old silver coin',icon:'🪙'},{id:'button',name:'Brass button',icon:'🔘'},{id:'pipe',name:'Clay pipe',icon:'🪈'},{id:'arrow',name:'Flint arrowhead',icon:'🔺'},{id:'bottle',name:'Blue glass bottle',icon:'🧴'},{id:'teapot',name:'Tiny teapot',icon:'🫖'},{id:'key',name:'Music-box key',icon:'🗝'},{id:'ring',name:'Gold ring',icon:'💍'}];
const SEEDS=[{id:'moonmelon',name:'Moonmelon seeds',price:40,note:'Grows in any season · sells for 120'},{id:'starberry',name:'Starberry seeds',price:30,note:'Spring to autumn · 6 berries, fruits again'},{id:'sunpetal',name:'Sunpetal seeds',price:22,note:'Any season · 2 nights · sells for 55'}];
const BLESSINGS=[{id:'grow',icon:'🌱',text:'Green thumb: watered crops grow an extra night tonight.'},{id:'berries',icon:'🍓',text:'Forager’s luck: double berries from every bush today.'},{id:'fortune',icon:'🪙',text:'A little fortune is waiting for you tomorrow morning.'}];

function clean(raw){
 const r=raw&&typeof raw==='object'?raw:{},n=(v,max=9999)=>Number.isFinite(+v)?clamp(Math.floor(+v),0,max):0;
 const ids=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&ok(x)))].slice(0,80):[];
 const bag=(o,list,max=999)=>{const b={};for(const s of list)if(o&&o[s.id])b[s.id]=n(o[s.id],max);return b};
 return {v:1,day:n(r.day),taken:ids(r.taken,x=>/^[a-z0-9]{2,8}$/.test(x)),stones:bag(r.stones,STONES),relics:bag(r.relics,RELICS),critters:ids(r.critters,x=>!!CRITTERS[x]),
  seen:ids(r.seen,x=>/^[a-z]{2,14}$/.test(x)),best:n(r.best,40),throws:n(r.throws,99),looks:n(r.looks,9),berries:n(r.berries,99999),fairy:n(r.fairy,999),
  visits:ids(r.visits,x=>/^[a-z]{3,10}$/.test(x)),jars:n(r.jars,999),flies:ids(r.flies,x=>/^f\d{1,2}$/.test(x)),wish:n(r.wish),blessing:typeof r.blessing==='string'&&BLESSINGS.some(b=>b.id===r.blessing)?r.blessing:'',
  digs:n(r.digs,9999),sold:n(r.sold,999999)};
}
// ------------------------------------------------------------------ pixel ground (cached per season)
const groundCache={};
function ground(season){
 if(groundCache[season])return groundCache[season];
 const HP=root.HearthPixel,P=HP.P,SE=HP.SEASONS[season%4],G=SE.g.map(rgb);
 const w=Math.ceil(WW/A),h=Math.ceil(WH/A),c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d'),img=g.createImageData(w,h),d=img.data;
 const pc=['p0','p1','p2','p3','p4'].map(k=>rgb(P[k])),wa=['a0','a1','a2','a3','a4'].map(k=>rgb(P[k])),st=['s1','s2','s3'].map(k=>rgb(P[k]));
 const sky=season===3?['#b7c7d9','#d6e2ee','#eef3f8']:['#8cc7e3','#b5def0','#e2f3f6'],hill=season===2?['#8f8a45','#b5a453']:season===3?['#c9d5e2','#e3ebf2']:['#4c8f4d','#7db862'];
 const canopy=season===3?['#9fb3c4','#c9d5e2','#e3ebf2']:season===2?['#6d4a2e','#a05f2c','#c88a3a']:['#1f4536','#2d5a47','#3e7a52'];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)*A,y=(j+.5)*A;let col;
  const nz=vnoise(i/7,j/7)*.7+vnoise(i/2.5,j/2.5)*.3;col=nz<.3?G[1]:nz<.62?G[2]:nz<.86?G[3]:G[4];
  if(hash(i,j,3)>.992)col=rgb(SE.dots[(i+j)%3]);
  const core=x>CORE.x0&&x<CORE.x1&&y>CORE.y0;
  const edge=Math.min(x,WW-x,WH-y,y);
  if(core||edge<60){const k=vnoise(i/3,j/3);col=rgb(canopy[k<.35?0:k<.7?1:2])}
  else if(x>CORE.x0-30&&x<CORE.x1+30&&y>CORE.y0-30)col=G[0];
  for(const [pts,pw] of PATHS){const dd=lineDist(pts,x,y);if(dd<pw&&!core){col=dd>pw-7?pc[1]:vnoise(i/2,j/2)>.75?pc[2]:pc[3];if(hash(i,j,11)>.97)col=pc[4]}}
  for(const [pts,ww] of [RIVER,BRANCH]){const dd=lineDist(pts,x,y);if(dd<ww+14&&!(core&&dd>ww))col=dd<ww?(dd>ww-9?wa[2]:((j+(i>>3))%9===0&&hash(i>>2,j,2)>.5?wa[3]:dd<ww*.45?wa[0]:wa[1])):st[hash(i,j,4)>.5?1:2]}
  for(const b of BRIDGES)if(x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1){col=rgb(Math.floor(y/12)%2?P.w2:P.w3);if(x<b.x0+9||x>b.x1-9)col=rgb(P.w1)}
  if(x>VISTA.x0&&x<VISTA.x1&&y<VISTA.y){const t=y/VISTA.y;col=rgb(t<.3?sky[0]:t<.55?sky[1]:sky[2]);
   const ridge=135+Math.sin(x/90)*20+Math.sin(x/37)*8;if(y>ridge)col=rgb(hill[0]);const near=205+Math.sin(x/70+2)*14;if(y>near)col=rgb(hill[1]);
   {const cell=Math.floor(x/48),cx=cell*48+24,base=near+30;if(hash(cell,3)>.45&&Math.abs(x-cx)<15&&y<base){const roofTop=base-30,eave=base-15;if(y>=eave)col=rgb(Math.abs(x-cx)<4&&y>base-9?P.w1:P.c2);else if(y>=roofTop+Math.abs(x-cx))col=rgb(cell%2?P.r2:P.t2)}}
   if(y>40&&y<66&&Math.floor((x+season*40)/120)%3===0&&Math.abs((x%120)-60)<36-Math.abs(y-53))col=[255,255,255];
   if(y>VISTA.y-18)col=rgb(P.w1)}
  const k=(j*w+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255;
 }
 g.putImageData(img,0,0);groundCache[season]=c;return c;
}

// ------------------------------------------------------------------ setup
function setup(api){
 const W=()=>{const s=api.getState();if(!s.wilds||s.wilds.v!==1)s.wilds=clean(s.wilds);const r=s.wilds;if(r.day!==s.day){r.day=s.day;r.taken=[];r.throws=0;r.looks=0;r.flies=[];if(r.wish!==s.day-1)r.blessing=''}return r};
 const season=()=>api.getState().season%4,minute=()=>api.getState().minute%1440,day=()=>api.getState().day;
 const taken=id=>W().taken.includes(id);
 const night=()=>{const m=minute();return m>=1200||m<240};
 const fairyDay=()=>hash(day(),13)<.35;
 const todaysDigs=()=>{const out=[],d=day();for(let k=0;out.length<3&&k<40;k++){const i=Math.floor(hash(d,k,7)*DIGS.length);if(!out.includes(i))out.push(i)}return out.map(i=>({id:'dig'+i,kind:'dig',x:DIGS[i][0],y:DIGS[i][1]}))};
 const flies=()=>night()?FLIES.map(([x,y],i)=>({id:'f'+i,kind:'firefly',x,y})).filter(f=>!W().flies.includes(f.id)):[];
 const allSpots=()=>[...SPOTS,...todaysDigs(),...flies()];
 function visible(sp){
  if(sp.kind==='fairy')return fairyDay()&&!taken(sp.id);
  if(sp.kind==='dig')return !taken(sp.id);
  if(sp.kind==='critter'){const c=CRITTERS[sp.critter];return c&&c.when(minute(),season())}
  if(sp.kind==='moss')return minute()>=480&&minute()<1200;
  return true;
 }
 let entry='berries',exitSite='berries';
 const has=sc=>sc==='wilds';
 const S=()=>({name:'Cloverbank Wilds',title:'✦ CLOVERBANK WILDS ✦',prompt:'WALK THE WHOLE LOOP · BERRIES, THE HEIGHTS AND THE RIVER',W:WW,H:WH,spawn:ENTRY[entry]||ENTRY.berries});
 function walkable(sc,x,y){
  if(x<70||x>WW-70||y<150||y>WH-30)return false;
  if(x>VISTA.x0-20&&x<VISTA.x1+20&&y<VISTA.y+50)return false;
  if(x>CORE.x0-10&&x<CORE.x1+10&&y>CORE.y0-12)return false;
  for(const b of BRIDGES)if(x>b.x0+12&&x<b.x1-12&&y>b.y0-10&&y<b.y1+10)return true;
  if(lineDist(RIVER[0],x,y)<RIVER[1]+8||lineDist(BRANCH[0],x,y)<BRANCH[1]+8)return false;
  for(const [type,px,py] of PROPS){const r=type==='tree'?34:type==='fence'?30:type==='lamp'?12:0;if(r&&Math.abs(x-px)<r&&y>py-26&&y<py+10)return false}
  for(const sp of SPOTS)if((sp.kind==='bush'||sp.kind==='well'||sp.kind==='moss')&&Math.hypot(x-sp.x,(y-sp.y)*1.6)<36)return false;
  return true;
 }
 const bounds=()=>({minx:70,maxx:WW-70,miny:150,maxy:WH-30});
 function hit(sc,x,y){let best=null,bd=1e9;for(const sp of allSpots()){if(!visible(sp))continue;const r=sp.kind==='exit'?90:sp.kind==='firefly'?46:sp.kind==='bush'||sp.kind==='moss'?62:56,d=Math.hypot(x-sp.x,y-(sp.y-28));if(d<r&&d<bd){bd=d;best=sp}}return best}
 function approach(sc,sp){for(const [dx,dy] of [[0,50],[0,62],[-60,30],[60,30],[0,-50],[-75,0],[75,0],[-90,40],[90,40]]){const p={x:sp.x+dx,y:sp.y+dy};if(walkable(sc,p.x,p.y))return p}return ENTRY[entry]}
 function enter(sc){const r=W();if(!r.visits.includes('wilds')){r.visits.push('wilds');api.notify('The Cloverbank Wilds wrap all the way around the grove. Explore the whole loop! ✨')}api.save()}
 // ---------------- interactions
 const games=()=>root.HearthWildsGames;
 function act(sc,sp){
  const r=W(),s=api.getState();
  if(sp.kind==='exit'){exitSite=sp.site;return api.leave()}
  if(sp.kind==='bush'){if(taken(sp.id))return api.notify('This bush is picked clean. It will be full again tomorrow. 🌱');const kind=BERRY_KIND[season()];
   return games().berries({showModal:api.showModal,closeModal:api.closeModal,kind,done:res=>{if(!res)return;r.taken.push(sp.id);let n=Math.max(1,Math.round(res.picked/3));if(r.blessing==='berries')n*=2;r.berries+=n;api.addIngredient('berry',n);api.changeNeed('fun',4);
    api.notify('🍓 You picked '+res.picked+' '+kind.name+(res.lost?' (the robin got '+res.lost+')':'')+'. +'+n+' berries in your pantry'+(r.blessing==='berries'?' (forager’s luck!)':'')+'.');api.save()}})}
  if(sp.kind==='herb'){if(taken(sp.id))return api.notify('You already gathered herbs here today.');r.taken.push(sp.id);api.addIngredient('herb',2);api.notify('🌿 Fragrant wild herbs! +2 herbs in your pantry.');api.save();return}
  if(sp.kind==='honey'){if(taken(sp.id))return api.notify('The bees are busy refilling the comb. Come back tomorrow. 🐝');if(season()===3)return api.notify('The bees are tucked in for winter. Come back in spring. ❄️');
   r.taken.push(sp.id);api.addIngredient('honey',2);api.notify('🍯 A drip of golden honey from the old oak. +2 honey.');api.save();return}
  if(sp.kind==='fairy'){r.taken.push(sp.id);r.fairy++;const c=15+Math.floor(hash(s.day,5)*20);api.coins(c);api.changeNeed('fun',8);api.notify('🍄 A fairy ring! You make a wish… and find '+c+' coins in the moss.');api.save();return}
  if(sp.kind==='skip')return games().skip({showModal:api.showModal,closeModal:api.closeModal,best:r.best,throws:r.throws,done:res=>{if(!res)return;r.throws++;api.changeNeed('fun',3);let msg='💧 '+res.skips+' skip'+(res.skips===1?'':'s')+'!';
    if(res.skips>r.best){const prize=res.skips>=5?(res.skips-r.best)*6:0;msg+=' A new personal best'+(prize?' (+'+prize+' coins)':'')+'!';r.best=res.skips;if(prize)api.coins(prize)}api.notify(msg);api.save()}});
  if(sp.kind==='shallow'){if(taken(sp.id))return api.notify('You have already searched these shallows today.');r.taken.push(sp.id);const pick=rollStone(s.day,sp.x+sp.y),first=!r.stones[pick.id];r.stones[pick.id]=(r.stones[pick.id]||0)+1;if(first)api.coins(10);
   api.notify(pick.icon+' You found a '+pick.name.toLowerCase()+' in the shallows'+(first?' (new for your collection! +10 coins)':'. Moss might buy it.'));api.save();return}
  if(sp.kind==='critter'){const c=CRITTERS[sp.critter],first=!r.critters.includes(sp.critter);if(first){r.critters.push(sp.critter);api.coins(12)}
   api.notify(c.icon+' '+c.name+'. '+c.note+(first?' New in your Wilds Journal! (+12 coins)':''));api.changeNeed('fun',2);api.save();return}
  if(sp.kind==='spyglass'){if(r.looks>=3)return api.notify('Your eyes need a rest. The spyglass will be here tomorrow. 🔭');
   return games().spy({showModal:api.showModal,closeModal:api.closeModal,season:season(),minute:minute(),seen:r.seen,done:res=>{if(!res)return;r.looks++;const fresh=res.spotted.filter(x=>!r.seen.includes(x));r.seen.push(...fresh);api.changeNeed('fun',6);if(fresh.length)api.coins(fresh.length*20);
    api.notify(res.spotted.length?'🔭 You spotted '+res.spotted.length+' animal'+(res.spotted.length>1?'s':'')+(fresh.length?', '+fresh.length+' new for your field journal (+'+fresh.length*20+' coins)!':'.'):'🔭 Nothing showed itself this time. Try another hour of the day.');api.save()}})}
  if(sp.kind==='bench'){api.changeNeed('energy',8);api.changeNeed('fun',4);return api.notify('☀️ Poppy soaks up the view for a while. A little more rested.')}
  if(sp.kind==='flowers'){if(taken(sp.id))return api.notify('You already picked a posy today. 🌸');r.taken.push(sp.id);api.changeNeed('fun',6);api.changeNeed('social',3);return api.notify('🌸 A little posy of wildflowers. It brightens the whole walk.')}
  if(sp.kind==='dig'){r.taken.push(sp.id);r.digs++;return dig(sp)}
  if(sp.kind==='firefly'){if(!night())return;r.flies.push(sp.id);r.jars++;api.changeNeed('fun',2);api.save();return api.notify('✨ You catch a firefly in a jar. ('+r.jars+' glowing jars)')}
  if(sp.kind==='fishing')return api.fish();
  if(sp.kind==='fire')return campfire();
  if(sp.kind==='well')return well();
  if(sp.kind==='moss')return moss();
  if(sp.kind==='easel')return api.postcard();
 }
 function rollStone(d,salt){const tot=STONES.reduce((a,b)=>a+b.w,0);let roll=hash(d,salt,3)*tot;for(const st of STONES){roll-=st.w;if(roll<=0)return st}return STONES[0]}
 function dig(sp){const r=W(),d=day(),roll=hash(d,sp.x,sp.y);let msg;
  if(roll<.38){const c=8+Math.floor(hash(d,sp.y)*14);api.coins(c);msg='🪙 You dig up a little pouch of '+c+' coins!'}
  else if(roll<.62){const rel=RELICS[Math.floor(hash(d,sp.x,9)*RELICS.length)],first=!r.relics[rel.id];r.relics[rel.id]=(r.relics[rel.id]||0)+1;msg=rel.icon+' An old '+rel.name.toLowerCase()+'!'+(first?' New in your Wilds Journal.':' Moss collects these.')}
  else if(roll<.8){const sd=SEEDS[Math.floor(hash(d,sp.y,4)*SEEDS.length)];api.addSeed(sd.id,1);msg='🌱 A tin of '+sd.name.toLowerCase()+'! Plant them in your garden.'}
  else{const st=rollStone(d,sp.x*3),first=!r.stones[st.id];r.stones[st.id]=(r.stones[st.id]||0)+1;msg=st.icon+' A '+st.name.toLowerCase()+' glints in the soil'+(first?', new for your collection!':'.')}
  api.changeNeed('fun',4);api.save();api.notify(msg)}
 function campfire(){const p=api.getState().cooking.pantry,opts=[['berry','🍓 Toast some berries',1,14],['fish','🐟 Roast a fish',1,26],['bread','🍞 Toast some bread',1,16]].filter(o=>(p[o[0]]||0)>=o[2]);
  if(!opts.length)return api.notify('🔥 The fire crackles. Bring berries, bread or a fish to roast a snack.');
  api.showModal('wilds-fire',`<div class="hub"><header class="hub-head"><span class="hub-emblem">🔥</span><div><h2>Campfire</h2><p>Roast a quick snack far from home.</p></div></header><div class="hub-grid">${opts.map(o=>`<button data-act="wilds-roast" data-id="${o[0]}">${o[1]}<small> · Food +${o[3]}</small></button>`).join('')}</div></div>`)}
 function roast(id){const p=api.getState().cooking.pantry,food={berry:14,fish:26,bread:16}[id];if(!food||!(p[id]>0))return;p[id]--;api.changeNeed('hunger',food);api.changeNeed('fun',3);api.closeModal();api.save();api.notify('🔥 Mmm, smoky and warm. Food +'+food+'.')}
 function well(){const r=W(),s=api.getState();if(r.wish===s.day){const b=BLESSINGS.find(x=>x.id===r.blessing);return api.notify(b?b.icon+' Today’s blessing: '+b.text:'You already made a wish today.')}
  if(s.coins<5)return api.notify('A wish costs one shiny 5-coin piece.');api.coins(-5);r.wish=s.day;const b=BLESSINGS[Math.floor(hash(s.day,31)*BLESSINGS.length)];r.blessing=b.id;api.save();
  api.notify('✨ Plink! The well hums. '+b.icon+' '+b.text)}
 // morning effects of yesterday's wish (called after the day has rolled over)
 function nextDay(){const r=W(),s=api.getState();if(r.wish===s.day-1){if(r.blessing==='grow')api.growExtra();if(r.blessing==='fortune'){const c=25+Math.floor(hash(s.day,8)*25);api.coins(c);api.notify('🪙 Your wish came true: '+c+' coins sparkle on the doorstep!')}}}
 function moss(){const r=W(),s=api.getState();
  const sell=[...STONES.filter(x=>r.stones[x.id]).map(x=>({kind:'stone',id:x.id,icon:x.icon,name:x.name,count:r.stones[x.id],price:x.price})),...RELICS.filter(x=>r.relics[x.id]).map(x=>({kind:'relic',id:x.id,icon:x.icon,name:x.name,count:r.relics[x.id],price:55})),...(r.jars?[{kind:'jar',id:'jar',icon:'✨',name:'Firefly jar',count:r.jars,price:8}]:[])];
  const line=['“Ah, a fellow wanderer. What treasures have you found?”','“The river gives up its secrets to patient folk.”','“I’ve walked every path in this valley. Twice.”','“Plant one of these and see what the moon thinks of it.”'][s.day%4];
  api.showModal('wilds-moss',`<div class="hub"><header class="hub-head"><span class="hub-emblem">🎒</span><div><h2>Moss, the wanderer</h2><p>${line}</p></div></header>
   <h3>Moss buys</h3>${sell.length?`<ul class="hub-memories">${sell.map(x=>`<li><strong>${x.icon} ${x.name} ×${x.count}</strong><small><button data-act="wilds-sell" data-id="${x.kind}:${x.id}">Sell one · ${x.price} coins</button></small></li>`).join('')}</ul>`:'<p class="wj-stats">Bring pretty stones, dug-up relics or firefly jars.</p>'}
   <h3>Moss sells rare seeds</h3><ul class="hub-memories">${SEEDS.map(x=>`<li><strong>🌱 ${x.name}</strong><small>${x.note}<br><button data-act="wilds-buy" data-id="${x.id}">Buy · ${x.price} coins</button></small></li>`).join('')}</ul>
   <p class="wj-stats">You have ${s.coins} coins.</p></div>`)}
 function sellOne(key){const r=W(),[kind,id]=String(key).split(':');let price=0;
  if(kind==='stone'&&r.stones[id]>0){r.stones[id]--;price=STONES.find(x=>x.id===id).price;if(!r.stones[id])delete r.stones[id]}
  else if(kind==='relic'&&r.relics[id]>0){r.relics[id]--;price=55;if(!r.relics[id])delete r.relics[id]}
  else if(kind==='jar'&&r.jars>0){r.jars--;price=8}
  if(price){api.coins(price);r.sold+=price;api.save()}moss()}
 function buySeed(id){const sd=SEEDS.find(x=>x.id===id),s=api.getState();if(!sd)return;if(s.coins<sd.price)return api.notify('Moss chuckles. “Come back with a few more coins.”');api.coins(-sd.price);api.addSeed(id,1);api.save();api.notify('🌱 '+sd.name+'! Plant them from your garden.');moss()}
 function handle(action,id){if(action==='wilds-roast')return roast(id);if(action==='wilds-sell')return sellOne(id);if(action==='wilds-buy')return buySeed(id);if(action==='wilds-moss')return moss()}
 // ---------------- drawing (world units, pixel canvas)
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;g.fillStyle=HP.P.g0;g.fillRect(-400,-400,WW+800,WH+800);
  g.drawImage(ground(season()),0,0,Math.ceil(WW/A)*A,Math.ceil(WH/A)*A);drawWaterLife(g,tick);drawBridges(g);return true}
 function drawWaterLife(g,tick){const P=root.HearthPixel.P;
  for(const [x,y] of [[1840,1260],[1890,880],[1870,1540],[1640,1160]]){g.fillStyle=P.l2;g.fillRect(snap(x-12),snap(y-3),24,9);g.fillStyle=P.l3;g.fillRect(snap(x-9),snap(y-6),12,6);if(season()<3){g.fillStyle=P.fp;g.fillRect(snap(x+3),snap(y-6),6,6)}}
  for(let i=0;i<14;i++){const ph=(tick*.5+i*.31)%1,y=(i*137+tick*30)%(WH+100)-50,x=RIVER[0][0][0];g.fillStyle=P.a4;g.globalAlpha=1-ph;g.fillRect(snap(1870+Math.sin(y/80)*20+(i%3-1)*22),snap(y),9,3);g.globalAlpha=1}}
 function drawBridges(g){const P=root.HearthPixel.P;for(const b of BRIDGES){g.fillStyle=P.w0;for(const x of [b.x0+3,b.x1-9]){g.fillRect(x,b.y0,6,b.y1-b.y0);for(let y=b.y0;y<b.y1;y+=36)g.fillRect(x-3,y,12,12)}}}
 const entities=()=>[...PROPS.map(([type,x,y,kind])=>({prop:true,type,x,y,kind})),...allSpots().filter(sp=>sp.kind!=='exit'&&visible(sp)).map(sp=>({spot:sp,x:sp.x,y:sp.y}))];
 function drawLayer(g,sc,tick,front,py,view){const HP=root.HearthPixel;if(!HP?.ready)return;
  const list=entities().filter(e=>(front?e.y>py:e.y<=py)&&(!view||Math.abs(e.x-view.x)<view.w&&Math.abs(e.y-view.y)<view.h)).sort((a,b)=>a.y-b.y);
  for(const e of list){if(e.prop)HP.drawProp(g,{type:e.type,x:e.x,y:e.y,kind:e.kind},season(),tick);else drawSpot(g,e.spot,tick)}
  if(front)for(const e of SPOTS.filter(s=>s.kind==='exit'))drawExit(g,e)}
 function drawExit(g,e){const P=root.HearthPixel.P;g.fillStyle=P.w1;g.fillRect(snap(e.x-3),snap(e.y-60),6,48);g.fillStyle=P.c3;g.fillRect(snap(e.x-63),snap(e.y-84),126,30);g.fillStyle=P.w1;g.fillRect(snap(e.x-63),snap(e.y-57),126,3);
  g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText('↓ '+e.label.toUpperCase(),e.x,e.y-63);g.textAlign='left'}
 function drawSpot(g,sp,tick){const HP=root.HearthPixel,P=HP.P,x=snap(sp.x),y=snap(sp.y),bob=Math.round(Math.sin(tick*3+sp.x))*A;
  switch(sp.kind){
  case 'bush':HP.drawProp(g,{type:'shrub',x,y,kind:sp.x%2},season(),tick);if(!taken(sp.id)){const k=BERRY_KIND[season()];for(let i=0;i<7;i++){const bx=x-27+Math.floor(hash(sp.x,i)*54/A)*A,by=y-48+Math.floor(hash(sp.y,i)*33/A)*A;g.fillStyle=P.out;g.fillRect(bx-3,by-3,12,12);g.fillStyle=k.c[0];g.fillRect(bx,by,6,6);g.fillStyle=k.c[1];g.fillRect(bx,by,3,3)}}return;
  case 'herb':if(taken(sp.id))return;for(let i=0;i<5;i++){const hx=x-15+i*6,hh=12+((i*7)%3)*6;g.fillStyle=P.l1;g.fillRect(hx,y-hh,3,hh);g.fillStyle=i%2?P.l3:P.l4;g.fillRect(hx-3,y-hh,9,6)}return;
  case 'honey':HP.drawProp(g,{type:'tree',x,y,kind:2},season(),tick);if(season()<3&&!taken(sp.id)){g.fillStyle=P.out;g.fillRect(x+6,y-93,27,30);g.fillStyle=P.gold;g.fillRect(x+9,y-90,21,24);g.fillStyle=P.gold2;g.fillRect(x+12,y-87,9,6);for(let i=0;i<3;i++){const a=tick*4+i*2.1;g.fillStyle=P.fy;g.fillRect(snap(x+20+Math.cos(a)*24),snap(y-80+Math.sin(a*1.3)*15),6,3)}}return;
  case 'fairy':for(let i=0;i<7;i++){const a=i/7*Math.PI*2,mx=snap(x+Math.cos(a)*42),my=snap(y+Math.sin(a)*18);g.fillStyle=P.c3;g.fillRect(mx-3,my-9,6,9);g.fillStyle=P.fr;g.fillRect(mx-9,my-15,18,9);g.fillStyle=P.fw;g.fillRect(mx-3,my-12,3,3)}return;
  case 'skip':g.fillStyle=P.s1;g.fillRect(x-45,y-12,90,21);g.fillStyle=P.s3;g.fillRect(x-39,y-18,78,15);g.fillStyle=P.s4;g.fillRect(x-30,y-18,30,3);return;
  case 'shallow':if(taken(sp.id))return;{const tw=Math.floor(tick*4+sp.x)%4;g.fillStyle=P.fw;if(tw<2){g.fillRect(x-3,y-15,6,18);g.fillRect(x-9,y-9,18,6)}else g.fillRect(x-3,y-9,6,6)}return;
  case 'critter':{const c=sp.critter;if(c==='frog'){g.fillStyle=P.out;g.fillRect(x-12,y-15,24,15);g.fillStyle=P.l3;g.fillRect(x-9,y-12,18,9);g.fillStyle=P.fw;g.fillRect(x-9,y-18,6,6);g.fillRect(x+3,y-18,6,6);g.fillStyle=P.eye;g.fillRect(x-6,y-15,3,3);g.fillRect(x+6,y-15,3,3)}
   if(c==='crayfish'){g.fillStyle=P.s2;g.fillRect(x-21,y-15,42,15);g.fillStyle=P.fr;g.fillRect(x-6+Math.round(Math.sin(tick*2))*3,y-6,15,6)}
   if(c==='kingfisher'){g.fillStyle=P.w1;g.fillRect(x-24,y-45,48,6);g.fillStyle=P.out;g.fillRect(x-9,y-63,21,18);g.fillStyle=P.fb;g.fillRect(x-6,y-60,15,9);g.fillStyle=P.fo;g.fillRect(x-6,y-51,15,6)}
   if(c==='dragonfly'){const dx=Math.round(Math.sin(tick*1.7)*8)*A,dy=Math.round(Math.cos(tick*2.3)*4)*A;g.fillStyle=P.t2;g.fillRect(x+dx-12,y+dy-45,24,3);g.fillStyle=P.a4;g.fillRect(x+dx-9,y+dy-51,6,6);g.fillRect(x+dx+3,y+dy-51,6,6)}}return;
  case 'spyglass':g.fillStyle=P.w0;g.fillRect(x-3,y-45,6,45);g.fillRect(x-15,y-3,30,6);g.fillStyle=P.out;g.fillRect(x-24,y-63,48,18);g.fillStyle=P.gold;g.fillRect(x-21,y-60,42,12);g.fillStyle=P.gold2;g.fillRect(x-18,y-60,24,3);g.fillStyle=P.a3;g.fillRect(x-30,y-60,9,12);return;
  case 'bench':HP.drawProp(g,{type:'bench',x,y,kind:0},season(),tick);return;
  case 'flowers':if(taken(sp.id))return;{const cs=[P.fp,P.fy,P.fl,P.fw,P.fo];for(let i=0;i<9;i++){const fx=x-36+Math.floor(hash(i,4)*72/A)*A,fy=y-6-Math.floor(hash(i,9)*24/A)*A;g.fillStyle=P.l1;g.fillRect(fx+3,fy,3,9);g.fillStyle=cs[i%5];g.fillRect(fx,fy-6,9,6)}}return;
  case 'dig':g.fillStyle=P.w1;g.fillRect(x-21,y-9,42,15);g.fillStyle=P.w2;g.fillRect(x-15,y-12,30,9);g.fillStyle=P.out;g.fillRect(x-9,y-9,3,3);g.fillRect(x+6,y-9,3,3);g.fillRect(x-3,y-6,6,3);g.fillRect(x-9,y-3,3,3);g.fillRect(x+6,y-3,3,3);
   if(Math.floor(tick*2+sp.x)%5===0){g.fillStyle=P.fw;g.fillRect(x+15,y-27,3,9);g.fillRect(x+12,y-24,9,3)}return;
  case 'firefly':{const fx=x+Math.round(Math.sin(tick*1.3+sp.x)*6)*A,fy=y-30+Math.round(Math.cos(tick*1.7+sp.y)*4)*A;g.fillStyle=Math.floor(tick*3+sp.x)%3?P.fy:P.warm2;g.fillRect(fx,fy,6,6)}return;
  case 'fishing':g.fillStyle=P.w1;g.fillRect(x-30,y-9,60,12);for(let i=0;i<4;i++){g.fillStyle=P.w3;g.fillRect(x-27+i*15,y-6,9,6)}g.fillStyle=P.w0;g.fillRect(x+33,y-48,4,45);g.fillStyle=P.fw;g.fillRect(x+36,y-48,24,3);return;
  case 'fire':g.fillStyle=P.s1;for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.fillRect(snap(x+Math.cos(a)*24)-6,snap(y+Math.sin(a)*9)-6,12,9)}g.fillStyle=P.w1;g.fillRect(x-18,y-6,36,6);
   {const f=Math.floor(tick*8)%3;g.fillStyle=P.fr;g.fillRect(x-9,y-24-f*3,18,18+f*3);g.fillStyle=P.fo;g.fillRect(x-6,y-18-f*3,12,12+f*3);g.fillStyle=P.fy;g.fillRect(x-3,y-12,6,6)}return;
  case 'well':g.fillStyle=P.out;g.fillRect(x-36,y-36,72,39);g.fillStyle=P.s2;g.fillRect(x-33,y-33,66,33);g.fillStyle=P.s3;for(let i=0;i<4;i++)g.fillRect(x-30+i*16,y-30,12,9);g.fillStyle=P.a1;g.fillRect(x-24,y-39,48,6);
   g.fillStyle=P.w1;g.fillRect(x-33,y-90,6,54);g.fillRect(x+27,y-90,6,54);g.fillStyle=P.r1;g.fillRect(x-42,y-102,84,15);g.fillStyle=P.r2;g.fillRect(x-36,y-99,72,6);g.fillStyle=P.w0;g.fillRect(x-3,y-84,6,24);g.fillStyle=P.s3;g.fillRect(x-9,y-60,18,12);return;
  case 'easel':g.fillStyle=P.w0;g.fillRect(x-15,y-54,6,54);g.fillRect(x+9,y-54,6,54);g.fillRect(x-3,y-60,6,30);g.fillStyle=P.out;g.fillRect(x-21,y-57,42,30);g.fillStyle=P.fw;g.fillRect(x-18,y-54,36,24);g.fillStyle=P.a3;g.fillRect(x-15,y-51,30,9);g.fillStyle=P.l3;g.fillRect(x-15,y-42,30,9);g.fillStyle=P.r2;g.fillRect(x+3,y-45,6,6);return;
  case 'moss':// Moss's camp: a patched tent, a pack, and Moss
   g.fillStyle=P.out;g.beginPath();g.moveTo(x-75,y);g.lineTo(x-15,y-96);g.lineTo(x+45,y);g.fill();g.fillStyle=P.h1;g.beginPath();g.moveTo(x-69,y-3);g.lineTo(x-15,y-90);g.lineTo(x+39,y-3);g.fill();
   g.fillStyle=P.h2;g.fillRect(x-30,y-27,30,27);g.fillStyle=P.w0;g.fillRect(x-24,y-24,18,24);g.fillStyle=P.t2;g.fillRect(x-57,y-21,15,12);
   if(root.HearthPixel.drawCharacter)root.HearthPixel.drawCharacter(g,{id:'moss',skin:'#c58c63',hair:'#d9d2c5',outfit:'#6d8b4e',kind:'overalls',style:1},x+66,y+18,'front',false,'happy',tick);return;
  }}
 function lights(){return [...PROPS.filter(p=>p[0]==='lamp').map(([type,x,y])=>({type,x,y})),...flies().map(f=>({type:'firefly',x:f.x+3,y:f.y-27}))]}
 function siteToScene(site){return ['berries','lookout','brook'].includes(site)?'wilds':null}
 function sceneToSite(){return exitSite}
 function setEntry(site){entry=ENTRY[site]?site:'berries';exitSite=entry}
 function journal(){const r=W();return {berries:r.berries,fairy:r.fairy,best:r.best,jars:r.jars,digs:r.digs,blessing:BLESSINGS.find(b=>b.id===r.blessing&&r.wish===day())||null,
  stones:STONES.map(s=>({...s,count:r.stones[s.id]||0})),relics:RELICS.map(s=>({...s,count:r.relics[s.id]||0})),
  critters:Object.entries(CRITTERS).map(([id,c])=>({id,...c,seen:r.critters.includes(id)})),animals:root.HearthWildsGames?root.HearthWildsGames.SPECIES.map(a=>({...a,seen:r.seen.includes(a.id)})):[]}}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps:lights,siteToScene,sceneToSite,setEntry,journal,clean,handle,nextDay,state:W,ENTRY,SPOTS};
}
root.HearthWilds={setup,clean,STONES,RELICS,SEEDS,CRITTERS,BERRY_KIND,BLESSINGS,SIZE:{W:WW,H:WH}};
})(typeof window!=='undefined'?window:globalThis);
