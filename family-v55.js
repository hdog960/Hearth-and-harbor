/* Hearth & Harbor v5.5 — Family: children who grow up, and generations who carry on.
 *
 * Life stages (in-game days; a year is 28 days)
 *   baby 7 · child 56 · teen 28 → young adult 84 → adult 168 → elder 112 → a gentle farewell
 *   Poppy starts as a young adult, so she is an adult from Year 4, an elder from Year 10, and says goodbye
 *   around Year 14 — but only once someone in the family is grown up to carry on. Until then she stays.
 * A family grows
 *   · With a partner (the romance talks), "👶 Talk about a family" appears. A season later the baby arrives:
 *     you choose boy or girl (or a surprise) and the name.
 *   · Without a partner, from the village's first autumn, Jun at the Town Hall can help you welcome a little
 *     one who needs a home. Up to four children in a generation.
 * Growing up
 *   · Each day you can look after each child (feed and cuddle a baby; read, draw, play or bake with a child;
 *     talk, practise or explore with a teen). That builds your bond and their nature (curious, creative,
 *     kind, brave), which decides who they grow up to be.
 *   · Children live at home and play in the cottage garden; they turn up in the cottage and around the door.
 * Generations
 *   · Once a child is a young adult you can switch between them and the parent any time (Family → Our family).
 *     Each keeps their own name, look and sweetheart; the village, the home and the purse are the family's.
 *   · When an elder's time comes there's a quiet farewell, and a stone in the Memorial Garden by Mirror Lake
 *     where you can still visit and leave flowers. Their name stays in the fairy garden's Heirloom Tree.
 * Saved as state.family. */
