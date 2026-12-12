/* Hearth & Harbor v3.9 — the kitchen's pictures in pixel art.
 * Each kitchen SVG (svg.k-art-svg) is drawn into a small canvas placed exactly behind it, at about
 * 2.5 screen pixels per art pixel, with every pixel snapped to the picture's own colours. The SVG
 * stays in place, invisible but still touchable, so stirring, chopping and tapping work unchanged.
 * Still pictures are drawn once (and again whenever the game changes them); animated cooking
 * stages are redrawn 4 times a second, a gentle pixel-art pace.
 * If a picture can't be drawn, the original SVG simply stays visible. */
(function(root){
'use strict';
const SEL='svg.k-art-svg',PX=2.5,FPS=4;
const PROPS=['fill','stroke','stroke-width','opacity','fill-opacity','stroke-opacity','stroke-linecap','stroke-linejoin','stroke-dasharray','display','visibility','transform','transform-origin','transform-box','stop-color','stop-opacity'];
const live=new Map();
let observer=null,timer=0;

function rgb(c){const m=/^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+))?/.exec(c||'');if(!m||(m[4]!==undefined&&+m[4]<.98))return null;return [+m[1],+m[2],+m[3]]}
// Build (or rebuild after the game changes the SVG) a styled copy: every element gets its computed
// look inlined once. On animation ticks only the animated elements' transforms are refreshed.
function prepare(item){
 const svg=item.svg,copy=svg.cloneNode(true),src=[svg,...svg.querySelectorAll('*')],dst=[copy,...copy.querySelectorAll('*')],pal=[],seen=new Set(),anim=[];
 const add=c=>{const v=rgb(c);if(!v)return;const k=v.join();if(!seen.has(k)){seen.add(k);pal.push(v)}};
 for(let i=0;i<src.length&&i<dst.length;i++){
  const cs=getComputedStyle(src[i]);let st='';
  for(const p of PROPS){if(p==='transform')continue;const v=cs.getPropertyValue(p);if(v)st+=p+':'+v+';'}
  st+='animation:none;transition:none;'+(i===0?'opacity:1;visibility:visible;filter:none;':'');
  const moving=cs.animationName!=='none';if(moving)anim.push(i);
  dst[i].dataset.hhBase=st;dst[i].setAttribute('style',st+'transform:'+cs.transform+';');
  add(cs.fill);add(cs.stroke);if(src[i].tagName==='stop')add(cs.getPropertyValue('stop-color'));
 }
 copy.removeAttribute('class');copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
 for(const el of dst)delete el.dataset.hhBase;
 item.prep={copy,src,dst,pal,anim,base:dst.map(e=>e.getAttribute('style').replace(/transform:[^;]*;$/,''))};item.anim=anim.length>0;
}
function snapshot(item,w,h){
 if(!item.prep)prepare(item);
 const P=item.prep;
 // animated pieces move in whole art pixels, so frames repeat and come from the frame cache
 const vb=item.svg.viewBox&&item.svg.viewBox.baseVal,step=vb&&vb.width&&w?vb.width/w:1;
 for(const i of P.anim){let t=getComputedStyle(P.src[i]).transform;const m=/^matrix\(([^)]+)\)$/.exec(t);
  if(m){const v=m[1].split(',').map(Number);t='matrix('+[0,1,2,3].map(k=>Math.round(v[k]*20)/20).join(',')+','+Math.round(v[4]/step)*step+','+Math.round(v[5]/step)*step+')'}
  P.dst[i].setAttribute('style',P.base[i]+'transform:'+t+';')}
 if(w&&h){P.copy.setAttribute('width',w);P.copy.setAttribute('height',h)}
 return {xml:new XMLSerializer().serializeToString(P.copy),pal:P.pal};
}
function nearest(pal,cache,r,g,b){
 const key=(r>>2)<<12|(g>>2)<<6|(b>>2);let v=cache.get(key);if(v)return v;
 let best=pal[0],bd=1e9;for(const p of pal){const dr=r-p[0],dg=g-p[1],db=b-p[2],d=dr*dr*3+dg*dg*4+db*db*2;if(d<bd){bd=d;best=p}}
 cache.set(key,best);return best;
}
function place(item){
 const {svg,cv}=item,par=svg.parentElement;if(!par)return false;
 if(getComputedStyle(par).position==='static')par.style.position='relative';
 const w=svg.clientWidth||svg.getBoundingClientRect().width,h=svg.clientHeight||svg.getBoundingClientRect().height;if(!w||!h)return false;
 const cw=Math.max(8,Math.round(w/PX)),ch=Math.max(8,Math.round(h/PX));
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 Object.assign(cv.style,{left:svg.offsetLeft+'px',top:svg.offsetTop+'px',width:w+'px',height:h+'px'});
 return true;
}
function render(item){
 if(item.busy||!item.svg.isConnected)return;
 if(!place(item))return;
 const {svg,cv}=item,snap=snapshot(item,cv.width,cv.height);
 if(snap.xml===item.lastXml&&!item.resized)return;
 item.lastXml=snap.xml;
 const key=cv.width+'x'+cv.height+snap.xml,hit=item.frames.get(key);
 if(hit){cv.getContext('2d').putImageData(hit,0,0);return}
 item.busy=true;
 const img=new Image();
 img.onload=()=>{item.busy=false;try{
  const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingEnabled=true;g.drawImage(img,0,0,cv.width,cv.height);
  if(snap.pal.length>=2){const d=g.getImageData(0,0,cv.width,cv.height),a=d.data,cache=item.cache.size>40000?(item.cache=new Map()):item.cache;
   for(let i=0;i<a.length;i+=4){if(a[i+3]<110){a[i+3]=0;continue}const p=nearest(snap.pal,cache,a[i],a[i+1],a[i+2]);a[i]=p[0];a[i+1]=p[1];a[i+2]=p[2];a[i+3]=255}
   g.putImageData(d,0,0);if(item.frames.size>=64)item.frames.clear();item.frames.set(key,d)}
  if(!item.shown){item.shown=true;const f=getComputedStyle(svg).filter;if(f&&f!=='none')cv.style.filter=f;svg.style.filter='none';svg.style.opacity='0';cv.style.visibility='visible'}
 }catch(e){fail(item)}};
 img.onerror=()=>{item.busy=false;fail(item)};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(snap.xml);
}
function fail(item){item.failed=true;item.svg.style.opacity='';item.svg.style.filter='';item.cv.remove();live.delete(item.svg)}
function adopt(svg){
 if(live.has(svg)||svg.closest('[data-native-art]'))return;
 const cv=document.createElement('canvas');cv.className='hh-svg-px';cv.setAttribute('aria-hidden','true');
 Object.assign(cv.style,{position:'absolute',pointerEvents:'none',imageRendering:'pixelated',visibility:'hidden',zIndex:'0'});
 svg.parentElement.insertBefore(cv,svg);
 if(getComputedStyle(svg).position==='static')svg.style.position='relative';svg.style.zIndex='1';
 const item={svg,cv,cache:new Map(),frames:new Map(),anim:false,prep:null,lastXml:'',busy:false,shown:false};live.set(svg,item);
 new MutationObserver(list=>{if(list.every(r=>r.target===svg&&r.attributeName==='style'))return;item.prep=null;item.frames.clear();render(item)}).observe(svg,{subtree:true,attributes:true,childList:true});
 render(item);
}
function sweep(){
 for(const svg of document.querySelectorAll(SEL))adopt(svg);
 for(const [svg,item] of live)if(!svg.isConnected){item.cv.remove();live.delete(svg)}
}
function tick(){for(const item of live.values())if(item.anim||item.cv.width!==Math.round((item.svg.clientWidth||0)/PX))render(item)}
function start(){
 if(!root.MutationObserver||!root.XMLSerializer||!document.body)return false;
 sweep();
 observer=new MutationObserver(()=>{if(!start.q){start.q=true;requestAnimationFrame(()=>{start.q=false;sweep()})}});
 observer.observe(document.body,{subtree:true,childList:true});
 timer=setInterval(()=>{if(live.size&&!document.hidden)tick()},1000/FPS);
 return true;
}
root.HearthPixelSvg={start,snapshot,prepare,sweep,live};
if(root.document){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()}
})(typeof window!=='undefined'?window:globalThis);
