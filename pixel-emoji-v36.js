/* Hearth & Harbor v3.6 — menus and cards show hand-drawn pixel icons instead of phone emoji.
 * Watches the page for new text, and wraps each emoji that has a pixel icon in
 * <hh-px role="img" aria-label="🐟"><hh-t>🐟</hh-t></hh-px>, sized to whole pixels.
 * The emoji stays in the text (copy, textContent and screen readers are unchanged). Emoji without
 * a pixel icon are left alone. Never touches inputs, SVG or the canvas. */
(function(root){
'use strict';
const SHEET='assets/art/icons.png?v=36',SKIP='script,style,textarea,input,select,option,svg,canvas,title,hh-px,header.top,nav,#timeBtn,[data-native-emoji]';
let map=null,sheetW=256,sheetH=71;
function icons(){
 if(map)return map;
 const sh=root.HearthPixelManifest?.sheets?.icons;if(!sh)return null;
 map=new Map();for(const [k,f] of Object.entries(sh.frames||{}))if(k.startsWith('icon:'))map.set(k.slice(5),f);
 sheetW=sh.width||sheetW;sheetH=sh.height||sheetH;return map;
}
const strip=s=>s.replace(/[︎️]/g,'');
// one icon per grapheme: emoji, optionally followed by a variation selector
const RE=/(\p{Extended_Pictographic}|[←-⇿☀-➿▶])️?/gu;
function sizeFor(el){
 const fs=parseFloat(getComputedStyle(el).fontSize)||16;
 return Math.max(1,Math.round(fs*1.2/11));
}
function wrapText(node){
 const m=icons();if(!m)return false;
 const txt=node.data;if(!txt||!RE.test(txt)){RE.lastIndex=0;return false}RE.lastIndex=0;
 const parent=node.parentElement;if(!parent||parent.closest(SKIP))return false;
 let last=0,out=null,k=0,hit;
 while((hit=RE.exec(txt))){
  const f=m.get(strip(hit[0]));if(!f)continue;
  if(!out){out=document.createDocumentFragment();k=sizeFor(parent)}
  if(hit.index>last)out.appendChild(document.createTextNode(txt.slice(last,hit.index)));
  const s=document.createElement('hh-px');s.setAttribute('role','img');s.setAttribute('aria-label',hit[0]);
  const z=f[2]*k;s.style.cssText=`width:${z}px;height:${z}px;background-size:${sheetW*k}px ${sheetH*k}px;background-position:${-f[0]*k}px ${-f[1]*k}px`;
  const inner=document.createElement('hh-t');inner.textContent=hit[0];s.appendChild(inner);out.appendChild(s);last=hit.index+hit[0].length;
 }
 if(!out)return false;
 if(last<txt.length)out.appendChild(document.createTextNode(txt.slice(last)));
 parent.replaceChild(out,node);return true;
}
function scan(rootEl){
 if(!rootEl)return 0;
 if(rootEl.nodeType===3)return wrapText(rootEl)?1:0;
 if(rootEl.nodeType!==1||rootEl.closest?.(SKIP))return 0;
 const w=document.createTreeWalker(rootEl,NodeFilter.SHOW_TEXT),list=[];let n;
 while((n=w.nextNode()))list.push(n);
 let c=0;for(const t of list)if(wrapText(t))c++;return c;
}
let pending=new Set(),queued=false;
function flush(){queued=false;const items=[...pending];pending.clear();for(const n of items)if(n.isConnected)scan(n)}
function queue(n){pending.add(n);if(!queued){queued=true;(root.requestAnimationFrame||setTimeout)(flush)}}
function start(){
 if(!icons()||!root.MutationObserver||!document.body)return false;
 if(!document.getElementById('px-emo-style')){
  const st=document.createElement('style');st.id='px-emo-style';
  st.textContent=`hh-px{display:inline-block;vertical-align:middle;margin:-.15em .06em 0;background-image:url(${SHEET});background-repeat:no-repeat;image-rendering:pixelated;line-height:0;font-size:0;overflow:hidden;flex:0 0 auto}hh-px>hh-t{display:none}`;
  document.head.appendChild(st);
 }
 scan(document.body);
 new MutationObserver(list=>{for(const r of list){if(r.type==='characterData')queue(r.target);else for(const n of r.addedNodes)queue(n)}})
  .observe(document.body,{subtree:true,childList:true,characterData:true});
 return true;
}
root.HearthPixelEmoji={start,scan,wrapText,icons,_strip:strip};
if(root.document){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()}
})(typeof window!=='undefined'?window:globalThis);
