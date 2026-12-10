/* Hearth & Harbor v3.2 — real pixel art.
 * Loads the sprite sheets drawn in tools/art (see pixel-art-manifest.js), recolours characters
 * to their own skin/hair/outfit colours, and builds the town ground and cottage room pixel by
 * pixel. 1 art pixel = 3 game units; game.js snaps the zoom so every art pixel covers a whole
 * number of screen pixels, which keeps the art crisp.
 * If the sheets fail to load, ready stays false and game.js keeps drawing its older art. */
(function(root){'use strict';
const M=root.HearthPixelManifest,ART=3;
if(!M){root.HearthPixel={ready:false,ART};return}
const sheets={};let pending=0,ready=false;
const P=M.palette;
const hex=c=>{c=c.replace('#','');return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
for(const [name,sh] of Object.entries(M.sheets)){
 pending++;const im=new Image();
 im.onload=()=>{sheets[name]=im;if(--pending===0){ready=true;api.ready=true;api.onready.forEach(f=>{try{f()}catch(e){}})}};
 im.onerror=()=>{api.failed=true};
 im.src=sh.src+'?v='+M.version+'.'+(M.build||0);
}
// ------------------------------------------------------------------ drawing helpers
let K=1; // device pixels per game unit this frame (worldScale * DPR), set by game.js
const snap=v=>Math.round(v*K)/K;
function frame(sheet,key){const f=M.sheets[sheet]?.frames[key];return f&&sheets[sheet]?f:null}
function has(sheet,key){return !!frame(sheet,key)}
function draw(g,sheet,key,x,y,o={}){
 const f=frame(sheet,key);if(!f)return false;const [sx,sy,w,h,ax,ay]=f;
 const dx=snap(x-ax*ART),dy=snap(y-ay*ART);
 if(o.flip){g.save();g.translate(snap(x),0);g.scale(-1,1);g.drawImage(sheets[sheet],sx,sy,w,h,snap(-(w-ax)*ART),dy,w*ART,h*ART);g.restore()}
 else g.drawImage(sheets[sheet],sx,sy,w,h,dx,dy,w*ART,h*ART);
 return true;
}
function shadow(g,x,y,rx,alpha=.22){
 // chunky pixel ellipse shadow (drawn in art-pixel steps so it stays crisp)
 g.save();g.fillStyle=`rgba(36,65,58,${alpha})`;
 const r=Math.max(2,Math.round(rx/ART)),ry=Math.max(1,Math.round(r*.34));
 for(let j=-ry;j<=ry;j++){const w=Math.round(r*Math.sqrt(1-(j/(ry+.5))**2));g.fillRect(snap(x-w*ART),snap(y+j*ART-ART),w*2*ART,ART)}
 g.restore();
}
// ------------------------------------------------------------------ characters
function rgbToHls(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return [h,l,s]}
function hlsToRgb(h,l,s){if(!s){const v=Math.round(l*255);return [v,v,v]}const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;
 const f=t=>{t=(t%1+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return [h+1/3,h,h-1/3].map(t=>Math.round(f(t)*255))}
const clamp01=v=>Math.max(0,Math.min(1,v));
function ramp(col){
 // must match tools/art/preview.py ramp(): darker+cooler shadow, base, lighter+warmer highlight
 let c=col;if(typeof c!=='string'||!/^#[0-9a-f]{6}$/i.test(c))c='#e7a0a8';
 const [h,l,s]=rgbToHls(...hex(c));
 return [[-.16,-.025,.05],[0,0,0],[.11,.02,-.04]].map(([dl,dh,ds])=>hlsToRgb((h+dh+1)%1,clamp01(l+dl),clamp01(s+ds)));
}
const keyRGB={};for(const [k,v] of Object.entries(M.keys))keyRGB[hex(v).join(',')]=k;
const charCache=new Map();
const KINDS=['dress','overalls','apron','sweater'];
function charKey(o,dir,frameNo,emote){
 const child=o.child||o.id==='pip'||o.id==='wren'||o.kind==='child';
 if(child){const kind=o.id==='wren'?'dress':'overalls',style=o.id==='wren'?0:3;
  return `child:${kind}:${style}:${dir}:${emote==='happy'?0:frameNo}:${emote==='happy'?'happy':'neutral'}`}
 const kind=KINDS.includes(o.kind)?o.kind:'dress',style=Number.isInteger(o.style)&&o.style>=0&&o.style<=4?o.style:0;
 const e=emote==='happy'||emote==='surprised'?emote:'neutral';
 return `adult:${kind}:${style}:${dir}:${e==='neutral'?frameNo:0}:${e}`;
}
function charCanvas(o,dir,frameNo,emote){
 const key=charKey(o,dir,frameNo,emote),f=frame('chars',key);if(!f)return null;
 const ck=key+'|'+(o.skin||'')+'|'+(o.hair||'')+'|'+(o.outfit||'');
 let c=charCache.get(ck);if(c)return c;
 const [sx,sy,w,h,ax,ay]=f;c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 g.drawImage(sheets.chars,sx,sy,w,h,0,0,w,h);
 try{
  const data=g.getImageData(0,0,w,h),d=data.data;
  const R={K_skin:ramp(o.skin||'#f3c3a0'),K_hair:ramp(o.hair||'#54382d'),K_cl:ramp(o.outfit||'#ef96ae')};
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const k=keyRGB[d[i]+','+d[i+1]+','+d[i+2]];if(!k)continue;
   const rgb=R[k.slice(0,-1)][Number(k.slice(-1))];d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2]}
  g.putImageData(data,0,0);
 }catch(e){}
 c.ax=ax;c.ay=ay;if(charCache.size>600)charCache.clear();charCache.set(ck,c);return c;
}
const lastX=new Map();
function drawCharacter(g,o,x,y,dir='front',moving=false,emote='neutral',tick=0){
 if(!ready)return false;
 const id=o.id||o.name||'?',prev=lastX.get(id);
 let flip=prev?prev.flip:false;
 if(prev&&Math.abs(x-prev.x)>.4)flip=x<prev.x;
 lastX.set(id,{x,flip});
 const d=dir==='back'||dir==='side'?dir:'front';
 const fr=moving?[1,0,3,0][Math.floor(tick*7)%4]:0;
 const c=charCanvas(o,d,fr,moving?'neutral':emote);if(!c)return false;
 const child=c.height<30;
 shadow(g,x,y,child?16:21);
 const w=c.width,h=c.height,dx=snap(x-c.ax*ART),dy=snap(y-c.ay*ART);
 if(d==='side'&&flip){g.save();g.translate(snap(x),0);g.scale(-1,1);g.drawImage(c,snap(-(w-c.ax)*ART),dy,w*ART,h*ART);g.restore()}
 else g.drawImage(c,dx,dy,w*ART,h*ART);
 return true;
}
function characterHeight(o){return (o.child||o.id==='pip'||o.id==='wren')?27*ART:34*ART}
// ------------------------------------------------------------------ noise
function hash2(x,y,s=0){let n=(x*374761393+y*668265263+s*2246822519)>>>0;n=Math.imul(n^(n>>>13),1274126177)>>>0;return ((n^(n>>>16))&0xffff)/65535}
function smooth(x,y,scale,s){const fx=x/scale,fy=y/scale,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0,u=tx*tx*(3-2*tx),v=ty*ty*(3-2*ty);
 const a=hash2(x0,y0,s),b=hash2(x0+1,y0,s),c=hash2(x0,y0+1,s),d=hash2(x0+1,y0+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
// ------------------------------------------------------------------ town ground
const SEASONS=[
 {g:['#2d5a47','#3e7a52','#579a57','#7db862','#a9d47a'],dots:['#f7f1e6','#f4d05c','#ee8eaf']},
 {g:['#285243','#357149','#4c8f4d','#6fae58','#9ccd6c'],dots:['#f4d05c','#ee9a4b','#f7f1e6']},
 {g:['#4f4a35','#6d6a3c','#8f8a45','#b5a453','#d8c06a'],dots:['#dc5d58','#ee9a4b','#c65f2e']},
 {g:['#7f8fa8','#a3b2c6','#c9d5e2','#e3ebf2','#f7fbff'],dots:['#ffffff','#b9e0e6','#ffffff']}
];
const PATHS=[[[[600,210],[600,340],[606,520],[610,660],[610,850],[660,1000],[745,1140],[840,1240]],100],[[[200,677],[380,681],[595,685],[820,676],[1040,660],[1320,662]],92],[[[406,440],[424,540],[470,640]],74],[[[915,455],[902,535],[812,641]],74],[[[381,1030],[460,914],[570,815]],71],[[[1044,950],[953,867],[834,739]],72],[[[1080,790],[1190,850],[1314,872]],54],[[[1040,660],[1190,563],[1325,445]],49],[[[1070,980],[1172,1079],[1300,1110]],48],[[[380,1080],[305,1180],[218,1293]],49]];
function segDist(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay,t=Math.max(0,Math.min(1,((px-ax)*vx+(py-ay)*vy)/(vx*vx+vy*vy)));return Math.hypot(px-ax-vx*t,py-ay-vy*t)}
const SEGS=[];for(const [pts,w] of PATHS)for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],h=w/2+2;SEGS.push({ax,ay,bx,by,h:w/2,x0:Math.min(ax,bx)-h,x1:Math.max(ax,bx)+h,y0:Math.min(ay,by)-h,y1:Math.max(ay,by)+h})}
function pathDepth(x,y){let best=-1e9;for(const s of SEGS){if(x<s.x0||x>s.x1||y<s.y0||y>s.y1)continue;const d=s.h-segDist(x,y,s.ax,s.ay,s.bx,s.by);if(d>best)best=d}return best}
const GX0=-150,GY0=-150,GW=600,GH=600;
const groundCache={};
function townGround(season){
 if(groundCache[season])return groundCache[season];
 const c=document.createElement('canvas');c.width=GW;c.height=GH;const g=c.getContext('2d');
 const img=g.createImageData(GW,GH),d=img.data,S=SEASONS[season%4];
 const G=S.g.map(hex),pc=['p0','p1','p2','p3','p4'].map(k=>hex(P[k])),st=['s1','s2','s3'].map(k=>hex(P[k])),wa=['a0','a1','a2','a3','a4'].map(k=>hex(P[k]));
 const type=new Uint8Array(GW*GH); // 0 grass 1 path 2 plaza 3 water 4 shore 5 garden
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
  const x=GX0+(i+.5)*ART,y=GY0+(j+.5)*ART;let t=0;
  const pond=((x-940)/151)**2+((y-1249)/89)**2;
  if(pond<1)t=pond<.84?3:4;
  else if(x>667&&x<862&&y>307&&y<451)t=5;
  else if(((x-604)/128)**2+((y-646)/95)**2<1)t=2;
  else if(pathDepth(x,y)>0)t=1;
  type[j*GW+i]=t;
 }
 const at=(i,j)=>i<0||j<0||i>=GW||j>=GH?0:type[j*GW+i];
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
  const t=type[j*GW+i],n=hash2(i,j,3),m=smooth(i,j,9,5);let col;
  if(t===0){
   // calm two-tone meadow patches, then deliberate tufts and the odd wildflower cluster
   const big=smooth(i,j,16,5)*.7+smooth(i,j,6,8)*.3;
   let k=big>.6?3:big<.34?1:2;
   if(at(i,j-1)===1||at(i,j-1)===2)k=1;              // soft shadow below path edges
   col=G[k];
   const ci=Math.floor(i/5),cj=Math.floor(j/5),r=hash2(ci,cj,21);
   const tx=ci*5+1+Math.floor(hash2(ci,cj,22)*3),ty=cj*5+1+Math.floor(hash2(ci,cj,23)*3);
   if(r>.55&&k>=1){                                   // tuft: two dark blades + a light tip
    if((i===tx||i===tx+2)&&j===ty+1)col=G[Math.max(0,k-1)];
    else if(i===tx+1&&j===ty)col=G[Math.min(4,k+1)];
    else if(i===tx+1&&j===ty+1)col=G[Math.max(0,k-1)];
   }
   if(r>.965&&Math.abs(i-tx)<=1&&Math.abs(j-ty)<=1&&(i+j)%2===0)col=hex(S.dots[(ci+cj)%3]);
  }else if(t===1||t===2){
   const edge=at(i-1,j)===0||at(i+1,j)===0||at(i,j-1)===0||at(i,j+1)===0;
   if(t===2){ // cobbles: staggered 5x4 stones
    const row=Math.floor(j/4),ox=(row%2)*3,cx=(i+ox)%6,cy=j%4;
    col=cx===0||cy===0?pc[1]:(cx===1&&cy===1?pc[4]:(hash2((i+ox)/6|0,row,4)>.5?pc[3]:pc[2]));
   }else{
    col=smooth(i,j,7,2)>.58?pc[3]:pc[2];
    const ci=Math.floor(i/4),cj=Math.floor(j/4),r=hash2(ci,cj,31),px0=ci*4+1,py0=cj*4+1;
    if(r>.86&&(i===px0||i===px0+1)&&j===py0)col=i===px0?pc[4]:pc[3];   // pebble highlight
    if(r>.86&&(i===px0||i===px0+1)&&j===py0+1)col=pc[1];               // pebble shadow
   }
   if(edge)col=pc[1];
   if(at(i,j+1)===0&&t===1&&!edge)col=pc[2];
  }else if(t===3){
   const dd=((GX0+(i+.5)*ART-940)/151)**2+((GY0+(j+.5)*ART-1249)/89)**2;
   col=dd>.62?wa[2]:dd>.3?wa[1]:wa[0];
   if((j+Math.floor(i/7))%9===0&&hash2(i>>2,j,6)>.55)col=wa[3];
  }else if(t===4){
   col=hash2(i,j,12)>.6?st[2]:hash2(i,j,13)>.5?pc[3]:pc[2];
   if(at(i,j+1)===3||at(i+1,j)===3||at(i-1,j)===3)col=st[0];
  }else if(t===5){
   const edge=at(i-1,j)!==5||at(i+1,j)!==5||at(i,j-1)!==5||at(i,j+1)!==5;
   col=edge?st[0]:pc[3];if(!edge&&n>.85)col=pc[4];
  }
  const o=(j*GW+i)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255;
 }
 g.putImageData(img,0,0);
 // lily pads and reeds on the pond
 const pad=(x,y)=>{const i=Math.round((x-GX0)/ART),j=Math.round((y-GY0)/ART);g.fillStyle=P.l1;g.fillRect(i-2,j,5,2);g.fillStyle=P.l3;g.fillRect(i-1,j,3,1);g.fillStyle=P.fp;if(hash2(i,j,2)>.6)g.fillRect(i,j-1,1,1)};
 [[870,1225],[905,1275],[985,1215],[1010,1268],[950,1240],[1040,1235]].forEach(([x,y])=>pad(x,y));
 groundCache[season]=c;return c;
}
const GARDEN_PLOTS=[0,1,2,3].map(i=>({x:683+(i%2)*83,y:326+Math.floor(i/2)*55}));
function drawTownGround(g,season,tick,garden){
 if(!ready)return false;
 g.drawImage(townGround(season),GX0,GY0,GW*ART,GH*ART);
 // garden beds: tilled soil + crops that change with real growth
 GARDEN_PLOTS.forEach((p,k)=>{
  g.fillStyle=P.w4;g.fillRect(p.x-3,p.y-3,78,51);g.fillStyle=P.w2;g.fillRect(p.x-3,p.y+45,78,3);g.fillStyle=P.out;g.fillRect(p.x-3,p.y+48,78,3);
  g.fillStyle='#8c5c3f';g.fillRect(p.x,p.y,72,45);
  for(let r=0;r<5;r++){g.fillStyle='#6e4530';g.fillRect(p.x,p.y+6+r*9,72,3);g.fillStyle='#a8724f';g.fillRect(p.x,p.y+3+r*9,72,3)}
  const v=garden?.[k]||0;
  if(!v){g.fillStyle=P.l2;for(let c=0;c<3;c++)g.fillRect(p.x+12+c*21,p.y+18+(c%2)*12,3,3);return}
  for(let c=0;c<5;c++)for(let r=0;r<3;r++){const x=p.x+9+c*12,y=p.y+6+r*12;
   g.fillStyle=P.l1;g.fillRect(x,y+3,3,6);g.fillStyle=v===2?[P.fp,P.fy,P.fl][(c+r)%3]:P.l3;g.fillRect(x-3,y-3+(v===2?0:3),9,6);if(v===2){g.fillStyle=P.gold;g.fillRect(x,y,3,3)}}
 });
 // pond sparkle
 const s=Math.floor(tick*1.5)%6;g.fillStyle=P.a4;g.fillRect(snap(890+s*24),snap(1230+(s%2)*30),9,3);g.fillRect(snap(960-s*12),snap(1262),6,3);
 return true;
}
// ------------------------------------------------------------------ cottage room
const WALLS=[['#c8dcbc','#9dbe92','#e3eedb'],['#f4d0e0','#d9a3bd','#fbe6ef'],['#b4d6e0','#7fb0c2','#dcedf2'],['#f3dcb4','#d6b47e','#fbefd6']];
const RX0=150,RY0=33,RW=296,RH=375;
const roomCache={};
function room(style){
 const key=style%4;if(roomCache[key])return roomCache[key];
 const c=document.createElement('canvas');c.width=RW;c.height=RH;const g=c.getContext('2d');
 const px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const X=v=>Math.round((v-RX0)/ART),Y=v=>Math.round((v-RY0)/ART);
 px(0,0,RW,RH,P.out);
 const [wall,wall2,wall3]=WALLS[key];
 // back wall
 const wl=X(170),wr=X(1011),wt=Y(60),wb=Y(207);
 px(wl,wt,wr-wl,wb-wt,wall);
 for(let x=wl;x<wr;x++)for(let y=wt;y<wb;y++){
  if(key===0&&x%8===0)px(x,y,1,1,wall2);
  if(key===1&&(x+(y>>2)*3)%10===0&&y%5===2){px(x,y,1,1,wall2);if(y%10===2)px(x,y,1,1,'#ee8eaf')}
  if(key===2&&y>wt+24&&(x%6===0))px(x,y,1,1,wall2);
  if(key===3&&((x>>2)+(y>>2))%2===0&&x%4!==3&&y%4!==3)px(x,y,1,1,wall3);
 }
 px(wl,wt,wr-wl,2,wall3);px(wl,wt+2,wr-wl,1,wall2);                 // crown moulding
 px(wl,wb-14,wr-wl,14,P.w2);px(wl,wb-14,wr-wl,1,P.w4);px(wl,wb-13,wr-wl,1,P.w3); // wainscot
 for(let x=wl+4;x<wr;x+=14){px(x,wb-11,10,8,P.w3);px(x,wb-11,10,1,P.w4);px(x+9,wb-11,1,8,P.w1)}
 px(wl,wb-2,wr-wl,2,P.w1);
 // windows with curtains
 for(const cx of [300,820]){const x=X(cx)-15,y=Y(80);
  px(x-1,y-1,32,27,P.w1);px(x,y,30,25,P.gl1);px(x,y,30,4,P.gl0);px(x+14,y,2,25,P.w2);px(x,y+12,30,2,P.w2);
  px(x+2,y+5,2,2,P.gl2);px(x+4,y+4,2,1,P.gl2);px(x+18,y+16,2,2,P.gl2);
  for(const sx of [x-4,x+28]){px(sx,y-2,6,28,P.cloth2);px(sx+(sx<x?4:0),y-2,2,28,P.cloth1);for(let yy=y;yy<y+26;yy+=4)px(sx+2,yy,1,2,P.cloth3)}
  px(x-6,y-4,42,2,P.w1);px(x-2,y+25,34,3,P.w3);px(x-2,y+25,34,1,P.w4);
  px(x+4,y+21,3,4,P.l2);px(x+5,y+19,1,2,P.fp);px(x+22,y+21,3,4,P.l2);px(x+23,y+19,1,2,P.fy);
 }
 // framed painting
 {const x=X(581)-15,y=Y(92);px(x-1,y-1,32,22,P.out);px(x,y,30,20,P.gold);px(x+2,y+2,26,16,'#9ecfe0');px(x+2,y+12,26,6,P.l2);px(x+2,y+15,26,3,P.l1);
  px(x+18,y+4,4,4,P.fy);px(x+7,y+9,6,4,P.c3);px(x+6,y+8,8,1,P.r2);px(x+9,y+11,2,2,P.w1);px(x,y,30,1,P.gold2)}
 // side walls and floor
 const fl=X(170),fr=X(1011),ft=wb,fb=Y(1133);
 for(let y=ft;y<fb;y++){const row=Math.floor((y-ft)/5);
  for(let x=fl;x<fr;x++){const seg=Math.floor((x+(row%3)*17)/34),tone=hash2(seg,row,7);
   let col=tone>.66?P.w4:tone>.33?P.w3:'#d6aa79';
   if((y-ft)%5===4)col=P.w2;
   else if((x+(row%3)*17)%34===0)col=P.w2;
   else if(hash2(x,y,9)>.985)col=P.w2;
   px(x,y,1,1,col)}}
 px(fl,ft,fr-fl,2,P.w1);                                            // shadow under wall
 // big oval rug
 {const cx=X(579),cy=Y(520);for(let y=-41;y<=41;y++)for(let x=-71;x<=71;x++){const e=(x/70.5)**2+(y/40.5)**2;if(e>1)continue;
  let col=e>.84?P.cloth1:e>.7?P.warm2:e>.52?P.l3:e>.4?P.warm2:e>.2?'#efc9a0':P.warm2;
  if(e>.84&&e<.92&&(x+y)%4===0)col=P.cloth2;if(e<.2&&(x%6===0&&y%4===0))col=P.cloth3;px(cx+x,cy+y,1,1,col)}}
 // walls left/right/bottom with highlights
 px(X(158),Y(60),X(183)-X(158),fb-Y(60),P.w0);px(X(183)-2,Y(60),2,fb-Y(60),P.w1);
 px(X(994),Y(60),X(1022)-X(994),fb-Y(60),P.w0);px(X(994),Y(60),2,fb-Y(60),P.w1);
 px(X(158),fb,X(1022)-X(158),4,P.w0);px(X(158),fb,X(1022)-X(158),1,P.w1);
 roomCache[key]=c;return c;
}
const ROOM_PLANTS=[[267,624],[908,700],[245,908],[903,946]];
function drawRoom(g,style){
 if(!ready)return false;
 g.fillStyle=P.out;g.fillRect(-300,-300,1800,1700);
 g.drawImage(room(style),RX0,RY0,RW*ART,RH*ART);
 for(const [x,y] of ROOM_PLANTS){shadow(g,x,y+20,18,.18);draw(g,'home','potplant',x,y+20)}
 return true;
}
function drawFurniture(g,kind,x,y){
 if(!ready||!has('home',kind))return false;
 if(kind!=='rug')shadow(g,x,y+2,kind==='bed'||kind==='kitchen'?66:kind==='sofa'?58:24,.2);
 return draw(g,'home',kind,x,y+(kind==='rug'?0:3));
}
// ------------------------------------------------------------------ town props
const PROPS={house:k=>'house:'+(k%4),residence:k=>'residence:'+(k%4),tree:k=>'tree:'+(k%3),shrub:k=>'shrub:'+(k%2),flower:k=>'flower:'+(k%5),flowerbed:k=>'flowerbed:'+(k%5),bench:()=>'bench',lamp:()=>'lamp',fence:()=>'fence',stall:()=>'stall',picnic:()=>'picnic',board:()=>'board',arch:()=>'arch'};
const SHADOWS={house:110,residence:110,tree:42,shrub:22,bench:52,lamp:16,stall:72,picnic:74,board:52,arch:80,flowerbed:0,flower:0,fence:0};
function drawProp(g,obj){
 if(!ready)return false;const f=PROPS[obj.type];if(!f)return false;const key=f(obj.kind||0);if(!has('town',key))return false;
 if(SHADOWS[obj.type])shadow(g,obj.x,obj.y+3,SHADOWS[obj.type],.2);
 return draw(g,'town',key,obj.x,obj.y);
}
const api={ART,ready:false,failed:false,onready:[],setScale:k=>{K=k||1},draw,has,shadow,drawCharacter,characterHeight,drawTownGround,drawRoom,drawFurniture,drawProp,ramp,charKey,_frame:frame};
root.HearthPixel=api;
})(window);
