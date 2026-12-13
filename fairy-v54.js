/* Hearth & Harbor v5.4 — the Fairy Garden: a place of your own, passed down through the family.
 *
 * How you find it
 *   · From the very start, rainbow sparkles bounce about on the Whispering Brook in the Cloverbank Wilds.
 *     Tapping them only says "You see odd rainbow sparkles bouncing about on the water."
 *   · Once three neighbours are good friends (25 ♥ each), a cloaked stranger waits on the grove path just
 *     before the Whispering Brook sign. They say nothing ("…"), hand you a rainbow stone, and are never seen again.
 *   · With the stone, the sparkles open a portal in the water. Step through.
 * The garden
 *   · A glade ringed by soft mist. Lumi and Wisp, two little sprites, live in a toadstool house there.
 *   · Glimmer is the garden's own currency (fairy dust). The sprites bring a gift each day; dew motes appear
 *     to be gathered; they ask for little things and reward you when you place them.
 *   · Decorate freely: flowers, mushrooms, plants, trees, lights, water, little buildings, critters and paths.
 *     Place, move, remove, flip, paint paths. The more beautiful and varied the garden, the higher its Bloom,
 *     and every Bloom level unlocks new things to place and a gift (some reach the village: seeds and coins).
 *   · The mist can be pushed back three times, so the garden grows from a glade into a wide meadow.
 *   · The Heirloom Tree at the heart grows a little every year. Hang a lantern with your own words for a
 *     memory (one a season) and carve your name; each generation adds theirs.
 *   · A wishing pool takes one coin-toss a day; the wish comes true the next morning.
 * Saved as state.fairy. A "place" like the library: game.js routes walking, taps and drawing here. */
