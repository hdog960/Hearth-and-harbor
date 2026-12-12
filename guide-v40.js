/* Hearth & Harbor v4.0 — "Settling In": gentle direction for new (and returning) players.
 * A small card above the needs bar always shows ONE next thing to do, why it matters, and a Go
 * button that walks Poppy there. A bouncing pixel arrow marks the spot in the world.
 *  - The first days follow eight "Settling in" steps that introduce each part of village life.
 *    Steps complete the moment the player does the thing, in any order, with a little story beat.
 *  - Afterwards the card points at today's goals, and at Poppy's needs when one runs low.
 *  - The x hides the card until the next step comes up. Never blocks play, never forces a path.
 * game.js supplies the world through api: see setup(). Saved as state.guide. */
(function(root){
'use strict';
const STEPS=[
 {id:'hello',icon:'👋',title:'Say hello to Mabel',note:'Your new neighbor left you a welcome note. She tends the flowers in the square.',target:'npc:mabel',
  done:s=>(s.met||[]).length>0,beat:'Mabel beams: “Welcome home, Poppy! Everyone has been dying to meet you.”'},
 {id:'cafe',icon:'🥐',title:'Work a shift at the Honeybun Café',note:'Oliver could use a hand. Coins pay for snacks, seeds and furniture.',target:'obj:cafe',
  done:s=>(s.cafeWork?.shifts||0)>0,beat:'Oliver dusts off his apron: “You’re a natural! Come back any day.”'},
 {id:'cook',icon:'🍞',title:'Cook something at home',note:'Poppy’s tummy is rumbling. Your kitchen is in the cottage, and the pantry is stocked.',target:'home:kitchen',
  done:s=>(s.cooking?.made||0)>0,beat:'Mmm. The whole cottage smells like home now. Good food fills Poppy’s Food bar.'},
 {id:'nap',icon:'💤',title:'Take a cozy nap in your bed',note:'The bars along the bottom show how Poppy feels. Rest refills when you nap.',target:'home:bed',
  done:(s,g)=>g.marks.includes('nap'),beat:'Poppy wakes up refreshed. Eat, play, chat and rest to keep every bar happy.'},
 {id:'garden',icon:'🌱',title:'Plant something in the garden',note:'Pick seeds, water each plot once a day, and they grow overnight. Vegetables go to your pantry.',target:'obj:garden',
  done:s=>(s.farm?.planted||0)>0||(s.quests?.garden||0)>0,beat:'Seeds in the ground! Water them each day and come back to harvest.'},
 {id:'pip',icon:'🌱',title:'Play with Pip',note:'Pip visits the square most days. Tap Pip to play hide-and-seek, fly a kite or go fishing together.',target:'pip',
  done:s=>(s.pipPlay?.total||0)>0||(s.youngResidents?.pip?.memories||[]).length>0,beat:'Pip is still giggling. Every game together grows your bond.'},
 {id:'fish',icon:'🎣',title:'Catch a fish at Lily Pond',note:'Finn swears they bite best for patient folks. New catches fill your Pond Almanac.',target:'obj:fish',
  done:s=>(s.quests?.fish||0)>0,beat:'Your first catch! Finn would be proud. Collect keeps everything you find.'},
 {id:'decor',icon:'🛋',title:'Make the cottage your own',note:'Buy a piece of furniture and place it. A cozier home makes resting go further.',target:'decor',
  done:s=>(s.placed||[]).length>0,beat:'It already feels more like yours. Maplewood is home now.'}
];
const REWARD=15,FINISH_REWARD=50;
const NEED_NUDGES={hunger:{icon:'🍞',title:'Poppy is hungry',note:'Cook something at home, or grab a snack at Rosie’s stall.',target:'home:kitchen'},
 energy:{icon:'💤',title:'Poppy is getting sleepy',note:'Head home for a nap in your cozy bed.',target:'home:bed'},
 social:{icon:'💬',title:'Poppy feels a little lonely',note:'Chat with a neighbor to lift Social.',target:'npc:any'},
 fun:{icon:'📖',title:'Poppy could use some fun',note:'Browse the Storybook Library, or go fishing.',target:'obj:library'}};
const LOW=25;
function clean(raw){
 const r=raw&&typeof raw==='object'?raw:{};const ids=STEPS.map(s=>s.id);
 const uniq=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&ok(x)))].slice(0,40):[];
 return {v:1,done:uniq(r.done,x=>ids.includes(x)),marks:uniq(r.marks,x=>/^[a-z]{2,16}$/.test(x)),hidden:typeof r.hidden==='string'?r.hidden.slice(0,40):'',finished:r.finished===true,off:r.off===true};
}
function setup(api){
 const G=()=>{const s=api.getState();if(!s.guide||s.guide.v!==1)s.guide=clean(s.guide);return s.guide};
 let el=null,lastKey='',lastHtml='';
 function stepIndex(){const s=api.getState(),g=G();return STEPS.findIndex(st=>!g.done.includes(st.id))}
 // The one thing the card suggests right now, or null.
 function current(){
  const s=api.getState(),g=G();if(g.off)return null;
  const needs=s.needs||{},low=Object.keys(NEED_NUDGES).filter(k=>Number(needs[k])<LOW).sort((a,b)=>needs[a]-needs[b])[0];
  if(low)return {kind:'need',key:'need-'+low,eyebrow:'Poppy needs',...NEED_NUDGES[low]};
  const i=stepIndex();
  if(i>=0){const st=STEPS[i];return {kind:'step',key:'step-'+st.id,eyebrow:'Settling in · '+(i+1)+' of '+STEPS.length,...st}}
  const d=api.daily?.();if(d&&d.next)return {kind:'daily',key:'daily-'+s.day+'-'+d.next.id,eyebrow:'Today · '+d.done+' of '+d.total+' goals',icon:d.next.icon,title:d.next.text,note:d.next.progress,target:d.next.target};
  if(d)return {kind:'rest',key:'rest-'+s.day,eyebrow:'Today',icon:'✨',title:'All of today’s goals are done',note:'Wander, decorate, visit neighbors, or let the evening roll by.',target:''};
  return null;
 }
 // Check every step (any order); celebrate the ones just finished.
 function check(){
  const s=api.getState(),g=G();let changed=false;
  for(const st of STEPS){if(g.done.includes(st.id))continue;let ok=false;try{ok=!!st.done(s,g)}catch(e){}
   if(ok){g.done.push(st.id);changed=true;api.addCoins?.(REWARD);api.notify?.('✓ '+st.beat+' (+'+REWARD+' coins)')}}
  if(!g.finished&&g.done.length===STEPS.length){g.finished=true;changed=true;api.addCoins?.(FINISH_REWARD);setTimeout(()=>api.finished?.(),900)}
  if(changed)api.save?.();
  return changed;
 }
 function mark(name){const g=G();if(!g.marks.includes(name)){g.marks.push(name);check();render()}}
 function hide(){const c=current();if(c){G().hidden=c.key;api.save?.();render()}}
 function setOff(off){G().off=!!off;G().hidden='';api.save?.();render()}
 function go(){const c=current();if(c&&c.target)api.go?.(c.target);}
 function render(){
  if(!el)el=document.getElementById('guide');if(!el)return;
  const c=current(),g=G(),show=!!c&&g.hidden!==c.key&&api.canShow?.()!==false;
  el.classList.toggle('hidden',!show);document.body.classList.toggle('guide-on',show);
  if(!show)return;
  const html='<span class="guide-icon">'+c.icon+'</span><span class="guide-text"><small>'+esc(c.eyebrow)+'</small><b>'+esc(c.title)+'</b><em>'+esc(c.note||'')+'</em></span>'+
   (c.target?'<span class="guide-go" data-guide="go">Go ›</span>':'')+'<span class="guide-x" data-guide="hide" role="button" aria-label="Hide this tip">×</span>';
  if(html!==lastHtml){el.innerHTML=html;lastHtml=html;if(c.key!==lastKey){lastKey=c.key;el.classList.remove('guide-pop');void el.offsetWidth;el.classList.add('guide-pop')}}
 }
 function bind(){
  el=document.getElementById('guide');if(!el||el.dataset.bound)return;el.dataset.bound='1';
  el.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('[data-guide="hide"]'))return hide();go()});
  el.addEventListener('pointerdown',e=>e.stopPropagation());el.addEventListener('pointerup',e=>e.stopPropagation());
 }
 function target(){const c=current(),g=G();if(!c||!c.target||g.hidden===c.key)return null;return api.where?.(c.target)||null}
 function steps(){const g=G();return STEPS.map((st,i)=>({id:st.id,icon:st.icon,text:st.title,note:st.note,done:g.done.includes(st.id),index:i}))}
 return {check,render,bind,current,target,go,hide,mark,setOff,steps,clean,STEPS};
}
function esc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
// a little bouncing pixel arrow, drawn in world units on the pixel canvas (3 units = 1 art pixel)
const ARROW=['..###..','..###..','..###..','#######','.#####.','..###..','...#...'];
function drawArrow(g,x,y,t){
 const bob=Math.round(Math.sin(t*5)*1.5)*6,u=6,w=ARROW[0].length,ox=Math.round(x/u)*u-Math.floor(w/2)*u,oy=Math.round(y/u)*u-ARROW.length*u+bob;
 g.save();g.fillStyle='#3b2b3a';
 for(let r=0;r<ARROW.length;r++)for(let c=0;c<w;c++)if(ARROW[r][c]==='#')g.fillRect(ox+(c-1)*u,oy+(r-1)*u,u*3,u*3);
 for(let r=0;r<ARROW.length;r++)for(let c=0;c<w;c++)if(ARROW[r][c]==='#'){g.fillStyle=r<3&&c===2?'#fff4b8':'#ffcf4a';g.fillRect(ox+c*u,oy+r*u,u,u)}
 g.restore();
}
root.HearthGuide={setup,clean,drawArrow,STEPS,LOW};
})(typeof window!=='undefined'?window:globalThis);
