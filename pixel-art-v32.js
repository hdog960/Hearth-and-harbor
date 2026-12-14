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
 if(o.id==='pip'&&o.teen){const e=emote==='happy'?'happy':'neutral';return `adult:overalls:3:${dir}:${e==='neutral'?frameNo:0}:${e}`}
 if(o.child&&o.id!=='pip'&&o.id!=='wren'){const kind=o.kind==='dress'?'dress':'overalls';return `child:${kind}:${kind==='dress'?0:3}:${dir}:${emote==='happy'?0:frameNo}:${emote==='happy'?'happy':'neutral'}`}// v5.5: the family's own children
 const child=o.child||o.id==='pip'||o.id==='wren'||o.kind==='child';
 if(child){const kind=o.id==='wren'?'dress':'overalls',style=o.id==='wren'?0:3;
  return `child:${kind}:${style}:${dir}:${emote==='happy'?0:frameNo}:${emote==='happy'?'happy':'neutral'}`}
 const kind=KINDS.includes(o.kind)?o.kind:'dress',style=Number.isInteger(o.style)&&o.style>=0&&o.style<=4?o.style:0;
 const e=emote==='happy'||emote==='surprised'?emote:'neutral';
 return `adult:${kind}:${style}:${dir}:${e==='neutral'?frameNo:0}:${e}`;
}
const tintCache=new Map();
function tinted(sheet,key,colors){ // colors: {K_skin,K_hair,K_cl} hex
 const f=frame(sheet,key);if(!f)return null;const ck=sheet+key+JSON.stringify(colors);let c=tintCache.get(ck);if(c)return c;
 const [sx,sy,w,h,ax,ay]=f;c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(sheets[sheet],sx,sy,w,h,0,0,w,h);
 try{const data=g.getImageData(0,0,w,h),d=data.data,R={};for(const k of Object.keys(colors))R[k]=ramp(colors[k]);
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const k=keyRGB[d[i]+','+d[i+1]+','+d[i+2]];if(!k)continue;const rr=R[k.slice(0,-1)];if(!rr)continue;const rgb=rr[Number(k.slice(-1))];d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2]}
  g.putImageData(data,0,0)}catch(e){}
 c.ax=ax;c.ay=ay;if(tintCache.size>300)tintCache.clear();tintCache.set(ck,c);return c;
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
function characterHeight(o){return ((o.child||o.id==='pip'||o.id==='wren')&&!o.teen)?27*ART:34*ART}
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
// v4.7: Maplewood spread out. Road shapes move with the village; roads widen a touch, not by the full stretch.
const HT=window.HearthTown;if(HT){PATHS.length=0;for(const [pts,w] of HT.ROADS)PATHS.push([pts.map(p=>[p[0],p[1]]),w*2])}// v4.9: Maplewood's own road plan
const SEGS=[];for(const [pts,w] of PATHS)for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],h=w/2+2;SEGS.push({ax,ay,bx,by,h:w/2,x0:Math.min(ax,bx)-h,x1:Math.max(ax,bx)+h,y0:Math.min(ay,by)-h,y1:Math.max(ay,by)+h})}
function pathDepth(x,y){let best=-1e9;for(const s of SEGS){if(x<s.x0||x>s.x1||y<s.y0||y>s.y1)continue;const d=s.h-segDist(x,y,s.ax,s.ay,s.bx,s.by);if(d>best)best=d}return best}
const GX0=-150,GY0=-150,GW=HT?Math.ceil((HT.W+300)/3):600,GH=HT?Math.ceil((HT.H+300)/3):600;
const TPOND=HT?HT.POND:{x:940,y:1249,rx:151,ry:89},TGARD=HT?HT.GARDEN:{x:683,y:326},TPLAZA=HT?HT.PLAZA:{x:604,y:646,rx:128,ry:95};
const groundCache={};
// v5.2: when a new district opens, its lanes join the road plan and the ground is painted again
function refreshRoads(){if(!HT)return;PATHS.length=0;for(const [pts,w] of HT.ROADS)PATHS.push([pts.map(p=>[p[0],p[1]]),w*2]);
 SEGS.length=0;for(const [pts,w] of PATHS)for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],h=w/2+2;SEGS.push({ax,ay,bx,by,h:w/2,x0:Math.min(ax,bx)-h,x1:Math.max(ax,bx)+h,y0:Math.min(ay,by)-h,y1:Math.max(ay,by)+h})}
 for(const k of Object.keys(groundCache))delete groundCache[k]}