(function(root){
'use strict';
const A=3,WW=1800,WH=1500,CX=900,CY=700,RY=.78,CELL=30;
const RINGS=[330,480,640,820];
const EXPAND=[null,{level:3,cost:120,name:'the Mossy Hollow'},{level:5,cost:260,name:'the Lantern Dell'},{level:7,cost:480,name:'the Starlit Meadow'}];
const LEVELS=[0,25,70,140,240,380,560,800,1100,1500,2000,2600];
const FIX={portal:{x:900,y:935},house:{x:700,y:650},tree:{x:900,y:545},pool:{x:1105,y:660}};
const SPAWN={x:900,y:885};
const SPARKLE={x:3183,y:2560},SPARKLE_AT={x:3072,y:2568};
const STRANGER={x:742,y:826};
const NEED_HEARTS=25,NEED_FRIENDS=3,FRIENDS=['mabel','rosie','oliver','jun','bea','finn'];
const CATS=[['flowers','🌸','Flowers'],['mushrooms','🍄','Mushrooms'],['plants','🌿','Plants'],['trees','🌳','Trees'],['lights','✨','Lights'],['water','💧','Water'],['build','🏡','Little buildings'],['critters','🐇','Critters'],['paths','🪨','Paths']];
// id, name, category, glimmer cost, beauty, bloom level needed, how it's drawn, solid footprint [half-width, depth], light colour
const ITEMS=[
 ['glowbell','Glowbell','flowers',4,2,1,{s:'glowbell'},0,'#a9c6f7'],['moonlily','Moonlily','flowers',4,2,1,{s:'moonlily'}],['starpetal','Starpetal','flowers',5,2,1,{s:'starpetal'}],
 ['violets','Violet tuft','flowers',3,1,1,{s:'violets'}],['meadow','Meadow flowers','flowers',2,1,1,{p:'flower',k:1}],['rosebud','Rosebud','flowers',5,3,2,{s:'rosebud'}],
 ['sunburst','Sunburst daisy','flowers',6,3,2,{s:'sunburst'}],['foxglove','Foxglove','flowers',7,3,3,{s:'foxglove'}],['flowerbed','Flower bed','flowers',14,6,3,{p:'flowerbed',k:2},[36,10]],
 ['redcap','Red toadstool','mushrooms',5,2,1,{s:'redcap'}],['puffballs','Puffballs','mushrooms',4,2,2,{s:'puffballs'}],['glowcaps','Glowcaps','mushrooms',8,4,2,{s:'glowcaps'},0,'#9ff0f5'],
 ['clover','Clover patch','plants',2,1,1,{s:'clover'}],['fern','Fern','plants',4,2,1,{s:'fern'}],['lavender','Lavender','plants',6,3,2,{s:'lavender'}],
 ['hedge','Round hedge','plants',8,3,2,{p:'shrub',k:0},[26,10]],['berrybush','Berry bush','plants',9,4,3,{p:'shrub',k:1},[26,10]],
 ['oak','Little oak','trees',25,10,2,{p:'tree',k:0},[22,12]],['willow','Willow','trees',30,12,4,{p:'tree',k:1},[22,12]],['blossom','Blossom tree','trees',35,14,3,{p:'tree',k:2},[22,12]],
 ['wishlight','Wishlight tree','trees',80,30,8,{p:'tree',k:2,glow:1},[22,12],'#ffe9a0'],
 ['lantern','Lantern post','lights',12,5,1,{p:'lamp'},[10,8],'lamp'],['firefly','Firefly jar','lights',10,5,2,{s:'firefly'},0,'#fff3a8'],['glowstone','Glowstone','lights',9,4,3,{s:'glowstone'},0,'#9ff0f5'],
 ['crystals','Crystal cluster','lights',18,8,4,{s:'crystals'},[14,8],'#d3bdf5'],['lightarch','Lantern arch','lights',40,16,5,{p:'arch',glow:1},[40,10],'#ffe9a0'],
 ['birdbath','Birdbath','water',14,6,2,{s:'birdbath'},[14,8]],['lilypond','Lily pond','water',40,18,3,{d:'pond'},[70,36]],['fountain','Fairy fountain','water',60,26,6,{d:'fountain'},[46,26]],
 ['fence','Garden fence','build',8,2,1,{p:'fence'},[70,12]],['bench','Bench','build',15,5,1,{p:'bench'},[40,12]],['picnic','Picnic blanket','build',20,7,2,{p:'picnic'},[56,18]],
 ['stump','Fairy door stump','build',20,9,2,{s:'stump'},[18,10]],['birdhouse','Birdhouse','build',12,5,2,{s:'birdhouse'},[8,6]],['beehive','Beehive','build',16,6,3,{s:'beehive'},[14,8]],
 ['chime','Wind chime','build',10,4,3,{s:'chime',hang:1}],['swing','Garden swing','build',35,14,4,{d:'swing'},[44,12]],['fox','Fox statue','build',30,12,5,{s:'fox'},[16,8]],
 ['cottage','Toadstool cottage','build',70,30,5,{d:'cottage'},[48,20]],['gazebo','Gazebo','build',120,45,7,{d:'gazebo'},[70,24]],
 ['snail','Snail','critters',8,4,1,{s:'snail'}],['bunny','Bunny','critters',15,7,2,{s:'bunny',anim:'bunny2'}],['hedgehog','Hedgehog','critters',14,6,3,{s:'hedgehog'}],
 ['frog','Frog','critters',10,5,3,{s:'frog'}],['butterflies','Butterflies','critters',12,6,2,{d:'butterflies'}]
].map(([id,name,cat,cost,beauty,lvl,art,solid,light])=>({id,name,cat,cost,beauty,lvl,art,solid:solid||0,light:light||0}));
const TILES={moss:{name:'Mossy stones',cost:1,lvl:1,icon:'🪨'},step:{name:'Stepping stones',cost:1,lvl:1,icon:'⚪'},sand:{name:'Star sand',cost:1,lvl:2,icon:'✨'},petal:{name:'Petal carpet',cost:2,lvl:3,icon:'🌸'},grass:{name:'Grass (clear a path)',cost:0,lvl:1,icon:'🌱'}};
const byId=id=>ITEMS.find(i=>i.id===id);
const LEVEL_GIFTS={2:{coins:60},3:{glimmer:40},4:{seeds:['starberry',2]},5:{coins:120},6:{seeds:['moonmelon',2]},7:{glimmer:120},8:{seeds:['sunpetal',3]},9:{coins:250},10:{glimmer:300},11:{coins:400},12:{glimmer:600}};
const TALK={lumi:['Lumi spins in a circle. “The glowbells hum when you’re here!”','Lumi: “I counted the stars last night. All of them. Twice!”','Lumi: “Wisp says the mist is shy. I think it just likes hiding.”','Lumi: “More lights, more lights! The night should sparkle.”','Lumi bumps your nose gently. “Welcome home.”'],
 wisp:['Wisp yawns. “Mm… the moss is extra soft today.”','Wisp: “Plant things near the pool. They drink the wishes.”','Wisp: “The Heirloom Tree remembers everyone who sits under it.”','Wisp: “A garden is never finished. That’s the nice part.”','Wisp hums a little tune that sounds like rain.']};
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b,d=a)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):d;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const txt=(v,max)=>String(v??'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,max);
function clean(raw){const r=obj(raw)?raw:{};
 const items=(Array.isArray(r.items)?r.items:[]).filter(i=>obj(i)&&byId(i.i)&&Number.isFinite(+i.x)&&Number.isFinite(+i.y)).slice(0,600).map(i=>({i:i.i,x:Math.round(+i.x),y:Math.round(+i.y),f:i.f===true}));
 const tiles={};if(obj(r.tiles))for(const [k,v] of Object.entries(r.tiles)){if(/^-?\d+,-?\d+$/.test(k)&&TILES[v]&&v!=='grass'&&Object.keys(tiles).length<3000)tiles[k]=v}
 const basket={};if(obj(r.basket))for(const [k,v] of Object.entries(r.basket))if(byId(k)&&num(v,0,999)>0)basket[k]=num(v,0,999);
 const lanterns=(Array.isArray(r.lanterns)?r.lanterns:[]).filter(obj).slice(0,60).map(l=>({text:txt(l.text,48)||'A good day',year:num(l.year,1,999,1),by:txt(l.by,24)||'Poppy',key:num(l.key,0,99999)}));
 const names=(Array.isArray(r.names)?r.names:[]).filter(obj).slice(0,40).map(n=>({name:txt(n.name,24),year:num(n.year,1,999,1)})).filter(n=>n.name);
 const req=obj(r.request)&&byId(r.request.item)?{day:num(r.request.day,0,99999),by:r.request.by==='wisp'?'wisp':'lumi',item:r.request.item,done:r.request.done===true}:null;
 const wish=obj(r.wish)&&['glimmer','friend','bloom'].includes(r.wish.kind)?{day:num(r.wish.day,0,99999),kind:r.wish.kind}:null;
 const motes=(Array.isArray(r.motes)?r.motes:[]).filter(m=>Array.isArray(m)&&m.length===2&&m.every(Number.isFinite)).slice(0,20);
 return {stone:r.stone===true,met:r.met===true,portal:r.portal===true,told:r.told===true,found:num(r.found,0,99999),ring:num(r.ring,0,3),glimmer:num(r.glimmer,0,999999),
  items,tiles,basket,lanterns,names,request:req,wish,motes,giftDay:num(r.giftDay,0,99999),motesDay:num(r.motesDay,0,99999),best:num(r.best,1,12,1),
  name:txt(r.name,32),hearts:{lumi:num(r.hearts?.lumi,0,999),wisp:num(r.hearts?.wisp,0,999)},starter:r.starter===true}}
function setup(api){
 const ART=()=>root.HearthFairyArt,HP=()=>root.HearthPixel;
 const F=()=>{const s=api.getState();if(!s.fairy||!s.fairy.tiles||!Array.isArray(s.fairy.items)||!s.fairy.basket)s.fairy=clean(s.fairy);return s.fairy};
 const day=()=>api.getState().day,year=d=>Math.floor((Math.max(1,d)-1)/28)+1,minute=()=>api.getState().minute%1440,night=()=>{const m=minute();return m<360||m>=1170};
 const R=()=>RINGS[F().ring],inRing=(x,y,m=0)=>{const r=R()-m;return ((x-CX)/r)**2+((y-CY)/(r*RY))**2<1};
 // ---------------------------------------------------------------- bloom
 function bloom(){const f=F(),kinds=new Set(f.items.map(i=>i.i));let b=0;for(const it of f.items)b+=byId(it.i).beauty;b+=Object.keys(f.tiles).length*.3;
  return Math.round(b*(1+Math.min(1,kinds.size/24))+f.lanterns.length*3)}
 const levelOf=b=>{let l=1;for(let i=0;i<LEVELS.length;i++)if(b>=LEVELS[i])l=i+1;return Math.min(12,l)};
 const level=()=>levelOf(bloom());
 function checkLevel(){const f=F(),l=level();if(l<=f.best)return;const gifts=[];
  for(let L=f.best+1;L<=l;L++){const g=LEVEL_GIFTS[L]||{};if(g.coins){api.coins(g.coins);gifts.push('🪙 '+g.coins)}if(g.glimmer){f.glimmer+=g.glimmer;gifts.push('✨ '+g.glimmer+' glimmer')}
   if(g.seeds){api.addSeed?.(g.seeds[0],g.seeds[1]);gifts.push('🌱 '+g.seeds[1]+' '+g.seeds[0]+' seeds for your farm')}
   const opened=ITEMS.filter(i=>i.lvl===L).map(i=>i.name).concat(Object.values(TILES).filter(t=>t.lvl===L).map(t=>t.name));if(opened.length)gifts.push('New to place: '+opened.join(', '))}
  f.best=l;api.save();
  api.showModal('fg-level',`<div class="hh-panel"><header><span class="hh-ico">🌟</span><div><h2>Bloom level ${l}!</h2><p>Lumi and Wisp turn cartwheels through the air.</p></div></header>
   <div class="hh-list">${gifts.map(g=>`<div class="hh-row"><span class="hh-emo">🎁</span><div><b>${esc(g)}</b></div></div>`).join('')}</div>
   ${EXPAND[f.ring+1]&&l>=EXPAND[f.ring+1].level?`<p class="hh-note">🌫️ The mist is thinning. Ask Lumi and Wisp at their toadstool to push it back.</p>`:''}
   <button class="hh-primary" data-act="ch-close">Wonderful!</button></div>`)}
 // ---------------------------------------------------------------- finding the garden
 function friends(){const rel=api.getState().relations||{};return FRIENDS.filter(id=>(rel[id]||0)>=NEED_HEARTS).length}
 const strangerHere=()=>{const f=F();return !f.met&&friends()>=NEED_FRIENDS};
 function check(){const f=F();if(strangerHere()&&!f.told){f.told=true;api.save();api.notify('🌫️ Neighbours say someone in a grey cloak has been standing by the Whispering Brook sign in Clover Grove.')}}
 function sparkleTap(){const f=F();
  if(!f.stone)return api.notify('✨ You see odd rainbow sparkles bouncing about on the water.');
  if(!f.portal){f.portal=true;api.save();
   return api.showModal('fg-portal',`<div class="hh-panel hh-portal"><header><span class="hh-ico">🌈</span><div><h2>The water opens</h2><p>Whispering Brook</p></div></header>
    <p class="hh-body">The rainbow stone grows warm in your hand. The sparkles stop bouncing and gather, spinning faster and faster, until a ring of soft light opens on the water. Through it you can smell flowers that don’t grow anywhere you know.</p>
    <button class="hh-primary" data-act="fg-enter">Step through</button></div>`)}
  enter()}
 function meet(){const f=F();if(!strangerHere())return;
  api.showModal('fg-stranger',`<div class="hh-panel"><header><span class="hh-ico">🌫️</span><div><h2>A cloaked stranger</h2><p>By the Whispering Brook sign</p></div></header>
   <p class="hh-body hh-quiet">“…”</p><p class="hh-body">They say nothing at all. They reach out and press a smooth, cool stone into your palm. Colours move inside it like light on water.</p>
   <button class="hh-primary" data-act="fg-take">Take the stone</button></div>`)}
 function take(){const f=F();if(f.met)return;f.met=true;f.stone=true;api.save();api.closeModal();
  api.notify('🌈 You look down at the rainbow stone. When you look up, the stranger is gone.')}
 function enter(){api.closeModal();api.go('fairy')}
 // ---------------------------------------------------------------- arriving, daily gifts and dew
 function arrive(){const f=F(),d=day();
  if(!f.found){f.found=d;f.names.push({name:api.founder(),year:year(d)});f.starter=true;f.glimmer+=30;for(const [id,n] of [['glowbell',3],['moonlily',3],['redcap',2],['fern',2],['lantern',1]])f.basket[id]=(f.basket[id]||0)+n;api.save();
   return api.showModal('fg-welcome',`<div class="hh-panel"><header><span class="hh-ico">🧚</span><div><h2>A garden of your own</h2><p>Somewhere beyond the brook</p></div></header>
    <p class="hh-body">Two tiny lights tumble out of a toadstool and stop right in front of your nose. One glows gold, one glows mint.</p>
    <p class="hh-body">“I’m Lumi!” “…and I’m Wisp. We’ve been waiting for someone to look after this place.” “It’s <b>yours</b> now. Make it beautiful. And one day, pass it on.”</p>
    <p class="hh-note">🎁 A basket of starter plants, a lantern and ✨ 30 glimmer. Tap the toadstool house to decorate.</p>
    <div class="hh-field"><label for="hhGardenName">Name your garden</label><input id="hhGardenName" maxlength="32" placeholder="${esc(api.founder())}’s Garden"></div>
    <button class="hh-primary" data-act="fg-name">Begin</button></div>`)}
  if(f.giftDay!==d){f.giftDay=d;const l=level(),g=8+l*4,extra=[];f.glimmer+=g;
   if(f.wish&&f.wish.day<d){const k=f.wish.kind;if(k==='glimmer'){f.glimmer+=25;extra.push('✨ +25 glimmer from yesterday’s wish')}
    if(k==='bloom'){const pool=ITEMS.filter(i=>i.lvl<=l),it=pool[Math.floor(Math.random()*pool.length)];f.basket[it.id]=(f.basket[it.id]||0)+1;extra.push('🎁 A '+it.name+' in your basket, from yesterday’s wish')}
    if(k==='friend'){const known=FRIENDS.filter(id=>(api.getState().relations?.[id]||0)>=5),id=known[Math.floor(Math.random()*known.length)];if(id){api.relationUp(id,4);extra.push('💗 '+api.npcName(id)+' thought of you today (+4♥), from yesterday’s wish')}}
    f.wish=null}
   newMotes();newRequest();api.save();
   api.notify(`🧚 Lumi and Wisp bring today’s gift: ✨ ${g} glimmer.${extra.length?' '+extra.join(' · '):''}`)}}
 function newMotes(){const f=F();f.motesDay=day();f.motes=[];const n=Math.min(12,3+level());
  for(let k=0;k<n*6&&f.motes.length<n;k++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*(R()-60),x=Math.round(CX+Math.cos(a)*r),y=Math.round(CY+Math.sin(a)*r*RY);if(walkable('fairy',x,y))f.motes.push([x,y])}}
 function collectMote(i){const f=F(),m=f.motes[i];if(!m)return;f.motes.splice(i,1);const g=2+Math.floor(level()/3);f.glimmer+=g;api.save();api.notify(`✨ A dew mote! +${g} glimmer${f.motes.length?` (${f.motes.length} left today)`:' · that’s all of today’s dew'}`)}
 function newRequest(){const f=F(),d=day();if(f.request&&!f.request.done&&f.request.day>=d-2)return;const l=level(),pool=ITEMS.filter(i=>i.lvl<=l&&i.cost<=Math.max(12,f.glimmer+10));
  const it=pool[Math.floor(Math.random()*pool.length)];f.request={day:d,by:Math.random()<.5?'lumi':'wisp',item:it.id,done:false}}
 function requestText(){const r=F().request;if(!r)return '';const it=byId(r.item);
  return r.done?`${r.by==='lumi'?'Lumi':'Wisp'} is still admiring the ${esc(it.name.toLowerCase())}.`:`${r.by==='lumi'?'Lumi':'Wisp'} would love a <b>${esc(it.name.toLowerCase())}</b> somewhere in the garden.`}
 // ---------------------------------------------------------------- the toadstool (the garden's hub)
 function hub(){const f=F(),b=bloom(),l=level(),next=LEVELS[l]??null,prev=LEVELS[l-1],pct=next?Math.round((b-prev)/(next-prev)*100):100,ex=EXPAND[f.ring+1];
  api.showModal('fg-hub',`<div class="hh-panel"><header><span class="hh-ico">🍄</span><div><h2>${esc(f.name||api.founder()+'’s Garden')}</h2><p>Lumi and Wisp’s toadstool · ✨ ${f.glimmer} glimmer</p></div></header>
   <div class="hh-progress"><i style="width:${pct}%"></i><span>Bloom level ${l} · ${b}${next?' / '+next:''}</span></div>
   ${f.request?`<p class="hh-note">${f.request.done?'💚':'💭'} ${requestText()}</p>`:''}
   <div class="hh-seg"><button class="on" data-act="fg-shop">✏️ Decorate</button><button data-act="fg-chat">💬 Chat</button></div>
   ${ex?`<div class="hh-row"><span class="hh-emo">🌫️</span><div><b>Push back the mist</b><small>Opens ${ex.name} · needs Bloom ${ex.level} and ✨ ${ex.cost}</small></div><button data-act="fg-expand" ${l<ex.level||f.glimmer<ex.cost?'disabled':''}>Push</button></div>`:'<p class="hh-note">🌌 The mist has drawn back as far as it will go. The whole meadow is yours.</p>'}
   <div class="hh-field"><label for="hhGardenName">Garden name</label><input id="hhGardenName" maxlength="32" value="${esc(f.name)}" placeholder="${esc(api.founder())}’s Garden"></div><button class="hh-link" data-act="fg-name">Save the name</button></div>`)}
 function expand(){const f=F(),ex=EXPAND[f.ring+1];if(!ex||level()<ex.level||f.glimmer<ex.cost)return;f.glimmer-=ex.cost;f.ring++;groundKey='';border=null;api.save();api.closeModal();
  api.notify(`🌫️ Lumi and Wisp blow, and blow, and the mist rolls back to reveal ${ex.name}!`)}
 function chat(){const who=Math.random()<.5?'lumi':'wisp',f=F();f.hearts[who]++;api.save();api.closeModal();api.notify('🧚 '+TALK[who][Math.floor(Math.random()*TALK[who].length)])}
 function setName(){const el=root.document?.getElementById('hhGardenName'),f=F();if(el){f.name=txt(el.value,32)}api.save();api.closeModal();if(f.name)api.notify(`🌷 Welcome to ${f.name}.`)}
 // ---------------------------------------------------------------- the heirloom tree, the wishing pool
 const treeStage=()=>{const f=F();return Math.max(1,Math.min(6,1+Math.floor((day()-f.found)/28)+Math.floor(level()/4)))};
 function treePanel(){const f=F(),s=api.getState(),key=year(s.day)*4+s.season%4,hung=f.lanterns.some(l=>l.key===key),me=api.founder(),carved=f.names.some(n=>n.name===me);
  api.showModal('fg-tree',`<div class="hh-panel"><header><span class="hh-ico">🌳</span><div><h2>The Heirloom Tree</h2><p>Planted Year ${year(f.found)} · growth ${treeStage()} of 6</p></div></header>
   <p class="hh-section">Names in the bark</p><div class="hh-chips hh-names">${f.names.map(n=>`<span>${esc(n.name)} · Y${n.year}</span>`).join('')}</div>
   ${carved?'':`<button class="hh-link" data-act="fg-carve">🔪 Carve “${esc(me)}”</button>`}
   <p class="hh-section">Lanterns · ${f.lanterns.length}</p><div class="hh-list">${f.lanterns.slice().reverse().slice(0,12).map(l=>`<div class="hh-row"><span class="hh-emo">🏮</span><div><b>${esc(l.text)}</b><small>${esc(l.by)} · Year ${l.year}</small></div></div>`).join('')||'<p class="hh-note">No lanterns yet. Hang one for a memory you want to keep.</p>'}</div>
   ${hung?'<p class="hh-note">🏮 You’ve hung this season’s lantern. Another next season.</p>':`<div class="hh-field"><label for="hhLantern">A memory for this season’s lantern</label><input id="hhLantern" maxlength="48" placeholder="The day the bakery opened"></div><button class="hh-primary" data-act="fg-lantern">🏮 Hang the lantern</button>`}</div>`)}
 function hang(){const f=F(),s=api.getState(),key=year(s.day)*4+s.season%4;if(f.lanterns.some(l=>l.key===key))return;const el=root.document?.getElementById('hhLantern'),text=txt(el?.value,48);if(!text)return api.notify('🏮 Write a few words for your lantern first.');
  f.lanterns.push({text,year:year(s.day),by:api.founder(),key});api.save();api.closeModal();api.notify('🏮 Your lantern glows among the branches.');checkLevel()}
 function carve(){const f=F(),me=api.founder();if(f.names.some(n=>n.name===me))return;f.names.push({name:me,year:year(day())});api.save();treePanel()}
 function pool(){const f=F();if(f.wish&&f.wish.day===day())return api.notify('🪙 Your wish is already rippling in the pool. It comes true tomorrow.');
  api.showModal('fg-pool',`<div class="hh-panel"><header><span class="hh-ico">🪙</span><div><h2>The wishing pool</h2><p>Toss a coin (🪙 5) and make a wish. It comes true tomorrow.</p></div></header>
   <div class="hh-list">${[['glimmer','✨','A shimmer of glimmer'],['bloom','🎁','Something new for the garden'],['friend','💗','A friend thinks of you']].map(([k,e,t])=>`<div class="hh-row"><span class="hh-emo">${e}</span><div><b>${t}</b></div><button data-act="fg-wish" data-id="${k}">Wish</button></div>`).join('')}</div></div>`)}
 function wish(k){const f=F();if(f.wish&&f.wish.day===day())return;if(api.getState().coins<5)return api.notify('You need a coin to toss.');api.coins(-5);f.wish={day:day(),kind:k};api.save();api.closeModal();api.notify('🪙 Plink. The ripples spread in rings of rainbow light.')}
 // ---------------------------------------------------------------- decorating
 let edit=null,bar=null;// {mode:'place'|'move'|'remove', id, tile, picked, flip}
 function shop(cat){const f=F(),l=level(),c=cat||edit?.cat||'flowers';
  const list=c==='paths'?Object.entries(TILES).map(([k,t])=>`<div class="hh-item${t.lvl>l?' dim':''}"><span class="hh-emo">${t.icon}</span><div><b>${esc(t.name)}</b><small>${t.lvl>l?'Bloom '+t.lvl:t.cost?'✨ '+t.cost+' a patch':'free'}</small></div>${t.lvl>l?'':`<button data-act="fg-tile" data-id="${k}">Paint</button>`}</div>`).join('')
   :ITEMS.filter(i=>i.cat===c).map(i=>{const have=f.basket[i.id]||0;return `<div class="hh-item${i.lvl>l?' dim':''}"><span class="hh-emo">${have?'🧺':''}</span><div><b>${esc(i.name)}</b><small>${i.lvl>l?'Bloom '+i.lvl:have?have+' in basket':'✨ '+i.cost}</small></div>${i.lvl>l?'':`<button data-act="fg-pick" data-id="${i.id}">Place</button>`}</div>`}).join('');
  api.showModal('fg-shop',`<div class="hh-panel"><header><span class="hh-ico">✏️</span><div><h2>Decorate</h2><p>✨ ${f.glimmer} glimmer · Bloom level ${l}. Things in your basket are free to place.</p></div></header>
   <div class="hh-tabs">${CATS.map(([k,e,n])=>`<button class="${k===c?'on':''}" data-act="fg-cat" data-id="${k}" title="${n}">${e}</button>`).join('')}</div>
   <p class="hh-section">${CATS.find(x=>x[0]===c)[2]}</p><div class="hh-grid">${list}</div>
   <div class="hh-seg"><button data-act="fg-tool" data-id="move">↔️ Move things</button><button data-act="fg-tool" data-id="remove">🧺 Pick up</button></div></div>`);if(edit)edit.cat=c}
 function startEdit(mode,id,tile){edit={mode,id:id||null,tile:tile||null,picked:null,flip:edit?.flip||false,cat:edit?.cat||'flowers'};api.closeModal();showBar()}
 function showBar(){const doc=root.document;if(!doc)return;if(!bar){bar=doc.createElement('div');bar.id='hhGardenBar';bar.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b){e.stopPropagation();handle(b.dataset.act,b.dataset.id||'')}});doc.body.appendChild(bar)}
  const e=edit;if(!e){bar.style.display='none';return}const f=F();
  const what=e.mode==='place'?(e.tile?`🖌️ Painting: ${TILES[e.tile].name}`:`🌱 Placing: ${byId(e.id).name} · ${f.basket[e.id]?f.basket[e.id]+' in basket':'✨ '+byId(e.id).cost+' each'}`):e.mode==='move'?(e.picked!=null?'↔️ Now tap where it should go':'↔️ Tap something to move it'):'🧺 Tap something to put it back in your basket';
  bar.innerHTML=`<p>${what} · ✨ ${f.glimmer}</p><div><button data-act="fg-shop">🧺 Items</button><button data-act="fg-flip" class="${e.flip?'on':''}">⇋ Flip</button><button data-act="fg-tool" data-id="move" class="${e.mode==='move'?'on':''}">↔️</button><button data-act="fg-tool" data-id="remove" class="${e.mode==='remove'?'on':''}">🗑️</button><button data-act="fg-done" class="done">✓ Done</button></div>`;bar.style.display='block'}
 function stopEdit(){edit=null;showBar();api.save()}
 const fixtureClash=(x,y,pad=0)=>Math.hypot(x-FIX.portal.x,(y-FIX.portal.y)*1.8)<90+pad||(Math.abs(x-FIX.house.x)<80+pad&&y>FIX.house.y-40&&y<FIX.house.y+40)||(Math.abs(x-FIX.tree.x)<60+pad&&y>FIX.tree.y-40&&y<FIX.tree.y+40)||Math.hypot(x-FIX.pool.x,(y-FIX.pool.y)*1.7)<85+pad;
 function itemAt(x,y){const f=F();let best=-1,bd=1e9;f.items.forEach((it,i)=>{const d=Math.hypot(x-it.x,(y-it.y+18)*1.2);const r=byId(it.i).solid?Math.max(36,byId(it.i).solid[0]):30;if(d<r&&d<bd){bd=d;best=i}});return best}
 function canPlace(id,x,y,skip=-1){const it=byId(id),f=F();if(!inRing(x,y,28)||fixtureClash(x,y))return false;
  const s=it.solid;for(let i=0;i<f.items.length;i++){if(i===skip)continue;const o=f.items[i],os=byId(o.i).solid;
   if(s&&os){if(Math.abs(o.x-x)<s[0]+os[0]-6&&Math.abs(o.y-y)<Math.max(s[1],os[1])+6)return false}else if(Math.hypot(o.x-x,o.y-y)<16)return false}
  if(s&&Math.hypot(x-api.player().x,y-api.player().y)<s[0]+10)return false;return true}
 function editTap(x,y){const f=F(),e=edit;
  if(e.mode==='place'&&e.tile){const t=TILES[e.tile],cx=Math.floor(x/CELL),cy=Math.floor(y/CELL);let n=0;
   for(const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]]){const k=(cx+dx)+','+(cy+dy),wx=(cx+dx+.5)*CELL,wy=(cy+dy+.5)*CELL;if(!inRing(wx,wy,10)||fixtureClash(wx,wy,-20))continue;
    if(e.tile==='grass'){if(f.tiles[k]){delete f.tiles[k];n++}continue}if(f.tiles[k]===e.tile)continue;if(f.glimmer<t.cost)break;f.glimmer-=t.cost;f.tiles[k]=e.tile;n++}
   if(n){groundKey='';api.save();checkLevel()}else if(e.tile!=='grass'&&f.glimmer<t.cost)api.notify('✨ Not enough glimmer for more path.');showBar();return}
  if(e.mode==='place'){const it=byId(e.id);if(!canPlace(it.id,x,y))return api.notify('🌿 Not there. Try a clear spot inside the garden.');
   if(f.basket[it.id])f.basket[it.id]--;else{if(f.glimmer<it.cost)return api.notify(`✨ A ${it.name.toLowerCase()} needs ${it.cost} glimmer.`);f.glimmer-=it.cost}
   if(!f.basket[it.id])delete f.basket[it.id];f.items.push({i:it.id,x:Math.round(x),y:Math.round(y),f:!!e.flip});sparkAt(x,y);
   const r=f.request;if(r&&!r.done&&r.item===it.id){r.done=true;const g=12+level()*3;f.glimmer+=g;f.hearts[r.by]++;api.notify(`💚 ${r.by==='lumi'?'Lumi':'Wisp'} squeals with delight at the ${it.name.toLowerCase()}! +${g} glimmer`)}
   api.save();checkLevel();showBar();return}
  if(e.mode==='move'){if(e.picked==null){const i=itemAt(x,y);if(i<0)return;e.picked=i;showBar();return}
   const it=f.items[e.picked];if(!it){e.picked=null;return showBar()}if(!canPlace(it.i,x,y,e.picked))return api.notify('🌿 Not there. Try a clear spot.');it.x=Math.round(x);it.y=Math.round(y);sparkAt(x,y);e.picked=null;api.save();showBar();return}
  if(e.mode==='remove'){const i=itemAt(x,y);if(i>=0){const it=f.items.splice(i,1)[0];f.basket[it.i]=(f.basket[it.i]||0)+1;api.save();showBar();return}
   const k=Math.floor(x/CELL)+','+Math.floor(y/CELL);if(f.tiles[k]){delete f.tiles[k];groundKey='';api.save()}}}
 function flip(){if(!edit)return;edit.flip=!edit.flip;if(edit.mode==='move'&&edit.picked!=null){const it=F().items[edit.picked];if(it){it.f=!it.f;api.save()}}showBar()}
 let sparks=[];const sparkAt=(x,y)=>{for(let i=0;i<10;i++)sparks.push({x,y:y-10,vx:(Math.random()-.5)*60,vy:-30-Math.random()*50,t:0})};
 // ---------------------------------------------------------------- place hooks
 const has=sc=>sc==='fairy';
 const S=()=>({name:'Fairy Garden',title:'✦ '+(F().name||'THE FAIRY GARDEN').toUpperCase()+' ✦',prompt:edit?'DECORATING · TAP TO PLACE':'TAP THE TOADSTOOL TO DECORATE · THE TREE FOR LANTERNS',W:WW,H:WH,spawn:SPAWN});
 const bounds=()=>{const r=R();return {minx:CX-r,maxx:CX+r,miny:CY-r*RY,maxy:CY+r*RY}};
 function walkable(sc,x,y){if(!inRing(x,y,22))return false;
  if(Math.abs(x-FIX.house.x)<62&&y>FIX.house.y-58&&y<FIX.house.y-4)return false;if(Math.abs(x-FIX.tree.x)<32&&y>FIX.tree.y-28&&y<FIX.tree.y+6)return false;
  if(((x-FIX.pool.x)/66)**2+((y-FIX.pool.y)/34)**2<1)return false;
  for(const it of F().items){const s=byId(it.i).solid;if(s&&Math.abs(x-it.x)<s[0]&&y>it.y-s[1]&&y<it.y+4)return false}return true}
 function hit(sc,x,y){if(edit)return null;const f=F();
  for(let i=0;i<f.motes.length;i++){const [mx,my]=f.motes[i];if(Math.hypot(x-mx,y-(my-14))<34)return {kind:'mote',i,ax:mx,ay:my+4}}
  for(const s of spritePos())if(Math.hypot(x-s.x,y-s.y)<40)return {kind:'sprite',id:s.id,ax:s.x,ay:Math.min(s.y+70,CY+R()*RY-40)};
  if(Math.hypot(x-FIX.portal.x,(y-FIX.portal.y)*1.8)<80)return {kind:'portal',ax:FIX.portal.x,ay:FIX.portal.y-30};
  if(Math.abs(x-FIX.house.x)<80&&y>FIX.house.y-160&&y<FIX.house.y+12)return {kind:'house',ax:FIX.house.x,ay:FIX.house.y+18};
  if(Math.abs(x-FIX.tree.x)<90&&y>FIX.tree.y-260&&y<FIX.tree.y+14)return {kind:'tree',ax:FIX.tree.x+10,ay:FIX.tree.y+30};
  if(Math.hypot(x-FIX.pool.x,(y-FIX.pool.y)*1.7)<90)return {kind:'pool',ax:FIX.pool.x-80,ay:FIX.pool.y+20};
  return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function act(sc,s){if(s.kind==='mote'){const f=F(),i=f.motes.findIndex(m=>m[0]===s.ax&&m[1]===s.ay-4);return collectMote(i>=0?i:s.i)}
  if(s.kind==='sprite')return api.notify('🧚 '+TALK[s.id][Math.floor(Math.random()*TALK[s.id].length)]);
  if(s.kind==='portal')return api.leave();if(s.kind==='house')return hub();if(s.kind==='tree')return treePanel();if(s.kind==='pool')return pool()}
 function tap(x,y){if(!edit)return false;editTap(x,y);return true}
 // ---------------------------------------------------------------- drawing: the garden
 let groundCache=null,groundKey='',border=null,lastT=0;
 const hsh=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*982451653)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296};
 function paintGround(P){const cv=root.document?.createElement('canvas');if(!cv)return null;const W=WW/A,H=WH/A;cv.width=W;cv.height=H;const g=cv.getContext('2d');if(!g)return null;
  const f=F(),r=R()/A,cx=CX/A,cy=CY/A,greens=['#3f7f57','#4f9a5f','#63b36a','#86c97a','#a9dc8c'],mist=['#ded6ee','#e8e2f4','#f2eefa','#d3c9e8'];
  const img=g.createImageData(W,H),d=img.data;const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const G=greens.map(hex),M=mist.map(hex);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const e=Math.sqrt(((i-cx)/r)**2+((j-cy)/(r*RY))**2),n=Math.sin(i*.09+j*.05)+Math.cos(i*.05-j*.08)+hsh(i,j)*1.2;let c;
   if(e<1-.02*hsh(i,j,2)){c=G[n>1.1?4:n>.2?3:n>-.7?2:1];if(hsh(i,j,7)>.985)c=hex(['#fad0da','#fff3a8','#d3bdf5','#c9f6f8'][Math.floor(hsh(i,j,8)*4)])}
   else{const t=Math.min(1,(e-1)*5+hsh(i,j,3)*.4);c=t<.35&&(i+j)%2?G[1]:M[Math.floor((n+2)/1.6)&3];if(hsh(i,j,9)>.993)c=[255,255,255]}
   const k=(j*W+i)*4;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255}
  g.putImageData(img,0,0);
  // painted paths
  const C=CELL/A;for(const [key,t] of Object.entries(f.tiles)){const [tx,ty]=key.split(',').map(Number),x0=tx*C,y0=ty*C;
   for(let j=0;j<C;j++)for(let i=0;i<C;i++){const h=hsh(tx*C+i,ty*C+j,5);let col=null;
    if(t==='moss')col=(i%5===0||j%5===0)?'#7d8a6a':h>.5?'#b8b2a0':'#a7a18f';
    else if(t==='step'){const sx=(i+(ty%2)*3)%7,sy=j%7;col=sx>0&&sx<6&&sy>0&&sy<6?(sx===1||sy===1?'#e3e1e8':'#c0beca'):null}
    else if(t==='sand')col=h>.97?'#ffffff':h>.6?'#f1e2b8':'#e8d49e';
    else if(t==='petal')col=h>.6?['#fad0da','#ee9fb4','#fff3a8','#d3bdf5'][Math.floor(h*13)%4]:null;
    if(col){g.fillStyle=col;g.fillRect(x0+i,y0+j,1,1)}}}
  return cv}
 function borderTrees(){if(border)return border;const r=R(),out=[];const n=Math.round(2*Math.PI*r/95);for(let k=0;k<n;k++){const a=k/n*Math.PI*2,rr=r+55+hsh(k,3)*40;
  const x=Math.round(CX+Math.cos(a)*rr),y=Math.round(CY+Math.sin(a)*rr*RY);if(Math.abs(x-CX)<120&&y>CY)continue;out.push({x,y,kind:k%3})}return border=out}
 function drawGround(g,sc,tick){const hp=HP();if(!hp?.ready)return false;const P=hp.P;g.fillStyle='#e8e2f4';g.fillRect(-400,-400,WW+800,WH+800);
  const key=F().ring+'|'+JSON.stringify(F().tiles).length+'|'+Object.keys(F().tiles).length;if(!groundCache||groundKey!==key){groundCache=paintGround(P);groundKey=key}
  if(groundCache){const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(groundCache,0,0,WW,WH);g.imageSmoothingEnabled=sm}
  drawPortal(g,FIX.portal.x,FIX.portal.y,tick,1);drawPool(g,tick);return true}
 function rainbow(k,t){return ['#ff8fa3','#ffc46b','#fff08a','#8ee6a0','#8fd3ff','#b9a3ff'][(k+Math.floor(t*6))%6]}
 function drawPortal(g,x,y,tick,open){for(let k=0;k<36;k++){const a=k/36*Math.PI*2+tick*1.2,rx=62+Math.sin(tick*2+k)*3,ry=24;g.fillStyle=rainbow(k,tick);g.globalAlpha=open?.9:.6;g.fillRect(Math.round((x+Math.cos(a)*rx)/3)*3,Math.round((y+Math.sin(a)*ry)/3)*3,6,3)}
  g.globalAlpha=.25*open;g.fillStyle='#fdfbff';g.beginPath();g.ellipse(x,y,52,18,0,0,Math.PI*2);g.fill();g.globalAlpha=1}
 function drawPool(g,tick){const {x,y}=FIX.pool;g.fillStyle='#3b2b3a';g.beginPath();g.ellipse(x,y,72,38,0,0,Math.PI*2);g.fill();g.fillStyle='#9896a8';g.beginPath();g.ellipse(x,y,68,35,0,0,Math.PI*2);g.fill();
  g.fillStyle='#4a959d';g.beginPath();g.ellipse(x,y+2,58,28,0,0,Math.PI*2);g.fill();g.fillStyle='#7dc0bc';g.beginPath();g.ellipse(x-6,y-2,44,18,0,0,Math.PI*2);g.fill();
  for(let k=0;k<6;k++){const a=tick*.7+k;g.fillStyle=rainbow(k,tick*.3);g.fillRect(Math.round((x+Math.cos(a)*34)/3)*3,Math.round((y+Math.sin(a*1.3)*12)/3)*3,3,3)}
  const f=F();if(f.wish&&f.wish.day===day()){g.globalAlpha=.5+.3*Math.sin(tick*3);g.strokeStyle='#fff3a8';g.lineWidth=3;g.beginPath();g.ellipse(x,y,20+(tick*20)%30,8+(tick*8)%12,0,0,Math.PI*2);g.stroke();g.globalAlpha=1}}
 function drawHouse(g,P,tick){const {x,y}=FIX.house,Rr=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a*3,y+b*3,w*3,h*3)};
  Rr(P.out,-16,-22,32,22);Rr(P.c2,-15,-21,30,21);Rr(P.c3,-15,-21,30,2);Rr(P.out,-4,-14,9,14);Rr(P.w2,-3,-13,7,13);Rr(P.gold,2,-7,1,1);
  Rr(P.out,-12,-18,7,6);Rr('#fff3a8',-11,-17,5,4);Rr(P.out,6,-18,7,6);Rr('#fff3a8',7,-17,5,4);
  for(let r=0;r<12;r++){const w=40-Math.abs(r-7)*3.2|0;Rr(P.out,-w/2-1|0,-46+r*2,w+2,2)}for(let r=0;r<11;r++){const w=38-Math.abs(r-7)*3.2|0;Rr(r%2?'#d9475e':'#e0566a',-w/2|0,-45+r*2,w,2)}
  for(const [a,b] of [[-10,-40],[4,-42],[11,-34],[-14,-32],[-2,-35]])Rr('#fbf2df',a,b,3,2);
  g.globalAlpha=night()?.35:.12;g.fillStyle='#fff3a8';g.beginPath();g.ellipse(x,y-40,70,40,0,0,Math.PI*2);g.fill();g.globalAlpha=1}
 function drawTree(g,P,tick){const {x,y}=FIX.tree,st=treeStage(),s=.55+st*.12,f=F(),Rr=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round((x+a*3*s)/3)*3,Math.round((y+b*3*s)/3)*3,Math.max(3,Math.round(w*s)*3),Math.max(3,Math.round(h*s)*3))};
  g.globalAlpha=.2;g.fillStyle=P.out;g.beginPath();g.ellipse(x,y+4,46*s,12*s,0,0,Math.PI*2);g.fill();g.globalAlpha=1;
  Rr(P.out,-6,-34,12,34);Rr(P.w1,-5,-34,10,34);Rr(P.w2,-5,-34,3,34);Rr(P.w0,2,-30,2,26);Rr(P.out,-10,-4,20,4);Rr(P.w1,-9,-4,18,3);
  const blobs=[[0,-62,26],[-20,-52,18],[20,-52,18],[-12,-76,16],[12,-78,16],[0,-88,14]];
  for(const [bx,by,br] of blobs){g.fillStyle=P.out;g.beginPath();g.arc(x+bx*3*s,y+by*3*s,(br*3+3)*s,0,Math.PI*2);g.fill()}
  for(const [bx,by,br] of blobs){g.fillStyle='#4f9a5f';g.beginPath();g.arc(x+bx*3*s,y+by*3*s,br*3*s,0,Math.PI*2);g.fill()}
  for(const [bx,by,br] of blobs){g.fillStyle='#86c97a';g.beginPath();g.arc(x+(bx-4)*3*s,y+(by-4)*3*s,br*1.6*s,0,Math.PI*2);g.fill()}
  for(let k=0;k<f.lanterns.length&&k<30;k++){const a=k*2.399,rr=(10+(k*7)%40)*s*3,lx=x+Math.cos(a)*rr*1.1,ly=y-62*3*s+Math.sin(a)*rr*.7+20*s;
   g.fillStyle=P.out;g.fillRect(Math.round(lx/3)*3,Math.round((ly-9)/3)*3,3,9);g.fillStyle=P.out;g.fillRect(Math.round(lx/3)*3-3,Math.round(ly/3)*3,9,9);g.fillStyle=['#f4d05c','#ee9a4b','#ee9fb4'][k%3];g.fillRect(Math.round(lx/3)*3,Math.round(ly/3)*3+3,3,3);
   if(night()){g.globalAlpha=.25;g.fillStyle='#fff3a8';g.beginPath();g.arc(lx,ly+4,14,0,Math.PI*2);g.fill();g.globalAlpha=1}}}
 function drawItem(g,it,tick){const def=byId(it.i),a=def.art,hp=HP(),P=hp.P;if(!def)return;
  if(def.light&&def.light!=='lamp'){g.globalAlpha=(night()?.34:.12)+.05*Math.sin(tick*2+it.x);g.fillStyle=def.light;g.beginPath();g.ellipse(it.x,it.y-14,30,20,0,0,Math.PI*2);g.fill();g.globalAlpha=1}
  if(a.s){const frame=a.anim&&Math.floor(tick*1.4+it.x)%3===0?a.anim:a.s;const bob=a.hang?Math.round(Math.sin(tick*2+it.x)*1)*3:0;ART().draw(g,frame,it.x,it.y+bob,it.f)}
  else if(a.p){hp.drawProp(g,{type:a.p,x:it.x,y:it.y,kind:a.k||0},0,tick);if(a.glow)for(let k=0;k<6;k++){const t=tick*.8+k*1.7;g.fillStyle=k%2?'#fff3a8':'#fad0da';g.fillRect(Math.round((it.x+Math.cos(t)*40)/3)*3,Math.round((it.y-120+Math.sin(t*1.3)*40)/3)*3,3,3)}}
  else if(a.d==='pond'){g.fillStyle=P.out;g.beginPath();g.ellipse(it.x,it.y-16,72,34,0,0,Math.PI*2);g.fill();g.fillStyle='#4a959d';g.beginPath();g.ellipse(it.x,it.y-16,66,29,0,0,Math.PI*2);g.fill();g.fillStyle='#7dc0bc';g.beginPath();g.ellipse(it.x-10,it.y-20,40,14,0,0,Math.PI*2);g.fill();
   for(const [dx,dy] of [[-30,-18],[18,-10],[34,-24]]){g.fillStyle='#579a57';g.fillRect(it.x+dx-6,it.y+dy-3,12,6);g.fillStyle='#ee9fb4';g.fillRect(it.x+dx-1,it.y+dy-6,3,3)}}
  else if(a.d==='fountain'){const R2=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(it.x+x*3,it.y+y*3,w*3,h*3)};R2(P.out,-16,-10,32,10);R2('#c0beca',-15,-9,30,8);R2('#7dc0bc',-13,-8,26,4);R2(P.out,-3,-24,6,14);R2('#c0beca',-2,-24,4,14);R2(P.out,-8,-27,16,4);R2('#c0beca',-7,-26,14,2);
   for(let k=0;k<8;k++){const t=(tick*1.5+k/8)%1;g.fillStyle='#c9f6f8';g.fillRect(Math.round((it.x+(k%2?1:-1)*t*36)/3)*3,Math.round((it.y-84+t*t*60-t*24)/3)*3,3,3)}}
  else if(a.d==='swing'){const R2=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(it.x+x*3,it.y+y*3,w*3,h*3)};R2(P.out,-15,-40,3,40);R2(P.out,12,-40,3,40);R2(P.w1,-14,-40,1,40);R2(P.w1,13,-40,1,40);R2(P.out,-16,-42,32,3);R2(P.w2,-15,-41,30,1);
   const sw=Math.round(Math.sin(tick*1.5)*2);R2(P.out,-6+sw,-39,1,30);R2(P.out,5+sw,-39,1,30);R2(P.out,-8+sw,-10,17,3);R2(P.w3,-7+sw,-9,15,1)}
  else if(a.d==='cottage'){const R2=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(it.x+x*3,it.y+y*3,w*3,h*3)};R2(P.out,-12,-18,24,18);R2('#fbf2df',-11,-17,22,17);R2(P.out,-3,-11,7,11);R2(P.w2,-2,-10,5,10);R2(P.out,5,-14,5,5);R2('#fff3a8',6,-13,3,3);
   for(let r=0;r<9;r++){const w=34-Math.abs(r-6)*3.4|0;R2(P.out,-w/2-1|0,-36+r*2,w+2,2);R2(r%2?'#9c7ad9':'#b99ae8',-w/2|0,-35+r*2,w,2)}R2('#fbf2df',-6,-31,2,2);R2('#fbf2df',4,-29,2,2)}
  else if(a.d==='gazebo'){const R2=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(it.x+x*3,it.y+y*3,w*3,h*3)};R2(P.out,-24,-4,48,4);R2('#e3e1e8',-23,-3,46,2);for(const px of [-22,-8,7,20]){R2(P.out,px,-34,3,30);R2('#fbf2df',px+1,-34,1,30)}
   for(let r=0;r<10;r++){const w=52-r*4;R2(P.out,-w/2-1,-46+r*1.3|0,w+2,2);R2(r%2?'#79a8c9':'#9ec8f5',-w/2,-45+r*1.3|0,w,1)}R2(P.out,-1,-54,3,6);R2('#f4d05c',-1,-55,3,2);for(let k=0;k<6;k++)R2(['#ee9fb4','#fff3a8','#a9d47a'][k%3],-18+k*7,-32,2,2)}
  else if(a.d==='butterflies'){for(let k=0;k<3;k++){const t=tick*1.3+k*2.1,bx=it.x+Math.cos(t)*24,by=it.y-30+Math.sin(t*1.7)*14,w=Math.sin(tick*14+k)>0;g.fillStyle=P.out;g.fillRect(Math.round(bx/3)*3,Math.round(by/3)*3,3,6);g.fillStyle=['#ee9fb4','#f4d05c','#a9c6f7'][k];g.fillRect(Math.round(bx/3)*3-(w?6:3),Math.round(by/3)*3-3,w?6:3,6);g.fillRect(Math.round(bx/3)*3+3,Math.round(by/3)*3-3,w?6:3,6)}}}
 // the two sprites drift about, sometimes near you
 const spr={lumi:{x:780,y:600,tx:780,ty:600,next:0},wisp:{x:1000,y:620,tx:1000,ty:620,next:2}};
 function spritePos(){return Object.entries(spr).map(([id,s])=>({id,x:s.x,y:s.y}))}
 function moveSprites(t,dt){const p=api.player();for(const [id,s] of Object.entries(spr)){if(t>s.next){s.next=t+4+Math.random()*5;
   if(Math.random()<.45){s.tx=p.x+(id==='lumi'?-50:50);s.ty=p.y-70}else{const a=Math.random()*Math.PI*2,r=Math.random()*(R()-90);s.tx=CX+Math.cos(a)*r;s.ty=CY+Math.sin(a)*r*RY-40}}
  s.x+=(s.tx-s.x)*Math.min(1,dt*.8);s.y+=(s.ty-s.y)*Math.min(1,dt*.8)}}
 function drawSprite(g,id,s,tick){const bob=Math.sin(tick*3+(id==='lumi'?0:2))*6,x=Math.round(s.x/3)*3,y=Math.round((s.y+bob)/3)*3,body=id==='lumi'?'#ffe27a':'#a6f0d8',glow=id==='lumi'?'#fff3b0':'#d9fff2',wing=id==='lumi'?'#c9e6ff':'#e7d6ff';
  g.globalAlpha=.3+.1*Math.sin(tick*4);g.fillStyle=glow;g.beginPath();g.arc(x,y,22,0,Math.PI*2);g.fill();g.globalAlpha=1;
  const fl=Math.sin(tick*18)>0?1:0;g.fillStyle=wing;g.globalAlpha=.85;g.fillRect(x-15,y-12+fl*3,9,9-fl*3);g.fillRect(x+6,y-12+fl*3,9,9-fl*3);g.globalAlpha=1;
  g.fillStyle='#3b2b3a';g.fillRect(x-9,y-9,18,18);g.fillStyle=body;g.fillRect(x-6,y-9,12,18);g.fillRect(x-9,y-6,18,12);g.fillStyle='#ffffff';g.fillRect(x-6,y-6,3,3);
  g.fillStyle='#3b2b3a';g.fillRect(x-3,y,3,3);g.fillRect(x+3,y,3,3);if(id==='wisp'){g.fillStyle='#e8a87c';g.fillRect(x-6,y+3,3,3);g.fillRect(x+6,y+3,3,3)}else{g.fillStyle='#ee9a4b';g.fillRect(x,y+6,3,3)}
  g.globalAlpha=.08;g.fillStyle='#3b2b3a';g.beginPath();g.ellipse(x,s.y+70,10,4,0,0,Math.PI*2);g.fill();g.globalAlpha=1}
 function drawLayer(g,sc,tick,front,py){const hp=HP();if(!hp?.ready)return;const P=hp.P,f=F(),dt=Math.max(0,Math.min(.1,tick-lastT));if(!front){lastT=tick;moveSprites(tick,dt)}
  const items=[];
  for(const b of borderTrees())items.push({y:b.y,d:()=>hp.drawProp(g,{type:'tree',x:b.x,y:b.y,kind:b.kind},0,tick)});
  items.push({y:FIX.house.y,d:()=>drawHouse(g,P,tick)},{y:FIX.tree.y,d:()=>drawTree(g,P,tick)});
  for(const it of f.items)items.push({y:it.y,d:()=>drawItem(g,it,tick)});
  f.motes.forEach(([mx,my],i)=>items.push({y:my,d:()=>{const b=Math.sin(tick*3+i)*4;g.globalAlpha=.35;g.fillStyle='#c9f6f8';g.beginPath();g.arc(mx,my-16+b,10,0,Math.PI*2);g.fill();g.globalAlpha=1;g.fillStyle='#ffffff';g.fillRect(Math.round(mx/3)*3-3,Math.round((my-16+b)/3)*3-3,6,6);g.fillStyle=rainbow(i,tick);g.fillRect(Math.round(mx/3)*3,Math.round((my-16+b)/3)*3-6,3,3)}}));
  for(const [id,s] of Object.entries(spr))items.push({y:s.y+70,d:()=>drawSprite(g,id,s,tick)});
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();
  if(front){// sparkles where you just placed something; seasonal flecks in the air; the edit cursor
   sparks=sparks.filter(s=>(s.t+=dt||.016)<.8);for(const s of sparks){g.fillStyle=rainbow(Math.floor(s.x+s.t*10),tick);g.fillRect(Math.round((s.x+s.vx*s.t)/3)*3,Math.round((s.y+s.vy*s.t+40*s.t*s.t)/3)*3,3,3)}
   const season=api.getState().season%4,fleck=['#fad0da','#fff3a8','#ee9a4b','#ffffff'][season];for(let k=0;k<16;k++){const t=(tick*.08+k/16)%1,x=CX-R()+((k*197)%(R()*2)),y=CY-R()*RY+t*R()*RY*2;g.globalAlpha=.6;g.fillStyle=fleck;g.fillRect(Math.round((x+Math.sin(tick+k)*20)/3)*3,Math.round(y/3)*3,3,3)}g.globalAlpha=1;
   if(edit&&edit.mode==='move'&&edit.picked!=null){const it=f.items[edit.picked];if(it){g.strokeStyle='#fff3a8';g.lineWidth=3;g.strokeRect(it.x-30,it.y-60,60,66)}}}}
 const lamps=()=>F().items.filter(it=>byId(it.i).light).map(it=>byId(it.i).light==='lamp'?{type:'lamp',x:it.x,y:it.y}:{type:'firefly',x:it.x,y:it.y-14}).concat([{type:'firefly',x:FIX.house.x,y:FIX.house.y-30}]);
 // ---------------------------------------------------------------- in the Wilds and the grove
 function drawWilds(g,tick){const f=F(),x=SPARKLE.x,y=SPARKLE.y;
  if(f.portal){drawPortal(g,x,y,tick,1);return}
  g.globalAlpha=.18+.08*Math.sin(tick*2);g.fillStyle='#fdfbff';g.beginPath();g.ellipse(x,y,58,20,0,0,Math.PI*2);g.fill();g.globalAlpha=1;
  const n=f.stone?30:22;for(let k=0;k<n;k++){const t=tick*1.6+k*1.37,bx=x+Math.sin(t*.9+k)*50,by=y+Math.cos(t*1.1+k*2)*14-Math.abs(Math.sin(t*2.3+k))*26,c=rainbow(k,tick*.5),sx=Math.round(bx/3)*3,sy=Math.round(by/3)*3;
   g.globalAlpha=.35;g.fillStyle=c;g.fillRect(sx-3,sy-3,12,12);g.globalAlpha=1;g.fillStyle=c;g.fillRect(sx,sy,6,6);if((k+Math.floor(tick*4))%5===0){g.fillStyle='#ffffff';g.fillRect(sx+1,sy-6,3,18);g.fillRect(sx-5,sy+1,15,3)}}}
 const wildsHit=(x,y)=>Math.hypot(x-SPARKLE.x,(y-SPARKLE.y)*1.4)<95;
 function drawGrove(g,tick,front,py){if(!strangerHere())return;if(front!==(STRANGER.y>py))return;const {x,y}=STRANGER;
  g.globalAlpha=.22;g.fillStyle='#3b2b3a';g.beginPath();g.ellipse(x,y+2,22,6,0,0,Math.PI*2);g.fill();g.globalAlpha=1;
  const sway=Math.round(Math.sin(tick*.8))*0;ART().draw(g,'stranger',x+sway,y+3);
  if(Math.floor(tick*.7)%6){g.fillStyle='#c9f6f8';g.fillRect(x-6,y-75,3,3);g.fillRect(x+3,y-75,3,3)}
  for(let k=0;k<10;k++){const t=tick*.9+k*.8;g.globalAlpha=.75;g.fillStyle=rainbow(k,tick*.3);g.fillRect(Math.round((x-24+k*5)/3)*3,Math.round((y-2-Math.abs(Math.sin(t))*8)/3)*3,3,3)}g.globalAlpha=1}
 const groveHit=(x,y)=>strangerHere()&&Math.abs(x-STRANGER.x)<36&&y>STRANGER.y-100&&y<STRANGER.y+14;
 function handle(action,id){
  if(action==='fg-take')return take();if(action==='fg-enter')return enter();if(action==='fg-name')return setName();
  if(action==='fg-shop')return shop();if(action==='fg-cat')return shop(id);if(action==='fg-pick'){const it=byId(id);if(!it||it.lvl>level())return;return startEdit('place',id)}
  if(action==='fg-tile'){if(!TILES[id]||TILES[id].lvl>level())return;return startEdit('place',null,id)}
  if(action==='fg-tool')return startEdit(id==='remove'?'remove':'move');if(action==='fg-done')return stopEdit();if(action==='fg-flip')return flip();
  if(action==='fg-expand')return expand();if(action==='fg-chat')return chat();if(action==='fg-lantern')return hang();if(action==='fg-carve')return carve();if(action==='fg-wish')return wish(id)}
 function leaving(){if(edit)stopEdit()}
 return {has,S,walkable,bounds,hit,approach,act,tap,enter:()=>arrive(),drawGround,drawLayer,lamps,handle,leaving,
  check,sparkleTap,meet,drawWilds,wildsHit,drawGrove,groveHit,strangerHere,SPARKLE_AT,STRANGER,state:F,bloom,level,editing:()=>!!edit,_edit:()=>edit}
}
root.HearthFairy={setup,clean,ITEMS,TILES,LEVELS,RINGS,EXPAND,CATS,SPARKLE,STRANGER,NEED_HEARTS,NEED_FRIENDS};
})(typeof window!=='undefined'?window:globalThis);