(function(root){
'use strict';
const BABY=7,CHILD=56,TEEN=28,YA=84,ADULT=168,ELDER=112,GROWN=BABY+CHILD+TEEN;
const TRAITS={curious:'Curious',creative:'Creative',kind:'Kind',brave:'Brave'};
const CARE={
 baby:[['feed','🍼','Feed','kind'],['cuddle','🤗','Cuddle','kind'],['lullaby','🎵','Sing a lullaby','creative']],
 child:[['story','📚','Read a story','curious'],['draw','🎨','Draw together','creative'],['play','⚽','Play outside','brave'],['bake','🍪','Bake cookies','kind']],
 teen:[['talk','💬','Talk about life','kind'],['music','🎸','Music practice','creative'],['explore','🧭','Explore the Wilds','brave'],['study','📖','Help with studies','curious']]};
const DREAMS={curious:'dreams of reading every book in the library and then writing one',creative:'wants to fill the village with colour: paint, music, anything',kind:'is the one the whole village calls when someone needs help',brave:'can’t wait to see what lies beyond the woods'};
const SKIN=['#f5dbb3','#eeb892','#c88d63','#8e5943','#5f4033'],HAIR=['#453536','#895b47','#d3a76b','#393546','#b67360','#dba66a'],OUTFIT=['#f18bb0','#8cb2e5','#e8bc65','#83c5ad','#a29be2','#f2a577'];
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b,d=a)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):d;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const txt=(v,max)=>String(v??'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,max);
const col=(v,list)=>/^#[0-9a-f]{6}$/i.test(String(v))?String(v):list[0];
const KINDS=['dress','overalls','sweater','apron'];
const hexOf=v=>typeof v==='number'?'#'+((v>>>0)&0xffffff).toString(16).padStart(6,'0'):v,numOf=h=>{const n=parseInt(String(h).slice(1),16);return Number.isFinite(n)?n:0};// the save keeps the player's colours as numbers
function cleanLook(l){const o=obj(l)?l:{};return {skin:col(o.skin,SKIN),hair:col(o.hair,HAIR),outfit:col(o.outfit,OUTFIT),hairStyle:num(o.hairStyle,0,4,1),kind:KINDS.includes(o.kind)?o.kind:'dress'}}
function cleanMember(m){if(!obj(m)||!/^[a-z0-9-]{2,20}$/.test(String(m.id))||!txt(m.name,18))return null;
 const t=obj(m.traits)?m.traits:{};
 return {id:String(m.id),name:txt(m.name,18),sex:['girl','boy'].includes(m.sex)?m.sex:'',born:num(m.born,-999,99999,1),gen:num(m.gen,1,20,1),parents:(Array.isArray(m.parents)?m.parents:[]).map(x=>txt(x,20)).filter(Boolean).slice(0,2),
  look:cleanLook(m.look),bond:num(m.bond,0,100),traits:Object.fromEntries(Object.keys(TRAITS).map(k=>[k,num(t[k],0,999)])),care:obj(m.care)&&Array.isArray(m.care.did)?{day:num(m.care.day,0,99999),did:m.care.did.filter(x=>typeof x==='string').slice(0,8)}:{day:0,did:[]},
  seen:num(m.seen,0,9),romance:obj(m.romance)?m.romance:null,departed:num(m.departed,0,99999),flowers:num(m.flowers,0,99999),adopted:m.adopted===true}}
function clean(raw){const r=obj(raw)?raw:{},members=(Array.isArray(r.members)?r.members:[]).map(cleanMember).filter(Boolean).slice(0,40);
 const ids=new Set();const uniq=members.filter(m=>!ids.has(m.id)&&ids.add(m.id));
 const exp=obj(r.expecting)?{start:num(r.expecting.start,0,99999),due:num(r.expecting.due,0,99999),with:txt(r.expecting.with,20),adopt:r.expecting.adopt===true}:null;
 return {members:uniq,current:uniq.some(m=>m.id===r.current&&!m.departed)?r.current:'',expecting:exp,next:num(r.next,1,9999,1),told:num(r.told,0,99999),visit:num(r.visit,0,99999)}}
function setup(api){
 const day=()=>api.getState().day,year=d=>Math.floor((Math.max(1,d)-1)/28)+1;
 const F=()=>{const s=api.getState();if(!s.family||!Array.isArray(s.family.members))s.family=clean(s.family);const f=s.family;
  if(!f.members.length){f.members.push({id:'poppy',name:s.name||'Poppy',sex:'girl',born:1-GROWN,gen:1,parents:[],look:cleanLook({skin:hexOf(s.skin),hair:hexOf(s.hair),outfit:hexOf(s.outfit),hairStyle:s.hairStyle,kind:s.kind}),bond:0,traits:{curious:0,creative:0,kind:0,brave:0},care:{day:0,did:[]},seen:3,romance:null,departed:0,flowers:0})}
  if(!f.current)f.current=(f.members.find(m=>!m.departed&&stageOf(m)>=3)||f.members[0]).id;return f};
 const member=id=>F().members.find(m=>m.id===id);
 const living=()=>F().members.filter(m=>!m.departed);
 const me=()=>member(F().current);
 // 0 baby 1 child 2 teen 3 young adult 4 adult 5 elder 6 (past their time)
 function stageOf(m,d=day()){const a=d-m.born;if(a<BABY)return 0;if(a<BABY+CHILD)return 1;if(a<GROWN)return 2;const g=a-GROWN;if(g<YA)return 3;if(g<YA+ADULT)return 4;if(g<YA+ADULT+ELDER)return 5;return 6}
 const STAGES=['Baby','Child','Teen','Young adult','Adult','Elder','Elder'];
 const children=()=>living().filter(m=>stageOf(m)<3);
 const kids=m=>F().members.filter(c=>c.parents.includes(m.id));
 const partnerOf=()=>{const r=api.getState().romance||{};return Object.keys(r).find(id=>r[id]?.stage==='partner')||''};
 // ---------------------------------------------------------------- a family grows
 function canGrow(){const f=F(),cur=me();return !f.expecting&&!children().some(c=>stageOf(c)===0)&&kids(cur).length<4&&stageOf(cur)>=3&&stageOf(cur)<5}
 function talkOption(npcId){if(!canGrow())return null;const p=partnerOf();if(npcId===p)return ['fam-talk','👶 Talk about a family'];
  if(npcId==='jun'&&!p&&day()>=15)return ['fam-adopt','🏡 Ask about welcoming a child'];return null}
 // someone who is already family (a parent, or another family member's sweetheart) isn't a sweetheart for you
 function taken(npcId){const f=F(),cur=me();if(cur.parents.includes(npcId))return true;return f.members.some(m=>m.id!==f.current&&m.romance&&m.romance[npcId]?.stage==='partner')}
 function talkFamily(){const p=partnerOf();if(!p||!canGrow())return;const n=api.npc(p)?.name||p;
  api.showModal('fam-talk',`<div class="hh-panel"><header><span class="hh-ico">👶</span><div><h2>A little one?</h2><p>A quiet moment with ${esc(n)}</p></div></header>
   <p class="hh-body">${esc(n)} takes your hands. “I’ve been thinking about our little home, and how there’s room in it for one more. Do you think… we’re ready for a baby?”</p>
   <div class="hh-seg"><button class="on" data-act="fam-yes">💗 Yes, let’s!</button><button data-act="ch-close">Not just yet</button></div></div>`)}
 function expect(adopt){const f=F();if(!canGrow())return;f.expecting={start:day(),due:day()+7,with:adopt?'':partnerOf(),adopt:!!adopt};api.save();api.closeModal();
  api.notify(adopt?'🏡 Jun smiles. “Then it’s settled. In a week, a little one will come home with you.”':'💗 A little one is on the way! They’ll arrive in about a week.')}
 function adoptOffer(){const f=F();if(!canGrow()||partnerOf())return api.notify('🏡 Your family is just right for now.');
  api.showModal('fam-adopt',`<div class="hh-panel"><header><span class="hh-ico">🏡</span><div><h2>A little one who needs a home</h2><p>Jun, at the Town Hall</p></div></header>
   <p class="hh-body">Jun lowers her voice. “There’s a baby who needs a family. I can’t think of a kinder home than yours. Would you like to welcome them?”</p>
   <div class="hh-seg"><button class="on" data-act="fam-adopt-yes">🏡 Welcome them home</button><button data-act="ch-close">Not just yet</button></div></div>`)}
 function arrivalCheck(){const f=F();if(!f.expecting||day()<f.expecting.due)return;
  const e=f.expecting,with_=e.with?api.npc(e.with)?.name||e.with:'';
  api.showModal('fam-born',`<div class="hh-panel hh-born"><header><span class="hh-ico">🍼</span><div><h2>${e.adopt?'Welcome home!':'A new arrival!'}</h2><p>${esc(year(day())===1?'Year 1':'Year '+year(day()))} · ${['Spring','Summer','Autumn','Winter'][api.getState().season%4]}</p></div></header>
   <p class="hh-body">${e.adopt?'A tiny bundle in a soft yellow blanket, blinking up at you.':`${esc(me().name)}${with_?' and '+esc(with_):''} hold their baby for the very first time.`}</p>
   <p class="hh-section">Baby</p><div class="hh-seg"><button data-act="fam-sex" data-id="girl" class="${pendingSex==='girl'?'on':''}">👧 Girl</button><button data-act="fam-sex" data-id="boy" class="${pendingSex==='boy'?'on':''}">👦 Boy</button><button data-act="fam-sex" data-id="?" class="${pendingSex==='?'?'on':''}">🎁 Surprise</button></div>
   <div class="hh-field"><label for="hhBabyName">Their name</label><input id="hhBabyName" maxlength="18" placeholder="A name you love"></div>
   <button class="hh-primary" data-act="fam-name">💗 Welcome them</button></div>`)}
 let pendingSex='?';
 function born(){const f=F(),e=f.expecting;if(!e||day()<e.due)return;const el=root.document?.getElementById('hhBabyName'),name=txt(el?.value,18);if(!name)return api.notify('💗 Choose a name for your baby first.');
  const sex=pendingSex==='?'?(Math.random()<.5?'girl':'boy'):pendingSex,cur=me(),other=e.with?api.npc(e.with):null,pick=(a,b)=>Math.random()<.5?a:b;
  const look=cleanLook({skin:other?.skin&&Math.random()<.5?other.skin:cur.look.skin,hair:pick(cur.look.hair,other?.hair||HAIR[Math.floor(Math.random()*HAIR.length)]),outfit:OUTFIT[Math.floor(Math.random()*OUTFIT.length)],hairStyle:sex==='girl'?pick(3,4):pick(0,2),kind:sex==='girl'?'dress':'overalls'});
  const m={id:'kid'+(f.next++),name,sex,born:day(),gen:cur.gen+1,parents:[cur.id,e.with].filter(Boolean),look,bond:10,traits:{curious:0,creative:0,kind:0,brave:0},care:{day:0,did:[]},seen:0,romance:null,departed:0,flowers:0,adopted:!!e.adopt};
  f.members.push(m);f.expecting=null;pendingSex='?';api.save();api.closeModal();api.memory?.(`${name} was born`);api.notify(`🍼 Welcome to the world, ${name}! You’ll find them at home in the cottage.`)}
 // ---------------------------------------------------------------- growing up
 function care(id,act){const m=member(id),s=stageOf(m);const list=CARE[['baby','child','teen'][s]];if(!list)return;const c=list.find(x=>x[0]===act);if(!c)return;
  if(m.care.day!==day()){m.care={day:day(),did:[]}}if(m.care.did.includes(act))return api.notify(`${c[1]} You’ve already done that with ${m.name} today.`);
  m.care.did.push(act);m.bond=Math.min(100,m.bond+4);m.traits[c[3]]++;api.changeNeed('fun',5);api.changeNeed('social',4);api.save();
  const lines={feed:`${m.name} drinks the whole bottle and falls asleep on your shoulder.`,cuddle:`${m.name} grabs your finger and won’t let go.`,lullaby:`${m.name}’s eyes get heavier with every verse.`,story:`${m.name} wants the dragon part read three more times.`,
   draw:`${m.name} draws you as a very tall flower. It’s perfect.`,play:`${m.name} runs circles around you until you both fall in the grass.`,bake:`${m.name} eats more dough than goes in the oven.`,talk:`${m.name} tells you things they haven’t told anyone else.`,
   music:`${m.name} plays the new song all the way through. You clap the loudest.`,explore:`You and ${m.name} find a heron’s nest by the brook.`,study:`${m.name} finally gets it, and grins.`};
  api.notify(`${c[1]} ${lines[act]}`);panel(id)}
 const topTrait=m=>Object.entries(m.traits).sort((a,b)=>b[1]-a[1])[0];
 function stageNews(){for(const m of living()){const s=stageOf(m);if(s>m.seen){const old=m.seen;m.seen=s;api.save();
   if(old===0&&s>=1)api.notify(`🧸 ${m.name} took their first wobbly steps today!`);
   if(s===2)api.notify(`🎒 ${m.name} is a teenager now, taller every week.`);
   if(s===3){const t=topTrait(m);api.showModal('fam-grown',`<div class="hh-panel"><header><span class="hh-ico">🎓</span><div><h2>${esc(m.name)} is all grown up</h2><p>Young adult · Year ${year(day())}</p></div></header>
     <p class="hh-body">${esc(m.name)} ${t&&t[1]?DREAMS[t[0]]:'is ready to find their own way'}.</p><p class="hh-note">You can now play as ${esc(m.name)} any time: Family → Our family.</p><button class="hh-primary" data-act="ch-close">💗 So proud</button></div>`)}
   if(s===5&&m.id===F().current)api.getState().hair=0xd9d6dc;
   if(s===5&&m.id===F().current)api.notify(`🍂 ${m.name}’s hair has turned silver. The elder years, slow and golden.`)}}}
 // ---------------------------------------------------------------- generations: switching, and farewells
 function lookOf(m){const s=stageOf(m),l={...m.look};if(s===5||s===6)l.hair='#d9d6dc';return l}
 function switchTo(id){const f=F(),t=member(id),s=api.getState();if(!t||t.departed||stageOf(t)<3||t.id===f.current)return;const cur=me();
  cur.look=cleanLook({skin:hexOf(s.skin),hair:stageOf(cur)>=5?cur.look.hair:hexOf(s.hair),outfit:hexOf(s.outfit),hairStyle:s.hairStyle,kind:s.kind});cur.name=s.name||cur.name;cur.romance=s.romance||{};
  f.current=t.id;s.name=t.name;s.skin=numOf(t.look.skin);s.hair=numOf(lookOf(t).hair);s.outfit=numOf(t.look.outfit);s.hairStyle=t.look.hairStyle;s.kind=t.look.kind;s.romance=t.romance||{};
  api.save();api.closeModal();api.updateUI();api.notify(`🔁 You’re now playing as ${t.name}.`)}
 function heir(){return living().filter(m=>stageOf(m)>=3&&stageOf(m)<6&&m.id!==F().current).sort((a,b)=>a.born-b.born)[0]}
 function farewellCheck(){const f=F();for(const m of living()){if(stageOf(m)<6)continue;const others=living().filter(o=>o.id!==m.id&&stageOf(o)>=3);if(!others.length)continue;
   const nextUp=m.id===f.current?others.sort((a,b)=>a.born-b.born)[0]:null;if(nextUp)switchTo(nextUp.id);
   m.departed=day();api.save();api.memory?.(`We said goodbye to ${m.name}`);
   api.showModal('fam-farewell',`<div class="hh-panel hh-farewell"><header><span class="hh-ico">🕊️</span><div><h2>Goodbye, ${esc(m.name)}</h2><p>Year ${year(m.born+GROWN)} – Year ${year(day())}</p></div></header>
    <p class="hh-body">${esc(m.name)} slipped away peacefully in the night, in the cottage they loved, with the window open to the garden.</p>
    <p class="hh-body">${esc(lifeLine(m))}</p>
    <p class="hh-note">A stone with ${esc(m.name)}’s name now stands in the Memorial Garden by Mirror Lake. You can visit any time.</p>
    <button class="hh-primary" data-act="ch-close">💐 Remember</button></div>`);return}
  for(const m of living())if(stageOf(m)===5&&m.born+GROWN+YA+ADULT+ELDER-day()===10&&f.told!==day()){f.told=day();api.notify(`🍂 ${m.name} has been resting more these days, and smiling at old photographs.`)}}
 function lifeLine(m){const k=kids(m).map(c=>c.name),founded=api.founded?.(m.name)||[];const parts=[];
  if(k.length)parts.push(`They raised ${k.length===1?k[0]:k.slice(0,-1).join(', ')+' and '+k.at(-1)}`);if(founded.length)parts.push(`founded ${founded.join(', ')}`);
  return parts.length?parts.join(', and ')+'.':'They made Maplewood a little warmer every single day.'}
 // ---------------------------------------------------------------- panels
 function board(){const f=F(),d=day(),cur=me();
  const row=m=>{const s=stageOf(m),dep=!!m.departed;return `<div class="hh-row${dep?' dim':''}"><span class="hh-emo">${dep?'🕊️':['👶','🧒','🧑','🧑','🧑','🧓','🧓'][s]}</span><div><b>${esc(m.name)}${m.id===f.current?' · you':''}</b><small>${dep?'Remembered':STAGES[s]}${m.gen>1?' · generation '+m.gen:''}${s<3&&!dep?' · bond '+m.bond:''}</small></div>
   ${dep?'':m.id!==f.current&&s>=3&&s<6?`<button data-act="fam-switch" data-id="${m.id}">Play as</button>`:s<3?`<button data-act="fam-panel" data-id="${m.id}">Visit</button>`:''}</div>`};
  const p=partnerOf(),exp=f.expecting;
  api.showModal('fam-board',`<div class="hh-panel"><header><span class="hh-ico">🌳</span><div><h2>Our family</h2><p>Year ${year(d)} · ${esc(cur.name)} is ${STAGES[stageOf(cur)].toLowerCase()}</p></div></header>
   ${exp?`<p class="hh-note">🍼 A little one arrives in ${Math.max(0,exp.due-d)} day${exp.due-d===1?'':'s'}.</p>`:''}
   <div class="hh-list">${f.members.map(row).join('')}</div>
   ${!exp&&canGrow()?(p?`<p class="hh-note">💗 When you and ${esc(api.npc(p)?.name||p)} are ready, talk about a family.</p>`:'<p class="hh-note">🏡 Jun at the Town Hall knows of little ones who need a home. Ask her when you’re ready.</p>'):''}</div>`)}
 function panel(id){const m=member(id);if(!m||m.departed)return;const s=stageOf(m);if(s>=3)return board();
  const list=CARE[['baby','child','teen'][s]],did=m.care.day===day()?m.care.did:[];const t=topTrait(m);
  api.showModal('fam-kid',`<div class="hh-panel"><header><span class="hh-ico">${['👶','🧒','🧑'][s]}</span><div><h2>${esc(m.name)}</h2><p>${STAGES[s]} · ${m.sex==='boy'?'your son':'your daughter'}${m.adopted?' (adopted)':''}</p></div></header>
   <div class="hh-progress"><i style="width:${m.bond}%"></i><span>Bond ${m.bond}</span></div>
   <div class="hh-list">${list.map(([k,e,n])=>`<div class="hh-row${did.includes(k)?' dim':''}"><span class="hh-emo">${e}</span><div><b>${n}</b></div>${did.includes(k)?'<span class="hh-tag">✓ Today</span>':`<button data-act="fam-care" data-id="${m.id}:${k}">Go</button>`}</div>`).join('')}</div>
   <p class="hh-note">${t&&t[1]?`🌱 ${esc(m.name)} is growing up ${TRAITS[t[0]].toLowerCase()}.`:'🌱 Every little thing you do together shapes who they’ll be.'} Grown up in ${GROWN-(day()-m.born)} days.</p></div>`)}
 // ---------------------------------------------------------------- where the children are
 const HOME_SPOTS=[[600,520],[740,470],[480,690],[820,640]];
 function homePoses(tick){return children().map((m,i)=>{const [x,y]=HOME_SPOTS[i%4],s=stageOf(m);const w=s===0?0:Math.sin(tick*.4+i)*30;return {m,x:x+w,y,s}})}
 function drawCrib(g,x,y,tick,m){const P=root.HearthPixel?.P;if(!P)return;const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a*3,y+b*3,w*3,h*3)};
  R(P.out,-14,-14,28,14);R(P.w2,-13,-13,26,12);R(P.w3,-13,-13,26,2);for(let k=0;k<6;k++)R(P.w1,-11+k*4,-12,1,9);R(P.out,-15,-1,3,4);R(P.out,12,-1,3,4);
  R(P.out,-8,-19,16,7);R(m.look.outfit,-7,-18,14,5);R(P.out,4,-21,7,7);R(m.look.skin,5,-20,5,5);R(m.look.hair,5,-21,5,2);if(Math.sin(tick*.8)>.6){g.fillStyle='#3b2b3a';g.font='12px sans-serif';g.fillText('z',x+30,y-60-Math.sin(tick)*4)}}
 function drawKid(g,m,x,y,tick,moving){const s=stageOf(m),l=lookOf(m);if(s===0)return drawCrib(g,x,y,tick,m);
  const def=s===1?{id:'fam-'+m.id,name:m.name,child:true,kind:m.sex==='girl'?'dress':'overalls',skin:l.skin,hair:l.hair,outfit:l.outfit}:{id:'fam-'+m.id,name:m.name,kind:l.kind,style:l.hairStyle,skin:l.skin,hair:l.hair,outfit:l.outfit};
  root.HearthPixel?.drawCharacter(g,def,x,y,'front',moving,'happy',tick)}
 function drawHome(g,tick){for(const p of homePoses(tick))drawKid(g,p.m,p.x,p.y,tick,p.s>0&&Math.cos(tick*.4)>.3)}
 function homeHit(x,y){for(const p of homePoses(api.tick?.()||0)){if(Math.abs(x-p.x)<46&&y>p.y-(p.s===0?70:110)&&y<p.y+16)return p.m.id}return ''}
 // in the village: children and the grown family who aren't you play near the cottage door by day
 function townPoses(tick,door){const m=api.getState().minute%1440;if(m<480||m>1140||!door)return [];
  return living().filter(x=>x.id!==F().current&&stageOf(x)>=1&&stageOf(x)<6).slice(0,4).map((x,i)=>{const a=tick*.15+i*1.7;return {m:x,x:door.x-110+i*70+Math.sin(a)*24,y:door.y+70+Math.cos(a*1.3)*16}})}
 function townHit(x,y,tick,door){for(const p of townPoses(tick,door))if(Math.abs(x-p.x)<36&&y>p.y-110&&y<p.y+14)return p.m.id;return ''}
 function tapMember(id){const m=member(id);if(!m)return;if(stageOf(m)<3)return panel(id);api.showModal('fam-chat',`<div class="hh-panel"><header><span class="hh-ico">🧑</span><div><h2>${esc(m.name)}</h2><p>${STAGES[stageOf(m)]} · family</p></div></header>
  <p class="hh-body">${esc(m.name)} ${['waves you over and tells you all about their day.','hugs you and asks if you’ve eaten.','is humming the song you used to sing to them.'][day()%3]}</p>
  <div class="hh-seg"><button class="on" data-act="fam-switch" data-id="${m.id}">🔁 Play as ${esc(m.name)}</button><button data-act="ch-close">See you later</button></div></div>`)}
 // ---------------------------------------------------------------- the Memorial Garden
 const departed=()=>F().members.filter(m=>m.departed);
 function memorial(){const list=departed();
  api.showModal('fam-memorial',`<div class="hh-panel"><header><span class="hh-ico">🕊️</span><div><h2>The Memorial Garden</h2><p>By Mirror Lake</p></div></header>
   ${list.length?`<div class="hh-list">${list.map(m=>`<div class="hh-row"><span class="hh-emo">🪨</span><div><b>${esc(m.name)}</b><small>Year ${year(m.born+GROWN)} – Year ${year(m.departed)} · ${esc(lifeLine(m))}</small></div>${m.flowers===day()?'<span class="hh-tag">💐 Today</span>':`<button data-act="fam-flowers" data-id="${m.id}">💐 Flowers</button>`}</div>`).join('')}</div>`
    :'<p class="hh-body">A quiet garden of stones and wildflowers looking out over the water. The village has always come here to remember.</p>'}</div>`)}
 function flowers(id){const m=member(id);if(!m||!m.departed||m.flowers===day())return;m.flowers=day();api.changeNeed('social',6);api.save();api.notify(`💐 You leave flowers for ${m.name} and sit a while. The lake is very still.`);memorial()}
 function drawMemorial(g,x,y,tick){const P=root.HearthPixel?.P;if(!P)return;const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a*3,y+b*3,w*3,h*3)};
  for(let k=0;k<9;k++){const a=Math.PI+k/8*Math.PI,hx=Math.round(Math.cos(a)*28),hy=Math.round(Math.sin(a)*10)-6;R(P.out,hx-4,hy-6,9,7);R(P.l2,hx-3,hy-5,7,5);R(P.l3,hx-3,hy-5,7,1)}
  R(P.out,-10,-3,21,5);R(P.w2,-9,-2,19,2);R(P.w1,-8,0,2,3);R(P.w1,7,0,2,3);
  const list=departed().slice(0,5);list.forEach((m,i)=>{const sx=-5-(list.length-1)*6+i*12;R(P.out,sx,-19,11,15);R(P.s3,sx+1,-18,9,13);R(P.Z||'#e3e1e8',sx+1,-18,9,2);R(P.s2,sx+3,-13,5,1);R(P.s2,sx+3,-11,5,1);R(['#ee9fb4','#fff3a8','#d3bdf5'][i%3],sx+1,-5,3,3);R('#ffffff',sx+6,-5,2,2)});
  if(!list.length){R(P.out,-5,-19,11,15);R(P.s3,-4,-18,9,13)}for(let k=0;k<5;k++)R(['#ee9fb4','#f4d05c','#ffffff','#c3aef0','#ee9fb4'][k],-22+k*11,3,2,2)}
 function tick(){arrivalCheck();stageNews();farewellCheck()}
 function handle(action,id,npc){
  if(action==='fam-talk')return talkFamily();if(action==='fam-yes')return expect(false);if(action==='fam-adopt')return adoptOffer();if(action==='fam-adopt-yes')return expect(true);
  if(action==='fam-sex'){pendingSex=['girl','boy','?'].includes(id)?id:'?';const el=root.document?.getElementById('hhBabyName'),v=el?.value;arrivalCheck();const e2=root.document?.getElementById('hhBabyName');if(e2&&v)e2.value=v;return}
  if(action==='fam-name')return born();if(action==='fam-board')return board();if(action==='fam-panel')return panel(id);if(action==='fam-switch')return switchTo(id);
  if(action==='fam-care'){const [mid,act]=String(id).split(':');return care(mid,act)}if(action==='fam-tap')return tapMember(id);if(action==='fam-memorial')return memorial();if(action==='fam-flowers')return flowers(id)}
 return {state:F,tick,handle,talkOption,taken,board,panel,member,me,living,stageOf,STAGES,lookOf,drawHome,homeHit,townPoses,townHit,drawKid,tapMember,memorial,departed,drawMemorial,switchTo,canGrow,partnerOf,children,
  CONST:{BABY,CHILD,TEEN,YA,ADULT,ELDER,GROWN}}
}
root.HearthFamily={setup,clean,CARE,TRAITS};
})(typeof window!=='undefined'?window:globalThis);