function townGround(season){
 if(groundCache[season])return groundCache[season];
 const c=document.createElement('canvas');c.width=GW;c.height=GH;const g=c.getContext('2d');
 const img=g.createImageData(GW,GH),d=img.data,S=SEASONS[season%4];
 const G=S.g.map(hex),pc=['p0','p1','p2','p3','p4'].map(k=>hex(P[k])),st=['s1','s2','s3'].map(k=>hex(P[k])),wa=['a0','a1','a2','a3','a4'].map(k=>hex(P[k]));
 const type=new Uint8Array(GW*GH); // 0 grass 1 path 2 plaza 3 water 4 shore 5 garden
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
  const x=GX0+(i+.5)*ART,y=GY0+(j+.5)*ART;let t=0;
  const wd=HT?HT.waterDist(x,y):(Math.sqrt(((x-TPOND.x)/TPOND.rx)**2+((y-TPOND.y)/TPOND.ry)**2)-1)*90;
  if(wd<0)t=3;else if(wd<10+smooth(Math.floor(x/ART),Math.floor(y/ART),11,4)*22&&!(pathDepth(x,y)>4&&wd>6))t=4;
  else if(x>TGARD.x-16&&x<TGARD.x+179&&y>TGARD.y-19&&y<TGARD.y+125)t=5;
  else if(((x-TPLAZA.x)/TPLAZA.rx)**2+((y-TPLAZA.y)/TPLAZA.ry)**2<1)t=2;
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
   // v4.10: shallows grade into deep water; the river carries long current lines, the lake soft ripples
   const x=GX0+(i+.5)*ART,y=GY0+(j+.5)*ART,dep=HT?-HT.waterDist(x,y):40,riv=HT&&HT.riverDist(x,y)<HT.lakeDist(x,y);
   const dz=dep+(smooth(i,j,5,7)-.5)*14;
   col=dz<12?wa[2]:dz<(riv?30:95)?wa[1]:wa[0];
   if(dz>=12&&dz<19&&(i+j)%2===0)col=wa[2];if(dz>=(riv?30:95)&&dz<(riv?36:108)&&(i+j)%2===0)col=wa[1];                                   // dithered shallow edge
   if(riv){if(dz>12&&(j%7===0)&&hash2(i>>1,j>>3,6)>.45)col=wa[3]}
   else if(dz>16&&(j+Math.floor(i/9))%11===0&&hash2(i>>2,j,6)>.6)col=wa[3];
  }else if(t===4){
   // sandy bank with pebbles, darker where it is wet against the water, grass creeping in at the top
   col=hash2(i,j,13)>.45?pc[3]:pc[2];if(hash2(i,j,12)>.82)col=st[2];if(hash2(i,j,12)>.95)col=st[1];
   const nearW=at(i,j+1)===3||at(i+1,j)===3||at(i-1,j)===3||at(i,j-1)===3,near2=at(i,j+2)===3||at(i+2,j)===3||at(i-2,j)===3||at(i,j-2)===3;
   if(near2&&!nearW&&hash2(i,j,14)>.4)col=pc[1];
   if(nearW)col=st[0];
   if((at(i,j-1)===0||at(i,j-2)===0)&&hash2(i,j,15)>.35)col=G[1];
  }else if(t===5){
   const edge=at(i-1,j)!==5||at(i+1,j)!==5||at(i,j-1)!==5||at(i,j+1)!==5;
   col=edge?st[0]:pc[3];if(!edge&&n>.85)col=pc[4];
  }
  const o=(j*GW+i)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255;
 }
 g.putImageData(img,0,0);
 if(HT)waterLife(g,season);
 groundCache[season]=c;return c;
}
// v4.10: lily pads, reeds and cattails on Mirror Lake and the Willowrun, and boulders in the current (art pixels)
function waterLife(g,season){
 const I=x=>Math.round((x-GX0)/ART),J=y=>Math.round((y-GY0)/ART),winter=season===3;
 const pad=(x,y,k)=>{const i=I(x),j=J(y);g.fillStyle=P.out;g.fillRect(i-3,j-1,7,4);g.fillStyle=P.l1;g.fillRect(i-3,j,6,2);g.fillStyle=k?P.l3:P.l2;g.fillRect(i-2,j-1,5,2);g.fillStyle=P.l1;g.fillRect(i,j-1,1,1);
  if(!winter&&k&&season<2){g.fillStyle=P.fw;g.fillRect(i+1,j-2,2,1);g.fillStyle=P.fp;g.fillRect(i+1,j-3,1,1);g.fillRect(i+2,j-2,1,1)}};
 const reeds=(x,y,n)=>{const i=I(x),j=J(y);for(let r=0;r<n;r++){const h=4+((r*7+i)%4),xx=i+r*2-n;g.fillStyle=winter?P.s3:r%2?P.l2:P.l1;g.fillRect(xx,j-h,1,h);
   if(r%2===0&&!winter){g.fillStyle=P.w0;g.fillRect(xx,j-h-2,1,3)}else{g.fillStyle=winter?P.s4:P.l3;g.fillRect(xx-1,j-h+1,1,1)}}};
 const rock=(x,y,s)=>{const i=I(x),j=J(y);g.fillStyle=P.out;g.fillRect(i-s-1,j-s,2*s+2,s+2);g.fillStyle=P.s2;g.fillRect(i-s,j-s,2*s,s+1);g.fillStyle=P.s4;g.fillRect(i-s+1,j-s,s,1);g.fillStyle=P.a3;g.fillRect(i-s-1,j+2,2*s+2,1)};
 // lily pads float in the lake's calmer shallows
 for(let k=0;k<900;k++){const x=1860+hash2(k,1,41)*840,y=1790+hash2(k,2,41)*720,d=-HT.waterDist(x,y);if(d<16||d>120||HT.riverDist(x,y)<HT.lakeDist(x,y))continue;
  if(Math.abs(x-1929)<70&&y<2140)continue;if(hash2(Math.floor(x/90),Math.floor(y/70),5)<.5)continue;pad(x,y,k%3)}
 // reeds and cattails in clumps along both banks, never on a road, the dock or the bridge
 for(let k=0;k<1400;k++){const x=1780+hash2(k,3,43)*920,y=-20+hash2(k,4,43)*2540,d=HT.waterDist(x,y);if(d<2||d>14)continue;if(pathDepth(x,y)>-24)continue;
  if(x>HT.DOCK.x0-40&&x<HT.DOCK.x1+40&&y>HT.DOCK.y0-60&&y<HT.DOCK.y1)continue;if(hash2(Math.floor(x/60),Math.floor(y/60),9)<.45)continue;reeds(x,y,3+k%3)}
 // boulders break the river's current
 for(const [x,y,s] of [[2425,1700,4],[2470,1510,3],[2408,1460,2],[2455,1110,4],[2470,960,2],[2410,780,3],[2440,600,2],[2460,430,4],[2415,230,3]])rock(x,y,s);
}
// v4.10: the moving parts of the water, the bridge and the dock, drawn over the ground every frame (world units)
function drawWaterTop(g,tick,season){
 if(!HT)return;
 // sunlight glinting across the lake
 for(let k=0;k<22;k++){const ph=(tick*.18+k*.37)%1,x=1950+hash2(k,7,1)*700+Math.sin(tick*.3+k)*30,y=1880+hash2(k,8,1)*560;if(HT.waterDist(x,y)>-30)continue;
  g.globalAlpha=Math.sin(ph*Math.PI);g.fillStyle=P.a4;g.fillRect(snap(x),snap(y),9,3);g.fillRect(snap(x+3),snap(y-3),3,3);g.globalAlpha=1}
 // the Willowrun's current runs north, away from the lake
 const R=HT.RIVER;for(let k=0;k<34;k++){const t=((k/34)+tick*.035)%1,seg=t*(R.length-1),i=Math.floor(seg),f=seg-i;if(i>=R.length-1)continue;
  const x=R[i][0]+(R[i+1][0]-R[i][0])*f+((k%3)-1)*16,y=R[i][1]+(R[i+1][1]-R[i][1])*f;if(HT.onBridge(x,y))continue;
  g.globalAlpha=.85;g.fillStyle=P.a4;g.fillRect(snap(x),snap(y),3,12);g.fillStyle=P.a3;g.fillRect(snap(x),snap(y+12),3,6);g.globalAlpha=1}
 // Main Street's plank bridge
 const B=HT.BRIDGE;g.fillStyle=P.a1;g.fillRect(B.x0+12,B.y1-3,B.x1-B.x0-24,12);
 g.fillStyle=P.out;g.fillRect(B.x0,B.y0+9,B.x1-B.x0,B.y1-B.y0-9);
 for(let x=B.x0+3;x<B.x1-3;x+=12){g.fillStyle=(x/12|0)%2?P.w2:P.w3;g.fillRect(x,B.y0+12,9,B.y1-B.y0-15);g.fillStyle=P.w1;g.fillRect(x+9,B.y0+12,3,B.y1-B.y0-15)}
 for(const y of [B.y0+3,B.y1-12]){g.fillStyle=P.out;g.fillRect(B.x0-3,y-3,B.x1-B.x0+6,12);g.fillStyle=P.w1;g.fillRect(B.x0,y,B.x1-B.x0,6);g.fillStyle=P.w3;g.fillRect(B.x0,y,B.x1-B.x0,3);
  for(let x=B.x0;x<=B.x1-9;x+=48){g.fillStyle=P.out;g.fillRect(x-3,y-12,15,18);g.fillStyle=P.w0;g.fillRect(x,y-9,9,12);g.fillStyle=P.w2;g.fillRect(x,y-9,9,3)}}
 // v5.2: footbridges into districts that have opened
 for(const d of HT.DISTRICTS||[]){if(!d.bridge||!HT.isOpen(d.id))continue;const F=d.bridge;g.fillStyle=P.a1;g.fillRect(F.x0+12,F.y1-3,F.x1-F.x0-24,9);
  g.fillStyle=P.out;g.fillRect(F.x0,F.y0+9,F.x1-F.x0,F.y1-F.y0-9);for(let x=F.x0+3;x<F.x1-3;x+=12){g.fillStyle=(x/12|0)%2?P.w2:P.w3;g.fillRect(x,F.y0+12,9,F.y1-F.y0-15);g.fillStyle=P.w1;g.fillRect(x+9,F.y0+12,3,F.y1-F.y0-15)}
  for(const y of [F.y0+3,F.y1-9]){g.fillStyle=P.out;g.fillRect(F.x0-3,y-3,F.x1-F.x0+6,9);g.fillStyle=P.w1;g.fillRect(F.x0,y,F.x1-F.x0,3);for(let x=F.x0;x<=F.x1-6;x+=38){g.fillStyle=P.out;g.fillRect(x-3,y-9,12,15);g.fillStyle=P.w0;g.fillRect(x,y-6,6,9)}}}
 // the fishing dock, and a little rowboat tied alongside
 const D=HT.DOCK;g.fillStyle=P.a1;g.fillRect(D.x0+6,D.y1-3,D.x1-D.x0,9);
 for(const [x,y] of [[D.x0,D.y0+30],[D.x1-9,D.y0+30],[D.x0,D.y1-12],[D.x1-9,D.y1-12]]){g.fillStyle=P.out;g.fillRect(x-3,y,15,21);g.fillStyle=P.w0;g.fillRect(x,y,9,18)}
 g.fillStyle=P.out;g.fillRect(D.x0-3,D.y0,D.x1-D.x0+6,D.y1-D.y0);for(let y=D.y0+3;y<D.y1-3;y+=12){g.fillStyle=(y/12|0)%2?P.w2:P.w3;g.fillRect(D.x0,y,D.x1-D.x0,9);g.fillStyle=P.w1;g.fillRect(D.x0,y+9,D.x1-D.x0,3)}
 if(HT.HARBOR&&(HT.HARBOR.on||HT.HARBOR.built))return;// v5.8: once the Harbor is built its own boats are moored along the quay
 // the rowboat: bow to the north, rocking gently on its mooring line
 const bx=D.x1+27,by=D.y1-120+Math.round(Math.sin(tick*1.6))*3,rows=[[15,0],[12,3],[9,6],[6,9],[6,12],[3,15],[3,18],[3,21],[3,24],[3,27],[3,30],[3,33],[3,36],[3,39],[3,42],[3,45],[3,48],[3,51],[3,54],[3,57],[3,60],[3,63],[6,66],[6,69]];
 const BW=36;g.fillStyle=P.a1;g.fillRect(bx+3,by+72,BW-6,6);g.fillRect(bx+9,by+78,BW-18,3);
 for(const [inset,y] of rows){g.fillStyle=P.out;g.fillRect(bx+inset-3,by+y,BW-2*inset+6,3)}g.fillStyle=P.out;g.fillRect(bx+3,by+72,BW-6,3);
 for(const [inset,y] of rows){g.fillStyle=y<6?P.r2:P.r1;g.fillRect(bx+inset,by+y,BW-2*inset,3)}
 for(const [inset,y] of rows.slice(3,-1)){g.fillStyle=P.w2;g.fillRect(bx+inset+3,by+y,BW-2*inset-6,3)}
 g.fillStyle=P.w1;for(const y of [27,45,60]){g.fillRect(bx+6,by+y,BW-12,3)}g.fillStyle=P.w3;for(const y of [27,45,60])g.fillRect(bx+6,by+y,BW-12,1);
 g.fillStyle=P.w0;g.fillRect(bx-18,by+36,24,3);g.fillRect(bx+BW-6,by+40,24,3);g.fillStyle=P.w1;g.fillRect(bx-24,by+33,9,9);g.fillRect(bx+BW+15,by+37,9,9);
 g.fillStyle=P.s4;for(let k=0;k<4;k++)g.fillRect(bx-3-k*6,by+6+k*3+((k+1)%2)*3,3,3);
}
const GARDEN_PLOTS=[0,1,2,3].map(i=>({x:TGARD.x+(i%2)*83,y:TGARD.y+Math.floor(i/2)*55}));
function drawTownGround(g,season,tick,garden){
 if(!ready)return false;
 g.drawImage(townGround(season),GX0,GY0,GW*ART,GH*ART);
 // garden beds: tilled soil + crops that change with real growth
 GARDEN_PLOTS.forEach((p,k)=>{
  g.fillStyle=P.w4;g.fillRect(p.x-3,p.y-3,78,51);g.fillStyle=P.w2;g.fillRect(p.x-3,p.y+45,78,3);g.fillStyle=P.out;g.fillRect(p.x-3,p.y+48,78,3);
  g.fillStyle='#8c5c3f';g.fillRect(p.x,p.y,72,45);
  for(let r=0;r<5;r++){g.fillStyle='#7d5038';g.fillRect(p.x,p.y+6+r*9,72,3)}
  g.fillStyle='#a8724f';for(let i=0;i<14;i++)g.fillRect(p.x+((i*29)%66)+3,p.y+((i*17)%39)+3,3,3);
  if(garden&&garden.farm)return;// v4.3: crops are drawn by farm-v43.js
  const v=garden?.[k]||0;
  if(!v){g.fillStyle=P.l2;for(let c=0;c<3;c++)g.fillRect(p.x+12+c*21,p.y+18+(c%2)*12,3,3);return}
  for(let c=0;c<5;c++)for(let r=0;r<3;r++){const x=p.x+9+c*12,y=p.y+6+r*12;
   g.fillStyle=P.l1;g.fillRect(x,y+3,3,6);g.fillStyle=v===2?[P.fp,P.fy,P.fl][(c+r)%3]:P.l3;g.fillRect(x-3,y-3+(v===2?0:3),9,6);if(v===2){g.fillStyle=P.gold;g.fillRect(x,y,3,3)}}
 });
 // pond sparkle
 drawWaterTop(g,tick,season);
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
// v4.1: Poppy asleep in the cottage bed — head on the pillow, quilt pulled up, little Zs drifting up.
// bx,by is where the bed itself is drawn (drawFurniture(g,'bed',bx,by)).
function drawSleeper(g,o,bx,by,t){
 if(!ready||!has('home','bed'))return false;
 const c=charCanvas(o,'front',0,'happy')||charCanvas(o,'front',0,'neutral'),f=frame('home','bed');if(!c||!f)return false;
 const [sx,sy,w,h,ax,ay]=f,ox=bx-ax*ART,oy=by+3-ay*ART,HEAD=15;
 // head (top rows of the standing sprite) resting on the left pillow
 g.drawImage(c,0,0,c.width,HEAD,ox+(14-c.width/2)*ART,oy+(20-HEAD)*ART,c.width*ART,HEAD*ART);
 // the quilt, redrawn over the shoulders, with a little bump where Poppy is
 g.drawImage(sheets.home,sx,sy+19,w,h-19,ox,oy+19*ART,w*ART,(h-19)*ART);
 g.fillStyle='rgba(59,43,58,.18)';g.fillRect(ox+6*ART,oy+21*ART,17*ART,ART);
 // Zs
 g.save();g.fillStyle='#fff4d9';g.strokeStyle='#3b2b3a';g.font='13px sans-serif';g.textAlign='center';
 for(let k=0;k<3;k++){const ph=(t*.6+k/3)%1,zx=ox+(22+ph*10+k*2)*ART,zy=oy+(8-ph*16)*ART;g.globalAlpha=ph<.15?ph/.15:ph>.8?(1-ph)/.2:1;g.fillText('Z',zx,zy)}
 g.restore();return true;
}
// ------------------------------------------------------------------ town props
const SEASONAL={festivalstand:1,grovegate:1};
const LABELS={festivalstand:['Festival Plaza',141],tradeboard:['Village Trades',145],projectboard:['Town Projects',144],grovegate:['Cloverbank Grove',190],museum:['Little Museum',204],bugstand:['Meadow Net',125]};
const PROPS={house:k=>'house:'+(k%4),residence:k=>'residence:'+(k%4),tree:k=>'tree:'+(k%3),shrub:k=>'shrub:'+(k%2),flower:k=>'flower:'+(k%5),flowerbed:k=>'flowerbed:'+(k%5),bench:()=>'bench',lamp:()=>'lamp',fence:()=>'fence',stall:()=>'stall',picnic:()=>'picnic',board:()=>'board',arch:()=>'arch'};
const SHADOWS2={festivalstand:46,grovegate:60,tradeboard:44,projectboard:44,bugstand:34,museum:140};
const SHADOWS={house:110,residence:110,tree:42,shrub:22,bench:52,lamp:16,stall:72,picnic:74,board:52,arch:80,flowerbed:0,flower:0,fence:0};
function drawProp(g,obj,season=0,tick=0){
 if(!ready)return false;
 if(obj.type==='discovery')return false; // drawn by drawFind (needs the species)
 if(SHADOWS2[obj.type]!==undefined){const key=SEASONAL[obj.type]?obj.type+':'+(season%4):obj.type;if(!has('town2',key))return false;
  shadow(g,obj.x,obj.y+3,SHADOWS2[obj.type],.2);draw(g,'town2',key,obj.x,obj.y);return LABELS[obj.type]||true}
 const f=PROPS[obj.type];if(!f)return false;const key=f(obj.kind||0);if(!has('town',key))return false;
 if(SHADOWS[obj.type])shadow(g,obj.x,obj.y+3,SHADOWS[obj.type],.2);
 return draw(g,'town',key,obj.x,obj.y);
}
function drawFind(g,x,y,kind,hue,tick=0,site=0){
 if(!ready)return false;const c=tinted('town2','find:'+kind,{K_cl:hue});if(!c)return false;
 const bob=Math.round(Math.sin(tick*2+site)*1.2)*ART,pulse=(Math.floor(tick*2+site)%2);
 g.save();g.fillStyle='rgba(255,246,200,.55)';for(let j=-4;j<=4;j++){const w=Math.round(6*Math.sqrt(1-(j/4.6)**2));g.fillRect(snap(x-w*ART),snap(y-21+j*ART+bob),w*2*ART,ART)}g.restore();
 shadow(g,x,y,12,.18);
 g.drawImage(c,snap(x-c.ax*ART),snap(y-c.ay*ART-6+bob),c.width*ART,c.height*ART);
 if(pulse){g.fillStyle='#fff9de';g.fillRect(snap(x+15),snap(y-36+bob),ART,ART);g.fillRect(snap(x-18),snap(y-12+bob),ART,ART)}
 return true;
}

// ------------------------------------------------------------------ museum hall
const M_THEMES=[['#edf4ce','#96b980','#6f9a63'],['#d0f3ea','#79afaa','#4f8984'],['#f7dfb6','#bc986f','#8f6b4b'],['#e4eafb','#95a9d3','#6c80ad']];
const M_STANDS=[];{const xs=[431,729],ys=[360,485,610,735,860,985,1110,1235];for(let i=0;i<16;i++)M_STANDS.push({index:i,x:xs[i%2],y:ys[Math.floor(i/2)]})}
let museumCache=null;
function museumRoom(){
 if(museumCache)return museumCache;
 const X0=160,Y0=170,w=280,h=460,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 const px=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(Math.round((x-X0)/ART),Math.round((y-Y0)/ART),Math.max(1,Math.round(ww/ART)),Math.max(1,Math.round(hh/ART)))};
 g.fillStyle=P.out;g.fillRect(0,0,w,h);
 px(172,180,812,1365,P.w0);px(190,199,776,1322,'#e9d3ad');
 // parquet floor: herringbone-ish 2-tone planks
 for(let y=330;y<1515;y+=12)for(let x=193;x<963;x+=24){const k=(Math.floor(y/12)+Math.floor(x/24))%2;px(x,y,24,12,k?'#e7c999':'#f1dab0');px(x,y+9,24,3,'#d8b583')}
 // header wall with a carved sign board
 px(202,195,750,137,'#cdb497');px(202,195,750,6,'#e5d2b6');px(210,210,734,100,P.c3);px(210,301,734,9,P.c1);px(210,210,734,3,P.fw);
 for(let x=222;x<940;x+=60)px(x,214,6,90,P.c2);
 // themed wings: carpet + coloured band for the name plate
 for(let i=0;i<4;i++){const [bg,border,deep]=M_THEMES[i],y=333+i*259;px(206,y,744,249,border);px(212,y+6,732,237,bg);px(212,y+6,732,39,border);px(212,y+42,732,3,deep)}
 // centre runner
 px(538,340,84,1063,P.cloth1);px(547,340,66,1063,P.cloth2);for(let y=355;y<1390;y+=27)px(574,y,12,6,P.gold);
 // cases
 for(const {x,y} of M_STANDS){px(x-105,y-54,210,116,P.w0);px(x-99,y-48,198,104,P.w2);px(x-93,y-42,186,60,'#cfe3e2');px(x-93,y-42,186,6,P.gl2);
  px(x-87,y-36,12,48,'#e8f4f2');px(x-93,y+18,186,6,P.w3);px(x-60,y+9,120,12,P.c1);px(x-60,y+9,120,3,P.c3);
  px(x-93,y+36,186,24,P.c3);px(x-93,y+57,186,3,P.c0)}
 // curator desk + exit mat
 px(483,1350,197,80,P.w0);px(489,1356,185,57,P.w3);px(489,1356,185,6,P.w4);px(489,1407,185,6,P.w1);
 px(495,1440,172,78,'#8ab7b5');px(501,1446,160,66,'#a9d0cd');px(574,1450,15,58,P.c3);
 museumCache={c,X0,Y0};return museumCache;
}
function drawMuseum(g,{species=[],donated=[],tick=0}={}){
 if(!ready)return false;const {c,X0,Y0}=museumRoom();
 g.fillStyle=P.out;g.fillRect(-300,-300,1900,2400);g.drawImage(c,X0,Y0,c.width*ART,c.height*ART);
 const old={f:g.font,a:g.textAlign,b:g.textBaseline};g.textAlign='center';g.textBaseline='middle';
 g.font='18px monospace';g.fillStyle='#46736c';g.fillText('THE LITTLE MUSEUM',580,246);
 g.font='12px monospace';g.fillStyle='#75937c';g.fillText('MAPLEWOOD NATURE SOCIETY',580,282);
 // wing names sit on small plaques on the runner, between the cases
 const names=['MEADOW','TIDES','WOODS','FROST'];
 for(let i=0;i<4;i++){const y=333+i*259+130;g.fillStyle=P.out;g.fillRect(snap(549),snap(y-12),63,24);g.fillStyle=M_THEMES[i][1];g.fillRect(snap(552),snap(y-9),57,18);g.fillStyle='#fff9e6';g.fillText(names[i],580,y)}
 for(const {index,x,y} of M_STANDS){const n=species[index];if(!n)continue;const has=donated.includes(n.id);
  if(has){const t=tinted('town2','find:'+n.kind,{K_cl:n.hue});if(t){const bob=Math.round(Math.sin(tick*1.35+index))*ART;g.drawImage(t,snap(x-t.ax*ART),snap(y+6-t.ay*ART+bob),t.width*ART,t.height*ART)}
   const nm=n.name.toUpperCase();g.fillStyle='#537568';g.fillText(nm.length>15?nm.split(' ').slice(-1)[0]:nm,x,y+48)}
  else{g.fillStyle='#9fb6aa';g.font='18px monospace';g.fillText('?',x,y-12);g.font='12px monospace';g.fillStyle='#91a59a';g.fillText('EMPTY '+String(index+1).padStart(2,'0'),x,y+48)}
 }
 g.fillStyle='#547765';g.fillText("CURATOR'S DESK",581,1384);g.fillStyle='#6f7e66';g.fillText('EXIT TO VILLAGE',580,1428);
 g.font=old.f;g.textAlign=old.a;g.textBaseline=old.b;return true;
}
// ------------------------------------------------------------------ Cloverbank Grove
const GR_W=1200,GR_H=1560,GR_PATHS=[[[[614,1455],[617,1280],[600,1135],[601,970],[627,845],[609,680],[592,530],[610,330],[607,187]],126],[[[602,1102],[543,1077],[478,1046]],93],[[[619,844],[704,826],[793,795]],81],[[[605,523],[539,474],[469,439]],88]];
const GR_BROOK=[[992,0],[951,188],[963,405],[941,626],[989,830],[961,1050],[1003,1330],[990,1550]];
function polyDepth(pts,w,x,y){let best=-1e9;for(let i=0;i<pts.length-1;i++){const d=w/2-segDist(x,y,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1]);if(d>best)best=d}return best}
const groveCache={};
function groveGround(season){
 if(groveCache[season])return groveCache[season];
 const w=GR_W/ART,h=GR_H/ART,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),img=g.createImageData(w,h),d=img.data;
 const S=SEASONS[season%4],G=S.g.map(hex),pc=['p0','p1','p2','p3','p4'].map(k=>hex(P[k])),wa=['a0','a1','a2','a3','a4'].map(k=>hex(P[k])),st=['s1','s2','s3'].map(k=>hex(P[k]));
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)*ART,y=(j+.5)*ART;let col;
  const brook=polyDepth(GR_BROOK,156,x,y),bank=polyDepth(GR_BROOK,176,x,y);
  let path=-1e9;for(const [pts,pw] of GR_PATHS){const v=polyDepth(pts,pw,x,y);if(v>path)path=v}
  if(brook>0){col=brook>40?wa[1]:wa[2];if((j+Math.floor(i/6))%8===0&&hash2(i>>2,j,4)>.5)col=wa[3];if(brook>60)col=wa[0]}
  else if(bank>0){col=hash2(i,j,3)>.55?st[2]:pc[3]}
  else if(path>0){col=smooth(i,j,7,2)>.58?pc[3]:pc[2];if(path<6)col=pc[1];const ci=i>>2,cj=j>>2;if(hash2(ci,cj,31)>.88&&i%4===1&&j%4===1)col=pc[4]}
  else{const big=smooth(i,j,16,5)*.7+smooth(i,j,6,8)*.3,edge=Math.min(x,GR_W-x);let k=big>.6?3:big<.34?1:2;if(edge<300)k=Math.max(0,k-1);col=G[k];
   const ci=Math.floor(i/5),cj=Math.floor(j/5),r=hash2(ci,cj,21),tx=ci*5+2,ty=cj*5+2;
   if(r>.55&&((i===tx-1||i===tx+1)&&j===ty+1))col=G[Math.max(0,k-1)];if(r>.55&&i===tx&&j===ty)col=G[Math.min(4,k+1)];
   if(r>.96&&Math.abs(i-tx)<=1&&Math.abs(j-ty)<=1&&(i+j)%2===0)col=hex(S.dots[(ci+cj)%3])}
  const o=(j*w+i)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255}
 g.putImageData(img,0,0);groveCache[season]=c;return c;
}
const GR_PROPS=(()=>{const out=[],h=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
 for(let i=0;i<9;i++)out.push(['tree',100+h(i,2)*170,190+i*140,i%3===1?2:0]);
 for(let i=0;i<8;i++)out.push(['tree',1060+h(i,7)*110,210+i*163,i%3===0?1:0]);
 for(let i=0;i<32;i++){const y=80+i*46,side=i%2,x=side?844+h(i,31)*56:270+h(i,13)*65;out.push(['shrub',x,y,i%2])}
 for(let i=0;i<7;i++)out.push(['shrub',356+i*19,1010+Math.sin(i*2)*24,1]);
 for(let i=0;i<95;i++){const x=140+h(i,44)*900,y=120+h(i,63)*1320;if(Math.abs(x-610)<85||Math.hypot(x-440,y-1030)<90||Math.hypot(x-430,y-435)<100||x>900)continue;if(i%3===2)out.push(['flower',x,y,i%5])}
 for(const [x,y] of [[550,1190],[666,925],[550,595],[654,310]])out.push(['lamp',x,y,0]);
 out.push(['bench',421,446,0]);out.push(['picnic',470,1110,0]);
 return out.sort((a,b)=>a[2]-b[2])})();
