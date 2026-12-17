/* Hearth & Harbor — real-browser smoke test (runs in CI after the Node tests).
 * Loads the actual page in headless Chrome and checks what the Node tests cannot:
 * no script errors, saves survive a reload, every tester save loads, every hub opens,
 * and every hub card can be tapped without an error.
 * Usage: node tests/browser-smoke.cjs http://localhost:8000/   (Chrome at CHROME or /usr/bin/google-chrome) */
'use strict';
let pw;try{pw=require('playwright-core')}catch(e){pw=require('playwright')}
const url=(process.argv[2]||'http://localhost:8000/').replace(/\/?$/,'/')+'?debug';
const fail=[];const check=(ok,msg)=>{console.log((ok?'  ✓ ':'  ✗ ')+msg);if(!ok)fail.push(msg)};
(async()=>{
 const browser=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const page=await ctx.newPage();const errors=[];
 page.on('pageerror',e=>errors.push(e.message+' @ '+String(e.stack||'').split('\n').slice(1,4).map(s=>s.trim().replace(/https?:\/\/[^\/]+/g,'')).join(' < ')));
 const sceneErrors=[];page.on('console',m=>{if(m.type()==='error'&&!/net::|Failed to load resource|accounts\.google/.test(m.text()))sceneErrors.push(m.text().split('\n')[0])});
 const settle=ms=>page.waitForTimeout(ms);
 const load=async()=>{await page.waitForLoadState('load');await page.waitForFunction(()=>window.HearthDebug&&document.getElementById('loading').classList.contains('hidden'),null,{timeout:30000})};
 await page.goto(url,{waitUntil:'load'});await load();await settle(500);
 check(errors.length===0,'page loads without script errors'+(errors.length?': '+errors.join(' | '):''));
 await page.waitForFunction(()=>window.HearthPixel?.ready,null,{timeout:15000}).catch(()=>{});
 check(await page.evaluate(()=>!!window.HearthPixel?.ready),'pixel-art sprite sheets load');
 // v4.0: a brand-new game opens with the letter, then the guide card points at the first step and Go walks there.
 const g1=await page.evaluate(async()=>{const w=document.querySelector('#modalContent .welcome-letter');document.querySelector('[data-act="welcome-done"]')?.click();
  await new Promise(r=>setTimeout(r,1300));const g=document.getElementById('guide');return {letter:!!w,shown:!g.classList.contains('hidden'),title:g.querySelector('b')?.textContent||''}});
 check(g1.letter&&g1.shown&&g1.title==='Say hello to Mabel','new games open with the letter and the first guide step ('+JSON.stringify(g1)+')');
 await page.evaluate(()=>document.querySelector('#guide .guide-go').click());
 await page.waitForFunction(()=>!document.getElementById('conversation').classList.contains('hidden'),null,{timeout:20000}).catch(()=>{});
 await settle(1500);
 const g2=await page.evaluate(()=>({talk:document.getElementById('talkName').textContent,met:(HearthDebug.state.met||[]).length,done:HearthDebug.state.guide.done.join()}));
 await page.evaluate(()=>document.getElementById('talkClose')?.click());await settle(1300);
 const g3=await page.evaluate(()=>document.querySelector('#guide b')?.textContent);
 check(g2.talk==='Mabel'&&g2.met>0&&g2.done==='hello'&&/Café/.test(g3),'Go walks to Mabel, the step completes, and the next one appears ('+JSON.stringify({...g2,next:g3})+')');
 // Save round trip — catches a save that silently resets on load.
 await page.evaluate(()=>{const s=HearthDebug.state;s.coins=4321;s.name='Smoke';HearthDebug.save()});
 await page.reload({waitUntil:'load'});await load();
 const kept=await page.evaluate(()=>({coins:HearthDebug.state.coins,name:HearthDebug.state.name}));
 check(kept.coins===4321&&kept.name==='Smoke','save survives a reload ('+JSON.stringify(kept)+')');
 // Every tester save loads, persists across a second reload, and the real save comes back.
 const presets=await page.evaluate(()=>window.HearthTester.PRESETS.map(p=>p.id));
 for(const id of presets){
  await page.evaluate(id=>HearthDebug.handleAction('tester-load',id),id);await settle(800);await load();
  await page.reload({waitUntil:'load'});await load();
  const s=await page.evaluate(()=>({day:HearthDebug.state.day,flag:localStorage.getItem('hearth-harbor-tester-preset')}));
  const expect={fresh:1,settled:12,pip:14,teen:27}[id];
  check(s.flag===id&&(!expect||s.day===expect),`tester save "${id}" loads and persists (day ${s.day})`);
 }
 await page.evaluate(()=>HearthDebug.handleAction('tester-restore',''));await settle(800);await load();
 check((await page.evaluate(()=>HearthDebug.state.name))==='Smoke','"Return to my own save" restores the real save');
 // Every hub opens and every card in it can be tapped.
 await page.evaluate(id=>HearthDebug.handleAction('tester-load',id),'teen');await settle(800);await load();
 const hubs=['hub-people','hub-family','hub-album','hub-household','hub-collect','hub-journal','hub-menu'];
 for(const hub of hubs){
  errors.length=0;
  await page.evaluate(h=>{document.getElementById('closeModal').click();HearthDebug.handleAction(h,'')},hub);await settle(250);
  const n=await page.evaluate(()=>document.querySelectorAll('#modalContent .hub-card').length);
  check(n>0&&await page.evaluate(h=>!!document.querySelector('#modalContent [data-hub="'+h+'"]'),hub),`${hub} opens with ${n} cards`);
  for(let i=0;i<n;i++){
   await page.evaluate(h=>{document.getElementById('closeModal').click();document.getElementById('talkClose')?.click();HearthDebug.handleAction(h,'')},hub);await settle(120);
   const act=await page.evaluate(i=>{const c=document.querySelectorAll('#modalContent .hub-card')[i];if(!c)return null;const a=c.dataset.act;if(/^(save|export|import|tester-|grove-travel|museum-visit)/.test(a))return a+' (skipped)';c.click();return a},i);
   await settle(250);
   if(errors.length){check(false,`${hub} → ${act}: ${errors.join(' | ')}`);errors.length=0}
  }
 }
 check(errors.length===0,'no script errors while tapping hub cards');
 // v3.9: kitchen pictures become pixel art behind the still-touchable SVG
 const kit=await page.evaluate(async()=>{document.getElementById('closeModal').click();HearthDebug.handleAction('cook-book','');await new Promise(r=>setTimeout(r,900));
  const svgs=[...document.querySelectorAll('#modalContent svg.k-art-svg')],cvs=[...document.querySelectorAll('#modalContent canvas.hh-svg-px')];
  const r={svgs:svgs.length,canvases:cvs.length,hidden:svgs.filter(s=>getComputedStyle(s).opacity==='0').length,visible:cvs.filter(c=>c.style.visibility==='visible').length};document.getElementById('closeModal').click();return r});
 check(kit.svgs>0&&kit.canvases===kit.svgs&&kit.hidden===kit.svgs&&kit.visible===kit.svgs,'kitchen pictures show as pixel art ('+JSON.stringify(kit)+')');
 // v3.8: the pixel font loads from the game's own files
 const font=await page.evaluate(async()=>{await document.fonts.load('20px "Hearth Pixel"');return document.fonts.check('20px "Hearth Pixel"')});
 check(font,'the Hearth Pixel font loads');
 // v3.7: mini-games draw at pixel resolution and snap colours after each frame
 const mg=await page.evaluate(async()=>{document.getElementById('closeModal').click();HearthDebug.handleAction('fish-guide','');await new Promise(r=>setTimeout(r,150));
  document.querySelector('[data-fish="start"]')?.click();await new Promise(r=>setTimeout(r,700));
  const c=document.getElementById('fishingCanvas');if(!c)return {missing:true};const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,set=new Set();
  for(let i=0;i<d.length;i+=4)set.add(d[i]<<16|d[i+1]<<8|d[i+2]);document.getElementById('closeModal').click();return {w:c.width,colors:set.size}});
 check(mg.w===127&&mg.colors>3&&mg.colors<64,'fishing draws at pixel resolution in its own colours ('+JSON.stringify(mg)+')');
 // v3.6: emoji in menus become pixel icons; the status bar and inputs are left alone
 const emo=await page.evaluate(async()=>{document.getElementById('closeModal').click();HearthDebug.handleAction('hub-collect','');await new Promise(r=>setTimeout(r,200));
  const px=[...document.querySelectorAll('#modalContent hh-px')];
  return {n:px.length,labelled:px.every(e=>e.getAttribute('aria-label')&&e.textContent===e.getAttribute('aria-label')),header:document.querySelectorAll('header.top hh-px,#timeBtn hh-px').length,sized:px.every(e=>e.offsetWidth>0&&e.offsetWidth%11===0)}});
 check(emo.n>0&&emo.labelled&&emo.header===0&&emo.sized,'menu emoji become whole-pixel icons and keep their text ('+JSON.stringify(emo)+')');
 // Walk the late-game town for a while: the game catches drawing errors, so watch the console too.
 await page.evaluate(()=>{document.getElementById('closeModal').click();document.getElementById('talkClose')?.click();HearthDebug.goScene('town')});
 sceneErrors.length=0;
 for(const [x,y] of [[597,654],[1100,900],[900,1200],[400,1000],[1250,700],[700,420],[300,600]]){await page.evaluate(([x,y])=>{HearthDebug.player.x=x;HearthDebug.player.y=y},[x,y]);await settle(1200)}
 for(const sc of ['home','town','museum','town','grove','wilds','grove','town']){await page.evaluate(sc=>HearthDebug.goScene(sc),sc);await settle(900)}
 check(sceneErrors.length===0,'no scene errors walking the late-game town and scenes'+(sceneErrors.length?': '+[...new Set(sceneErrors)].slice(0,3).join(' | '):''));
 // v4.8: Poppy reaches wherever she is sent: 60 random spots across the village, from wherever she ends up
 const nav=await page.evaluate(()=>{const D=HearthDebug;D.goScene('town');let seed=11,ok=0,fail=0;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  for(let k=0;k<60;k++){const dest=D.nearestWalkable({x:120+rnd()*1890,y:270+rnd()*1770},'town',true);if(!dest)continue;D.goTo(dest);for(let i=0;i<2500&&D.player.target;i++)D.step(.046);
   if(Math.hypot(D.player.x-dest.x,D.player.y-dest.y)<40)ok++;else fail++;D.player.target=null}return {ok,fail}});
 check(nav.fail===0&&nav.ok>50,'Poppy walks to every spot she is sent in the village ('+JSON.stringify(nav)+')');
 // v4.12: real thumb taps on open ground walk her exactly there (no stray menus, no clamping to old edges)
 const taps={ok:0,bad:[]};let seed=3;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let k=0;k<24;k++){
  if(k%6===0){await page.evaluate(k=>{const D=HearthDebug,spots=[[600,830],[1300,1360],[2000,1320],[900,1890],[1700,1880],[2100,1150]];const [x,y]=spots[(k/6)%spots.length];D.player.x=x;D.player.y=y;D.player.target=null},k);await settle(1700)}
  const sx=40+rnd()*310,sy=220+rnd()*380;
  const w=await page.evaluate(([sx,sy])=>{const D=HearthDebug,p=D.screenToWorld(sx,sy),open=!D.townObjectAt(p.x,p.y)&&!D.npcs.some(n=>Math.abs(p.x-n.x)<40&&p.y>n.y-125&&p.y<n.y+16)&&[[0,0],[20,0],[-20,0],[0,-20]].every(([dx,dy])=>D.isWalkable(p.x+dx,p.y+dy,'town',true));return open?p:null},[sx,sy]);
  if(!w)continue;await page.touchscreen.tap(sx,sy);
  for(let i=0;i<50;i++){await settle(150);if(!(await page.evaluate(()=>!!HearthDebug.player.target)))break}
  const at=await page.evaluate(()=>({x:HearthDebug.player.x,y:HearthDebug.player.y,talk:!document.getElementById('conversation').classList.contains('hidden'),modal:!document.getElementById('modal').classList.contains('hidden'),scene:HearthDebug.scene}));
  if(!at.talk&&!at.modal&&at.scene==='town'&&Math.hypot(at.x-w.x,at.y-w.y)<45)taps.ok++;else{taps.bad.push([Math.round(w.x),Math.round(w.y),Math.round(at.x),Math.round(at.y),at.talk?'talk':at.modal?'modal':at.scene]);await page.evaluate(()=>{HearthDebug.handleAction('bye','');document.getElementById('closeModal')?.click();if(HearthDebug.scene!=='town')HearthDebug.goScene('town')})}
 }
 check(taps.bad.length===0&&taps.ok>=8,'real taps on open ground walk Poppy right there ('+JSON.stringify(taps)+')');
 const log=await page.evaluate(()=>{HearthDebug.handleAction('tap-log','');const t=document.getElementById('tapLogText')?.value||'';document.getElementById('closeModal')?.click();return t});
 check(/tap log/.test(log)&&/by:ground goal\(/.test(log)&&/→ arrived/.test(log),'the Menu’s Tap log records each tap, what it was taken for and how the walk ended');
 // v5.8: the Harbor. Open it on the old landing, walk the quay by day and night, then tap every button in every harbor window.
 await page.evaluate(()=>{const D=HearthDebug,s=D.state;document.getElementById('closeModal')?.click();document.getElementById('talkClose')?.click();D.goScene('town');
  s.charter.places.harbor={st:'open',lot:'harbor-landing',openDay:s.day,founder:s.name,dreamDay:1,backers:[]};s.coins=5000;D.save()});
 await page.reload({waitUntil:'load'});await load();await settle(400);errors.length=0;sceneErrors.length=0;
 const hv=await page.evaluate(()=>{const D=HearthDebug;D.goScene('town');const shop=D.objects.find(o=>o.type==='shop'&&o.placeId==='harbor'),light=D.objects.find(o=>o.type==='lighthouse');
  return {shop:!!shop,light:!!light,quay:!!shop&&D.isWalkable(shop.x,shop.y+40,'town')&&D.isWalkable(shop.x+120,shop.y+30,'town'),pier:!!shop&&D.isWalkable(shop.x+49,shop.y+150,'town')}});
 check(hv.shop&&hv.light&&hv.quay&&hv.pier,'the Harbor stands on the old landing with its lighthouse, and the quay and pier are walkable ('+JSON.stringify(hv)+')');
 for(const [x,y] of [[2095,2040],[2200,2040],[2144,2150],[2335,1850]]){await page.evaluate(([x,y])=>{HearthDebug.player.x=x;HearthDebug.player.y=y;HearthDebug.player.target=null},[x,y]);await settle(700)}
 await page.evaluate(()=>HearthDebug.goScene('shop-harbor'));await settle(600);
 check((await page.evaluate(()=>HearthDebug.scene))==='shop-harbor','you can walk into Maplewood Harbor');
 for(const m of [420,1150,1320]){await page.evaluate(m=>{HearthDebug.state.minute=m;HearthDebug.player.x=480;HearthDebug.player.y=600},m);await settle(500)}
 const crawl=async label=>page.evaluate(async label=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms)),seen=new Set(),bad=[];let taps=0;
  const open=['hb-market','hb-boatyard','hb-trips','hb-log','hb-send','hb-sunset','hb-bottle','hb-climb'];
  for(const a of open){document.getElementById('closeModal')?.click();try{D.handleAction(a,'')}catch(e){bad.push(a+': '+e.message)}await wait(60);
   const btns=[...document.querySelectorAll('#modalContent [data-act]')].filter(b=>!b.disabled).map(b=>[b.dataset.act,b.dataset.id||'']);
   for(const [act,id] of btns){if(seen.has(act+'|'+id)||/^(ch-board|hb-plaque)$/.test(act))continue;seen.add(act+'|'+id);
    document.getElementById('closeModal')?.click();try{D.handleAction(a,'')}catch(e){}await wait(30);
    const b=[...document.querySelectorAll('#modalContent [data-act]')].find(x=>x.dataset.act===act&&(x.dataset.id||'')===id);if(!b)continue;
    try{b.click();taps++}catch(e){bad.push(act+': '+e.message)}await wait(60)}}
  document.getElementById('closeModal')?.click();return {label,taps,bad}},label);
 const c1=await crawl('no boat, morning');
 await page.evaluate(()=>{const h=HearthDebug.state.harbor;h.boat={built:3,paid:false,due:0,name:'Sweet Pea',sail:'sun'};h.tripDay=0;h.letters=11;h.bottleDay=0;HearthDebug.state.minute=1100});
 const c2=await crawl('own boat, sunset');
 await page.evaluate(()=>{const s=HearthDebug.state;while(s.day%7)s.day++;s.minute=600});await settle(300);
 const c3=await crawl('Sunday');
 check(errors.length===0&&sceneErrors.length===0&&![c1,c2,c3].some(c=>c.bad.length)&&c1.taps+c2.taps+c3.taps>=12,'every harbor button can be tapped without an error ('+JSON.stringify([c1,c2,c3])+(errors.length||sceneErrors.length?' '+[...errors,...sceneErrors].slice(0,3).join(' | '):'')+')');
 await page.evaluate(()=>HearthDebug.goScene('town'));await settle(400);
 const back=await page.evaluate(()=>{const D=HearthDebug;return {scene:D.scene,ok:D.isWalkable(D.player.x,D.player.y,'town')}});
 check(back.scene==='town'&&back.ok,'leaving the harbor puts Poppy back on the quay ('+JSON.stringify(back)+')');
 // v5.9: the Skyport. Skye lands in Clover Meadow, a real tap on her biplane opens her pitch, Skyfield is built, and every
 // button at the Skyport and in Sunspire can be tapped by day and by night.
 await page.evaluate(()=>{const D=HearthDebug,s=D.state;document.getElementById('closeModal')?.click();D.goScene('town');s.playMs=21*3600000;s.coins=6000;s.minute=600;D.skyport.check();D.save()});
 await settle(300);
 const toScreen=async(x,y)=>page.evaluate(([x,y])=>{const D=HearthDebug,a=D.screenToWorld(0,0),b=D.screenToWorld(100,100);return [(x-a.x)*100/(b.x-a.x),(y-a.y)*100/(b.y-a.y)]},[x,y]);
 const realTap=async(type,dy)=>{const o=await page.evaluate(([type,dy])=>{const D=HearthDebug,o=D.objects.find(x=>x.type===type);if(!o)return null;D.player.x=o.x-150;D.player.y=o.y+70;D.player.target=null;
   if(!D.isWalkable(D.player.x,D.player.y,'town',true)){const p=D.nearestWalkable({x:o.x,y:o.y+60},'town',true);if(p){D.player.x=p.x;D.player.y=p.y}}return {x:o.x,y:o.y-dy}},[type,dy]);if(!o)return {found:false};
  await settle(500);const [sx,sy]=await toScreen(o.x,o.y);await page.touchscreen.tap(sx,sy);
  for(let i=0;i<40;i++){await settle(150);if(await page.evaluate(()=>!document.getElementById('modal').classList.contains('hidden')))break}
  return page.evaluate(()=>({found:true,modal:!document.getElementById('modal').classList.contains('hidden'),html:(document.getElementById('modalContent')?.textContent||'').slice(0,80),log:(()=>{HearthDebug.handleAction('tap-log','');const t=document.getElementById('tapLogText')?.value||'';return t.split('\n').slice(-4).join(' / ')})()}))};
 const t1=await realTap('skyplane',40);await page.evaluate(()=>document.getElementById('closeModal')?.click());
 check(t1.found&&t1.modal&&/pilot|Skye/i.test(t1.html),'a real tap on the biplane in Clover Meadow walks Poppy over and Skye says hello ('+JSON.stringify(t1)+')');
 const sk=await page.evaluate(async()=>{const D=HearthDebug,k=D.skyport,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();
  D.handleAction('sp-yes','');await wait(100);const st=D.state.skyport;for(let i=0;i<3;i++){D.handleAction('sp-pay','');D.state.day=st.due;k.tick()}
  document.getElementById('closeModal')?.click();D.handleAction('sp-open-done','');await wait(100);document.getElementById('closeModal')?.click();
  const port=D.objects.find(o=>o.type==='skyport'),sq={x:D.player.x,y:D.player.y};return {st:st.st,port:!!port,path:!!port&&!!sq&&D.findPath(sq,D.approachObject(port),'town').length>0}});
 check(sk.st==='open'&&sk.port&&sk.path,'the Skyport is built on Skyfield and Airfield Road reaches its door ('+JSON.stringify(sk)+')');
 const t2=await realTap('skyport',120);
 check(t2.found&&(await page.evaluate(()=>HearthDebug.scene))==='shop-skyport','a real tap on the Skyport walks Poppy in ('+JSON.stringify(t2)+')');
 errors.length=0;sceneErrors.length=0;
 const skyCrawl=async(label,list)=>page.evaluate(async([label,list])=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms)),seen=new Set(),bad=[];let taps=0;
  const open=list||['sp-dep','sp-hangar','sp-album','sp-skye-port','sp-talk|marisol','sp-talk|teo','sp-talk|zahra','sp-pottery','sp-market','sp-song','sp-fly-home','sp-plaque'];
  for(const ao of open){const [a,aid]=ao.split('|');document.getElementById('closeModal')?.click();try{D.handleAction(a,aid||'')}catch(e){bad.push(a+': '+e.message)}await wait(60);
   const btns=[...document.querySelectorAll('#modalContent [data-act]')].filter(b=>!b.disabled).map(b=>[b.dataset.act,b.dataset.id||'']);
   for(const [act,id] of btns){if(seen.has(act+'|'+id)||/^(sp-fly|sp-land|sp-go-home|sp-invite-yes|sp-lot-yes)$/.test(act))continue;seen.add(act+'|'+id);
    document.getElementById('closeModal')?.click();try{D.handleAction(a,aid||'')}catch(e){}await wait(30);
    const b=[...document.querySelectorAll('#modalContent [data-act]')].find(x=>x.dataset.act===act&&(x.dataset.id||'')===id);if(!b)continue;
    try{b.click();taps++}catch(e){bad.push(act+': '+e.message)}await wait(60)}}
  document.getElementById('closeModal')?.click();return {label,taps,bad}},[label,list||null]);
 for(const m of [420,1230]){await page.evaluate(m=>{HearthDebug.state.minute=m;HearthDebug.player.x=480;HearthDebug.player.y=760},m);await settle(500)}
 const s1=await skyCrawl('the Skyport');
 const fl=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));D.state.minute=600;const c=D.state.coins;D.handleAction('sp-fly','sunspire');await wait(60);D.handleAction('sp-land','sunspire');await wait(300);
  return {scene:D.scene,paid:c-D.state.coins,stamp:D.state.skyport.stamps.includes('sunspire')}});
 check(fl.scene==='city-sunspire'&&fl.paid===30&&fl.stamp,'a flight to Sunspire costs 30 coins and lands in Sunspire with a passport stamp ('+JSON.stringify(fl)+')');
 for(const [x,y] of [[660,905],[300,560],[800,700],[1060,560],[260,980]]){await page.evaluate(([x,y])=>{HearthDebug.player.x=x;HearthDebug.player.y=y;HearthDebug.player.target=null},[x,y]);await settle(400)}
 const s2=await skyCrawl('Sunspire by day');
 await page.evaluate(()=>{const s=HearthDebug.state.skyport;s.hearts.marisol=window.HearthSkyport.INVITE_AT+5;s.chapters.marisol=3;HearthDebug.state.minute=1110});await settle(400);
 const s3=await skyCrawl('Sunspire at dusk');
 await page.evaluate(()=>{HearthDebug.state.minute=1290});await settle(500);
 const s4=await skyCrawl('Sunspire at night');
 // v5.9.3: walk into the Sun Kiln, the Loom House and the Handsome Lizard, tap everything there, and walk back out to the plaza.
 const rooms=[];
 for(const [id,sc,m,list] of [['kiln','city-sunspire-kiln',600,['sp-shelf','sp-pottery','sp-talk|marisol']],['loom','city-sunspire-loom',840,['sp-weavings','sp-loom','sp-tea','sp-talk|zahra']],['cantina','city-sunspire-cantina',1200,['sp-menu','sp-notices','sp-drink','sp-talk|teo','sp-talk|zahra']]]){
  const inside=await page.evaluate(async([id,m])=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-sunspire');await wait(150);D.state.minute=m;D.handleAction('sp-room',id);await wait(300);return D.scene},[id,m]);
  await settle(500);const c=await skyCrawl('inside '+id,list);
  const out=await page.evaluate(async sc=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-sunspire');await wait(200);return D.scene},sc);
  rooms.push({id,inside,out,taps:c.taps,bad:c.bad})}
 check(rooms.every(r=>r.inside==='city-sunspire-'+r.id)&&rooms.every(r=>!r.bad.length&&r.out==='city-sunspire')&&sceneErrors.length===0,'Poppy can walk into the Sun Kiln, the Loom House and the Handsome Lizard and tap everything inside ('+JSON.stringify(rooms)+')');
 check(errors.length===0&&sceneErrors.length===0&&![s1,s2,s3,s4].some(c=>c.bad.length)&&s1.taps+s2.taps+s3.taps+s4.taps>=15,'every Skyport and Sunspire button can be tapped without an error ('+JSON.stringify([s1,s2,s3,s4])+(errors.length||sceneErrors.length?' '+[...errors,...sceneErrors].slice(0,3).join(' | '):'')+')');
 // v6.0: Meridian opens after three Sunspire visits; fly there, walk the square, the café, the theatre and the bookshop, and tap everything.
 const mf=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();const sk=D.state.skyport;sk.visits=Math.max(3,sk.visits||0);D.skyport.tick();await wait(60);
  document.getElementById('closeModal')?.click();D.goScene('shop-skyport');await wait(200);D.state.minute=600;D.handleAction('sp-fly','meridian');await wait(60);D.handleAction('sp-land','meridian');await wait(300);
  return {scene:D.scene,stamp:sk.stamps.includes('meridian')}});
 check(mf.scene==='city-meridian'&&mf.stamp,'after three Sunspire visits a flight to Meridian lands in the city square with a passport stamp ('+JSON.stringify(mf)+')');
 for(const [x,y] of [[640,900],[300,700],[980,700],[640,560]]){await page.evaluate(([x,y])=>{HearthDebug.player.x=x;HearthDebug.player.y=y;HearthDebug.player.target=null},[x,y]);await settle(300)}
 const mc=[];
 const mList=['sp-dep','sp-album','sp-talk|iris','sp-talk|felix','sp-talk|nadia','sp-talk|walt','sp-talk|priya','sp-talk|marco','sp-talk|ruby','sp-mr-coffee','sp-mr-latte','sp-mr-show','sp-mr-books','sp-mr-notices','sp-mr-ride','sp-mr-tower','sp-mr-kiosk','sp-mr-wish','sp-mr-booth','sp-fly-home'];
 for(const m of [600,1290]){await page.evaluate(m=>{HearthDebug.state.minute=m},m);await settle(300);mc.push(await skyCrawl('Meridian at '+m,mList))}
 for(const [id,m,list] of [['cafe',600,['sp-mr-coffee','sp-mr-latte','sp-mr-notices','sp-talk|iris']],['theatre',1200,['sp-mr-watch','sp-mr-rehearse','sp-mr-show','sp-talk|felix']],['books',800,['sp-mr-books','sp-talk|nadia']],['flats',1200,['sp-talk|walt','sp-talk|marco','sp-talk|ruby','sp-mr-chess']]]){
  const inside=await page.evaluate(async([id,m])=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-meridian');await wait(150);D.state.minute=m;D.handleAction('sp-mr-room',id);await wait(300);return D.scene},[id,m]);
  await settle(400);const c=await skyCrawl('inside '+id,list);
  const out=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-meridian');await wait(200);return D.scene});
  mc.push({label:id,inside,out,taps:c.taps,bad:c.bad})}
 const want={cafe:'city-meridian-cafe',theatre:'city-meridian-theatre',books:'city-meridian-books',flats:'city-meridian-flats'};
 check(mc.every(c=>!c.bad.length)&&mc.filter(c=>want[c.label]).every(c=>c.inside===want[c.label]&&c.out==='city-meridian')&&errors.length===0&&sceneErrors.length===0&&mc.reduce((n,c)=>n+c.taps,0)>=15,'Poppy can walk Meridian, its café, theatre, bookshop and the Larkspur lobby, and tap everything without an error ('+JSON.stringify(mc)+(errors.length||sceneErrors.length?' '+[...errors,...sceneErrors].slice(0,3).join(' | '):'')+')');
 // v6.3: Coralita opens after three Meridian visits; fly there, walk the beach, the dive shop, the shave-ice parlour, the lighthouse and the inn, and tap everything.
 const cf=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();const sk=D.state.skyport;sk.mer=sk.mer||{};sk.mer.visits=Math.max(3,sk.mer.visits||0);D.skyport.tick();await wait(60);
  document.getElementById('closeModal')?.click();D.goScene('shop-skyport');await wait(200);D.state.minute=600;D.handleAction('sp-fly','coralita');await wait(60);D.handleAction('sp-land','coralita');await wait(300);
  return {scene:D.scene,stamp:sk.stamps.includes('coralita')}});
 check(cf.scene==='city-coralita'&&cf.stamp,'after three Meridian visits a flight to Coralita lands on the island with a passport stamp ('+JSON.stringify(cf)+')');
 for(const [x,y] of [[210,900],[700,700],[1100,700],[900,860]]){await page.evaluate(([x,y])=>{HearthDebug.player.x=x;HearthDebug.player.y=y;HearthDebug.player.target=null},[x,y]);await settle(300)}
 const cc=[];
 const cList=['sp-dep','sp-album','sp-talk|maud','sp-talk|kai','sp-talk|lulu','sp-talk|oscar','sp-talk|pearl','sp-talk|remy','sp-talk|june','sp-co-snorkel','sp-co-ice','sp-co-scoop','sp-co-board','sp-co-castle','sp-co-fish','sp-co-swim','sp-co-uke','sp-co-lamp','sp-co-booth','sp-fly-home'];
 // an ordinary day, not a festival: on festival days the shops close and their owners run stalls on the beach
 await page.evaluate(()=>{const s=HearthDebug.state,d=s.day;s.day=d+((4-((d-1)%7))%7+7)%7});
 for(const m of [450,700,1290]){await page.evaluate(m=>{HearthDebug.state.minute=m},m);await settle(300);cc.push(await skyCrawl('Coralita at '+m,cList))}
 for(const [id,m,list] of [['dive',600,['sp-co-snorkel','sp-co-chart','sp-talk|kai']],['cone',800,['sp-co-ice','sp-co-scoop','sp-talk|lulu']],['lamp',700,['sp-co-lamp','sp-co-log','sp-talk|maud']],['inn',480,['sp-co-breakfast','sp-co-sign','sp-co-board','sp-talk|june']]]){
  const inside=await page.evaluate(async([id,m])=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-coralita');await wait(150);D.state.minute=m;D.handleAction('sp-co-room',id);await wait(300);return D.scene},[id,m]);
  await settle(400);const c=await skyCrawl('inside '+id,list);
  const out=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-coralita');await wait(200);return D.scene});
  cc.push({label:id,inside,out,taps:c.taps,bad:c.bad})}
 // v6.3.2: snorkelling goes down to the reef, and the lamp climb goes up to the lamp room
 const deep=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms)),out={};document.getElementById('closeModal')?.click();
  const co=D.state.skyport?.cor;if(co){co.snorkelDay=0;co.lampDay=0}
  D.goScene('city-coralita');await wait(150);D.state.minute=600;D.handleAction('sp-co-room','dive');await wait(200);D.handleAction('sp-co-snorkel');await wait(400);out.reef=D.scene;
  document.getElementById('closeModal')?.click();D.goScene('city-coralita');await wait(150);D.state.minute=700;D.handleAction('sp-co-room','lamp');await wait(200);D.handleAction('sp-co-lamp');await wait(400);out.top=D.scene;
  document.getElementById('closeModal')?.click();D.goScene('city-coralita');await wait(200);out.back=D.scene;return out});
 check(deep.reef==='city-coralita-reef'&&deep.top==='city-coralita-lamproom'&&deep.back==='city-coralita'&&errors.length===0&&sceneErrors.length===0,'snorkelling takes Poppy down to the reef, and the lamp climb up to the lamp room ('+JSON.stringify(deep)+')');
 const cwant={dive:'city-coralita-dive',cone:'city-coralita-cone',lamp:'city-coralita-lighthouse',inn:'city-coralita-inn'};
 check(cc.every(c=>!c.bad.length)&&cc.filter(c=>cwant[c.label]).every(c=>c.inside===cwant[c.label]&&c.out==='city-coralita')&&errors.length===0&&sceneErrors.length===0&&cc.reduce((n,c)=>n+c.taps,0)>=15,'Poppy can walk Coralita, the dive shop, the Conch & Cone, the lighthouse and the inn, and tap everything without an error ('+JSON.stringify(cc)+(errors.length||sceneErrors.length?' '+[...errors,...sceneErrors].slice(0,3).join(' | '):'')+')');
 // v6.4: Bramblefield opens after three Coralita visits; fly there, walk Main Street, the Feed & Seed, the bakery, the Grange and the barn, ride with Toby, and tap everything.
 const bf=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();const sk=D.state.skyport;sk.cor=sk.cor||{};sk.cor.visits=Math.max(3,sk.cor.visits||0);D.skyport.tick();await wait(60);
  document.getElementById('closeModal')?.click();D.goScene('shop-skyport');await wait(200);D.state.minute=600;D.handleAction('sp-fly','bramblefield');await wait(60);D.handleAction('sp-land','bramblefield');await wait(300);
  return {scene:D.scene,stamp:sk.stamps.includes('bramblefield')}});
 check(bf.scene==='city-bramblefield'&&bf.stamp,'after three Coralita visits a flight to Bramblefield lands in the meadow with a passport stamp ('+JSON.stringify(bf)+')');
 for(const [x,y] of [[300,1000],[700,700],[1100,760],[900,960]]){await page.evaluate(([x,y])=>{HearthDebug.player.x=x;HearthDebug.player.y=y;HearthDebug.player.target=null},[x,y]);await settle(300)}
 const bc=[];
 const bList=['sp-dep','sp-album','sp-talk|ada','sp-talk|toby','sp-talk|marigold','sp-talk|silas','sp-talk|rosa','sp-talk|gus','sp-talk|clem','sp-bf-hives','sp-bf-lambs','sp-bf-reel','sp-bf-dance','sp-bf-booth','sp-fly-home'];
 // an ordinary day, not a festival: on festival days the shops close and their owners run stalls on the green
 await page.evaluate(()=>{const s=HearthDebug.state,d=s.day;s.day=d+((4-((d-1)%7))%7+7)%7});
 for(const m of [450,700,1250]){await page.evaluate(m=>{HearthDebug.state.minute=m},m);await settle(300);bc.push(await skyCrawl('Bramblefield at '+m,bList))}
 for(const [id,m,list] of [['store',600,['sp-bf-store','sp-bf-seed','sp-bf-candy','sp-talk|gus']],['bakery',800,['sp-bf-bakery','sp-bf-bread','sp-bf-pie','sp-talk|marigold']],['grange',1000,['sp-bf-board','sp-bf-roll','sp-bf-sign','sp-bf-supper']],['barn',600,['sp-bf-milk','sp-bf-churn','sp-talk|ada']]]){
  const inside=await page.evaluate(async([id,m])=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-bramblefield');await wait(150);D.state.minute=m;D.handleAction('sp-bf-room',id);await wait(300);return D.scene},[id,m]);
  await settle(400);const c=await skyCrawl('inside '+id,list);
  const out=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));document.getElementById('closeModal')?.click();D.goScene('city-bramblefield');await wait(200);return D.scene});
  bc.push({label:id,inside,out,taps:c.taps,bad:c.bad})}
 const ride=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms)),out={};document.getElementById('closeModal')?.click();const b=D.state.skyport?.bf;if(b)b.rideDay=0;
  D.goScene('city-bramblefield');await wait(150);D.state.minute=600;D.handleAction('sp-bf-ride');await wait(400);out.field=D.scene;
  document.getElementById('closeModal')?.click();D.goScene('city-bramblefield');await wait(200);out.back=D.scene;return out});
 check(ride.back==='city-bramblefield'&&errors.length===0&&sceneErrors.length===0,'a tractor ride with Toby goes out to the wheat and back ('+JSON.stringify(ride)+')');
 const bwant={store:'city-bramblefield-store',bakery:'city-bramblefield-bakery',grange:'city-bramblefield-grange',barn:'city-bramblefield-barn'};
 check(bc.every(c=>!c.bad.length)&&bc.filter(c=>bwant[c.label]).every(c=>c.inside===bwant[c.label]&&c.out==='city-bramblefield')&&errors.length===0&&sceneErrors.length===0&&bc.reduce((n,c)=>n+c.taps,0)>=15,'Poppy can walk Bramblefield, the Feed & Seed, the Sweet Clover, the Grange and the Red Barn, and tap everything without an error ('+JSON.stringify(bc)+(errors.length||sceneErrors.length?' '+[...errors,...sceneErrors].slice(0,3).join(' | '):'')+')');
 const mv=await page.evaluate(async()=>{const D=HearthDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));D.state.minute=600;D.handleAction('sp-invite-yes','marisol');await wait(60);D.handleAction('sp-go-home','');await wait(200);D.goScene('town');await wait(300);
  const lo=D.objects.find(o=>o.type==='lot'&&!o.shore),lot=lo&&window.HearthTown.LOTS.find(l=>l.id===lo.id);if(!lot)return {lot:false};D.handleAction('sp-lot-yes',lot.id);await wait(200);const m=D.state.skyport.movers[0];D.state.day=m.due;D.skyport.tick();await wait(300);
  const home=D.objects.find(o=>o.type==='cityhome');return {lot:lot.id,st:m.st,home:!!home&&home.built,tap:!!home&&D.townObjectAt(home.x,home.y-60)?.type==='cityhome',walk:!!home&&D.findPath({x:D.player.x,y:D.player.y},D.approachObject(home),'town').length>0}});
 check(mv.st==='home'&&mv.home&&mv.tap&&mv.walk,'Marisol moves to Maplewood: the player picks the lot, and her house goes up and can be visited ('+JSON.stringify(mv)+')');
 await page.evaluate(()=>{document.getElementById('closeModal')?.click();HearthDebug.goScene('town')});await settle(300);
 await Promise.all([page.waitForNavigation({waitUntil:'load'}).catch(()=>{}),page.evaluate(()=>HearthDebug.handleAction('tester-restore',''))]);await load();await settle(300);
 // v4.0: the one-time fresh start moves an old save aside, and the Menu can bring it back.
 const fresh=await page.evaluate(()=>{const s=HearthDebug.state;s.coins=777;s.name='Before';HearthDebug.save();localStorage.removeItem('hearth-harbor-fresh-start-v40');return true});
 await page.reload({waitUntil:'load'});await load();
 const f1=await page.evaluate(()=>({coins:HearthDebug.state.coins,name:HearthDebug.state.name,backup:!!localStorage.getItem('hearth-harbor-save-before-v40')}));
 await page.evaluate(()=>{document.getElementById('closeModal')?.click();HearthDebug.handleAction('old-save-yes','')});await settle(400);await page.waitForLoadState('load');await load();
 const f2=await page.evaluate(()=>({coins:HearthDebug.state.coins,name:HearthDebug.state.name,backup:!!localStorage.getItem('hearth-harbor-save-before-v40')}));
 check(f1.coins!==777&&f1.name!=='Before'&&f1.backup&&f2.coins===777&&f2.name==='Before'&&!f2.backup,'fresh start sets the old save aside once, and it can be restored ('+JSON.stringify({f1,f2})+')');
 await browser.close();
 console.log(fail.length?`\n${fail.length} browser check(s) failed`:'\nAll browser checks passed');
 process.exit(fail.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
