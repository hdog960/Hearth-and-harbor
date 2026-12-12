/* Hearth & Harbor v4.3 — a garden with a point.
 * Four plots, ten seasonal crops. Plant seeds, water each plot once a day, and it grows overnight
 * (a missed day just pauses growth; perfect care earns +1 yield). Vegetables, herbs and strawberries
 * go into the pantry for cooking; tulips, sunflowers, pumpkins and snowdrops sell to Rosie for coins.
 * Saved as state.farm. state.garden (0 empty, 1 growing, 2 ready) is kept in step for older code. */
(function(root){
'use strict';
const CROPS={
 herb:{name:'Herbs',icon:'🌿',seasons:[0,1,2,3],days:1,seed:6,give:['herb',2],use:'pantry: soups, noodles, fish'},
 carrot:{name:'Carrots',icon:'🥕',seasons:[0,2],days:2,seed:8,give:['carrot',3],use:'pantry: soup, skewers, dumplings'},
 onion:{name:'Onions',icon:'🧅',seasons:[0,1,2],days:2,seed:8,give:['onion',3],use:'pantry: soup and skewers'},
 potato:{name:'Potatoes',icon:'🥔',seasons:[0,2],days:3,seed:10,give:['potato',4],use:'pantry: picnic skewers'},
 strawberry:{name:'Strawberries',icon:'🍓',seasons:[0,1],days:3,seed:14,give:['berry',4],regrow:2,use:'pantry: tarts and pancakes · regrows'},
 tulip:{name:'Tulips',icon:'🌷',seasons:[0],days:2,seed:10,sell:32,use:'sell to Rosie'},
 sunflower:{name:'Sunflowers',icon:'🌻',seasons:[1],days:3,seed:12,sell:42,use:'sell to Rosie'},
 pumpkin:{name:'Pumpkins',icon:'🎃',seasons:[2],days:4,seed:18,sell:78,use:'sell to Rosie'},
 snowdrop:{name:'Snowdrops',icon:'🌼',seasons:[3],days:2,seed:8,sell:26,use:'sell to Rosie'},
 kale:{name:'Winter greens',icon:'🥬',seasons:[3],days:2,seed:8,give:['herb',3],use:'pantry (as fresh herbs)'},
 // v4.6: rare crops, grown only from seeds found or bought in the Cloverbank Wilds
 moonmelon:{name:'Moonmelon',icon:'🍈',seasons:[0,1,2,3],days:4,rare:true,sell:120,use:'rare · sells for 120'},
 starberry:{name:'Starberries',icon:'🌟',seasons:[0,1,2],days:3,rare:true,give:['berry',6],regrow:2,use:'rare · 6 berries, fruits again'},
 sunpetal:{name:'Sunpetals',icon:'🌻',seasons:[0,1,2,3],days:2,rare:true,sell:55,use:'rare · sells for 55'}
};
const SEASON_NAMES=['spring','summer','autumn','winter'];
const N=4;
function clean(raw,legacy){
 const r=raw&&typeof raw==='object'?raw:{},n=(v,max=99999)=>Number.isFinite(+v)?Math.max(0,Math.min(max,Math.floor(+v))):0;
 const plots=Array.from({length:N},(_,i)=>{const p=Array.isArray(r.plots)&&r.plots[i]&&typeof r.plots[i]==='object'?r.plots[i]:{};const c=CROPS[p.c]?p.c:'';
  return c?{c,d:n(p.d,99),w:n(p.w),p:n(p.p),m:p.m===true,h:n(p.h,9)}:{c:'',d:0,w:0,p:0,m:false,h:0}});
 const seeds={};for(const [id,c] of Object.entries(CROPS))if(c.rare&&r.seeds&&r.seeds[id])seeds[id]=n(r.seeds[id],99);
 return {v:1,plots,planted:n(r.planted),harvests:n(r.harvests),sold:n(r.sold),can:r.can===true,seeds};
}
function setup(api){
 const F=()=>{const s=api.getState();if(!s.farm||s.farm.v!==1)s.farm=clean(s.farm);return s.farm};
 const day=()=>api.getState().day,season=()=>api.getState().season%4;
 const ready=p=>p.c&&p.d>=CROPS[p.c].days;
 const thirsty=p=>p.c&&!ready(p)&&p.w!==day();
 function sync(){const s=api.getState();s.garden=F().plots.map(p=>p.c?(ready(p)?2:1):0)}
 // called once each new morning, after the day number has gone up
 function nextDay(){const f=F(),d=day();for(const p of f.plots){if(!p.c||ready(p))continue;if(p.w===d-1)p.d++;else p.m=true}sync()}
 function plant(i,c){const f=F(),p=f.plots[i],cr=CROPS[c];if(!p||p.c||!cr)return;
  if(!cr.seasons.includes(season()))return api.notify(cr.name+' won’t grow in '+SEASON_NAMES[season()]+'.');
  const s=api.getState();
  if(cr.rare){if(!(f.seeds[c]>0))return api.notify('You don’t have any '+cr.name.toLowerCase()+' seeds. Moss in the Cloverbank Wilds sells them.');f.seeds[c]--;if(!f.seeds[c])delete f.seeds[c]}
  else{if(s.coins<cr.seed)return api.notify('You need '+cr.seed+' coins for '+cr.name.toLowerCase()+' seeds.');api.coins(-cr.seed)}Object.assign(p,{c,d:0,w:day(),p:day(),m:false,h:0});f.planted++;sync();api.save();
  api.notify(cr.icon+' '+cr.name+' planted and watered! They grow overnight while the soil is wet.')}
 function water(i){const f=F(),p=f.plots[i];if(!p||!thirsty(p))return false;p.w=day();sync();return true}
 function waterAll(){let n=0;F().plots.forEach((p,i)=>{if(water(i))n++});if(n){api.changeNeed('fun',2);api.save();api.notify('💧 You watered '+n+' plot'+(n>1?'s':'')+'. Growing tonight!')}else api.notify('Everything is already watered today.')}
 function harvest(i){const f=F(),p=f.plots[i];if(!p||!ready(p))return;const cr=CROPS[p.c],bonus=p.m?0:1;let msg;
  if(cr.give){const [ing,q]=cr.give;api.addIngredient(ing,q+bonus);msg=cr.icon+' Harvested '+(q+bonus)+' '+cr.name.toLowerCase()+' into your pantry'}
  else{const v=cr.sell+(bonus?Math.round(cr.sell*.25):0);api.coins(v);f.sold+=v;msg=cr.icon+' Rosie buys your '+cr.name.toLowerCase()+' for '+v+' coins'}
  if(bonus)msg+=' (perfect care bonus!)';
  f.harvests++;api.task('garden');api.changeNeed('fun',8);
  if(cr.regrow&&p.h<2){p.h++;p.d=cr.days-cr.regrow;p.w=0;p.m=false;msg+='. The plants will fruit again.'}else Object.assign(p,{c:'',d:0,w:0,p:0,m:false,h:0});
  sync();api.save();api.notify(msg)}
 function status(p){if(!p.c)return {line:'Empty soil',sub:'Plant something!',cls:'empty'};const cr=CROPS[p.c];
  if(ready(p))return {line:cr.name+' · ready!',sub:cr.give?'Harvest into your pantry':'Harvest and sell',cls:'ready'};
  const left=cr.days-p.d;return {line:cr.name+' · '+left+' more night'+(left>1?'s':''),sub:thirsty(p)?'💧 Thirsty: water today':'Watered today ✓',cls:thirsty(p)?'thirsty':'growing'}}
 function open(){const f=F();sync();const any=f.plots.some(thirsty);
  const cards=f.plots.map((p,i)=>{const st=status(p),cr=CROPS[p.c];const btn=!p.c?`<button data-act="farm-pick" data-id="${i}">🌱 Plant</button>`:ready(p)?`<button data-act="farm-harvest" data-id="${i}" class="farm-go">🧺 Harvest</button>`:thirsty(p)?`<button data-act="farm-water" data-id="${i}">💧 Water</button>`:'';
   return `<div class="farm-plot farm-${st.cls}"><span class="farm-icon">${cr?cr.icon:'🟫'}</span><strong>${st.line}</strong><small>${st.sub}</small>${btn}</div>`}).join('');
  api.showModal('garden',`<div class="hub farm"><header class="hub-head"><span class="hub-emblem">🌱</span><div><h2>Community Garden</h2><p>Plant seeds, water each plot once a day, and they grow overnight. Vegetables go to your pantry; flowers and pumpkins sell to Rosie.</p></div></header>
   ${any?`<p style="text-align:center"><button data-act="farm-water-all" class="farm-go">💧 Water all thirsty plots</button></p>`:''}
   <div class="farm-plots">${cards}</div>
   <p class="farm-note">It’s ${SEASON_NAMES[season()]}. Each season grows different crops. Tap Plant to see what’s in season.</p></div>`)}
 function pick(i){const sea=season(),f=F(),rows=Object.entries(CROPS).filter(([id,c])=>c.seasons.includes(sea)&&(!c.rare||f.seeds[id]>0)).map(([id,c])=>
   `<button class="farm-seed" data-act="farm-plant" data-id="${i}:${id}"><span class="farm-icon">${c.icon}</span><span><strong>${c.name} · ${c.rare?'rare seed ×'+f.seeds[id]:c.seed+' coins'}</strong><small>${c.days} night${c.days>1?'s':''} · ${c.give?'+'+c.give[1]+' to pantry':'sells for '+c.sell} · ${c.use}</small></span></button>`).join('');
  api.showModal('garden-seeds',`<div class="hub farm"><header class="hub-head"><span class="hub-emblem">🌾</span><div><h2>Seeds for plot ${i+1}</h2><p>In season this ${SEASON_NAMES[sea]}. Planting waters the plot for today, too.</p></div></header><div class="farm-seeds">${rows}</div>
   <p style="text-align:center;margin-top:10px"><button data-act="farm-open">← Back to the garden</button></p></div>`)}
 function handle(action,id){
  if(action==='farm-open')return open();
  if(action==='farm-pick')return pick(Number(id));
  if(action==='farm-plant'){const [i,c]=String(id).split(':');plant(Number(i),c);return open()}
  if(action==='farm-water'){if(water(Number(id))){api.save();api.notify('💧 Watered! It will grow tonight.')}return open()}
  if(action==='farm-water-all'){waterAll();return open()}
  if(action==='farm-harvest'){harvest(Number(id));return open()}
 }
 // in-world crops on the four town beds (world units; beds are 72x45 at GARDEN_PLOTS)
 function draw(g,plots,tick){const P=root.HearthPixel?.P;if(!P)return;const f=F();
  plots.forEach((b,k)=>{const p=f.plots[k];if(!p)return;
   if(p.c&&p.w===day()){g.fillStyle='#6a432f';g.fillRect(b.x,b.y,72,45);for(let r=0;r<5;r++){g.fillStyle='#5b3826';g.fillRect(b.x,b.y+6+r*9,72,3)}}
   else if(p.c&&thirsty(p)){g.fillStyle='rgba(240,210,160,.35)';g.fillRect(b.x,b.y,72,45)}
   if(!p.c)return;const cr=CROPS[p.c],stage=ready(p)?3:p.d===0?1:2;
   for(let c=0;c<4;c++)for(let r=0;r<2;r++){const x=b.x+9+c*18,y=b.y+15+r*21;drawCrop(g,P,p.c,stage,x,y,tick,c+r)}
   if(stage===3){const tw=Math.floor(tick*3+k)%6;if(tw<2){g.fillStyle=P.fw;g.fillRect(b.x+63,b.y-6,3,9);g.fillRect(b.x+60,b.y-3,9,3)}}
  })}
 function drawCrop(g,P,c,stage,x,y,t,s){
  if(stage===1){g.fillStyle=P.l3;g.fillRect(x,y,3,3);g.fillRect(x+3,y-3,3,3);return}
  if(c==='moonmelon'&&stage===3){g.fillStyle=P.l2;g.fillRect(x-3,y-6,15,6);g.fillStyle=P.out;g.fillRect(x-3,y-12,15,12);g.fillStyle=P.gl2;g.fillRect(x,y-9,9,9);g.fillStyle=P.fw;g.fillRect(x,y-9,3,3);return}
  if(c==='sunpetal')c='sunflower';if(c==='starberry')c='strawberry';
  const tall=stage===3?1:.6;
  if(c==='sunflower'){const h=stage===3?27:15;g.fillStyle=P.l1;g.fillRect(x+3,y-h,3,h+3);if(stage===3){g.fillStyle=P.fy;g.fillRect(x-3,y-h-6,15,12);g.fillStyle=P.w1;g.fillRect(x+3,y-h-3,3,6)}else{g.fillStyle=P.l3;g.fillRect(x,y-h,9,6)}return}
  if(c==='pumpkin'){g.fillStyle=P.l2;g.fillRect(x-3,y-6,15,6);if(stage===3){g.fillStyle=P.out;g.fillRect(x-3,y-12,15,12);g.fillStyle=P.fo;g.fillRect(x-0,y-9,9,9);g.fillStyle=P.h3;g.fillRect(x,y-9,3,3);g.fillStyle=P.l1;g.fillRect(x+3,y-15,3,3)}return}
  if(c==='onion'){g.fillStyle=P.l2;g.fillRect(x+3,y-12*tall,3,12*tall);g.fillRect(x,y-9*tall,3,9*tall);if(stage===3){g.fillStyle=P.c2;g.fillRect(x,y,9,6)}return}
  if(c==='carrot'){g.fillStyle=P.l2;g.fillRect(x,y-9*tall,3,9*tall);g.fillRect(x+6,y-9*tall,3,9*tall);g.fillStyle=P.l3;g.fillRect(x+3,y-12*tall,3,12*tall);if(stage===3){g.fillStyle=P.fo;g.fillRect(x+3,y,3,6)}return}
  // leafy kinds: herbs, greens, potato, strawberry, tulip, snowdrop
  g.fillStyle=c==='kale'?P.l1:P.l2;g.fillRect(x-3,y-6*tall,12,6*tall+3);g.fillStyle=P.l3;g.fillRect(x,y-9*tall,6,3);
  if(stage<3)return;
  const dots={strawberry:[P.fr,P.fr],potato:[P.fl,P.fw],tulip:[[P.fp,P.fr,P.fy][s%3],P.fw],snowdrop:[P.fw,P.gl2],herb:[P.l4,P.l4],kale:[P.l3,P.l4]}[c]||[P.fp,P.fw];
  g.fillStyle=dots[0];g.fillRect(x-3,y-3,6,6);g.fillRect(x+6,y-6,3,3);g.fillStyle=dots[1];g.fillRect(x-3,y-3,3,3);
  if(c==='tulip'||c==='snowdrop'){g.fillStyle=dots[0];g.fillRect(x+1,y-15,6,6);g.fillStyle=P.l1;g.fillRect(x+3,y-9,3,6)}}
 function addSeed(id,n){const f=F();if(!CROPS[id]?.rare)return;f.seeds[id]=Math.min(99,(f.seeds[id]||0)+n);api.save()}
 // the wishing well's green-thumb blessing: watered crops grow one extra night
 function growExtra(){const f=F(),d=day();let n=0;for(const p of f.plots){if(p.c&&!ready(p)&&p.w===d-1){p.d++;n++}}sync();if(n)api.notify('🌱 Green thumb! '+n+' plot'+(n>1?'s':'')+' grew an extra night.');return n}
 return {open,pick,handle,nextDay,draw,sync,status,addSeed,growExtra,state:F,CROPS};
}
root.HearthFarm={setup,clean,CROPS};
})(typeof window!=='undefined'?window:globalThis);
