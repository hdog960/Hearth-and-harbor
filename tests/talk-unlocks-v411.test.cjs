/* Hearth & Harbor v4.11 — conversations open up as you spend days with each neighbour. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const game=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),css=fs.readFileSync(path.join(__dirname,'..','comforts-v41.css'),'utf8');
const table=game.slice(game.indexOf('const TALK_UNLOCKS=['),game.indexOf('];',game.indexOf('const TALK_UNLOCKS=['))+2);
const rows=[...table.matchAll(/\['([a-z-]+)','[^']+',(\d+),(\d+)(,n=>[^\]]+)?\]/g)].map(m=>({act:m[1],days:+m[2],hearts:+m[3],cond:!!m[4]}));
test('a first meeting offers only the basics; everything else opens one day at a time',()=>{
 const first=rows.filter(r=>r.days<=1&&!r.cond).map(r=>r.act);assert.deepEqual(first,['ask']);
 const ladder=rows.filter(r=>!r.cond).sort((a,b)=>a.days-b.days);
 assert.deepEqual(ladder.map(r=>r.act),['ask','join','compliment','discover','help','invite','housemate','romance-menu']);
 assert.ok(ladder.at(-1).days>=7,'the deepest talks wait for a week together');
 for(const r of ladder.slice(1))assert.ok(r.days>=2,'nothing but the basics on day one: '+r.act);
});
test('talks that always needed friendship still need it, and situational talks only appear when they apply',()=>{
 const by=Object.fromEntries(rows.map(r=>[r.act,r]));
 assert.equal(by.invite.hearts,20);assert.equal(by.housemate.hearts,25);
 assert.ok(by['about-partner'].cond&&by.mediate.cond);
 assert.ok(game.includes("['about-partner','💕 Ask about their partner',3,0,n=>!!partnerFor(n.id)]"));
 assert.ok(game.includes("['mediate','🕊️ Make peace',3,0,n=>!!strainedNeighbor(n.id)]"));
});
test('a new day together is counted when you stop to talk, and the player is told what opened',()=>{
 assert.ok(game.includes('const opened=spendDayWith(n);if(opened.length&&daysWith(n)>1)notify('));
 assert.ok(game.includes('k.n=Math.min(999,k.n+1);k.last=state.day;'));
 assert.ok(game.includes("res.knownDays=Object.fromEntries("),'days together are saved and sanitised');
 assert.ok(game.includes('res.knownDays[id]={n:Math.min(7,Math.ceil((res.relations[id]||0)/12)),last:0}'),'older saves keep the talks their friendships earned');
});
test('new talks wear a NEW tag until seen, and More says what opens next',()=>{
 assert.ok(game.includes("fresh.includes(a)?'talk-new':''"));assert.ok(game.includes('<p class="talk-next">🔒 <b>${next[1]}</b> opens ${parts.join'));
 assert.ok(css.includes('#talkActions .talk-new::after{content:"NEW"')&&css.includes('#talkActions .talk-next{grid-column:1/-1'));
 assert.ok(css.includes('@media (prefers-reduced-motion:reduce){#talkActions .talk-new{animation:none}}'));
});