function drawGrove(g,season,tick){
 if(!ready)return false;g.fillStyle=P.out;g.fillRect(-300,-300,1900,2200);
 g.drawImage(groveGround(season%4),0,0,GR_W,GR_H);
 // stepping stones + little dock at the brook bend
 for(let i=0;i<5;i++){const x=785+i*38,y=789-i*7;g.fillStyle=P.s1;g.fillRect(snap(x-15),snap(y-3),30,12);g.fillStyle=P.s3;g.fillRect(snap(x-12),snap(y-6),24,9)}
 g.fillStyle=P.w1;g.fillRect(766,727,84,21);for(let i=0;i<5;i++){g.fillStyle=P.w3;g.fillRect(774+i*15,730,9,15)}
 for(const [type,x,y,kind] of GR_PROPS)drawProp(g,{type,x,y,kind},season,tick);
 const s=Math.floor(tick*1.5)%8;g.fillStyle=P.a4;g.fillRect(snap(955+(s%3)*9),snap(120+s*170),9,3);
 return true;
}

// ------------------------------------------------------------------ neighbours' homes (6 themes)
const resCache={};
function shade(hexc,f){const [r,g,b]=hex(hexc);const m=v=>Math.max(0,Math.min(255,Math.round(v*f)));return '#'+[m(r),m(g),m(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
function residenceRoom(key,theme){
 if(resCache[key])return resCache[key];
 const c=document.createElement('canvas');c.width=RW;c.height=RH;const g=c.getContext('2d');
 const px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const X=v=>Math.round((v-RX0)/ART),Y=v=>Math.round((v-RY0)/ART);
 px(0,0,RW,RH,P.out);
 const wall=theme.wall,deep=theme.trim,light=shade(theme.wall,1.12);
 const wl=X(175),wr=X(1005),wt=Y(100),wb=Y(252);
 px(wl,wt,wr-wl,wb-wt,wall);
 for(let x=wl+6;x<wr;x+=14){px(x,wt+4,1,wb-wt-20,deep);px(x+1,wt+4,1,wb-wt-20,light)}
 px(wl,wt,wr-wl,2,light);px(wl,wb-12,wr-wl,12,deep);px(wl,wb-12,wr-wl,1,light);px(wl,wb-2,wr-wl,2,shade(deep,.7));
 for(const cx of [310,829]){const x=X(cx)-17,y=Y(160);
  px(x-1,y-1,36,26,P.w1);px(x,y,34,24,P.gl1);px(x,y,34,4,P.gl0);px(x+16,y,2,24,P.w2);px(x,y+11,34,2,P.w2);px(x+2,y+5,2,2,P.gl2);
  px(x-2,y+24,38,3,P.w3);px(x-2,y+24,38,1,P.w4)}
 {const x=X(536),y=Y(141);px(x,y,31,37,P.w0);px(x+2,y+2,27,35,P.w2);for(let k=x+5;k<x+28;k+=6)px(k,y+3,1,33,P.w1);px(x+22,y+19,2,2,P.gold)} // door
 {const x=X(690),y=Y(170);px(x-1,y-1,25,21,P.out);px(x,y,23,19,P.gold);px(x+2,y+2,19,15,P.c3);px(x+7,y+6,8,6,P.fp);px(x+9,y+4,4,3,P.l2)} // framed flower
 const fl=X(175),fr=X(1005),ft=wb,fb=Y(1135),f1=theme.floor,f2=shade(theme.floor,.93),f3=shade(theme.floor,.82);
 for(let y=ft;y<fb;y++){const row=Math.floor((y-ft)/5);for(let x=fl;x<fr;x++){const seg=Math.floor((x+(row%3)*17)/34),t=hash2(seg,row,11);let col=t>.6?f1:f2;if((y-ft)%5===4||(x+(row%3)*17)%34===0)col=f3;px(x,y,1,1,col)}}
 px(fl,ft,fr-fl,2,f3);
 {const cx=X(585),cy=Y(622);for(let y=-37;y<=37;y++)for(let x=-81;x<=81;x++){const e=(x/80.5)**2+(y/36.5)**2;if(e>1)continue;let col=e>.84?deep:e>.7?'#fff4e2':e>.45?wall:e>.3?'#fff4e2':light;if(e>.84&&e<.92&&(x+y)%4===0)col=light;px(cx+x,cy+y,1,1,col)}}
 px(X(159),Y(100),X(175)-X(159),fb-Y(100),P.w0);px(X(1005),Y(100),X(1022)-X(1005),fb-Y(100),P.w0);px(X(159),fb,X(1022)-X(159),4,P.w0);
 resCache[key]=c;return c;
}
const RES_PLANTS=[[211,490],[948,405],[203,890],[949,920]];
function drawResidenceRoom(g,key,theme){
 if(!ready||!theme)return false;
 g.fillStyle=P.out;g.fillRect(-300,-300,1800,1700);
 g.drawImage(residenceRoom(key,theme),RX0,RY0,RW*ART,RH*ART);
 for(const [x,y] of RES_PLANTS){shadow(g,x,y+34,18,.18);draw(g,'home','potplant',x,y+34)}
 const old={f:g.font,a:g.textAlign,b:g.textBaseline};
 g.fillStyle=P.out;g.fillRect(snap(492),snap(108),174,33);g.fillStyle=P.c3;g.fillRect(snap(495),snap(111),168,27);
 g.font='12px monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#365f53';g.fillText('VISITING HOURS',580,125);
 g.font=old.f;g.textAlign=old.a;g.textBaseline=old.b;return true;
}

// ------------------------------------------------------------------ time-of-day lighting (drawn on the pixel canvas)
function lightLevels(minute){const h=minute/60;
 // returns [tintRGB, strength 0..1, nightGlow 0..1]
 if(h<5)return [[58,70,138],.62,1];
 if(h<6.5)return [[58,70,138],.62*(6.5-h)/1.5,(6.5-h)/1.5];
 if(h<7.5)return [[242,198,160],.28*(7.5-h),0];
 if(h<17)return [[255,255,255],0,0];
 if(h<19)return [[246,196,140],.26*(h-17)/2,0];
 if(h<20.5){const t=(h-19)/1.5;return [[Math.round(246+(58-246)*t),Math.round(196+(70-196)*t),Math.round(140+(138-140)*t)],.26+.36*t,t]}
 return [[58,70,138],.62,1];
}
const WIN={house:[[-29,-31,10,10],[13,-31,10,10],[-3,-20,6,5]],residence:[[-29,-31,10,10],[13,-31,10,10]]};
function stepGlow(g,x,y,r,col,alpha){
 g.fillStyle=`rgba(${col},${alpha})`;
 for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r-j*j));g.fillRect(snap(x-w*ART),snap(y+j*ART),w*2*ART,ART)}
}
function drawLighting(g,{minute=720,scene='town',objects=[],lowCanvas=null}={}){
 if(!ready||!lowCanvas)return false;
 const indoor=scene==='home'||scene==='residence'||scene==='museum';
 let [tint,str,glow]=lightLevels(minute);
 if(indoor){str=Math.min(str,.14);tint=[255,214,170];glow=0}
 if(str>0){
  const c=tint.map(v=>Math.round(255+(v-255)*str));
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`;g.fillRect(0,0,lowCanvas.width,lowCanvas.height);g.restore();
 }
 if(glow>.02&&!indoor){
  g.save();
  for(const o of objects){
   if(o.type==='glow'){g.globalCompositeOperation='lighter';stepGlow(g,o.x,o.y,o.r||8,o.c||'255,205,130',(o.a||.2)*glow);if(o.core){stepGlow(g,o.x,o.y,Math.max(2,(o.r||8)>>2),'255,244,200',.6*glow)}continue}// v5.8: harbor lamps and the lighthouse
   if(o.type==='firefly'){g.globalCompositeOperation='lighter';stepGlow(g,o.x,o.y,4,'255,240,140',.3*glow);stepGlow(g,o.x,o.y,2,'255,250,200',.7*glow);continue}
   if(o.type==='lamp'){g.globalCompositeOperation='lighter';stepGlow(g,o.x,o.y-96,13,'255,190,110',.10*glow);stepGlow(g,o.x,o.y-96,8,'255,205,130',.16*glow);stepGlow(g,o.x,o.y-96,3,'255,236,180',.5*glow);
    g.globalCompositeOperation='source-over';g.fillStyle=`rgba(251,234,184,${glow})`;g.fillRect(snap(o.x-9),snap(o.y-105),15,18)}
   const w=WIN[o.type];if(w){g.globalCompositeOperation='source-over';g.fillStyle=`rgba(246,214,138,${.92*glow})`;
    for(const [dx,dy,ww,hh] of w)g.fillRect(snap(o.x+dx*ART),snap(o.y+dy*ART),ww*ART,hh*ART);
    g.globalCompositeOperation='lighter';for(const [dx,dy,ww,hh] of w)stepGlow(g,o.x+(dx+ww/2)*ART,o.y+(dy+hh+3)*ART,6,'255,190,110',.08*glow)}
  }
  g.restore();
 }
 return true;
}
const api={ART,P,SEASONS,GARDEN_PLOTS,refreshRoads,ready:false,failed:false,onready:[],setScale:k=>{K=k||1},draw,has,shadow,drawCharacter,characterHeight,drawTownGround,drawRoom,drawFurniture,drawProp,drawFind,drawMuseum,drawGrove,drawResidenceRoom,drawLighting,drawSleeper,icon:(ch)=>frame('icons','icon:'+ch)?{img:sheets.icons,f:frame('icons','icon:'+ch)}:null,ramp,charKey,tinted,_frame:frame};
root.HearthPixel=api;
})(window);
