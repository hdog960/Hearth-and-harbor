/* Hearth & Harbor v4.1 — naps happen in bed, nights can end in sleep, and chats start simple. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('game.js'),art=read('pixel-art-v32.js');
test('a nap in the cottage shows Poppy lying in the bed, eyes closed, with drifting Zs',()=>{
 assert.match(art,/function drawSleeper\(g,o,bx,by,t\)\{/);
 assert.ok(art.includes("charCanvas(o,'front',0,'happy')||charCanvas(o,'front',0,'neutral')"),'closed eyes');
 assert.ok(art.includes("g.drawImage(sheets.home,sx,sy+19,w,h-19,ox,oy+19*ART,w*ART,(h-19)*ART);"),'quilt over the shoulders');
 assert.ok(game.includes("window.HearthPixel?.drawSleeper(ctx,playerDef(),332,430,tick)"),'the same spot the bed is drawn');
 assert.ok(game.includes("drawFurniture(g,'bed',332,430)"));
 assert.ok(game.includes("if(!asleep)drawCharacter(ctx,playerDef()"),'no standing Poppy while asleep');
});
test('from evening on, the bed offers sleeping until 6 AM, which starts the next day',()=>{
 assert.match(game,/function evening\(\)\{const h=Math\.floor\(state\.minute\/60\);return h>=19\|\|h<5\}/);
 assert.ok(game.includes("else if(near.kind==='rest')bedChoice();"));
 assert.ok(game.includes("const toMorning=(state.minute>=360?1440-state.minute:0)+360-(state.minute<360?state.minute:0);"));
 assert.ok(game.includes("if(a.where==='home'){runOwnHomeAction(a.kind);if(a.sleep)sleepUntilMorning();nextOwnHomeAction()}"));
 assert.ok(read('comforts-v41.css').includes('body.hh-sleeping #scene{filter:brightness(.25)'));
});
test('a conversation opens with Chat, at most one highlighted option, a gift, More and goodbye',()=>{
 assert.ok(game.includes(":[['chat','💬 Chat'],...ex.slice(0,1).map(([a,l])=>[a,l,'talk-special']),['gift','🎁 Give a gift'],['more-talk',fresh.length?'✨ More · NEW':'✨ More',fresh.length?'talk-new':''],['bye','See you!']];"));
 assert.ok(game.includes("const options=mode==='more'?[...ex.slice(1),...(n?talkUnlocked(n):[])"),'nothing is lost: the rest lives under More, opening up over time (v4.11)');
 assert.ok(!/options\.splice\(1,0,/.test(game.slice(game.indexOf('function talkChoices'),game.indexOf('function talkChoices')+4000)));
});
