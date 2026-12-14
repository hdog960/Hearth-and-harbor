/* Hearth & Harbor v5.8 — The Harbor: Maplewood Harbor on Mirror Lake, built through the Village Charter.
 *   In the village: the old landing by the dock (weathered posts in the reeds) becomes a harbormaster's house on
 *     the water, a quay joined to the old dock, a pier with boats tied along it, and a lighthouse on the point.
 *   On the quay (scene 'shop-harbor', kept by Captain Arlo Moss):
 *     the fish market (mornings): the morning catch and chowder fixings for your pantry;
 *     the boatyard: build a boat of your own in three stages, then name it and choose its sail;
 *     one trip on the water a day: row to the island to beachcomb (12 shore treasures), a sunset sail with your
 *       partner, a friend or one of the children, or crayfish pots set one day and hauled the next;
 *       before you have a boat, Captain Moss ferries you to the island;
 *     messages in bottles: a bottle washes up every few days (twelve letters from Nell, coming up the river in a
 *       boat with a yellow sail), and you can send one of your own and get a reply;
 *     the lighthouse: climb it once a day for the view (one for each season);
 *     the lantern float on summer evenings, once a year; a tall ship at anchor on Sundays.
 * Saved as state.harbor. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const ids=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&(!ok||ok(x))))].slice(0,60):[];
// ---------------------------------------------------------------- content
const MOSS={name:'Captain Moss',skin:'#e9b48f',hair:'#e3e1e8',outfit:'#2f4f78',kind:'sweater',style:0};
const BOAT_STAGES=[['Laying the keel',90,1],['Planking the hull',120,1],['Mast, sail and a coat of paint',150,1]];
const BOAT_NAMES=['Little Wren','Sea Biscuit','Morning Star','The Dandelion','Lily Pad','Bumblebee','Sweet Pea','Puddle Jumper'];
const SAILS=[['cream','Cream','#fbf2df'],['rose','Rose','#f39aa8'],['sky','Sky blue','#a9c6f7'],['sun','Sunflower','#f4d05c'],['mint','Mint','#a6f0d8'],['lilac','Lilac','#c3aef0']];
const TREASURES=[['seaglass','🔷','Blue sea glass'],['greenglass','🟢','Green sea glass'],['shell','🐚','A spiral snail shell'],['feather','🪶','A heron feather'],
 ['stone','🪨','A perfect skipping stone'],['horse','🐴','Driftwood shaped like a horse'],['key','🗝️','A tiny brass key'],['float','🫧','An old glass fishing float'],
 ['heart','❤️','A heart-shaped pebble'],['plate','🍽️','A piece of blue willow plate'],['coin','🪙','A very old coin'],['pearl','🦪','A freshwater pearl']];
const LETTERS=[
 'To whoever finds this: hello! My name is Nell. My grandad always said that if you put a kind wish in a bottle, the water takes it somewhere kind. Let’s see if he was right.',
 'Dear whoever-you-are, it has rained for three days, so here is another. Grandad left me his little sailboat. Honestly, she is more holes than boat. I’m going to fix her up.',
 'Dear friend (can I call you that?), I found Grandad’s old logbook in the locker. The first page says: “Born at Maplewood, by the old landing. Ran away to sea at fifteen. Sorry, Mum.” Ha!',
 'Dear friend, new planks on the hull today. My hands are covered in tar and I have never been happier. Grandad used to sing while he worked. I don’t know the words, so I hum.',
 'Dear friend, a question. Is there still a Maplewood? Grandad said it had a lake like a mirror and a landing where the boats tied up. If you know it, tell the lake I said hello.',
 'Dear friend, I painted her name on the stern today: Marigold, after my grandma. The letters are a bit wobbly. So am I. It has been a whole year without Grandad.',
 'Dear friend, the sail is sewn! Yellow, like a buttercup. My neighbour says it is “a bit much.” My neighbour is wrong.',
 'Dear friend, more from the logbook. Grandad had a little brother he never stopped missing. Nearly every page says “I should write to Arlo.” He never did. I wonder what became of Arlo.',
 'Dear friend, I’ve decided. I’m going to sail Marigold up the river and find Maplewood, if it is still there. Grandad never went back. Somebody should.',
 'Dear friend, I’m on my way! The river is slow and green and full of herons. I sleep in the boat under the stars. If you ever see a yellow sail, that is me.',
 'Dear friend, I think I’m close. A man at the lock says there is a harbor up ahead, a new one, with a lighthouse. A new harbor! Imagine.',
 'Dear friend, look up from this letter. Down at the pier. The little boat with the yellow sail. That’s me. Will you come and say hello? Nell'];
const NOTES=['A child’s drawing of a duck in a hat, signed “Pip, age 6”.','A pressed four-leaf clover and the words “for luck, from a stranger”.','A shopping list: eggs, string, one (1) good idea.',
 'A note that just says “You are doing better than you think.”','A tiny map of the river with a heart drawn on Mirror Lake.','A poem about herons, three lines long and perfect.',
 'A recipe for blackberry crumble, “tried and true”, with a coin taped inside.','A drawing of a very fat cat in a boat. “This is Admiral. Say hello.”'];
const SEND=[['hello','👋','Hello from Maplewood!','A cheerful hello and a little drawing of the harbor.'],['wish','🌟','A good wish','“I hope your day is a very good one, whoever you are.”'],
 ['recipe','🥧','A favourite recipe','Written out in your best handwriting.'],['secret','🤫','A small secret','Something you’ve never told anyone. The water will keep it.']];
const REPLIES={hello:'“Hello back from the river! We waved at a heron for you.” A drawing of three children on a jetty comes with it.',
 wish:'“Your wish came on the worst day of my month and made it the best one. Thank you.” Tucked inside: a pressed violet.',
 recipe:'“We made your recipe and the whole family wants it every Sunday now!” They sent theirs back: honey cake, with a coin for luck.',
 secret:'“Your secret is safe. Here’s mine: I talk to my tomatoes. They are doing very well.”'};
const VIEWS=['Blossom drifts across Maplewood like pink snow. From up here you can see every garden in the village.','The lake glitters all the way out to the island, and somebody on the quay is laughing.',
 'The woods around Maplewood are red and gold, and the first chimneys are starting to smoke.','Snow on every roof. The whole village looks like a cake somebody iced with great care.'];
const CATCH=['trout','perch','pike','char'],RARE_SEEDS=['starberry','moonmelon','sunpetal'];
const SHIP=[['seeds','🌱','Seeds from far away',45,'3 rare seeds for your farm'],['spice','🧂','Sea salt and spices',20,'herbs and onions for your pantry'],['bottle','⛵','A ship in a bottle',80,'a keepsake for the Harbor Log']];
const W=960,H=900,QUAY=450;
// ---------------------------------------------------------------- saving
function clean(raw){const r=obj(raw)?raw:{},b=obj(r.boat)?r.boat:{};
 return {seen:r.seen===true,
  boat:{built:num(b.built,0,3),paid:b.paid===true&&num(b.built,0,3)<3,due:num(b.due,0,99999),name:BOAT_NAMES.includes(b.name)?b.name:'',sail:SAILS.some(s=>s[0]===b.sail)?b.sail:'cream'},
  tripDay:num(r.tripDay,0,99999),treasures:ids(r.treasures,x=>TREASURES.some(t=>t[0]===x)),letters:num(r.letters,0,LETTERS.length),nell:r.nell===true,notes:num(r.notes,0,9999),
  bottleDay:num(r.bottleDay,0,99999),sent:obj(r.sent)&&SEND.some(s=>s[0]===r.sent.msg)?{msg:r.sent.msg,day:num(r.sent.day,0,99999)}:null,replies:num(r.replies,0,9999),
  pots:num(r.pots,0,99999),hauls:num(r.hauls,0,9999),sails:num(r.sails,0,9999),climbDay:num(r.climbDay,0,99999),views:ids(r.views,x=>/^[0-3]$/.test(x)),
  fishDay:num(r.fishDay,0,99999),fishBought:ids(r.fishBought,x=>x==='catch'||x==='chowder'),lanternYear:num(r.lanternYear,0,999),lanterns:num(r.lanterns,0,999),
  shipDay:num(r.shipDay,0,99999),shipBought:ids(r.shipBought,x=>SHIP.some(s=>s[0]===x)),keepsakes:ids(r.keepsakes,x=>x==='bottle'||x==='compass')}}
// ---------------------------------------------------------------- the village: the old landing, the building site, the harbor
// R draws in art pixels (3 game units) from the landing's top-left; the house is 66 × 63, the quay and pier run beyond it.
function boatArt(R,P,x,y,hull,trim,o={}){// a little boat seen from above, bow to the south (into the lake)
 const rows=[[3,0],[2,1],[1,2],[1,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[0,11],[1,12],[1,13],[2,14],[3,15],[4,16]],BW=11;
 R(P.a1,x+1,y+17,BW-2,2);for(const [i,r] of rows)R(P.out,x+i-1,y+r,BW-2*i+2,1);for(const [i,r] of rows.slice(1,-1))R(r<3?trim:hull,x+i,y+r,BW-2*i,1);
 for(const [i,r] of rows.slice(2,-2))R(P.w3,x+i+1,y+r,BW-2*i-2,1);R(P.w1,x+2,y+5,BW-4,1);R(P.w1,x+2,y+11,BW-4,1);
 if(o.sail){R(P.out,x+4,y+2,3,13);R(o.sail,x+5,y+3,1,11);R(P.out,x+5,y+1,1,1);R(o.flag||P.r2,x+6,y,2,1)}}// a furled sail along the boom
// v5.8.1: a sign plaque sized to its words. In-world text uses the hand-made pixel typeface, whose small
// letters are 5 art pixels (15 world) tall and 4 art pixels (12 world) apiece, so a plaque is measured, never guessed.
function plaque(g,lines,cx,top,{edge,bg,fg}){lines=[].concat(lines);g.save();g.font='9px sans-serif';g.textAlign='left';g.textBaseline='top';
 const ws=lines.map(t=>Math.ceil(g.measureText(t).width/3)*3),w=Math.max(...ws),h=lines.length*15+(lines.length-1)*6;
 const left=Math.round((cx-w/2)/3)*3;g.fillStyle=edge;g.fillRect(left-6,top,w+12,h+12);g.fillStyle=bg;g.fillRect(left-3,top+3,w+6,h+6);
 g.fillStyle=fg;lines.forEach((t,i)=>g.fillText(t,Math.round((left+(w-ws[i])/2)/3)*3,top+6+i*21));g.restore();return {left:left-6,right:left+w+6,bottom:top+h+12}}
function drawLanding(g,o,tick,{R,P,choosing,sign}){
 const night=(()=>{const m=(root.__hhMinute?.()??720)%1440;return m>=1110||m<360})();
 const posts=(c,list,top)=>{for(const [x,y,h] of list){R(P.a2,x-2,y+1,6,1);R(P.out,x-1,y-h-1,4,h+2);R(c,x,y-h,2,h);R(top||P.w4,x,y-h,2,1)}};
 if(o.type==='lot'){// weathered posts where the boats once tied up, reeds, and a faded sign
  posts(P.s1,[[2,66,6],[11,67,5],[20,66,7],[31,67,4],[42,66,6],[53,67,5],[64,66,6],[46,76,5],[46,87,6],[47,98,3]],P.s3);
  R(P.out,7,62,12,3);R(P.s2,8,63,10,1);R(P.out,40,60,10,3);R(P.s2,41,61,8,1);// the last planks, still clinging on
  for(let i=0;i<9;i++){const sway=Math.round(Math.sin(tick*1.4+i));R(P.l1,-4+i*3+sway,38-(i%3),1,6);R(P.l3,-4+i*3+sway,37-(i%3),1,2)}
  R(P.out,14,30,15,9);R(P.p2,15,31,13,7);R(P.p1,16,33,11,1);R(P.p1,16,35,8,1);R(P.out,20,39,2,6);
  if(choosing){const bob=Math.round(Math.sin(tick*4)*1.5);for(const [fx,fy] of [[2,62],[64,62]]){R(P.out,fx,fy-8+bob,1,8);R(P.gold,fx+1,fy-8+bob,4,3)}}
  return}
 const stage=o.type==='shop'?4:o.stage;// site: 0 piles, 1 the quay, 2 the house frame, 3 finished (ribbon)
 // piles under the house and the quay
 const pile=[];for(let x=-16;x<=100;x+=12)pile.push([x,81,3]);for(let y=86;y<=124;y+=9){pile.push([42,y,3]);pile.push([56,y,3])}for(let x=4;x<=62;x+=10)pile.push([x,63,2]);
 posts(stage>=1?P.w1:P.w3,pile.map(([x,y,h])=>[x,y,h+2]));
 if(stage===0){R(P.out,70,60,22,10);R(P.w2,71,61,20,8);R(P.out,78,44,3,17);R(P.w1,79,45,1,15);R(P.s1,74,44,11,3);R(P.s2,76,47+Math.round(Math.abs(Math.sin(tick*2))*8),7,4)}// a pile-driver raft
 if(stage>=1){// the quay along the front, joined to the old dock, and the pier out into the lake
  R(P.out,-20,62,122,19);for(let y=63;y<80;y+=3){R((y/3|0)%2?P.w2:P.w3,-19,y,120,2);R(P.w1,-19,y+2,120,1)}R(P.w0,-19,79,120,1);
  R(P.out,41,80,17,44);for(let x=42;x<57;x+=3){R((x/3|0)%2?P.w2:P.w3,x,80,2,43);R(P.w1,x+2,80,1,43)}R(P.w0,42,122,15,1);
  for(const [x,y] of [[-18,79],[2,79],[22,79],[62,79],[82,79],[99,79],[41,100],[56,100],[41,121],[56,121]]){R(P.out,x-1,y-2,3,4);R(P.w0,x,y-1,1,2)}}
 if(stage>=2&&stage<3){// the timber frame of the harbormaster's house
  for(const px of [4,18,32,46,60]){R(P.out,px-1,16,3,46);R(P.w2,px,17,1,44)}R(P.out,2,15,62,3);R(P.w1,3,16,60,1);R(P.out,2,38,62,2);R(P.w1,3,38,60,1);
  for(let i=0;i<12;i++){R(P.w1,6+i*2,15-i,2,1);R(P.w1,58-i*2,15-i,2,1)}}
 if(stage<3){plaque(g,String(sign||'harbor').toUpperCase(),o.x-99+94*3,o.y-189+48*3,{edge:P.out,bg:P.c3,fg:P.out});return}
 // ---- the finished harbor
 // moored boats between the old dock and the pier, and one tied off the pier's far side
 const bob=k=>Math.round(Math.sin(tick*1.5+k*1.7));
 boatArt(R,P,-8,84+bob(0),P.r1,P.r2);boatArt(R,P,10,85+bob(1),P.a1,P.c3);boatArt(R,P,26,84+bob(2),P.h1,P.gold,{sail:P.c3,flag:P.a2});
 const own=root.__hhOwnBoat?.();if(own)boatArt(R,P,60,86+bob(3),P.c3,P.a1,{sail:own,flag:P.r2});
 // the harbormaster's house, on the water
 R(P.out,1,55,64,9);R(P.s2,2,56,62,7);R(P.s3,2,56,62,1);for(let x=4;x<64;x+=8)R(P.s1,x,59,1,4);
 R(P.out,2,30,44,27);R(P.c3,3,31,42,25);for(let y=34;y<56;y+=3)R(P.c2,3,y,42,1);
 R(P.out,0,10,48,22);for(let r=0;r<7;r++)R(r%2?P.a1:P.a2,1+r*2,11+r*3,46-r*4,3);R(P.a0,3,30,42,1);
 R(P.out,19,2,10,10);R(P.c3,20,3,8,9);R(P.a1,20,3,8,2);R(P.t3,22,6,4,4);R(P.out,23,-6,1,8);
 const wave=Math.round(Math.sin(tick*5)*1);R(P.r2,24,-6,5,2);R(P.c3,24+wave+3,-5,2,1);// the harbor flag
 R(P.out,6,36,10,10);R(night?P.warm:P.t3,7,37,8,8);R(P.c3,10,37,1,8);R(P.c3,7,40,8,1);
 R(P.out,32,36,10,10);R(night?P.warm:P.t3,33,37,8,8);R(P.c3,36,37,1,8);R(P.c3,33,40,8,1);
 R(P.out,18,38,12,19);R(P.a0,19,39,10,18);R(P.a1,20,40,8,7);R(P.gold,27,48,1,2);
 plaque(g,'HARBOR',o.x-99+24*3,o.y-189+24*3,{edge:P.out,bg:P.w4,fg:P.out});
 R(P.out,44,40,6,6);R(P.r2,45,41,4,4);R(P.c3,46,42,2,2);R(P.c3,45,42,1,2);// a life ring by the door
 // the fish market shed on the right
 R(P.out,46,30,20,27);R(P.w3,47,31,18,25);for(let x=48;x<65;x+=4)R(P.w2,x,31,1,25);
 R(P.out,45,28,22,8);for(let i=0;i<6;i++)R(i%2?P.c3:P.r2,46+i*3.5|0,29,4,6);for(let i=0;i<6;i++)R(i%2?P.c3:P.r2,46+i*3.5|0,35,3,2);
 R(P.out,47,46,18,9);R(P.w1,48,47,16,7);R(P.a4,48,47,16,2);for(let i=0;i<4;i++){R(P.s3,49+i*4,48,3,1);R(P.out,49+i*4,48,1,1)}
 R(P.out,48,52,6,4);R(P.w2,49,53,4,2);R(P.out,57,52,7,4);R(P.r1,58,53,5,2);// crates and a buoy
 // bunting along the quay, and lamps at the pier's head and end
 for(let i=0;i<20;i++){const x=-18+i*6;R(i%3===0?P.r2:i%3===1?P.gold:P.a2,x,67+((i%2)?1:0),2,2)}
 for(const [x,y] of [[40,64],[58,64],[49,121]]){R(P.out,x,y-9,1,10);R(P.out,x-1,y-12,3,4);R(night?P.warm:P.gold2,x,y-11,1,2)}
 if(stage===3){R(P.r2,17,50,14,2);R(P.r1,22,48,4,5)}}// the opening-day ribbon
function drawLighthouse(g,x,y,tick,{P}){const U=3,x0=x-27,y0=y-195;const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x0+a*U,y0+b*U,w*U,h*U)};
 const m=(root.__hhMinute?.()??720)%1440,night=m>=1110||m<360;
 R(P.out,0,58,18,8);R(P.s1,1,59,16,6);R(P.s2,2,59,6,3);R(P.s3,10,60,5,2);R(P.s0,4,63,10,2);// rocks
 for(let r=0;r<42;r++){const inset=Math.round(r*.08);const yy=57-r;R(P.out,2+inset-1+0,yy,14-inset*2+2,1);R(((r/7)|0)%2?P.c3:P.r2,3+inset,yy,12-inset*2,1)}
 for(let r=0;r<42;r++){const inset=Math.round(r*.08);R(P.out,2+inset-1,57-r,1,1);R(P.out,16-inset,57-r,1,1);R('rgba(255,255,255,.35)',4+inset,57-r,1,1)}
 R(P.out,6,48,6,10);R(P.a0,7,49,4,9);R(P.gold,10,53,1,1);R(P.out,7,32,4,5);R(night?P.warm:P.t2,8,33,2,3);
 R(P.out,2,14,14,3);R(P.iron,3,15,12,1);for(let i=3;i<15;i+=2)R(P.out,i,12,1,3);// the gallery
 R(P.out,4,5,10,10);R(night?P.gold2:P.gl2,5,6,8,8);R(P.out,8,6,1,8);if(night){const k=(Math.sin(tick*2.2)+1)/2;R(P.warm2,5+Math.round(k*5),7,3,6)}
 R(P.out,3,3,12,3);R(P.r1,4,3,10,2);R(P.out,6,0,6,3);R(P.r1,7,1,4,2);R(P.out,8,-3,2,3)}
// ---------------------------------------------------------------- the quay (scene 'shop-harbor')
function setup(api){
 const SH=root.HearthShops.ART,RR=SH.R;
 const T=()=>{const s=api.getState();if(!s.harbor||!obj(s.harbor.boat))s.harbor=clean(s.harbor);return s.harbor};
 const st=()=>api.getState(),day=()=>st().day,season=()=>((st().season%4)+4)%4,minute=()=>st().minute%1440,year=d=>Math.floor((Math.max(1,d)-1)/28)+1;
 const has=sc=>sc==='shop-harbor',built=()=>!!api.isBuilt?.();
 const mossHere=()=>minute()>=360&&minute()<1260,marketOpen=()=>minute()>=360&&minute()<720,onWater=()=>minute()>=360&&minute()<1260,shipIn=()=>day()%7===0&&minute()>=480&&minute()<1080;
 const ownBoat=()=>{const b=T().boat;return b.built>=3&&b.name?b:null},sailCol=()=>SAILS.find(s=>s[0]===ownBoat()?.sail)?.[2]||'#fbf2df';
 root.__hhMinute=()=>st().minute;root.__hhOwnBoat=()=>built()&&ownBoat()?sailCol():null;
 const replyReady=()=>{const t=T();return !!t.sent&&day()>=t.sent.day+3};
 const bottleReady=()=>{const t=T();return replyReady()||!t.bottleDay||day()-t.bottleDay>=3};
 const S=()=>({name:'Maplewood Harbor',title:'✦ MAPLEWOOD HARBOR ✦',prompt:'THE FISH MARKET · THE BOATYARD · THE LIGHTHOUSE · BOAT TRIPS FROM THE QUAY',W,H,spawn:{x:480,y:820}});
 const walkable=(sc,x,y)=>{if(x>772&&x<816&&y>320&&y<=QUAY+10)return true;// the pier out to the lighthouse
  if(x<90||x>870||y<QUAY+12||y>850)return false;if(x<335&&y<595)return false;if(x>405&&x<535&&y<548)return false;if(x>625&&y>545&&y<705)return false;if(x>95&&x<245&&y>715&&y<770)return false;if(x>705&&x<835&&y>785&&y<830)return false;return true};
 const bounds=()=>({minx:90,maxx:870,miny:290,maxy:850});
 function hit(sc,x,y){if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};
  if(x>735&&x<855&&y>20&&y<LH.y+6)return {kind:'light',ax:794,ay:LH.y+18};
  if(bottleReady()&&Math.hypot(x-503,y-(QUAY-49))<50)return {kind:'bottle',ax:565,ay:QUAY+22};
  if(shipIn()&&x>360&&x<700&&y>80&&y<285)return {kind:'ship',ax:565,ay:475};
  if(x>80&&x<345&&y>400&&y<610)return {kind:'fish',ax:215,ay:625};
  if(x>395&&x<545&&y>430&&y<575)return {kind:'log',ax:470,ay:600};
  if(x>615&&x<905&&y>510&&y<765)return {kind:'boat',ax:600,ay:740};
  if(x>60&&x<740&&y>270&&y<QUAY+5)return {kind:'water',ax:590,ay:475};
  return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(){const t=T();if(!t.seen){t.seen=true;api.save();api.notify('⚓ Captain Moss tips his cap. “Welcome to Maplewood Harbor! Fish in the mornings, boats all day, and the lamp goes on at dusk.”')}
  else if(bottleReady())api.notify('🍾 Something is glinting in the water by the quay.')}
 function act(sc,s){if(s.kind==='exit')return api.leave();
  ({light:climb,bottle:bottle,ship:ship,fish:market,log:log,boat:boatyard,water:trips})[s.kind]?.()}
 // ---------------------------------------------------------------- the fish market
 const syncFish=()=>{const t=T();if(t.fishDay!==day()){t.fishDay=day();t.fishBought=[]}};
 function market(){syncFish();const t=T(),coins=Math.floor(st().coins),fish=CATCH[season()];
  if(!mossHere())return api.notify('🌙 The fish market is shut up for the night. Captain Moss is home with his feet up.');
  const row=(id,emo,name,what,price)=>`<div class="hh-row${t.fishBought.includes(id)?' dim':''}"><span class="hh-emo">${emo}</span><div><b>${name}</b><small>${what}</small></div>${t.fishBought.includes(id)?'<span class="hh-tag">✓ Bought</span>':`<button data-act="hb-buy" data-id="${id}" ${!marketOpen()||coins<price?'disabled':''}>🪙 ${price}</button>`}</div>`;
  api.showModal('hb-market',`<div class="hh-panel"><header><span class="hh-ico">🐟</span><div><h2>Moss’s fish market</h2><p>${marketOpen()?`Fresh ${fish} this morning. You have 🪙 ${coins}.`:'Sold out for today. The boats go out again at dawn.'}</p></div></header>
   <div class="hh-list">${row('catch','🐟','The morning catch',`two fresh ${fish} for your pantry`,12)}${row('chowder','🥣','Chowder fixings','fish, potato, onion and milk',20)}</div>
   <p class="hh-note">🕕 The market is open from 6am until noon.</p></div>`)}
 function buy(id){syncFish();const t=T();if(!marketOpen()||t.fishBought.includes(id)||!['catch','chowder'].includes(id))return;const price=id==='catch'?12:20;
  if(st().coins<price)return api.notify('Not quite enough coins.');api.coins(-price);t.fishBought.push(id);
  if(id==='catch')api.addIngredient('fish',2);else for(const ing of ['fish','potato','onion','milk'])api.addIngredient(ing,1);
  api.save();api.updateUI();api.notify(id==='catch'?`🐟 Two fresh ${CATCH[season()]}, wrapped in paper, off to your pantry.`:'🥣 Chowder fixings, delivered home. Captain Moss says “a pinch of pepper, no more.”');market()}
 // ---------------------------------------------------------------- the boatyard
 function boatyard(){const t=T(),b=t.boat,coins=Math.floor(st().coins);
  if(b.built>=3&&!b.name)return nameBoat();
  if(b.built>=3)return api.showModal('hb-boat',`<div class="hh-panel"><header><span class="hh-ico">⛵</span><div><h2>${esc(b.name)}</h2><p>Your boat, tied up at the quay with a ${esc(SAILS.find(s=>s[0]===b.sail)[1].toLowerCase())} sail.</p></div></header>
   <p class="hh-body">${t.sails} sunset sail${t.sails===1?'':'s'} · ${t.treasures.length}/${TREASURES.length} shore treasures · ${t.hauls} crayfish haul${t.hauls===1?'':'s'}</p>
   <div class="hh-seg"><button class="on" data-act="hb-trips">🛶 Take her out</button><button data-act="hb-rename">🎨 New sail colour</button></div></div>`);
  const left=Math.max(0,b.due-day());
  const pips=BOAT_STAGES.map((s,i)=>`<div class="hh-row${i<b.built?' dim':''}"><span class="hh-emo">${i<b.built?'✅':i===b.built?'🔨':'◻️'}</span><div><b>${s[0]}</b><small>${i<b.built?'Done':i===b.built?(b.paid?(left?'Captain Moss is at work · ready tomorrow':'Finishing up tonight'):`🪙 ${s[1]} for the timber`):`🪙 ${s[1]}`}</small></div></div>`).join('');
  api.showModal('hb-boat',`<div class="hh-panel"><header><span class="hh-ico">🛠️</span><div><h2>The boatyard</h2><p>${b.built?'Your boat is taking shape on the slipway.':'“Every family by the water needs a boat,” says Captain Moss. “I’ll help you build one.”'}</p></div></header>
   <div class="hh-list">${pips}</div>
   ${b.paid?'<p class="hh-note">🪵 Come back tomorrow to see how she’s coming along.</p>':`<p class="hh-note">You have 🪙 ${coins}.</p><div class="hh-actions"><button class="hh-primary" data-act="hb-build" ${coins<BOAT_STAGES[b.built][1]||!mossHere()?'disabled':''}>Buy the timber 🪙 ${BOAT_STAGES[b.built][1]}</button></div>${mossHere()?'':'<p class="hh-note">🌙 Captain Moss works from 6am to 9pm.</p>'}`}</div>`)}
 function build(){const t=T(),b=t.boat;if(b.built>=3||b.paid||!mossHere())return;const s=BOAT_STAGES[b.built];if(st().coins<s[1])return api.notify('Not quite enough coins yet.');
  api.coins(-s[1]);b.paid=true;b.due=day()+s[2];api.save();api.updateUI();api.notify(`🔨 ${s[0]}: Captain Moss rolls up his sleeves. Come back tomorrow.`);boatyard()}
 function tick(){const b=T().boat;if(b.paid&&day()>=b.due){b.paid=false;b.built=Math.min(3,b.built+1);api.save();
  api.notify(b.built>=3?'⛵ Your boat is finished! Go down to the boatyard to name her.':`🪵 ${BOAT_STAGES[b.built-1][0]}: done! Next, ${BOAT_STAGES[b.built][0].toLowerCase()}.`)}}
 let pickName='';
 function nameBoat(){const b=T().boat;api.showModal('hb-name',`<div class="hh-panel"><header><span class="hh-ico">⛵</span><div><h2>${b.name?'A new sail':'Name your boat'}</h2><p>${b.name?esc(b.name):'She’s ready for the water. Every boat needs a name.'}</p></div></header>
   ${b.name?'':`<p class="hh-section">Her name</p><div class="hh-seg hh-wrap">${BOAT_NAMES.map(n=>`<button class="${pickName===n?'on':''}" data-act="hb-name" data-id="${esc(n)}">${esc(n)}</button>`).join('')}</div>`}
   <p class="hh-section">Her sail</p><div class="hh-seg hh-wrap">${SAILS.map(s=>`<button data-act="hb-sail" data-id="${s[0]}" ${b.name||pickName?'':'disabled'}><span style="color:${s[2]}">⛵</span> ${s[1]}</button>`).join('')}</div></div>`)}
 function setName(n){if(!BOAT_NAMES.includes(n)||T().boat.name)return;pickName=n;nameBoat()}
 function setSail(id){const t=T(),b=t.boat;if(b.built<3||!SAILS.some(s=>s[0]===id))return;if(!b.name){if(!pickName)return;b.name=pickName;pickName='';b.sail=id;api.save();api.closeModal();api.changeNeed('fun',20);
   api.memory?.(`${api.name()} launched the ${b.name}`);return api.notify(`🍾 You crack a bottle of lemonade on her bow. The ${b.name} slides into the water, and everyone on the quay cheers!`)}
  b.sail=id;api.save();api.closeModal();api.notify(`⛵ A new ${SAILS.find(s=>s[0]===id)[1].toLowerCase()} sail for the ${b.name}.`)}
 // ---------------------------------------------------------------- out on the water, once a day
 const tripDone=()=>T().tripDay===day();
 function trips(){const t=T(),b=ownBoat(),coins=Math.floor(st().coins),dusk=minute()>=1020&&minute()<1260;
  if(tripDone())return api.notify('🛶 You’ve had your time on the water today. The lake will be here tomorrow.');
  if(!onWater())return api.notify('🌙 Captain Moss doesn’t let anybody out on the water after dark.');
  const potsOut=t.pots>0,potsReady=potsOut&&day()>t.pots;
  const row=(act,emo,name,what,ok,label)=>`<div class="hh-row"><span class="hh-emo">${emo}</span><div><b>${name}</b><small>${what}</small></div><button data-act="${act}" ${ok?'':'disabled'}>${label}</button></div>`;
  api.showModal('hb-trips',`<div class="hh-panel"><header><span class="hh-ico">🛶</span><div><h2>${b?'Take the '+esc(b.name)+' out':'Out on the water'}</h2><p>One trip a day. ${b?'':'Captain Moss’s ferry goes to the island.'}</p></div></header>
   <div class="hh-list">${row('hb-island','🏝️','Row to the island',`Beachcomb for shore treasures · ${t.treasures.length}/${TREASURES.length} found${b?'':' · ferry 🪙 10'}`,b||coins>=10,b?'Row':'🪙 10')}
   ${b?row('hb-sunset','🌅','A sunset sail',dusk?'Take someone special out on the water':'From 5pm, when the sun gets low',dusk,'Sail'):''}
   ${b?row('hb-pots','🦞','Crayfish pots',potsReady?'Your pots have been down a whole night. Haul them up!':potsOut?'Set today. Haul them from tomorrow.':'Set pots today, haul them tomorrow',!potsOut||potsReady,potsReady?'Haul':potsOut?'Tomorrow':'Set'):''}</div>
   ${b?'':'<p class="hh-note">🛠️ Build a boat of your own at the boatyard for sunset sails and crayfish pots.</p>'}</div>`)}
 function island(){const t=T(),b=ownBoat();if(tripDone()||!onWater())return;if(!b){if(st().coins<10)return api.notify('The ferry is 🪙 10.');if(!mossHere())return;api.coins(-10)}
  t.tripDay=day();api.changeNeed('fun',15);api.changeNeed('energy',-6);const left=TREASURES.filter(x=>!t.treasures.includes(x[0]));let msg;
  if(left.length){const x=left[(day()*7+t.treasures.length*3)%left.length];t.treasures.push(x[0]);msg=`${x[1]} ${x[2]}! A new shore treasure (${t.treasures.length}/${TREASURES.length}).`;
   if(!left.slice(1).length&&left.length===1){api.coins(120);msg+=' That’s every one! Captain Moss gives you his old sea chest to keep them in, and 🪙 120.'}}
  else{api.coins(8);msg='Just pretty pebbles today, and a coin glinting in the sand (+8).'}
  api.save();api.updateUI();api.closeModal();api.notify(`🏝️ ${b?'You row':'Captain Moss rows you'} out to the island and walk its little beach. ${msg}`)}
 function sunset(){const t=T(),b=ownBoat();if(!b||tripDone()||!(minute()>=1020&&minute()<1260))return;const p=api.partner(),friends=api.friends(),kids=api.kids().filter(k=>k.stage>=1);
  api.showModal('hb-who',`<div class="hh-panel"><header><span class="hh-ico">🌅</span><div><h2>Who’s coming?</h2><p>A sunset sail on the ${esc(b.name)}</p></div></header>
   <div class="hh-seg hh-wrap">${p?`<button class="on" data-act="hb-sail-with" data-id="npc:${esc(p)}">💗 ${esc(api.npcName(p))}</button>`:''}${kids.map(k=>`<button data-act="hb-sail-with" data-id="kid:${esc(k.id)}">🧒 ${esc(k.name)}</button>`).join('')}${friends.filter(f=>f.id!==p).map(f=>`<button data-act="hb-sail-with" data-id="npc:${esc(f.id)}">${esc(f.name)}</button>`).join('')}<button data-act="hb-sail-with" data-id="alone">Just me</button></div></div>`)}
 function sailWith(who){const t=T(),b=ownBoat();if(!b||tripDone()||!(minute()>=1020&&minute()<1260)||typeof who!=='string')return;let msg;
  if(who.startsWith('kid:')){const k=api.kids().find(x=>x.id===who.slice(4));if(!k)return;api.bond(k.id,8);msg=`${k.name} trails a hand in the water and names every star as it comes out (bond +8).`}
  else if(who.startsWith('npc:')){const id=who.slice(4),p=api.partner();if(id!==p&&!api.friends().some(f=>f.id===id))return;api.relationUp(id,id===p?8:5);msg=id===p?`${api.npcName(id)} leans against you as the sky turns pink and gold. Neither of you wants to go in (+8♥).`:`${api.npcName(id)} tells you stories all the way across the lake and back (+5♥).`}
  else if(who==='alone'){api.changeNeed('energy',10);msg='Just you, the water and the sky going orange. You feel very still inside.'}else return;
  t.tripDay=day();t.sails++;api.changeNeed('fun',20);api.changeNeed('social',who==='alone'?0:12);api.save();api.closeModal();api.notify(`🌅 The ${b.name} glides out into the sunset. ${msg}`)}
 function pots(){const t=T(),b=ownBoat();if(!b||tripDone()||!onWater())return;
  if(!t.pots){t.pots=day();t.tripDay=day();api.save();api.closeModal();return api.notify(`🦞 You drop a line of crayfish pots off the island, each one marked with a little ${SAILS.find(s=>s[0]===b.sail)[1].toLowerCase()} float. Haul them tomorrow!`)}
  if(day()<=t.pots)return;const coins=15+(day()%3)*5;t.pots=0;t.hauls++;t.tripDay=day();api.addIngredient('fish',2);api.coins(coins);api.changeNeed('fun',12);api.save();api.updateUI();api.closeModal();
  api.notify(`🦞 Pot after pot comes up full! You sell the crayfish on the quay for 🪙 ${coins} and keep two fish for supper.`)}
 // ---------------------------------------------------------------- messages in bottles
 function bottle(){if(!bottleReady())return;const t=T();
  if(replyReady()){const m=t.sent.msg;t.sent=null;t.replies++;if(m==='recipe')api.coins(15);api.changeNeed('social',10);api.save();
   return api.showModal('hb-bottle',`<div class="hh-panel hh-letter"><header><span class="hh-ico">🍾</span><div><h2>A reply!</h2><p>Someone found your bottle</p></div></header><p class="hh-body">${esc(REPLIES[m])}</p>${m==='recipe'?'<p class="hh-note">🪙 +15</p>':''}<button class="hh-primary" data-act="ch-close">Keep it</button></div>`)}
  t.bottleDay=day();
  if(t.letters<LETTERS.length){const i=t.letters,text=LETTERS[i];t.letters++;api.changeNeed('fun',8);api.save();const last=t.letters===LETTERS.length;
   return api.showModal('hb-bottle',`<div class="hh-panel hh-letter"><header><span class="hh-ico">🍾</span><div><h2>A message in a bottle</h2><p>Letter ${i+1} of ${LETTERS.length}</p></div></header><p class="hh-body">${esc(text)}</p>
    ${last?'<button class="hh-primary" data-act="hb-nell">⛵ Go down to the pier</button>':`<div class="hh-seg"><button class="on" data-act="ch-close">Keep it</button>${t.sent?'':'<button data-act="hb-send">✉️ Send one back</button>'}</div>`}</div>`)}
  t.notes++;const n=NOTES[(day()+t.notes)%NOTES.length];if(n.includes('coin'))api.coins(10);api.save();
  api.showModal('hb-bottle',`<div class="hh-panel hh-letter"><header><span class="hh-ico">🍾</span><div><h2>A message in a bottle</h2><p>Bobbing by the quay</p></div></header><p class="hh-body">${esc(n)}</p>
   <div class="hh-seg"><button class="on" data-act="ch-close">Keep it</button>${t.sent?'':'<button data-act="hb-send">✉️ Send one of your own</button>'}</div></div>`)}
 function nell(){const t=T();if(t.letters<LETTERS.length||t.nell)return;t.nell=true;if(!t.keepsakes.includes('compass'))t.keepsakes.push('compass');api.coins(50);api.relationUp?.('finn',3);api.changeNeed('social',20);api.changeNeed('fun',20);api.save();api.updateUI();
  api.memory?.('Nell sailed up the river to Maplewood Harbor');
  api.showModal('hb-nell',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">⛵</span><div><h2>A yellow sail at the pier</h2><p>Nell has come up the river</p></div></header>
   <p class="hh-body">She is smaller than you pictured, sunburnt and grinning, with tar still on her hands. She hugs you like an old friend. Then she shows Captain Moss her grandad’s logbook. He reads it for a long, long time.</p>
   <p class="hh-body">“Arlo,” he says at last, very quietly. “That’s me. He was my big brother.” And the old captain cries, and Nell cries, and so does half the quay.</p>
   <p class="hh-note">🧭 Nell gives you her grandad’s brass compass to say thank you, and 🪙 50 for the bottles. She and Marigold will visit every summer.</p><button class="hh-primary" data-act="ch-close">💛 Welcome home, Nell</button></div>`)}
 function sendMenu(){if(T().sent)return api.notify('🍾 Your bottle is still out on the water. Give it a few days.');
  api.showModal('hb-send',`<div class="hh-panel"><header><span class="hh-ico">✉️</span><div><h2>Send a bottle</h2><p>Cork it, and let the lake carry it off</p></div></header>
   <div class="hh-list">${SEND.map(s=>`<div class="hh-row"><span class="hh-emo">${s[1]}</span><div><b>${esc(s[2])}</b><small>${esc(s[3])}</small></div><button data-act="hb-send-msg" data-id="${s[0]}">Send</button></div>`).join('')}</div></div>`)}
 function send(id){const t=T();if(t.sent||!SEND.some(s=>s[0]===id))return;t.sent={msg:id,day:day()};api.save();api.closeModal();api.notify('🍾 You throw the bottle as far as you can. It bobs away toward the river. Maybe someone will write back.')}
 // ---------------------------------------------------------------- the lighthouse, the lanterns and the Sunday ship
 function climb(){const t=T();if(t.climbDay===day())return api.notify('🗼 Your legs say one climb a day is plenty.');t.climbDay=day();const s=season(),first=!t.views.includes(String(s)),night=minute()>=1110||minute()<360;
  if(first)t.views.push(String(s));api.changeNeed('fun',12);api.changeNeed('energy',-8);api.save();
  api.notify(`🗼 Ninety-nine steps up. ${night?'The lamp turns slowly over your head, and far below every window in Maplewood is lit.':VIEWS[s]}${first?` (A new view for the Harbor Log: ${t.views.length}/4)`:''}`)}
 const lanternNight=()=>season()===1&&minute()>=1140;
 function lantern(){const t=T(),y=year(day());if(!lanternNight()||t.lanternYear===y)return;t.lanternYear=y;t.lanterns++;for(const f of api.friends())api.relationUp(f.id,1);api.changeNeed('fun',25);api.changeNeed('social',15);api.save();api.closeModal();
  api.memory?.(`${api.name()} floated a lantern on Mirror Lake`);api.notify('🏮 The whole village kneels at the edge of the quay and sets paper lanterns on the water. Yours drifts out with the others, a hundred little lights on the lake.')}
 const syncShip=()=>{const t=T();if(t.shipDay!==day()){t.shipDay=day();t.shipBought=[]}};
 function ship(){if(!shipIn())return api.notify('⛵ The tall ship only comes in on Sundays.');syncShip();const t=T(),coins=Math.floor(st().coins);
  api.showModal('hb-ship',`<div class="hh-panel"><header><span class="hh-ico">⛵</span><div><h2>The Wandering Gull</h2><p>A tall ship at anchor for the day. A sailor rows the wares in. You have 🪙 ${coins}.</p></div></header>
   <div class="hh-list">${SHIP.map(([id,emo,name,price,what])=>`<div class="hh-row${t.shipBought.includes(id)?' dim':''}"><span class="hh-emo">${emo}</span><div><b>${name}</b><small>${what}</small></div>${t.shipBought.includes(id)||(id==='bottle'&&t.keepsakes.includes('bottle'))?'<span class="hh-tag">✓</span>':`<button data-act="hb-ship-buy" data-id="${id}" ${coins<price?'disabled':''}>🪙 ${price}</button>`}</div>`).join('')}</div></div>`)}
 function shipBuy(id){if(!shipIn())return;syncShip();const t=T(),x=SHIP.find(s=>s[0]===id);if(!x||t.shipBought.includes(id)||(id==='bottle'&&t.keepsakes.includes('bottle')))return;if(st().coins<x[3])return api.notify('Not quite enough coins.');
  api.coins(-x[3]);t.shipBought.push(id);let msg;if(id==='seeds'){const s=RARE_SEEDS[day()%3];api.addSeed?.(s,3);msg=`3 ${s} seeds from over the sea`}else if(id==='spice'){api.addIngredient('herb',2);api.addIngredient('onion',1);msg='a tin of sea salt and spices for your pantry'}else{t.keepsakes.push('bottle');msg='a tiny ship in a bottle for the Harbor Log'}
  api.save();api.updateUI();api.notify(`⛵ You bought ${msg}.`);ship()}
 // ---------------------------------------------------------------- the Harbor Log
 function log(){const t=T(),b=ownBoat();
  api.showModal('hb-log',`<div class="hh-panel"><header><span class="hh-ico">📘</span><div><h2>The Harbor Log</h2><p>Pinned to the notice board by Captain Moss</p></div></header>
   <p class="hh-section">Shore treasures · ${t.treasures.length}/${TREASURES.length}</p><div class="hh-chips">${TREASURES.map(x=>`<span title="${t.treasures.includes(x[0])?esc(x[2]):'Not found yet'}">${t.treasures.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">🍾</span><div><b>Letters from the river</b><small>${t.letters}/${LETTERS.length} from Nell${t.replies?` · ${t.replies} repl${t.replies===1?'y':'ies'} to your bottles`:''}${t.sent?' · your bottle is out on the water':''}</small></div>${t.sent?'':'<button data-act="hb-send">Send one</button>'}</div>
   <div class="hh-row"><span class="hh-emo">🗼</span><div><b>Views from the lighthouse</b><small>${['Spring','Summer','Autumn','Winter'].filter((s,i)=>t.views.includes(String(i))).join(' · ')||'Climb up and look out'} (${t.views.length}/4)</small></div></div>
   <div class="hh-row"><span class="hh-emo">⛵</span><div><b>${b?esc(b.name):'Your boat'}</b><small>${b?`${t.sails} sunset sail${t.sails===1?'':'s'} · ${t.hauls} crayfish haul${t.hauls===1?'':'s'}`:t.boat.built?`On the slipway: ${t.boat.built}/3`:'Not built yet. Ask at the boatyard.'}</small></div></div>
   <div class="hh-row"><span class="hh-emo">🏮</span><div><b>The lantern float</b><small>${lanternNight()?(t.lanternYear===year(day())?'Your lantern is out on the lake tonight.':'Tonight! The village is gathering on the quay.'):'Summer evenings, once a year'}${t.lanterns?` · ${t.lanterns} so far`:''}</small></div>${lanternNight()&&t.lanternYear!==year(day())?'<button data-act="hb-lantern">Float one</button>':''}</div>
   ${t.keepsakes.length?`<div class="hh-row"><span class="hh-emo">🧭</span><div><b>Keepsakes</b><small>${t.keepsakes.map(k=>k==='compass'?'Nell’s grandad’s brass compass':'A ship in a bottle').join(' · ')}</small></div></div>`:''}</div>
   <p class="hh-note">⛵ ${shipIn()?'The Wandering Gull is at anchor today!':'A tall ship visits on Sundays.'} ${bottleReady()?'🍾 There’s a bottle in the water by the quay.':''}</p>
   <button class="hh-link" data-act="hb-plaque">🪧 Who founded the harbor</button></div>`)}
 // ---------------------------------------------------------------- the old landing, before there is a harbor
 function landing(){const c=api.charterRec?.(),dreaming=c&&c.st!=='open';
  api.showModal('ch-lot',`<div class="hh-panel"><header><span class="hh-ico">⚓</span><div><h2>The old landing</h2><p>Mirror Lake</p></div></header>
   <p class="hh-body">Grey old posts stand in the reeds, soft and silvery with age. Long ago the boats tied up here, and the village very nearly took its name from them. ${dreaming?'Finn has been talking about this place a lot lately.':'Only a harbor could ever go here.'}</p>
   <button class="hh-link" data-act="ch-board">📜 The Village Charter</button></div>`)}
 // ---------------------------------------------------------------- drawing the quay
 const LH={x:794,y:312};// the lighthouse's base, at the far end of its pier
 function drawGround(g,sc,tick){const HP=root.HearthPixel;if(!HP?.ready)return false;const P=HP.P,R=RR;
  R(g,P.a1,-300,-300,W+600,QUAY+300);
  for(let y=-300;y<QUAY;y+=12)for(let x=-300;x<W+300;x+=12){const n=Math.sin(x*.011+y*.031)+Math.cos(x*.017-y*.023)+Math.sin((x+y)*.006);if(n>1.25)R(g,P.a0,x,y,12,12);else if(n<-1.6)R(g,P.a2,x,y,12,12)}
  for(let i=0;i<60;i++){const x=((i*137)%(W+120))-60+Math.round(Math.sin(tick*.8+i)*9),y=((i*61)%(QUAY-30));R(g,i%3?P.a2:P.a3,Math.round(x/3)*3,Math.round(y/3)*3,18+(i%3)*9,3)}
  g.fillStyle=P.a2;g.beginPath();g.ellipse(220,196,162,50,0,0,Math.PI*2);g.fill();g.fillStyle=P.p3;g.beginPath();g.ellipse(220,190,150,42,0,0,Math.PI*2);g.fill();g.fillStyle=P.g3;g.beginPath();g.ellipse(220,180,128,30,0,0,Math.PI*2);g.fill();// the island
  for(const [x,y] of [[120,330],[168,348],[630,300],[690,362],[40,250],[560,390]]){R(g,P.l1,x,y,18,9);R(g,P.l2,x+3,y,12,6);R(g,P.b2,x+9,y-3,6,6)}// lily pads
  R(g,P.w0,-300,QUAY-18,W+600,18);R(g,P.out,-300,QUAY-21,W+600,3);for(let x=6;x<W;x+=72){R(g,P.out,x-3,QUAY-36,18,40);R(g,P.w1,x,QUAY-33,12,34);R(g,P.w2,x,QUAY-33,12,3)}
  for(let y=QUAY;y<H+300;y+=24){R(g,(y/24|0)%2?P.w2:P.w3,-300,y,W+600,21);R(g,P.w1,-300,y+21,W+600,3);for(let x=((y/24|0)%3)*60;x<W+300;x+=180)R(g,P.w1,x,y,3,21)}
  R(g,P.out,766,LH.y-12,56,QUAY-LH.y+12);for(let x=769;x<820;x+=12){R(g,P.w3,x,LH.y-9,9,QUAY-LH.y+9);R(g,P.w1,x+9,LH.y-9,3,QUAY-LH.y+9)}// the pier to the lighthouse
  return true}
 function drawSideBoat(g,P,x,y,hull,trim,len,o={}){const R=RR;// a boat alongside the quay, seen from the side
  R(g,P.a0,x+6,y+42,len-12,6);
  for(let r=0;r<7;r++){const inset=r<3?0:(r-2)*6;R(g,P.out,x+inset-3,y+r*6,len-inset*2+6,6);R(g,r<2?trim:hull,x+inset,y+r*6,len-inset*2,6)}R(g,P.w4,x+6,y+3,len-12,3);R(g,'rgba(255,255,255,.25)',x+9,y+15,len-30,3);
  if(o.cabin){const cx=x+(len*.5|0);R(g,P.out,cx,y-42,57,45);R(g,P.c3,cx+3,y-39,51,39);R(g,P.t3,cx+9,y-33,15,12);R(g,P.t3,cx+30,y-33,15,12);R(g,P.out,cx-3,y-48,63,9);R(g,P.a1,cx,y-45,57,3);R(g,P.out,cx+21,y-66,6,18);R(g,P.s2,cx+22,y-63,3,15)}
  if(o.mast){const mx=x+(len/2|0)-6;R(g,P.out,mx-3,y-o.mast,6,o.mast);R(g,P.out,mx+3,y-o.mast+6,o.mast*.55|0,o.mast-18);R(g,o.sail,mx+6,y-o.mast+9,(o.mast*.55|0)-6,o.mast-24);R(g,'rgba(255,255,255,.3)',mx+6,y-o.mast+9,6,o.mast-24);R(g,P.r2,mx-9,y-o.mast-9,15,9)}
  if(o.name){g.fillStyle=trim===P.c3||trim===P.gold?P.out:P.c3;g.font='bold 11px sans-serif';g.textAlign='center';g.fillText(o.name.toUpperCase(),x+len/2,y+28);g.textAlign='left'}}
 function drawLayer(g,sc,tick,front,py){const HP=root.HearthPixel;if(!HP?.ready)return;const P=HP.P,R=RR,t=T(),b=t.boat,items=[],bob=k=>Math.round(Math.sin(tick*1.4+k)*1)*3;
  const night=minute()>=1110||minute()<360;
  // island trees, the tall ship, the lighthouse
  items.push({y:200,d:()=>{for(const [x,y,k] of [[160,200,0],[250,195,2]])HP.drawProp(g,{type:'tree',x,y,kind:k},season(),tick)}});
  if(shipIn())items.push({y:265,d:()=>{const x=410,y=230+bob(1);R(g,P.a0,x,y+33,264,9);R(g,P.out,x-6,y,276,36);R(g,P.w0,x,y+3,264,27);R(g,P.gold,x,y+9,264,3);R(g,P.out,x+246,y-18,36,21);R(g,P.w0,x+249,y-15,30,15);
   for(const [mx,h] of [[60,168],[132,195],[204,156]]){R(g,P.out,x+mx-3,y-h,6,h);for(let s=0;s<3;s++){const sw=66-s*12;R(g,P.out,x+mx-sw/2-3,y-h+18+s*48,sw+6,42);R(g,P.c3,x+mx-sw/2,y-h+21+s*48,sw,36);R(g,P.c2,x+mx-sw/2,y-h+45+s*48,sw,12)}R(g,P.r2,x+mx,y-h-12,24,9)}
   g.fillStyle=P.c3;g.font='bold 11px sans-serif';g.fillText('THE WANDERING GULL',x+40,y+24)}});
  items.push({y:LH.y,d:()=>{const x=LH.x,top=LH.y-282,R3=(c,a,bb,w,h)=>R(g,c,x+a*3,top+bb*3,w*3,h*3);
   R3(P.out,-21,82,42,13);R3(P.s1,-20,83,40,11);R3(P.s2,-16,83,10,5);R3(P.s3,6,84,9,3);
   for(let r=0;r<56;r++){const w=24-Math.round(r*.12)*2,yy=82-r;R3(P.out,-w/2-1,yy,w+2,1);R3(((r/8)|0)%2?P.c3:P.r2,-w/2,yy,w,1);R3('rgba(255,255,255,.3)',-w/2+2,yy,2,1)}
   R3(P.out,-4,70,8,12);R3(P.a0,-3,71,6,11);R3(P.gold,1,76,1,1);R3(P.out,-3,50,6,6);R3(night?P.warm:P.t2,-2,51,4,4);
   R3(P.out,-14,22,28,4);R3(P.iron,-13,23,26,2);for(let i=-13;i<14;i+=3)R3(P.out,i,19,1,4);
   R3(P.out,-9,8,18,15);R3(night?P.gold2:P.gl2,-8,9,16,13);R3(P.out,-1,9,1,13);if(night){const k=(Math.sin(tick*2.2)+1)/2;R3(P.warm2,-8+Math.round(k*11),10,4,11)}
   R3(P.out,-11,5,22,4);R3(P.r1,-10,5,20,3);R3(P.out,-6,1,12,4);R3(P.r1,-5,2,10,3);R3(P.out,-1,-1,2,2)}});
  // moored boats along the quay: Captain Moss's boat, your mooring, the old red rowboat (and Nell's yellow sail)
  items.push({y:QUAY-3,d:()=>{drawSideBoat(g,P,24,QUAY-66+bob(2),P.r1,P.r3,90);drawSideBoat(g,P,534,QUAY-84+bob(0),P.c3,P.r2,192,{cabin:true,name:'Brave Arlo'});
   const own=ownBoat();if(own)drawSideBoat(g,P,354,QUAY-80+bob(3),P.a1,P.c3,132,{mast:150,sail:sailCol(),name:own.name});
   else{plaque(g,['YOUR','MOORING'],420,QUAY-87,{edge:P.out,bg:P.c3,fg:P.out});R(g,P.out,417,QUAY-39,3,18)}
   if(t.nell)drawSideBoat(g,P,840,QUAY-72+bob(4),P.h1,P.gold,90,{mast:100,sail:'#f4d05c',name:'Marigold'});
   if(bottleReady()){const bx=494,by=QUAY-52+bob(5);R(g,P.a0,bx-6,by+6,36,6);R(g,P.out,bx-3,by-3,24,12);R(g,P.gl1,bx,by,18,6);R(g,P.gl2,bx+3,by,6,3);R(g,P.w1,bx+18,by,6,6);if(Math.sin(tick*4)>.3){R(g,'#ffffff',bx+3,by-6,3,3);R(g,'#ffffff',bx,by-3,9,3)}}}});
  // the fish market stall, with Captain Moss behind the counter
  items.push({y:470,d:()=>{for(const px of [102,318]){R(g,P.out,px,410,9,175);R(g,P.w1,px+3,413,3,169)}
   for(let i=0;i<9;i++){R(g,P.out,96+i*25,404,27,42);R(g,i%2?P.c3:P.r2,99+i*25,407,24,33)}for(let i=0;i<9;i++)R(g,i%2?P.c3:P.r2,99+i*25,440,24,6);
   R(g,P.out,138,446,3,24);R(g,P.s2,132,468,15,9);R(g,P.out,276,446,3,30);R(g,P.out,270,474,15,12);R(g,P.r2,273,477,9,6)}});// a hanging fish scale, and a buoy
  items.push({y:540,d:()=>{if(mossHere())HP.drawCharacter(g,MOSS,215,565,'front',false,'happy',tick)}});
  items.push({y:590,d:()=>{R(g,P.out,108,540,216,51);R(g,P.w2,111,543,210,45);R(g,P.w1,111,573,210,15);R(g,P.w3,111,543,210,3);R(g,P.a4,114,534,204,12);R(g,P.a3,114,543,204,3);
   if(marketOpen())for(let i=0;i<7;i++){R(g,P.out,120+i*27,525,24,12);R(g,i%2?P.s3:P.s2,123+i*27,528,18,6);R(g,P.out,135+i*27,528,3,3);R(g,P.s1,120+i*27,528,3,6)}
   plaque(g,marketOpen()?'FRESH FISH':mossHere()?'SOLD OUT':'CLOSED',252,552,{edge:P.out,bg:P.iron,fg:P.c3})}});
  // the notice board (the Harbor Log)
  items.push({y:545,d:()=>{for(const px of [414,516]){R(g,P.out,px,465,9,81);R(g,P.w1,px+3,468,3,75)}R(g,P.out,405,456,129,72);R(g,P.w2,411,462,117,60);
   for(const [x,y,c] of [[417,468,P.c3],[450,474,P.b3],[486,466,P.c2],[426,495,P.t3],[468,498,P.c3],[501,492,P.gold2]]){R(g,P.out,x-3,y-3,27,24);R(g,c,x,y,21,18);R(g,P.r2,x+9,y-3,3,3)}
   plaque(g,'HARBOR LOG',469,429,{edge:P.out,bg:P.c3,fg:P.out})}});
  // the boatyard: a slipway and your boat on her cradle
  items.push({y:700,d:()=>{R(g,P.out,636,555,240,150);R(g,P.p2,639,558,234,144);for(let x=645;x<870;x+=30)R(g,P.p1,x,558,3,144);
   R(g,P.out,660,672,42,24);R(g,P.w2,663,675,36,15);R(g,P.out,810,672,42,24);R(g,P.w2,813,675,36,15);
   const n=ownBoat()?0:b.built,x=660,y=600;if(n>=1){R(g,P.out,x,y+60,192,12);R(g,P.w1,x+3,y+63,186,6)}
   if(n>=2)for(let r=0;r<6;r++){const inset=r*9;R(g,P.out,x+inset,y+r*10,192-inset*2,10);R(g,r%2?P.w2:P.w3,x+inset+3,y+r*10+2,186-inset*2,7)}
   if(n>=3){R(g,P.out,x+93,y-90,6,90);R(g,P.c3,x+99,y-84,60,72)}
   if(!n&&!ownBoat()){for(let i=0;i<4;i++){R(g,P.out,672,600+i*15,168,12);R(g,i%2?P.w3:P.w2,675,602+i*15,162,8)}}// a stack of fresh planks
   plaque(g,'BOATYARD',756,516,{edge:P.out,bg:P.c3,fg:P.out});
   if(ownBoat())plaque(g,[`THE ${ownBoat().name.toUpperCase()}`,'WAS BUILT HERE'],756,606,{edge:P.out,bg:P.w4,fg:P.out})}});
  // barrels, crates, rope and pots about the quay
  items.push({y:760,d:()=>{for(const [x,y] of [[108,720],[150,735]]){R(g,P.out,x,y,36,42);R(g,P.w2,x+3,y+3,30,36);R(g,P.w1,x+3,y+12,30,3);R(g,P.w1,x+3,y+27,30,3)}
   R(g,P.out,195,729,45,33);R(g,P.w3,198,732,39,27);R(g,P.w1,198,744,39,3);for(let i=0;i<3;i++)R(g,[P.b2,P.fy,P.fp][i],202+i*12,722,9,9)}});
  items.push({y:830,d:()=>{for(const [x,y] of [[720,790],[780,800]]){R(g,P.out,x,y,45,30);R(g,P.w2,x+3,y+3,39,24);for(let k=0;k<4;k++)R(g,P.w0,x+6+k*9,y+3,3,24)}
   g.strokeStyle=P.h2;g.lineWidth=3;for(let r=6;r<22;r+=5){g.beginPath();g.ellipse(856,816,r+6,r*.6,0,0,Math.PI*2);g.stroke()}
   for(const fx of [360,600])R(g,P.out,fx-12,804,24,27),R(g,P.w2,fx-9,807,18,21),R(g,[P.b2,P.fy][fx===360?0:1],fx-12,795,24,12)}});
  for(const lx of [336,744])items.push({y:QUAY+10,d:()=>HP.drawProp(g,{type:'lamp',x:lx,y:QUAY+10},season(),tick)});
  for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true,'')}
 const lamps=()=>[{type:'lamp',x:336,y:QUAY+10},{type:'lamp',x:744,y:QUAY+10},{type:'glow',x:LH.x,y:LH.y-234,r:16,c:'255,220,140',a:.45,core:true},{type:'glow',x:LH.x,y:LH.y-147,r:4,c:'255,205,130',a:.3}];
 // ---------------------------------------------------------------- the harbor in the village
 const LIGHT={x:2335,y:1815};
 function townObjects(){const c=api.charterRec?.();if(!c||!['ready','open'].includes(c.st))return [];const L=root.HearthTown.LANDING;
  return [{type:'lighthouse',x:LIGHT.x,y:LIGHT.y},{type:'glow',x:LIGHT.x,y:LIGHT.y-162,r:18,c:'255,220,140',a:.4,core:true},
   {type:'glow',x:L.x-60,y:L.y-66,r:5,c:'255,200,120',a:.25},{type:'glow',x:L.x+18,y:L.y-66,r:5,c:'255,200,120',a:.25},{type:'glow',x:L.x+48,y:L.y+150,r:7,c:'255,205,130',a:.14}]}
 function handle(action,id){
  if(action==='hb-buy')return buy(id);if(action==='hb-build')return build();if(action==='hb-name')return setName(id);if(action==='hb-sail')return setSail(id);if(action==='hb-rename')return nameBoat();
  if(action==='hb-trips')return trips();if(action==='hb-island')return island();if(action==='hb-sunset')return sunset();if(action==='hb-sail-with')return sailWith(id);if(action==='hb-pots')return pots();
  if(action==='hb-send')return sendMenu();if(action==='hb-send-msg')return send(id);if(action==='hb-nell')return nell();if(action==='hb-lantern')return lantern();if(action==='hb-ship-buy')return shipBuy(id);
  if(action==='hb-plaque')return api.plaque('harbor');if(action==='hb-log')return log();if(action==='hb-bottle')return bottle();if(action==='hb-climb')return climb();if(action==='hb-market')return market();if(action==='hb-boatyard')return boatyard()}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,handle,exitTown:true,isOpen:()=>true,state:T,tick,landing,townObjects,
  drawLighthouse:(g,x,y,tk)=>drawLighthouse(g,x,y,tk,{P:root.HearthPixel.P}),bottleReady,ownBoat}
}
root.HearthHarbor={setup,clean,plaque,drawLanding,drawLighthouse,boatArt,TREASURES,LETTERS,BOAT_STAGES,BOAT_NAMES,SAILS,SEND,VIEWS,SHIP};
})(typeof window!=='undefined'?window:globalThis);
