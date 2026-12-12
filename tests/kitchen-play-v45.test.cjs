/* Hearth & Harbor v4.5 — cooking steps and café shifts as real skill games. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const src=read('kitchen-play-v45.js'),kitchen=read('kitchen.js'),cafe=read('cafe-work-v2524.js'),index=read('index.html');
test('every recipe step has a skill game, and scores feed the kitchen’s own quality system',()=>{
 const env={window:{}};vm.runInNewContext(kitchen,env);vm.runInNewContext(src,env);
 const K=env.window.HearthKitchen,P=env.window.HearthKitchenPlay;
 const kinds=new Set(Object.values(K.RECIPES).flatMap(r=>r.steps));
 for(const k of kinds)assert.ok(P.GAME[k],'a game for '+k);
 assert.ok(src.includes("if(self.session===s)self.complete(clamp(score,0,100))"),'scores go through kitchen.complete');
 assert.ok(kitchen.includes('window.HearthKitchen.RECIPES=RECIPES;window.HearthKitchen.STEP=STEP;'));
 assert.ok(index.indexOf('kitchen-play-v45.js')>index.indexOf('kitchen.js?'),'loads after the kitchen');
});
test('games end on their own: threading has a time limit, closing the window stops cleanly',()=>{
 assert.ok(src.includes("if(!end){t+=dt;if(t>22)end=.01}"),'threading cannot stall');
 assert.ok(src.includes("if(!cv.isConnected){finished=true;return}"));
 assert.ok(src.includes("done:score=>{if(score===null){self.abandon?.();return}"),'Stop cooking ends the recipe');
});
test('the café shift is an order rush; pay, records and the work goal stay in the café module',()=>{
 assert.ok(src.includes('function cafeRush(o){'));
 assert.ok(cafe.includes("if(window.HearthKitchenPlay){const paid=!paidToday();return window.HearthKitchenPlay.cafeRush({showModal,paid,done:res=>rushDone(res,paid)})}"));
 assert.ok(cafe.includes('pay=15+res.earned+res.tips;'),'wage plus sales plus tips');
 assert.ok(cafe.includes("r.shiftDay=state().day;r.shifts=clamp(r.shifts+1,0,9999);"),'one paid shift a day is recorded');
 assert.ok(cafe.includes('api.onPaidShift?.()'),'counts for the work goal');
 assert.ok(src.includes('const pay=c.order.length*4,tip=Math.round(c.left/c.pat*c.order.length*3);'),'quick service earns bigger tips');
});
