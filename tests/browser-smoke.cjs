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
 page.on('pageerror',e=>errors.push(e.message));
 const settle=ms=>page.waitForTimeout(ms);
 const load=async()=>{await page.waitForLoadState('load');await page.waitForFunction(()=>window.HearthDebug&&document.getElementById('loading').classList.contains('hidden'),null,{timeout:30000})};
 await page.goto(url,{waitUntil:'load'});await load();await settle(500);
 check(errors.length===0,'page loads without script errors'+(errors.length?': '+errors.join(' | '):''));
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
 await page.evaluate(()=>HearthDebug.handleAction('tester-restore',''));await settle(500);
 await browser.close();
 console.log(fail.length?`\n${fail.length} browser check(s) failed`:'\nAll browser checks passed');
 process.exit(fail.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
