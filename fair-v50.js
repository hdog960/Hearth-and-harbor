/* Hearth & Harbor v5.0 — the Festival Meadow, a place you walk to.
 * A lane runs north out of Maplewood to a gate in the woods. On festival days (days 3–5 of each week) the gate
 * stands open onto a meadow strung with bunting: the season's activity on the stage, Bea's crafts stall,
 * Oliver and Rosie's treats stall, the community tent, picnic blankets and a centrepiece that changes with the
 * season. Any other day the gate is shut, with a sign saying when the next festival opens.
 * A "place" like the Cloverbank Wilds: game.js routes walking, taps and drawing here while scene==='fair'. */
(function(root){
'use strict';
const A=3,WW=1300,WH=1240,snap=v=>Math.round(v/A)*A;
const SPOTS=[
 {id:'stage',kind:'stage',x:650,y:330,ax:650,ay:440,label:'Stage'},
 {id:'crafts',kind:'crafts',x:300,y:600,ax:300,ay:690,label:'Crafts'},
 {id:'treats',kind:'treats',x:1000,y:600,ax:1000,ay:690,label:'Treats'},
 {id:'tent',kind:'tent',x:300,y:940,ax:410,ay:990,label:'Community tent'},
 {id:'picnic',kind:'picnic',x:1000,y:960,ax:1000,ay:1040,label:'Picnic'},
 {id:'centre',kind:'centre',x:650,y:700,ax:650,ay:790,label:''},
 {id:'exit',kind:'exit',x:650,y:1210,ax:650,ay:1120,label:'Back to the village'}];
function setup(api){
 const season=()=>api.getState().season%4,day=()=>api.getState().day;
 const has=sc=>sc==='fair';
 const S=()=>{const t=api.theme();return {name:'Festival Meadow',title:'✦ '+(t?.name||'FESTIVAL').toUpperCase()+' ✦',prompt:'WALK TO A STALL · TAP A NEIGHBOUR TO CHAT',W:WW,H:WH,spawn:{x:650,y:1090}}};
 const bounds=()=>({minx:110,maxx:1190,miny:420,maxy:1140});
 const blocked=[[168,534,50,40],[1150,760,30,30],[585,1040,10,12],[715,1040,10,12],[420,470,10,12],[880,470,10,12],[300,600,140,70],[1000,600,140,70],[300,940,150,70],[650,700,70,45],[1000,960,150,40]];
 function walkable(sc,x,y){if(x<110||x>1190||y<420||y>1140)return false;for(const [bx,by,hw,hh] of blocked)if(Math.abs(x-bx)<hw&&y>by-hh&&y<by+12)return false;return true}
 // neighbours at the festival: the hosts of today's theme on the stage, the stall keepers at their stalls
 function crowd(){const t=api.theme(),out=[];const put=(id,x,y)=>{if(!out.some(o=>o.id===id)&&api.npc(id))out.push({id,x,y})};
  (t?.host||[]).forEach((id,i)=>put(id,600+i*100,410));put('bea',300,690);put('oliver',960,690);put('rosie',1060,690);put('mabel',520,860);put('finn',800,880);put('jun',650,980);return out}
 function hit(sc,x,y){for(const c of crowd())if(Math.abs(x-c.x)<34&&y>c.y-120&&y<c.y+12)return {kind:'npc',id:c.id,ax:c.x-50,ay:c.y+30};
  for(const s of SPOTS){const w=s.kind==='stage'?220:s.kind==='centre'?80:s.kind==='exit'?90:150,top=s.kind==='stage'?220:s.kind==='centre'?150:s.kind==='exit'?40:150;if(Math.abs(x-s.x)<w&&y>s.y-top&&y<s.y+30)return s}return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(){const t=api.theme();api.notify(`${t?.icon||'🎪'} Welcome to ${t?.name||'the festival'}! ${t?.subtitle||''}`)}
 function act(sc,s){
  if(s.kind==='npc')return api.talk(s.id);
  if(s.kind==='stage')return api.play();
  if(s.kind==='crafts')return api.stall('crafts');
  if(s.kind==='treats')return api.stall('treats');
  if(s.kind==='tent')return api.community();
  if(s.kind==='picnic'){const st=api.getState();st.fairPicnic=st.fairPicnic===day()?day():(api.changeNeed('social',10),api.changeNeed('fun',8),api.changeNeed('energy',6),day());api.save();return api.notify('🧺 You sit on a picnic blanket and watch the festival go by. Lovely.')}
  if(s.kind==='centre'){const t=api.theme();return api.notify(`${t?.icon||'✨'} ${t?.words?.[day()%2]||'The whole village has come out today.'}`)}
  if(s.kind==='exit')return api.leave()}
 // ---------------- drawing
 const COL=()=>api.theme()?.colors||['#ed8fbe','#f8cd6c','#9cabe7','#8bd4b2'];
 // v5.0 polish: the lawn is painted once per season at true pixel size (3 units) and cached
 let groundCache=null,groundKey='';
 function hash(x,y){let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296}
 function paintGround(P,SE){const cv=root.document?.createElement?.('canvas');if(!cv)return null;cv.width=WW/A;cv.height=WH/A;const c=cv.getContext('2d');if(!c)return null;
  const W=cv.width,H=cv.height,cx=650/A,cy=700/A,rx=330/A,ry=230/A;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const n=Math.sin(x*.04+y*.063)+Math.cos(x*.051-y*.033)+hash(x,y)*.9-.45,e=Math.hypot((x-cx)/rx,(y-cy)/ry),band=Math.abs(e-1)*rx;
   const lane=Math.abs(x-cx)<12.7&&y>cy+ry-2,laneEdge=Math.abs(Math.abs(x-cx)-12.7)<1&&y>cy+ry;
   let col;
   if(lane||band<10.5){const d=hash(x*3,y*7);col=d<.06?P.p1:d>.94?P.p4:(band<10.5&&band>9.4)||laneEdge?P.p1:P.p3}
   else if(band<12&&!lane)col=hash(x,y*5)<.5?P.s2:P.s3; // little stones along the path edge
   else if(e<1){const stripe=((x+y)>>3)%2;col=n>.7?SE.g[4]:stripe?SE.g[3]:SE.g[2];if(e<.34&&e>.28)col=SE.dots[(x+y)%3]} // mowed lawn + a flower ring round the centrepiece
   else col=n>.75?SE.g[3]:n>-.5?SE.g[2]:SE.g[1];
   c.fillStyle=col;c.fillRect(x,y,1,1);
   if(e>1.06&&!lane&&hash(x+11,y+3)>.985){c.fillStyle=SE.g[4];c.fillRect(x,y-1,1,2);c.fillRect(x+1,y-2,1,2)} // grass tufts
   if(e>1.12&&!lane&&hash(x+5,y+9)>.993&&y>140){c.fillStyle=SE.dots[(x*7+y)%3];c.fillRect(x,y,1,1);c.fillStyle=P.fw;c.fillRect(x+1,y,1,1)} // wildflowers
  }
  return cv}
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P,SE=HP.SEASONS[season()];
  g.fillStyle=SE.g[1];g.fillRect(-300,-300,WW+600,WH+600);
  const key=String(season());if(groundKey!==key){groundCache=paintGround(P,SE);groundKey=key}
  if(groundCache){const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(groundCache,0,0,WW,WH);g.imageSmoothingEnabled=sm}
  // the woods all round
  for(let x=-60;x<WW+60;x+=96){HP.drawProp(g,{type:'tree',x:x+((x/96|0)%2)*30,y:170,kind:(x/96|0)%3},season(),tick)}
  for(let y=240;y<WH;y+=110){HP.drawProp(g,{type:'tree',x:40,y,kind:(y/110|0)%3},season(),tick);HP.drawProp(g,{type:'tree',x:WW-40,y:y+40,kind:(y/110|0+1)%3},season(),tick)}
  return true}
 function hay(g,x,y){const P=root.HearthPixel.P;g.fillStyle=P.out;g.fillRect(x-27,y-30,54,33);g.fillStyle=P.fy||P.gold;g.fillRect(x-24,y-27,48,27);g.fillStyle=P.gold;for(let k=0;k<4;k++)g.fillRect(x-21+k*12,y-24,3,21);g.fillStyle=P.w1;g.fillRect(x-24,y-18,48,3);g.fillRect(x-24,y-9,48,3);g.fillStyle=P.p4||P.c3;g.fillRect(x-24,y-27,48,3)}
 function lantern(g,x,y,tick){const P=root.HearthPixel.P;g.fillStyle=P.out;g.fillRect(x-6,y-84,12,84);g.fillStyle=P.w1;g.fillRect(x-3,y-84,6,84);g.fillStyle=P.out;g.fillRect(x-12,y-108,24,27);g.fillStyle=P.fy||P.gold;g.fillRect(x-9,y-105,18,21);g.fillStyle=P.fw;g.fillRect(x-3,y-99,6,9);g.globalAlpha=.18+.05*Math.sin(tick*3+x);g.fillStyle=P.fy||P.gold;g.fillRect(x-24,y-120,48,48);g.globalAlpha=1}
 function bunting(g,x0,y0,x1,y1,sag,tick){const c=COL();g.fillStyle=root.HearthPixel.P.out;for(let t=0;t<=1;t+=.02){const x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+Math.sin(t*Math.PI)*sag;g.fillRect(snap(x),snap(y),3,3)}
  for(let k=1;k<12;k++){const t=k/12,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+Math.sin(t*Math.PI)*sag+Math.round(Math.sin(tick*2+k))*1.5;g.fillStyle=c[k%c.length];g.fillRect(snap(x-6),snap(y+3),12,6);g.fillRect(snap(x-3),snap(y+9),6,6)}}
 function stall(g,x,y,label,c1,c2,tick){const P=root.HearthPixel.P;g.fillStyle=P.out;g.fillRect(x-132,y-150,264,156);g.fillStyle=P.w1;g.fillRect(x-126,y-60,252,60);g.fillStyle=P.w3;g.fillRect(x-126,y-60,252,6);
  for(let k=0;k<11;k++){g.fillStyle=k%2?c1:c2;g.fillRect(x-132+k*24,y-150,24,42);g.fillRect(x-132+k*24+3,y-108,18,9)}
  g.fillStyle=P.w0;g.fillRect(x-120,y-108,9,51);g.fillRect(x+111,y-108,9,51);
  for(let k=0;k<6;k++){g.fillStyle=[c1,c2,P.gold,P.fp,P.l3,P.fy][k%6];g.fillRect(x-96+k*36,y-75,21,15)}
  g.fillStyle=P.c3;g.fillRect(x-54,y-186,108,30);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText(label,x,y-166);g.textAlign='left'}
 function centrepiece(g,x,y,tick){const P=root.HearthPixel.P,s=season(),c=COL();
  if(s===0){g.fillStyle=P.w0;g.fillRect(x-3,y-150,6,150);for(let k=0;k<6;k++){const a=tick*.8+k;g.fillStyle=c[k%4];g.fillRect(snap(x+Math.cos(a)*(30+k*6)),snap(y-140+k*20),6,24)}g.fillStyle=P.fp;g.fillRect(x-12,y-162,24,15)}
  else if(s===1){g.fillStyle=P.w0;g.fillRect(x-3,y-130,6,130);for(let k=0;k<5;k++){const lx=x-60+k*30,ly=y-120+Math.abs(k-2)*12;g.fillStyle=P.out;g.fillRect(lx-9,ly-3,18,24);g.fillStyle=c[k%4];g.fillRect(lx-6,ly,12,18);g.fillStyle=P.fy;g.fillRect(lx-3,ly+6,6,6)}}
  else if(s===2){for(let k=0;k<4;k++){g.fillStyle=P.out;g.fillRect(x-60+k*12,y-30-k*24,120-k*24,30);g.fillStyle=[P.gold,P.fo,P.r1,P.l2][k];g.fillRect(x-57+k*12,y-27-k*24,114-k*24,24)}}
  else{g.fillStyle=P.l1;for(let k=0;k<5;k++)g.fillRect(x-60+k*12,y-30-k*27,120-k*24,30);for(let k=0;k<10;k++){g.fillStyle=(Math.floor(tick*2)+k)%3?P.fw:P.fy;g.fillRect(snap(x-50+((k*37)%100)),snap(y-140+((k*53)%120)),6,6)}g.fillStyle=P.fy;g.fillRect(x-6,y-162,12,12)}}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P,c=COL();
  const items=[
   {y:330,draw:()=>{// the stage
     g.fillStyle=P.out;g.fillRect(430,170,440,166);g.fillStyle=P.w2;g.fillRect(436,246,428,84);for(let x=436;x<864;x+=24){g.fillStyle=(x/24|0)%2?P.w2:P.w3;g.fillRect(x,246,24,84)}
     g.fillStyle=c[0];g.fillRect(436,176,428,30);g.fillStyle=c[1];for(let k=0;k<18;k++)g.fillRect(436+k*24,206,12,15);
     g.fillStyle=P.w0;g.fillRect(436,176,12,150);g.fillRect(852,176,12,150);const t=api.theme();g.fillStyle=P.c3;g.fillRect(560,140,180,30);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText((t?.name||'FESTIVAL').toUpperCase(),650,160);g.textAlign='left'}},
   {y:600,draw:()=>stall(g,300,600,'CRAFTS',c[0],P.fw,tick)},
   {y:600,draw:()=>stall(g,1000,600,'TREATS',c[1],P.fw,tick)},
   {y:700,draw:()=>centrepiece(g,650,700,tick)},
   {y:520,draw:()=>{hay(g,150,520);hay(g,186,548)}},{y:760,draw:()=>hay(g,1150,760)},
   {y:1040,draw:()=>lantern(g,585,1040,tick)},{y:1041,draw:()=>lantern(g,715,1040,tick)},{y:470,draw:()=>lantern(g,420,470,tick)},{y:471,draw:()=>lantern(g,880,470,tick)},
   {y:940,draw:()=>{// the community tent
     g.fillStyle=P.out;g.beginPath();g.moveTo(140,945);g.lineTo(300,800);g.lineTo(460,945);g.fill();g.fillStyle=c[2]||P.a3;g.beginPath();g.moveTo(150,940);g.lineTo(300,808);g.lineTo(450,940);g.fill();
     for(let k=0;k<6;k++){g.fillStyle=k%2?P.fw:(c[2]||P.a3);g.fillRect(170+k*48,880,24,60)}g.fillStyle=P.w0;g.fillRect(282,870,36,72);g.fillStyle=P.c3;g.fillRect(240,770,120,27);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText('COMMUNITY',300,788);g.textAlign='left'}},
   {y:960,draw:()=>{// picnic blankets
     for(const [bx,by,k] of [[920,930,0],[1070,975,1]]){g.fillStyle=P.out;g.fillRect(bx-60,by-27,120,57);for(let i=0;i<5;i++)for(let j=0;j<3;j++){g.fillStyle=(i+j)%2?(k?c[3]:P.r1):P.fw;g.fillRect(bx-57+i*23,by-24+j*17,23,17)}}
     g.fillStyle=P.w1;g.fillRect(990,948,30,21);g.fillStyle=P.r1;g.fillRect(996,942,9,9)}},
   {y:1200,draw:()=>{g.fillStyle=P.w0;g.fillRect(560,1110,12,90);g.fillRect(728,1110,12,90);g.fillStyle=P.c3;g.fillRect(560,1092,180,30);g.fillStyle=P.out;g.font='12px sans-serif';g.textAlign='center';g.fillText('↓ BACK TO THE VILLAGE',650,1112);g.textAlign='left'}}];
  for(const c2 of crowd())items.push({y:c2.y,draw:()=>HP.drawCharacter(g,api.npc(c2.id),c2.x,c2.y,'front',false,'happy',tick)});
  if(!front){bunting(g,120,260,650,300,40,tick);bunting(g,650,300,1180,260,40,tick);bunting(g,150,520,1150,520,70,tick)}
  for(const it of items.sort((a,b)=>a.y-b.y))if(front?it.y>py:it.y<=py)it.draw()}
 const lamps=()=>[[200,430],[1100,430],[420,700],[880,700],[650,1060]].map(([x,y])=>({type:'lamp',x,y}));
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,crowd,exitTown:true};
}
root.HearthFair={setup};
})(typeof window!=='undefined'?window:globalThis);
