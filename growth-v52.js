/* Hearth & Harbor v5.2 — Maplewood Grows: the village itself gets bigger over the years.
 *
 * The map is larger than the village. Beyond the river and beyond Orchard Row the woods stand thick, and you
 * can't go in. Once enough new places have been founded (see the Village Charter), a neighbour suggests
 * where Maplewood could grow, and a sign goes up at the edge of the woods:
 *   1. chip in for the woodcutters (one payment)
 *   2. they work for a few days (lend a hand once a day to save one), with log piles and stumps appearing
 *   3. the district opens: the trees are gone, new lanes are laid, a footbridge if it needs one, and new lots
 * Districts open in order: Across the Willowrun (after 2 places), then Orchard Hills (after 5).
 * Saved as state.growth = {open:[ids], project:{id,paid,due}|null, lent}. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
function clean(raw,ids){const r=obj(raw)?raw:{},open=[];
 for(const id of ids){if(Array.isArray(r.open)&&r.open.includes(id))open.push(id);else break}// districts open in order
 let project=null;const p=obj(r.project)?r.project:null,next=ids[open.length];
 if(p&&p.id===next)project={id:next,paid:p.paid===true,due:num(p.due,0,99999)};
 return {open,project,lent:num(r.lent,0,99999)}}
function setup(api){
 const HT=root.HearthTown,D=HT.DISTRICTS,ids=D.map(d=>d.id);
 const S=()=>{const s=api.getState();if(!s.growth||!Array.isArray(s.growth.open))s.growth=clean(s.growth,ids);return s.growth};
 const day=()=>api.getState().day,dist=id=>D.find(d=>d.id===id),nameOf=id=>api.npc(id)?.name||id;
 const next=()=>D.find(d=>!S().open.includes(d.id));
 // open every district this save has already grown into (call before the village is built)
 function apply(){let changed=false;for(const id of S().open)changed=HT.openDistrict(id)||changed;return changed}
 function tick(){const g=S(),d=day(),n=next();if(!n)return;
  if(g.project?.paid&&d>=g.project.due){finish();return}
  if(!g.project&&api.founded()>=n.after){g.project={id:n.id,paid:false,due:0};api.save();api.refresh();
   api.notify(`🌳 ${nameOf(n.host)} has been talking about where Maplewood could grow. Look for the new sign at the edge of the woods.`)}}
 function finish(){const g=S(),d=dist(g.project?.id);if(!d)return;g.open.push(d.id);g.project=null;HT.openDistrict(d.id);api.save();api.grow();
  api.notify(`${d.icon} Maplewood has grown! ${d.done}`)}
 function talkOption(npcId){const g=S(),d=g.project&&dist(g.project.id);if(!d||g.project.paid||npcId!==d.host)return null;return ['gr-site',`${d.icon} Where could Maplewood grow?`]}
 function site(){const g=S(),d=g.project&&dist(g.project.id);if(!d)return;const coins=Math.floor(api.getState().coins),left=Math.max(0,g.project.due-day());
  api.showModal('gr-site',`<div class="hh-panel"><header><span class="hh-ico">${d.icon}</span><div><h2>${esc(d.name)}</h2><p>${g.project.paid?'The woodcutters are at work':'Where Maplewood could grow next'}</p></div></header>
   ${g.project.paid?`<p class="hh-body">Axes ring out across ${esc(d.short)}. Logs are stacking up, and the builders are already marking out the lanes.</p>
     <p class="hh-note">🪓 ${left?`${left} more day${left>1?'s':''} of clearing`:'Nearly done. It opens tomorrow morning.'}</p>
     ${S().lent===day()?'<p class="hh-note">💪 You’ve helped today. Come back tomorrow.</p>':'<div class="hh-actions"><button class="hh-primary" data-act="gr-help">💪 Lend a hand (saves a day)</button></div>'}`
   :`<p class="hh-body">${esc(d.pitch)}</p><p class="hh-note">✨ ${d.lots.length} new lots for the places Maplewood hasn’t dreamt of yet.</p>
     <p class="hh-note">The woodcutters need 🪙 ${d.cost} and about ${d.days} days. You have 🪙 ${coins}.</p>
     <div class="hh-actions"><button class="hh-primary" data-act="gr-pay" ${coins<d.cost?'disabled':''}>🪓 Hire the woodcutters · 🪙 ${d.cost}</button></div>`}
   <button class="hh-link" data-act="ch-board">📜 The Village Charter</button></div>`)}
 function pay(){const g=S(),d=g.project&&dist(g.project.id);if(!d||g.project.paid)return;if(api.getState().coins<d.cost)return api.notify('Not quite enough coins for the woodcutters yet.');
  api.coins(-d.cost);g.project.paid=true;g.project.due=day()+d.days;api.save();api.updateUI();api.refresh();api.notify(`🪓 The woodcutters set to work on ${d.short}.`);site()}
 function help(){const g=S();if(!g.project?.paid||g.lent===day())return;g.lent=day();g.project.due=Math.max(day(),g.project.due-1);api.changeNeed('energy',-14);api.changeNeed('fun',4);api.save();
  api.notify('💪 You haul brush and stack logs all afternoon. The woodcutters are a day ahead!');if(g.project.due<=day()){api.closeModal();return finish()}site()}
 // a line for the Village Charter board
 function boardHtml(){const g=S(),f=api.founded();
  return `<p class="hh-section">Growing the village</p><div class="hh-list">${D.map(d=>{const open=g.open.includes(d.id),now=g.project?.id===d.id;
   return `<div class="hh-row${open?'':now?'':' dim'}"><span class="hh-emo">${open?'✅':now?d.icon:'🌲'}</span><div><b>${open||now?esc(d.name):'Beyond the woods'}</b><small>${open?`Open · ${d.lots.length} lots`:now?(g.project.paid?'Woodcutters at work':'Look for the sign at the edge of the woods'):`When ${d.after} new places have been founded (${Math.min(f,d.after)}/${d.after})`}</small></div></div>`}).join('')}</div>`}
 // the sign (and, while clearing, log piles and stumps) at the edge of the district
 function objects(){const g=S(),d=g.project&&dist(g.project.id);if(!d)return [];return [{type:'growsign',x:d.sign.x,y:d.sign.y,action:'gr-site',id:d.id,paid:g.project.paid}]}
 function draw(g,o,tick){const P=root.HearthPixel?.P;if(!P)return;const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(o.x+x*3,o.y+y*3,w*3,h*3)};
  if(o.paid){for(const [lx,ly] of [[-34,-4],[18,2],[-12,8]]){for(let k=0;k<3;k++){R(P.out,lx-1,ly-k*3-3,12,4);R(P.w2,lx,ly-k*3-2,10,2);R(P.w3,lx+10,ly-k*3-2,1,2)}}
   for(const [sx,sy] of [[34,-12],[-48,-16],[44,6]]){R(P.out,sx-1,sy-3,6,4);R(P.w1,sx,sy-2,4,3);R(P.w3,sx,sy-3,4,1)}
   const sw=Math.sin(tick*6)>0;R(P.out,40,-22+(sw?0:2),1,8);R(P.s2,39,-24+(sw?0:2),3,2)}
  R(P.out,-1,-20,3,21);R(P.w1,0,-20,1,20);R(P.out,-12,-30,25,13);R(P.w3,-11,-29,23,11);R(P.w1,-11,-20,23,1);
  g.fillStyle=P.out;g.font='9px sans-serif';g.textAlign='center';g.fillText(o.paid?'CLEARING':'GROW HERE?',o.x+1,o.y-66);g.textAlign='left';
  if(!o.paid){const b=Math.round(Math.sin(tick*4)*2);R(P.gold,-2,-38+b,5,5);R(P.out,-2,-38+b,5,1)}}
 function handle(action){if(action==='gr-site')return site();if(action==='gr-pay')return pay();if(action==='gr-help')return help()}
 return {apply,tick,talkOption,site,handle,boardHtml,objects,draw,state:S,next,finish}
}
root.HearthGrowth={setup,clean};
})(typeof window!=='undefined'?window:globalThis);
