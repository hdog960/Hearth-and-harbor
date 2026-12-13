/* Hearth & Harbor v5.6 — The Sparkle Studio: diamond painting (Opal, 7am–10pm). A Village Charter place.
 *
 * Diamond painting the real way: every square of the canvas has a symbol; the tray holds the drills, one colour
 * per symbol. Pick a colour, then tap or drag across the canvas: only the squares with that colour's symbol take
 * a drill, and each one sits there faceted and sparkling. Full drill, so the background is drills too.
 *   · kits from mini (12×12) to grand (24×24); some only in their season; AB (iridescent) kits after five
 *     finished paintings, glow-in-the-dark kits after ten
 *   · one canvas in progress at a time, saved square by square, so a few minutes here and there is plenty
 *   · finished paintings go in your gallery: hang up to four on the cottage wall, or give one to a neighbour
 *   · studio night every Thursday evening (6–10pm): neighbours come to paint, and finishing work there is
 *     extra cosy (+hearts with everyone at the table)
 * Saved as state.studio. */
(function(root){
'use strict';
// ---------------------------------------------------------------- the kits (drawn by little shape rules)
const D=(x,y,cx,cy)=>Math.hypot(x-cx,y-cy);
const KITS=[
 {id:'heart',name:'Sweet Heart',n:12,price:20,s:-1,pal:{'.':'#fbeee6',a:'#e0566a',b:'#f39aa8',c:'#ffffff'},f:(x,y)=>{const inH=D(x,y,3,3.5)<2.35||D(x,y,8,3.5)<2.35||(y>=3.5&&y<=10.2&&Math.abs(x-5.5)<=(10.4-y)*.9);return inH?((x===2||x===3)&&(y===3||y===4)?'b':'a'):(x*3+y*5)%11===0?'c':'.'}},
 {id:'strawberry',name:'Strawberry',n:12,price:20,s:0,pal:{'.':'#eaf6e4',a:'#d9475e',b:'#fff3a8',c:'#579a57',d:'#3e7a52'},f:(x,y)=>{if(y<3)return Math.abs(x-5.5)<(y+1)*1.4&&(x+y)%2?'c':Math.abs(x-5.5)<1&&y<3?'d':'.';const w=5.2-(y-3)*.55;if(Math.abs(x-5.5)<w&&y<12)return (x*3+y*5)%7===0?'b':'a';return '.'}},
 {id:'mushroom',name:'Toadstool',n:14,price:28,s:2,pal:{'.':'#e6f0dc',a:'#d9475e',b:'#ffffff',c:'#f3e3c8',d:'#3e7a52'},f:(x,y)=>{if(y<7&&D(x,y,6.5,7)<6.6&&y>=1)return [[4,3],[9,2],[7,5],[3,5],[10,5]].some(([a,b])=>D(x,y,a,b)<1.2)?'b':'a';if(y>=7&&y<12&&Math.abs(x-6.5)<2.3)return 'c';if(y>=12)return x%3?'d':'.';return '.'}},
 {id:'teacup',name:'Teatime',n:14,price:28,s:-1,pal:{'.':'#f4ecf8',a:'#8cb2e5',b:'#ffffff',c:'#c58bc4',d:'#d6c3a0'},f:(x,y)=>{if(y>=3&&y<10&&x>=2&&x<11)return y===3?'d':(x+y)%6===0?'c':'a';if(y>=4&&y<8&&x>=11&&x<13&&!(y>4&&y<7&&x===11))return 'a';if(y===11&&x>=1&&x<13)return 'b';if(y===10&&x>=3&&x<10)return 'a';if(y<3&&(x===5||x===8)&&(y+x)%2)return 'b';return '.'}},
 {id:'cat',name:'Pebble the Cat',n:16,price:35,s:-1,pal:{'.':'#fdf3e2',a:'#7a7a8c',b:'#c0beca',c:'#3b2b3a',d:'#f39aa8',e:'#7fd18f'},f:(x,y)=>{const ears=(y>=2&&y<5)&&((x>=3&&x<6&&x-3<=y-2+1)||(x>=10&&x<13&&12-x<=y-2+1));if(ears)return y>=3&&(x===4||x===11)?'d':'a';
  if(D(x,y*1.1,7.5,9.5*1.1)<6.2&&y>=4){if((x===5||x===10)&&y===8)return 'e';if((x===5||x===10)&&y===9)return 'c';if(y===10&&x>=7&&x<=8)return 'd';if(y===11&&(x===6||x===9))return 'c';return y>11&&x>5&&x<10?'b':'a'}return (x*y)%11===3?'b':'.'}},
 {id:'butterfly',name:'Meadow Butterfly',n:16,price:35,s:0,pal:{'.':'#e9f6fb',a:'#ee9a4b',b:'#f4d05c',c:'#3b2b3a',d:'#ffffff',e:'#a29be2'},f:(x,y)=>{const X=Math.abs(x-7.5);if(X<1&&y>=4&&y<13)return 'c';if(y<3&&Math.abs(X-2.5+y*.5)<.6)return 'c';
  const up=D(X,y,4.2,6)<3.7,lo=D(X,y,3.4,10.6)<2.6;if(up||lo){if(D(X,y,4.5,5.5)<1.1)return 'd';if(D(X,y,3.6,10.8)<.9)return 'e';return X>5.2||y>12?'c':up?'a':'b'}return '.'}},
 {id:'sunflower',name:'Sunflower',n:16,price:35,s:1,pal:{'.':'#cfe8f6',a:'#f2b830',b:'#7a4f3e',c:'#579a57',d:'#3e7a52',e:'#ffffff'},f:(x,y)=>{const d=D(x,y,7.5,6.5);if(d<2.6)return 'b';if(d<5.6){const a=Math.atan2(y-6.5,x-7.5);return Math.cos(a*8)>-0.3?'a':'.'}
  if(y>11&&Math.abs(x-7.5)<.8)return 'c';if(y>12&&Math.abs(x-7.5-(y-12)*1.2)<1.1)return 'd';if(y>=14)return 'c';return y<3&&(x===2||x===13||x===3&&y===1)?'e':'.'}},
 {id:'leaf',name:'Autumn Leaf',n:14,price:28,s:2,pal:{'.':'#f7ead4',a:'#d6662f',b:'#ee9a4b',c:'#b5384f',d:'#7a4f3e'},f:(x,y)=>{const u=(x-6.5)/6,v=(y-6)/6.2,r=Math.hypot(u,v),a=Math.atan2(v,u),lobe=.72+.26*Math.abs(Math.cos(a*2.5));if(r<lobe&&y<12){if(Math.abs(x-6.5)<.6||Math.abs(x-6.5-(y-6)*.9)<.6&&y>3||Math.abs(x-6.5+(y-6)*.9)<.6&&y>3)return 'c';return (x+2*y)%5===0?'b':'a'}if(y>=11&&Math.abs(x-6.5)<.7)return 'd';return '.'}},
 {id:'snowman',name:'Snowy Friend',n:16,price:35,s:3,pal:{'.':'#2e4a7a',a:'#ffffff',b:'#d7e4f2',c:'#3b2b3a',d:'#ee9a4b',e:'#d9475e'},f:(x,y)=>{if(y<4&&y>0&&Math.abs(x-7.5)<2.2)return 'c';if(y===4&&Math.abs(x-7.5)<3.2)return 'c';
  const h=D(x,y,7.5,6.5)<2.8,b=D(x,y,7.5,11.5)<3.9;if(y===9&&Math.abs(x-7.5)<3)return 'e';if(h){if((x===6||x===9)&&y===6)return 'c';if(y===7&&(x===8||x===9))return 'd';return x>8&&y>5?'b':'a'}if(b){if(x===7&&(y===11||y===13))return 'c';return x>9?'b':'a'}return (x*7+y*3)%9===0?'a':'.'}},
 {id:'moon',name:'Moon & Stars',n:18,price:42,s:-1,pal:{'.':'#1f2a4f',a:'#fff3a8',b:'#f4d05c',c:'#ffffff',d:'#3b4a7a'},f:(x,y)=>{if(D(x,y,8,9)<6&&D(x,y,10.5,7.5)>5)return D(x,y,8,9)>4.8?'b':'a';const st=[[3,3],[14,4],[15,12],[4,14],[12,15],[2,9]];for(const [a,b] of st){if(a===x&&b===y)return 'c';if(Math.abs(a-x)+Math.abs(b-y)===1)return 'b'}return (x*5+y*11)%13===0?'d':'.'}},
 {id:'fox',name:'Little Fox',n:18,price:42,s:2,pal:{'.':'#e9f2df',a:'#e07a3a',b:'#ffffff',c:'#3b2b3a',d:'#b85a2a',e:'#579a57'},f:(x,y)=>{const X=Math.abs(x-8.5);if(y>=2&&y<7&&X>=3&&X<6&&X-3<=(y-2)*.7+.5)return y>=4&&X>3.6&&X<5?'c':'a';
  if(y>=5&&y<15&&X<7-Math.max(0,y-9)*1.1){if(y===9&&(X>2&&X<3.5))return 'c';if(y===12&&X<1)return 'c';if(y>=10&&X<3.5)return 'b';return y<7?'d':'a'}if(y>=15)return 'e';return '.'}},
 {id:'cottage',name:'Our Cottage',n:18,price:42,s:-1,pal:{'.':'#cfe8f6',a:'#d9475e',b:'#fbf2df',c:'#7a4f3e',d:'#8cb2e5',e:'#579a57',f:'#f4d05c'},f:(x,y)=>{if(y>=3&&y<8&&Math.abs(x-8.5)<=(y-2)*1.7)return 'a';if(y>=8&&y<15&&x>=3&&x<15){if(x>=8&&x<10&&y>=10)return 'c';if((x===4||x===5||x===12||x===13)&&(y===10||y===11))return 'd';return 'b'}if(y>=15)return x%4===1?'f':'e';if(y<2&&x>13)return 'f';return '.'}},
 {id:'lighthouse',name:'Harbor Light',n:20,price:55,s:1,pal:{'.':'#a8d8f0',a:'#ffffff',b:'#d9475e',c:'#3b2b3a',d:'#f4d05c',e:'#2e6c7b',f:'#d6c3a0'},f:(x,y)=>{const X=Math.abs(x-9.5);if(y>=3&&y<6&&X<2)return y===3?'c':'d';if(y===2&&X<1.4)return 'c';if(y>=6&&y<16&&X<1.6+(y-6)*.18)return Math.floor((y-6)/2.5)%2?'a':'b';
  if(y<6&&Math.abs(y-4)<.6&&X>2&&X<8&&(x+y)%2)return 'd';if(y>=16&&y<18)return 'f';if(y>=18)return (x+y)%3?'e':'a';return '.'}},
 {id:'bouquet',name:'Spring Bouquet',n:20,price:55,s:0,pal:{'.':'#fbf2df',a:'#ee9fb4',b:'#f4d05c',c:'#a29be2',d:'#579a57',e:'#ffffff',f:'#d9475e'},f:(x,y)=>{const fl=[[7,5,'a'],[12,4,'c'],[10,8,'b'],[5,9,'c'],[14,9,'a'],[9,12,'f']];for(const [a,b,c] of fl){const d=D(x,y,a,b);if(d<1)return 'b';if(d<2.4)return c}
  if(y>=12&&y<19&&Math.abs(x-9.5)<4-(y-12)*.35)return y===15?'e':'d';if(y>=6&&y<13&&(x+y)%4===0&&Math.abs(x-9.5)<6)return 'd';return '.'}},
 {id:'village',name:'Maplewood in Winter',n:24,price:80,s:3,pal:{'.':'#cfe0f2',a:'#ffffff',b:'#d9475e',c:'#8cb2e5',d:'#7a4f3e',e:'#3e7a52',f:'#f4d05c',g:'#e3e1e8'},f:(x,y)=>{if(y>=19)return (x+y)%5?'a':'g';
  const house=(x0,w,h,roof)=>{if(x>=x0&&x<x0+w&&y>=19-h&&y<19){if(x===x0+Math.floor(w/2)&&y>=16)return 'd';if((x===x0+1||x===x0+w-2)&&y===17-Math.floor(h/3))return 'f';return 'g'}if(y<19-h&&y>=19-h-Math.ceil(w/2)&&Math.abs(x-(x0+w/2-.5))<=(y-(19-h-Math.ceil(w/2)))+.5)return y===19-h-Math.ceil(w/2)?'a':roof;return null};
  const t=house(2,7,5,'b')||house(14,8,6,'c');if(t)return t;if(x>=10&&x<13&&y>=8&&y<19&&Math.abs(x-11)<=(y-8)*.3+.2)return y%3===0?'a':'e';if((x*7+y*13)%17===0&&y<12)return 'a';return '.'}},
 {id:'fairy',name:'Garden Fairy (AB)',n:18,price:60,s:-1,ab:true,pal:{'.':'#2a2440',a:'#c9f6f8',b:'#ffe27a',c:'#e7d6ff',d:'#ffffff',e:'#ee9fb4'},f:(x,y)=>{if(D(x,y,9,8)<2.4)return 'b';if(D(Math.abs(x-9),y,4.2,6)<2.8||D(Math.abs(x-9),y,3.4,10.4)<2)return x<9?'a':'c';if(y>10&&y<15&&Math.abs(x-9)<.8)return 'b';
  if((x*5+y*3)%11===0)return 'd';if((x*3+y*7)%19===0)return 'e';return '.'}},
 {id:'glowmoon',name:'Night Garden (glow)',n:20,price:70,s:-1,glow:true,pal:{'.':'#141a30',a:'#c9ffd8',b:'#fff3a8',c:'#3e7a52',d:'#2a4a3a',e:'#ffffff'},f:(x,y)=>{if(D(x,y,14,5)<3)return 'b';if(y>=14)return (x+y)%3?'c':'d';if(y>=11&&(x%4===1)&&y<14)return 'c';if([[3,9],[6,6],[9,10],[12,8],[16,12],[5,12]].some(([a,b])=>D(x,y,a,b)<.8))return 'a';return (x*7+y*5)%23===0?'e':'.'}}
];
const SYMS='○△□◇☆♡✿●▲■◆★♥❀';
function build(k){if(k._g)return k._g;const rows=[];const cols=Object.keys(k.pal);for(let y=0;y<k.n;y++){let r='';for(let x=0;x<k.n;x++){let c=k.f(x,y);if(!k.pal[c])c='.';r+=c}rows.push(r)}
 const used=cols.filter(c=>rows.some(r=>r.includes(c)));const sym=Object.fromEntries(used.map((c,i)=>[c,SYMS[i%SYMS.length]]));return k._g={rows,used,sym}}
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
function clean(raw){const r=obj(raw)?raw:{},ids=new Set(KITS.map(k=>k.id));
 const cur=obj(r.current)&&ids.has(r.current.kit)?{kit:r.current.kit,filled:String(r.current.filled||'').replace(/[^01]/g,'').slice(0,576)}:null;
 const done=(Array.isArray(r.done)?r.done:[]).filter(d=>obj(d)&&ids.has(d.kit)).slice(0,200).map(d=>({kit:d.kit,day:num(d.day,0,99999),frame:['oak','gold','white','pink'].includes(d.frame)?d.frame:'oak',hung:d.hung===true,given:typeof d.given==='string'?d.given.slice(0,20):'',club:d.club===true}));
 return {current:cur,done,owned:Array.isArray(r.owned)?r.owned.filter(x=>ids.has(x)).slice(0,100):[],drills:num(r.drills,0,1e9)}}
function setup(api){
 const SH=root.HearthShops.ART,K={name:'Opal',skin:'#c88d63',hair:'#2f2230',outfit:'#a29be2',kind:'sweater',style:4};
 const St=()=>{const s=api.getState();if(!s.studio||!Array.isArray(s.studio.done))s.studio=clean(s.studio);return s.studio};
 const day=()=>api.getState().day,season=()=>api.getState().season%4,minute=()=>api.getState().minute%1440;
 const open=()=>minute()>=420&&minute()<1320,club=()=>day()%7===4&&minute()>=1080&&minute()<1320;
 const has=sc=>sc==='shop-studio';
 const S=()=>({name:'The Sparkle Studio',title:'✦ THE SPARKLE STUDIO ✦',prompt:club()?'STUDIO NIGHT · PAINT WITH FRIENDS':'KITS ON THE SHELF · YOUR CANVAS ON THE TABLE · THE GALLERY',W:SH.WW,H:SH.WH,spawn:{x:480,y:820}});
 const kit=id=>KITS.find(k=>k.id===id),finished=()=>St().done.length;
 const available=()=>KITS.filter(k=>(k.s<0||k.s===season())&&(!k.ab||finished()>=5)&&(!k.glow||finished()>=10));
 const walkable=(sc,x,y)=>SH.walkable(x,y,(x,y)=>(Math.abs(x-260)<150&&y>600&&y<660)||(Math.abs(x-700)<150&&y>600&&y<660));
 const bounds=()=>({minx:90,maxx:SH.WW-90,miny:500,maxy:850});
 function hit(sc,x,y){if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};if(Math.abs(x-480)<180&&y>300&&y<560)return {kind:'shelf',ax:480,ay:560};
  if(Math.abs(x-260)<170&&y>540&&y<680)return {kind:'table',ax:260,ay:700};if(Math.abs(x-700)<170&&y>540&&y<680)return {kind:'table',ax:700,ay:700};
  if(x>760&&y>60&&y<300)return {kind:'gallery',ax:800,ay:560};if(Math.abs(x-660)<60&&y>140&&y<260)return {kind:'plaque',ax:640,ay:520};return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(){if(!finished()&&!St().current)api.notify('💎 Opal waves a pen dipped in wax. “Welcome! Pick a kit from the shelf and come sit at a table.”');else if(club())api.notify('🌙 Studio night! Friends are gathered round the long tables.')}
 function act(sc,s){if(s.kind==='exit')return api.leave();if(s.kind==='plaque')return api.plaque('studio');if(s.kind==='shelf')return shelf();if(s.kind==='table')return St().current?paint():shelf();if(s.kind==='gallery')return gallery()}
 // ---------------------------------------------------------------- the kit shelf
 function shelf(){const st=St(),coins=Math.floor(api.getState().coins),list=available(),cur=st.current&&kit(st.current.kit);
  api.showModal('dp-shelf',`<div class="hh-panel"><header><span class="hh-ico">💎</span><div><h2>Diamond painting kits</h2><p>Opal: “Every square gets a sparkle. The bigger the kit, the cosier the evenings.” You have 🪙 ${coins}.</p></div></header>
   ${cur?`<div class="hh-row"><span class="hh-emo">🖼️</span><div><b>On your table: ${esc(cur.name)}</b><small>${pct(st.current)}% done</small></div><button data-act="dp-paint">Paint</button></div>`:''}
   <div class="hh-list">${list.map(k=>`<div class="hh-row"><canvas class="hh-thumb" data-kit="${k.id}" width="${k.n}" height="${k.n}"></canvas><div><b>${esc(k.name)}${st.done.some(d=>d.kit===k.id)?' ✓':''}</b><small>${k.n}×${k.n} · ${k.n*k.n} drills${k.ab?' · AB':''}${k.glow?' · glow':''}${k.s>=0?' · '+['spring','summer','autumn','winter'][k.s]+' only':''}</small></div>
    <button data-act="dp-buy" data-id="${k.id}" ${coins<k.price||cur?'disabled':''}>🪙 ${k.price}</button></div>`).join('')}</div>
   <p class="hh-note">${cur?'Finish the canvas on your table before starting another.':`✨ ${finished()} finished. ${finished()<5?'AB (iridescent) kits after 5.':finished()<10?'Glow-in-the-dark kits after 10.':'Every kind of kit is yours to try.'}`}</p></div>`);
  thumbs()}
 function thumbs(){const doc=root.document;if(!doc)return;for(const c of doc.querySelectorAll('canvas.hh-thumb')){const k=kit(c.dataset.kit);if(!k)continue;const g=c.getContext('2d'),{rows}=build(k);for(let y=0;y<k.n;y++)for(let x=0;x<k.n;x++){g.fillStyle=k.pal[rows[y][x]];g.fillRect(x,y,1,1)}}}
 function buy(id){const k=kit(id),st=St();if(!k||st.current||!available().includes(k))return;if(api.getState().coins<k.price)return api.notify('Not quite enough coins for that kit.');
  api.coins(-k.price);st.current={kit:id,filled:'0'.repeat(k.n*k.n)};if(!st.owned.includes(id))st.owned.push(id);api.save();api.updateUI();api.notify(`💎 ${k.name} is laid out on your table. Have fun!`);paint()}
 const pct=c=>{const k=kit(c.kit);return Math.floor(c.filled.split('').filter(x=>x==='1').length/(k.n*k.n)*100)};
 // ---------------------------------------------------------------- painting
 let sel='',zoom=false,hand=false,cvs=null,dirty=false,saveT=0;
 function paint(){const st=St(),c=st.current;if(!c)return shelf();const k=kit(c.kit),{used,sym,rows}=build(k);if(!sel||!used.includes(sel))sel=used.find(u=>left(u)>0)||used[0];
  api.showModal('dp-paint',`<div class="hh-panel hh-dp"><header><span class="hh-ico">🖊️</span><div><h2>${esc(k.name)}</h2><p id="hhDpPct">${pct(c)}% · pick a colour, then tap or drag across its symbol</p></div></header>
   <div class="hh-dp-wrap${zoom?' zoom':''}${hand?' hand':''}"><canvas id="hhDp"></canvas></div>
   <div class="hh-dp-tray">${used.map(u=>`<button class="${u===sel?'on':''}${left(u)?'':' done'}" data-act="dp-col" data-id="${u}"><i style="background:${k.pal[u]}"></i><b>${sym[u]}</b><small>${left(u)||'✓'}</small></button>`).join('')}</div>
   <div class="hh-seg"><button class="${zoom?'on':''}" data-act="dp-zoom">🔍 ${zoom?'Zoomed':'Zoom'}</button>${zoom?`<button class="${hand?'on':''}" data-act="dp-hand">${hand?'✋ Moving':'🖊️ Painting'}</button>`:''}<button data-act="dp-close">✓ Done for now</button></div></div>`);
  setTimeout(bind,0)}
 function left(u){const c=St().current,k=kit(c.kit),{rows}=build(k);let n=0;for(let i=0;i<k.n*k.n;i++)if(c.filled[i]!=='1'&&rows[Math.floor(i/k.n)][i%k.n]===u)n++;return n}
 function bind(){const doc=root.document;cvs=doc?.getElementById('hhDp');if(!cvs)return;const st=St(),k=kit(st.current.kit),wrap=cvs.parentElement,W=wrap.clientWidth||320,cell=Math.max(10,Math.floor((zoom?W*1.9:W)/k.n)),dpr=root.devicePixelRatio||1;
  cvs.width=k.n*cell*dpr;cvs.height=k.n*cell*dpr;cvs.style.width=k.n*cell+'px';cvs.style.height=k.n*cell+'px';cvs._cell=cell;cvs._dpr=dpr;draw();
  let down=false;const at=e=>{const r=cvs.getBoundingClientRect();return [Math.floor((e.clientX-r.left)/cell),Math.floor((e.clientY-r.top)/cell)]};
  cvs.onpointerdown=e=>{if(hand)return;down=true;cvs.setPointerCapture?.(e.pointerId);place(...at(e));e.preventDefault()};
  cvs.onpointermove=e=>{if(down&&!hand)place(...at(e))};cvs.onpointerup=cvs.onpointercancel=()=>{down=false;commit()}}
 function place(x,y){const st=St(),c=st.current;if(!c)return;const k=kit(c.kit),{rows}=build(k);if(x<0||y<0||x>=k.n||y>=k.n)return;const i=y*k.n+x;if(c.filled[i]==='1'||rows[y][x]!==sel)return;
  c.filled=c.filled.slice(0,i)+'1'+c.filled.slice(i+1);st.drills++;dirty=true;drawCell(x,y,true);
  if(left(sel)===0){const k2=kit(c.kit),{used}=build(k2);const nx=used.find(u=>left(u)>0);if(nx){sel=nx;commit();paint()}else{commit();finish()}}}
 function commit(){if(!dirty)return;dirty=false;api.save();const p=root.document?.getElementById('hhDpPct');if(p&&St().current)p.textContent=pct(St().current)+'% · pick a colour, then tap or drag across its symbol'}
 function shade(hex,f){const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=v=>Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))));return `rgb(${m(r)},${m(g)},${m(b)})`}
 function drawCell(x,y,sparkle){if(!cvs)return;const g=cvs.getContext('2d'),st=St(),c=st.current,k=kit(c.kit),{rows,sym}=build(k),cell=cvs._cell,d=cvs._dpr,ch=rows[y][x],col=k.pal[ch],X=x*cell*d,Y=y*cell*d,S=cell*d;
  if(c.filled[y*k.n+x]==='1'){g.fillStyle=shade(col,-.28);g.fillRect(X,Y,S,S);g.fillStyle=col;g.fillRect(X+S*.12,Y+S*.12,S*.76,S*.76);g.fillStyle=shade(col,.35);g.fillRect(X+S*.12,Y+S*.12,S*.76,S*.18);g.fillRect(X+S*.12,Y+S*.12,S*.18,S*.76);
   g.fillStyle=k.ab?`hsla(${(x*40+y*25)%360},90%,80%,.45)`:'rgba(255,255,255,.75)';g.fillRect(X+S*.24,Y+S*.22,S*.16,S*.12);if(sparkle){g.fillStyle='#ffffff';g.fillRect(X+S*.45,Y+S*.1,S*.1,S*.5);g.fillRect(X+S*.25,Y+S*.3,S*.5,S*.1)}}
  else{g.fillStyle=ch===sel?'#fff7c2':'#f7f2ea';g.fillRect(X,Y,S,S);g.strokeStyle='#e2d8c4';g.lineWidth=d;g.strokeRect(X+d/2,Y+d/2,S-d,S-d);g.fillStyle=ch===sel?'#3b2b3a':'#9c8f80';g.font=`${Math.floor(S*.62)}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(sym[ch],X+S/2,Y+S/2+d)}}
 function draw(){const k=kit(St().current.kit);for(let y=0;y<k.n;y++)for(let x=0;x<k.n;x++)drawCell(x,y,false)}
 function finish(){const st=St(),c=st.current,k=kit(c.kit),atClub=club();st.done.push({kit:c.kit,day:day(),frame:'oak',hung:false,given:'',club:atClub});st.current=null;api.changeNeed('fun',25);
  if(atClub)for(const id of ['mabel','rosie','oliver','jun','bea','finn'])api.relationUp(id,2);api.coins(Math.round(k.price*.3));api.save();
  api.showModal('dp-done',`<div class="hh-panel"><header><span class="hh-ico">🌟</span><div><h2>Finished!</h2><p>${esc(k.name)} · ${k.n*k.n} drills</p></div></header>
   <canvas class="hh-thumb big" data-kit="${k.id}" width="${k.n}" height="${k.n}"></canvas>
   <p class="hh-body">You press the last drill home and hold it up to the window. Every square catches the light.${atClub?' Everyone at the table claps. (+2♥ with everyone)':''}</p>
   <p class="hh-note">Opal pays a little for your lovely work: 🪙 ${Math.round(k.price*.3)}. It’s in your gallery now: hang it at home, or give it to someone special.</p>
   <button class="hh-primary" data-act="dp-gallery">🖼️ To the gallery</button></div>`);thumbs()}
 // ---------------------------------------------------------------- the gallery: frames, hanging, gifts
 function gallery(){const st=St();
  api.showModal('dp-gallery',`<div class="hh-panel"><header><span class="hh-ico">🖼️</span><div><h2>Your gallery</h2><p>${st.done.length} finished · ${st.drills} drills placed · hang up to four at home</p></div></header>
   ${st.done.length?`<div class="hh-list">${st.done.map((d,i)=>`<div class="hh-row hh-stack"><div class="hh-line"><canvas class="hh-thumb" data-kit="${d.kit}" width="${kit(d.kit).n}" height="${kit(d.kit).n}"></canvas><div><b>${esc(kit(d.kit).name)}</b><small>${d.given?'Given to '+esc(api.npcName(d.given)):d.hung?'On the cottage wall':'Finished Year '+(Math.floor((d.day-1)/28)+1)} · ${d.frame} frame</small></div></div>
    ${d.given?'':`<div class="hh-seg"><button data-act="dp-frame" data-id="${i}">🖼️ Frame</button><button data-act="dp-hang" data-id="${i}">${d.hung?'Take down':'🏡 Hang'}</button><button data-act="dp-give" data-id="${i}">🎁 Give</button></div>`}</div>`).join('')}</div>`:'<p class="hh-note">Nothing yet. Your first painting will hang here.</p>'}</div>`);thumbs()}
 function frame(i){const d=St().done[i];if(!d)return;const fr=['oak','gold','white','pink'];d.frame=fr[(fr.indexOf(d.frame)+1)%fr.length];api.save();gallery()}
 function hang(i){const st=St(),d=st.done[i];if(!d||d.given)return;if(!d.hung&&st.done.filter(x=>x.hung).length>=4)return api.notify('🖼️ The cottage wall has room for four. Take one down first.');d.hung=!d.hung;api.save();gallery()}
 function give(i){const d=St().done[i];if(!d||d.given)return;api.showModal('dp-give',`<div class="hh-panel"><header><span class="hh-ico">🎁</span><div><h2>Give ${esc(kit(d.kit).name)}</h2><p>A handmade gift is the best kind.</p></div></header>
   <div class="hh-seg hh-wrap">${api.friends().map(n=>`<button data-act="dp-give-to" data-id="${i}:${n.id}">${esc(n.name)}</button>`).join('')}</div></div>`)}
 function giveTo(arg){const [i,id]=String(arg).split(':'),d=St().done[Number(i)];if(!d||d.given)return;d.given=id;d.hung=false;api.relationUp(id,10);api.save();api.closeModal();api.notify(`🎁 ${api.npcName(id)} gasps and hangs it right by the window (+10♥).`)}
 // a few finished paintings on the cottage wall
 const WALL=[[455,120],[715,120],[355,128],[805,128]];
 function drawHome(g){const st=St(),hung=st.done.filter(d=>d.hung).slice(0,4);hung.forEach((d,i)=>{const k=kit(d.kit),{rows}=build(k),[x,y]=WALL[i],px=Math.max(2,Math.floor(48/k.n)),w=k.n*px,fc={oak:'#a06d4d',gold:'#e0b84a',white:'#f7f2ea',pink:'#ee9fb4'}[d.frame];
  g.fillStyle='#3b2b3a';g.fillRect(x-w/2-9,y-9,w+18,w+18);g.fillStyle=fc;g.fillRect(x-w/2-6,y-6,w+12,w+12);for(let j=0;j<k.n;j++)for(let ii=0;ii<k.n;ii++){g.fillStyle=k.pal[rows[j][ii]];g.fillRect(x-w/2+ii*px,y+j*px,px,px)}
  g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x-w/2+(Date.now()/40%w),y,2,w)})}
 // ---------------------------------------------------------------- the room
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P,R=SH.R;SH.room(g,P,'#efe6fb','#e6dbf7',P.w2,P.w3);SH.window(g,P,520,90);SH.plaque(g,P,660,220);
  const st=St(),show=st.done.slice(-6);show.forEach((d,i)=>{const k=kit(d.kit),{rows}=build(k),x=790+(i%2)*80,y=80+Math.floor(i/2)*75,px=Math.max(1,Math.floor(54/k.n)),w=k.n*px;R(g,P.out,x-3,y-3,w+6,w+6);
   for(let j=0;j<k.n;j++)for(let ii=0;ii<k.n;ii++)R(g,k.pal[rows[j][ii]],x+ii*px,y+j*px,px,px)});if(!show.length){R(g,P.c3,800,110,120,40);g.fillStyle=P.out;g.font='11px sans-serif';g.fillText('YOUR GALLERY',815,135)}
  for(let k=0;k<30;k++){const t=(tick*.3+k*.13)%1;g.fillStyle=['#ffffff','#e7d6ff','#c9f6f8','#fff3a8'][k%4];g.globalAlpha=.6*Math.sin(t*Math.PI);g.fillRect(Math.round((100+((k*173)%760))/3)*3,Math.round((60+((k*97)%250))/3)*3,3,3)}g.globalAlpha=1;return true}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P,R=SH.R,st=St(),c=st.current;
  const table=(cx)=>{R(g,P.out,cx-150,600,300,48);R(g,P.w2,cx-144,606,288,22);R(g,P.w3,cx-144,606,288,4);R(g,P.w1,cx-130,628,10,30);R(g,P.w1,cx+120,628,10,30);
   for(let k=0;k<3;k++){const tx=cx-100+k*90;R(g,'#fbf2df',tx-24,596,48,30);R(g,P.out,tx-24,596,48,2);for(let q=0;q<6;q++){g.fillStyle=['#ee9fb4','#a9c6f7','#fff3a8','#a6f0d8','#d3bdf5','#f39a86'][(q+k)%6];g.fillRect(tx-20+q*7,600+(q%2)*12,6,6)}}};
  const items=[{y:520,d:()=>{if(open())HP.drawCharacter(g,K,480,470,'front',false,'happy',tick);SH.counter(g,P,'#cbb7ee','#a99ad4','#e7d6ff');
    for(let k=0;k<8;k++){R(g,P.out,330+k*40,452,30,30);R(g,['#ee9fb4','#a9c6f7','#fff3a8','#a6f0d8','#d3bdf5','#f39a86','#c9f6f8','#f4d05c'][k],333+k*40,455,24,24);R(g,'#ffffff',336+k*40,458,6,4)}}},
   {y:648,d:()=>table(260)},{y:649,d:()=>table(700)}];
  if(club()){const ids=['bea','rosie','mabel'];ids.forEach((id,i)=>{const n=api.npc(id);if(n)items.push({y:590+i,d:()=>HP.drawCharacter(g,n,[170,340,640][i],592,'front',false,'happy',tick)})})}
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,open(),'CLOSED · OPENS AT 7')}
 const lamps=()=>[];
 function handle(action,id){
  if(action==='dp-buy')return buy(id);if(action==='dp-paint')return paint();if(action==='dp-col'){sel=id;return paint()}if(action==='dp-zoom'){zoom=!zoom;hand=false;return paint()}if(action==='dp-hand'){hand=!hand;return paint()}
  if(action==='dp-close'){commit();return api.closeModal()}if(action==='dp-gallery')return gallery();if(action==='dp-frame')return frame(Number(id));if(action==='dp-hang')return hang(Number(id));if(action==='dp-give')return give(Number(id));if(action==='dp-give-to')return giveTo(id)}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,exitTown:true,isOpen:open,state:St,drawHome,_place:(x,y)=>place(x,y),_sel:v=>{if(v)sel=v;return sel},build,kit}
}
root.HearthStudio={setup,clean,KITS,build};
})(typeof window!=='undefined'?window:globalThis);
