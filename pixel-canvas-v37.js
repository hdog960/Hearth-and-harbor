/* Hearth & Harbor v3.7 — mini-game canvases drawn at pixel resolution.
 * HearthPixelCanvas.make(canvas, W, H, {base}) shrinks the canvas so one canvas pixel is one
 * art pixel (A=3 logical units, like the village), shows it with image-rendering:pixelated and
 * scales the game's own drawing to fit. The game keeps drawing in its usual W×H coordinates;
 * pointer code that maps through getBoundingClientRect keeps working unchanged.
 * Rectangles snap to whole pixels, lines are at least one pixel wide, and text uses the pixel font.
 * `base` is the backing scale the game assumes when it calls setTransform (fishing draws at 2×). */
(function(root){
'use strict';
const A=3;
function make(cv,W,H,opt={}){
 if(!cv||!cv.getContext)return null;
 if(cv.__hhPixel)return cv.__hhPixel;
 const P=CanvasRenderingContext2D.prototype,nativeSet=P.setTransform,nativeRect=P.fillRect;
 cv.width=Math.ceil(W/A);cv.height=Math.ceil(H/A);cv.style.imageRendering='pixelated';
 const g=cv.getContext('2d'),k=1/A,base=opt.base||1;
 g.imageSmoothingEnabled=false;
 // the game's transforms are in its own backing scale; map them onto art pixels
 g.setTransform=function(a,b,c,d,e,f){
  if(typeof a==='object'&&a)return nativeSet.call(this,a);
  const q=k/base;return nativeSet.call(this,a*q,b*q,c*q,d*q,e*q,f*q);
 };
 g.resetTransform=function(){nativeSet.call(this,k,0,0,k,0,0)};
 g.fillRect=function(x,y,w,h){const m=this.getTransform();if(m.b||m.c)return nativeRect.call(this,x,y,w,h);
  let x0=Math.round(m.a*x+m.e),y0=Math.round(m.d*y+m.f),x1=Math.round(m.a*(x+w)+m.e),y1=Math.round(m.d*(y+h)+m.f);
  if(x1<x0)[x0,x1]=[x1,x0];if(y1<y0)[y0,y1]=[y1,y0];if(x1===x0&&w)x1=x0+1;if(y1===y0&&h)y1=y0+1;
  nativeSet.call(this,1,0,0,1,0,0);nativeRect.call(this,x0,y0,x1-x0,y1-y0);nativeSet.call(this,m)};
 const lw=Object.getOwnPropertyDescriptor(P,'lineWidth');
 if(lw&&lw.set)Object.defineProperty(g,'lineWidth',{configurable:true,get(){return lw.get.call(this)},set(v){lw.set.call(this,Math.max(Number(v)||1,A))}});
 g.lineWidth=A;
 root.HearthPixelFont?.install(g,A);
 if(root.HearthPixelFont){// pixel letters are wider than the game's type: shrink, then wrap, to stay inside the canvas
  const fit=fn=>function(t,x,y){
   const maxW=W-8;if(this.measureText(t).width<=maxW)return fn.call(this,t,x,y);
   const f=this.font;this.font=f.replace(/\d+(?:\.\d+)?px/,'12px');
   const words=String(t).split(' ');
   if(this.measureText(t).width>maxW&&words.length>1){
    let best=1,bw=1e9;for(let i=1;i<words.length;i++){const w=Math.max(this.measureText(words.slice(0,i).join(' ')).width,this.measureText(words.slice(i).join(' ')).width);if(w<bw){bw=w;best=i}}
    const lh=7*A;fn.call(this,words.slice(0,best).join(' '),x,y-lh/2);fn.call(this,words.slice(best).join(' '),x,y+lh/2);
   }else fn.call(this,t,x,y);
   this.font=f;
  };
  g.fillText=fit(g.fillText);g.strokeText=fit(g.strokeText);
 }
 nativeSet.call(g,k,0,0,k,0,0);
 cv.classList.add('hh-pixel-canvas');
 const px=cv.__hhPixel={ctx:g,A,W,H};
 px.palette=opt.palette!==false;px.pal=[];px.seen=new Set();px.near=new Map();watchColours(px,g);
 return px;
}
// After each frame (see finish), snap every pixel to the nearest colour the game itself painted
// with (its fills, strokes and gradient stops). Soft anti-aliased edges become hard pixel edges and
// gradients become pixel bands, while each scene keeps its own colours. The canvas is tiny.
function parse(c){
 if(typeof c!=='string')return null;c=c.trim();let m;
 if((m=/^#([0-9a-f]{3})$/i.exec(c)))return [...m[1]].map(h=>parseInt(h+h,16));
 if((m=/^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(c)))return m[2]&&parseInt(m[2],16)<250?null:[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16));
 if((m=/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+%?))?\s*\)$/i.exec(c))){if(m[4]!==undefined&&parseFloat(m[4])<(m[4].endsWith('%')?98:.98))return null;return [m[1],m[2],m[3]].map(v=>Math.round(+v))}
 return null;
}
function record(px,c){const v=parse(c);if(!v)return;const k=v[0]<<16|v[1]<<8|v[2];if(px.seen.has(k))return;px.seen.add(k);px.pal.push(v);px.near.clear()}
function watchColours(px,g){
 const P=CanvasRenderingContext2D.prototype;
 for(const prop of ['fillStyle','strokeStyle']){const d=Object.getOwnPropertyDescriptor(P,prop);if(!d||!d.set)continue;
  Object.defineProperty(g,prop,{configurable:true,get(){return d.get.call(this)},set(v){record(px,v);d.set.call(this,v)}})}
 for(const fn of ['createLinearGradient','createRadialGradient']){const nat=P[fn];if(!nat)continue;
  g[fn]=function(...a){const gr=nat.apply(this,a),add=gr.addColorStop;gr.addColorStop=function(o,c){record(px,c);return add.call(this,o,c)};return gr}}
}
function nearest(px,r,g,b){
 const key=(r>>2)<<12|(g>>2)<<6|(b>>2);let v=px.near.get(key);if(v!==undefined)return v;
 const pal=px.pal;let best=pal[0],bd=1e9;for(let i=0;i<pal.length;i++){const p=pal[i],dr=r-p[0],dg=g-p[1],db=b-p[2],d=dr*dr*3+dg*dg*4+db*db*2;if(d<bd){bd=d;best=p}}
 if(px.near.size>60000)px.near.clear();px.near.set(key,best);return best;
}
function quantize(cv,g){
 const px=cv.__hhPixel;if(!px||px.pal.length<3)return;
 const w=cv.width,h=cv.height,img=g.getImageData(0,0,w,h),d=img.data;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;const p=nearest(px,d[i],d[i+1],d[i+2]);d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=255}
 g.putImageData(img,0,0);
}
// Each game calls finish(canvas) right after it draws a frame.
function finish(cv){const px=cv&&cv.__hhPixel;if(!px||!px.palette)return false;try{quantize(cv,px.ctx);return true}catch(e){px.palette=false;return false}}
root.HearthPixelCanvas={make,finish,A,quantize};
})(typeof window!=='undefined'?window:globalThis);
