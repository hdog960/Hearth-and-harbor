/* Hearth & Harbor v5.5 — Thimble & Thread, the tailor (Margot, 7am–7pm). A Village Charter place.
 *   · the fabric shelves: four fabrics each season (sixteen in all) to buy and keep
 *   · the mirror: dress anyone in the family: a cut (dress, overalls, sweater, apron; children wear dresses or
 *     overalls) in any fabric you own or the six everyday colours
 *   · the sewing table: once a day, sew something with Margot: follow the needle and tap on each stitch mark.
 *     Give what you make to a neighbour, who'll treasure it.
 * Saved as state.tailor. */
(function(root){
'use strict';
const FABRICS=[
 {id:'blossom',s:0,name:'Cherry blossom cotton',color:'#f7b6c8',price:18},{id:'mint',s:0,name:'Mint gingham',color:'#9fdcc0',price:16},{id:'lilac',s:0,name:'Lilac lawn',color:'#c3aef0',price:16},{id:'buttercup',s:0,name:'Buttercup linen',color:'#f5dc72',price:18},
 {id:'seafoam',s:1,name:'Seafoam chambray',color:'#7fd1cf',price:18},{id:'coral',s:1,name:'Coral seersucker',color:'#f39a86',price:16},{id:'sky',s:1,name:'Summer sky poplin',color:'#7fb4f0',price:16},{id:'sunflower',s:1,name:'Sunflower print',color:'#f2c037',price:20},
 {id:'rust',s:2,name:'Rust corduroy',color:'#c7653a',price:20},{id:'moss',s:2,name:'Moss tweed',color:'#7a9a4f',price:22},{id:'plum',s:2,name:'Plum velvet',color:'#8e4f8c',price:24},{id:'mustard',s:2,name:'Mustard flannel',color:'#d6a23a',price:18},
 {id:'navy',s:3,name:'Navy wool',color:'#3d5a8f',price:22},{id:'cranberry',s:3,name:'Cranberry knit',color:'#b5384f',price:22},{id:'snow',s:3,name:'Snowdrop fleece',color:'#eef1f5',price:20},{id:'forest',s:3,name:'Forest plaid',color:'#3f7552',price:24}];
const BASE=['#f18bb0','#8cb2e5','#e8bc65','#83c5ad','#a29be2','#f2a577'];
const CUTS={dress:'Dress',overalls:'Overalls',sweater:'Sweater',apron:'Apron'};
const MAKES=[['scarf','🧣','a cosy scarf'],['quilt','🟪','a patchwork quilt square'],['apron','🎽','an apron with pockets'],['toy','🧸','a little stuffed bear']];
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
function clean(raw){const r=obj(raw)?raw:{},ids=new Set(FABRICS.map(f=>f.id));return {fabrics:Array.isArray(r.fabrics)?[...new Set(r.fabrics.filter(x=>ids.has(x)))]:[],sewDay:num(r.sewDay,0,99999),sewn:num(r.sewn,0,99999),done:r.done===true}}
function setup(api){
 const SH=root.HearthShops.ART,K={name:'Margot',skin:'#f3c3a0',hair:'#7a4f6a',outfit:'#c3aef0',kind:'apron',style:3};
 const T=()=>{const s=api.getState();if(!s.tailor||!Array.isArray(s.tailor.fabrics))s.tailor=clean(s.tailor);return s.tailor};
 const day=()=>api.getState().day,season=()=>api.getState().season%4;
 const has=sc=>sc==='shop-tailor',open=()=>SH.isOpen(api);
 const S=()=>({name:'Thimble & Thread',title:'✦ THIMBLE & THREAD ✦',prompt:'FABRICS · THE MIRROR TO DRESS THE FAMILY · THE TABLE TO SEW',W:SH.WW,H:SH.WH,spawn:{x:480,y:820}});
 const SPOTS=[{kind:'counter',x:480,ax:480,ay:560},{kind:'mirror',x:820,ax:790,ay:560},{kind:'table',x:190,ax:200,ay:650},{kind:'plaque',x:660,ax:640,ay:520},{kind:'exit',x:480,ax:480,ay:840}];
 const walkable=(sc,x,y)=>SH.walkable(x,y,(x,y)=>(Math.abs(x-190)<100&&y>540&&y<610)||(Math.abs(x-820)<40&&y<560));
 const bounds=()=>({minx:90,maxx:SH.WW-90,miny:500,maxy:850});
 function hit(sc,x,y){if(Math.abs(x-480)<80&&y>820)return SPOTS[4];if(Math.abs(x-480)<180&&y>300&&y<560)return SPOTS[0];if(Math.abs(x-820)<90&&y>230&&y<580)return SPOTS[1];if(Math.abs(x-190)<120&&y>440&&y<620)return SPOTS[2];if(Math.abs(x-660)<60&&y>140&&y<260)return SPOTS[3];return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(){if(!T().fabrics.length)api.notify('🧵 Margot looks up over her glasses. “Ah, a new face! Come in, come in. Mind the pins.”')}
 function act(sc,s){if(s.kind==='exit')return api.leave();if(s.kind==='plaque')return api.plaque('tailor');if(s.kind==='counter')return shelves();if(s.kind==='mirror')return mirror();if(s.kind==='table')return sew()}
 // fabrics
 function shelves(){const t=T(),coins=Math.floor(api.getState().coins),now=FABRICS.filter(f=>f.s===season());
  api.showModal('tl-fabrics',`<div class="hh-panel"><header><span class="hh-ico">🧵</span><div><h2>This season’s fabrics</h2><p>Margot: “Fresh bolts, just in. Once it’s yours, you can use it on anyone, any time.” You have 🪙 ${coins}.</p></div></header>
   <div class="hh-list">${now.map(f=>`<div class="hh-row"><span class="hh-swatch" style="background:${f.color}"></span><div><b>${esc(f.name)}</b><small>${t.fabrics.includes(f.id)?'✓ On your shelf':'A new fabric'}</small></div>${t.fabrics.includes(f.id)?'<span class="hh-tag">Owned</span>':`<button data-act="tl-buy" data-id="${f.id}" ${coins<f.price?'disabled':''}>🪙 ${f.price}</button>`}</div>`).join('')}</div>
   <p class="hh-note">🧺 Your fabric collection: ${t.fabrics.length}/${FABRICS.length}. Each season brings four new ones.</p></div>`)}
 function buy(id){const f=FABRICS.find(x=>x.id===id),t=T();if(!f||f.s!==season()||t.fabrics.includes(id))return;if(api.getState().coins<f.price)return api.notify('Not quite enough coins.');
  api.coins(-f.price);t.fabrics.push(id);if(t.fabrics.length===FABRICS.length&&!t.done){t.done=true;api.coins(100);api.notify('🏅 Every fabric in the shop! Margot gives you her golden thimble (+100 coins).')}else api.notify(`🧵 ${f.name} goes on your shelf.`);api.save();api.updateUI();shelves()}
 // the mirror: dress anyone in the family
 let who='',cut='',colour='';
 function mirror(){const people=api.people();if(!who||!people.some(p=>p.id===who))who=people[0]?.id||'';const p=people.find(x=>x.id===who);if(!p)return;
  const child=p.child,cuts=child?['dress','overalls']:Object.keys(CUTS);if(!cut||!cuts.includes(cut))cut=cuts.includes(p.kind)?p.kind:cuts[0];if(!colour)colour=p.outfit;
  const owned=FABRICS.filter(f=>T().fabrics.includes(f.id));
  api.showModal('tl-mirror',`<div class="hh-panel"><header><span class="hh-ico">🪞</span><div><h2>The mirror</h2><p>Choose who, a cut and a fabric.</p></div></header>
   <div class="hh-seg hh-wrap">${people.map(x=>`<button class="${x.id===who?'on':''}" data-act="tl-who" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
   <p class="hh-section">Cut</p><div class="hh-seg hh-wrap">${cuts.map(c=>`<button class="${c===cut?'on':''}" data-act="tl-cut" data-id="${c}">${CUTS[c]}</button>`).join('')}</div>
   <p class="hh-section">Fabric</p><div class="hh-swatches hh-pick">${[...BASE.map(c=>({color:c,name:'Everyday'})),...owned].map(f=>`<button class="${f.color===colour?'on':''}" data-act="tl-col" data-id="${f.color}" title="${esc(f.name)}"><i style="background:${f.color}"></i></button>`).join('')}</div>
   ${owned.length?'':'<p class="hh-note">🧵 Fabrics you buy here join the everyday colours.</p>'}
   <button class="hh-primary" data-act="tl-apply">✨ Dress ${esc(p.name)}</button></div>`)}
 function apply(){const p=api.people().find(x=>x.id===who);if(!p)return;api.dress(who,{kind:cut,outfit:colour});api.save();api.closeModal();api.notify(`🪞 ${p.name} looks wonderful. Margot dabs her eyes.`)}
 // sewing: follow the needle, tap on each stitch mark
 let sewing=null,timer=0;
 function sew(){const t=T();if(t.sewDay===day())return api.notify('🧵 Margot’s machine needs a rest. Sew again tomorrow!');
  api.showModal('tl-sew',`<div class="hh-panel"><header><span class="hh-ico">🪡</span><div><h2>Sew with Margot</h2><p>What shall we make today?</p></div></header>
   <div class="hh-list">${MAKES.map(([k,e,n])=>`<div class="hh-row"><span class="hh-emo">${e}</span><div><b>${n[0].toUpperCase()+n.slice(1)}</b></div><button data-act="tl-make" data-id="${k}">Sew</button></div>`).join('')}</div></div>`)}
 function make(k){const m=MAKES.find(x=>x[0]===k);if(!m||T().sewDay===day())return;sewing={m,hits:0,tries:0,t0:performance.now()};stitch()}
 const pos=()=>{const t=((performance.now()-sewing.t0)/1000)%2.4;return t<1.2?t/1.2:2-t/1.2};
 function stitch(){if(!sewing)return;clearInterval(timer);const s=sewing;
  api.showModal('tl-stitch',`<div class="hh-panel"><header><span class="hh-ico">${s.m[1]}</span><div><h2>${s.m[2][0].toUpperCase()+s.m[2].slice(1)}</h2><p>Tap when the needle is over a stitch mark. ${s.tries}/5 stitches.</p></div></header>
   <div class="hh-seam">${[.1,.3,.5,.7,.9].map(x=>`<i style="left:${x*100}%"></i>`).join('')}<b id="hhNeedle"></b></div><div class="hh-dough">${'●'.repeat(s.hits)}${'○'.repeat(s.tries-s.hits)}${'·'.repeat(5-s.tries)}</div>
   <button class="hh-primary" data-act="tl-stitch">🪡 Stitch!</button></div>`);
  timer=setInterval(()=>{const n=root.document?.getElementById('hhNeedle');if(!n||!sewing){clearInterval(timer);return}n.style.left=(pos()*100).toFixed(1)+'%'},40)}
 function tap(){if(!sewing)return;const x=pos(),good=[.1,.3,.5,.7,.9].some(m=>Math.abs(x-m)<.06);sewing.tries++;if(good)sewing.hits++;if(sewing.tries<5)return stitch();
  clearInterval(timer);const s=sewing,t=T();sewing=null;t.sewDay=day();t.sewn++;api.changeNeed('fun',10);api.save();const q=s.hits>=4?'beautiful':s.hits>=2?'lovely':'charmingly wonky';
  api.showModal('tl-gift',`<div class="hh-panel"><header><span class="hh-ico">${s.m[1]}</span><div><h2>A ${q} ${s.m[2].replace(/^an? /,'')}</h2><p>${s.hits}/5 stitches right on the mark</p></div></header>
   <p class="hh-body">Margot holds it up to the light. “Now, who would you like to give this to?”</p>
   <div class="hh-seg hh-wrap">${api.friends().map(n=>`<button data-act="tl-give" data-id="${n.id}:${s.hits}">${esc(n.name)}</button>`).join('')}</div></div>`)}
 function give(arg){const [id,h]=String(arg).split(':'),n=api.friends().find(f=>f.id===id);if(!n)return;const gain=5+Math.min(4,Number(h)||0);api.relationUp(id,gain);api.closeModal();api.save();api.notify(`🎁 ${n.name} loves it so much they put it on right away (+${gain}♥).`)}
 // drawing
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P;SH.room(g,P,P.c2,P.b3||P.c3,P.w2,P.w3);SH.window(g,P,560,90);SH.plaque(g,P,660,220);
  const R=SH.R;for(let k=0;k<4;k++){R(g,P.out,96+k*48,60,42,240);for(let r=0;r<6;r++){const f=FABRICS[(k*4+r)%16];R(g,f.color,99+k*48,64+r*38,36,32);R(g,'rgba(255,255,255,.25)',99+k*48,64+r*38,36,6)}}
  return true}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P,R=SH.R;
  const items=[
   {y:520,d:()=>{if(open())HP.drawCharacter(g,K,480,470,'front',false,'happy',tick);SH.counter(g,P,P.w2,P.w1,P.w3);R(g,P.out,330,446,60,34);R(g,'#f7b6c8',333,449,54,12);R(g,'#7fb4f0',333,461,54,12);R(g,P.gold,560,456,24,24);R(g,P.out,600,452,30,30);R(g,P.s3,603,455,24,24)}},
   {y:560,d:()=>{R(g,P.out,770,250,100,300);R(g,P.w1,776,256,88,288);R(g,'#c9f6f8',788,272,64,240);R(g,'#ffffff',796,282,10,90);R(g,P.w1,760,540,120,12)}},
   {y:610,d:()=>{R(g,P.out,96,540,190,60);R(g,P.w2,102,546,178,26);R(g,P.w3,102,546,178,5);R(g,P.w1,112,572,10,34);R(g,P.w1,262,572,10,34);R(g,P.s1,160,520,50,26);R(g,P.s2,166,524,38,14);R(g,P.out,182,512,6,10);
     R(g,'#f7b6c8',220,536,40,8);R(g,P.s3,120,540,20,6)}},
   {y:640,d:()=>{R(g,P.out,620,560,30,90);R(g,P.w1,632,640,6,20);R(g,P.out,606,560,58,60);R(g,'#c3aef0',610,564,50,52);R(g,P.out,628,548,14,14);R(g,P.w2,631,551,8,8)}}];
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,open())}
 const lamps=()=>[];
 function handle(action,id){if(action==='tl-buy')return buy(id);if(action==='tl-who'){who=id;cut='';colour='';return mirror()}if(action==='tl-cut'){cut=id;return mirror()}if(action==='tl-col'){colour=id;return mirror()}
  if(action==='tl-apply')return apply();if(action==='tl-make')return make(id);if(action==='tl-stitch')return tap();if(action==='tl-give')return give(id)}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,exitTown:true,isOpen:open,state:T}
}
root.HearthTailor={setup,clean,FABRICS,CUTS};
})(typeof window!=='undefined'?window:globalThis);
