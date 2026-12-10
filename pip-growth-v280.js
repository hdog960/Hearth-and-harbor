/* Hearth & Harbor v3.0 — Pip's Chosen Growing Years.
 * Two OPTIONAL, earned childhood developmental milestones that change the
 * actual 2.5D child sprite, world appearance and childhood home routines.
 * This is NOT biological aging, an unearned year, school, or adult status.
 * All evidence comes from genuinely completed existing play.
 */
(function(root){'use strict';
const STAGES=[
 {name:'Child',title:'A Little Sprout',icon:'🌱',scale:.76,color:'#b9cfa7'},
 {name:'Growing Child',title:'Finding My Own Feet',icon:'🌼',scale:.84,color:'#e6b6a1'},
 {name:'Independent Child',title:'Ready for Bigger Adventures',icon:'⭐',scale:.92,color:'#b6a1c6'},
 {name:'Young Teen',title:'The Next Little Horizon',icon:'🪁',scale:1.045,color:'#a4c5b8'}
];
// v3.1: requirement chains shortened so most players actually reach each stage; every goal still needs real play.
const CHAPTERS=[
 {name:'Finding My Own Feet',icon:'🌼',description:'Pip grows more capable through shared care, learning and the people of Maplewood.',
  goals:[
   {key:'practice',min:3,label:'Three genuine childhood learning sessions'},
   {key:'kinds',min:2,label:'Learn through at least two kinds of activity'},
   {key:'home',min:1,label:'Help Poppy around the home'},
   {key:'neighbors',min:1,label:'Share a real neighbor visit'},
   {key:'evenings',min:1,label:'Complete one cozy bedtime memory'}
  ]},
 {name:'Ready for Bigger Adventures',icon:'⭐',description:'A more independent chapter earned through deeper interests and many genuine relationships.',
  goals:[
   {key:'practice',min:8,label:'Eight real learning sessions'},
   {key:'kindsAdvanced',min:3,label:'Practice all three activities at least twice'},
   {key:'home',min:3,label:'Help with three different days of household life'},
   {key:'neighborKinds',min:2,label:'Get to know two different actual villagers'},
   {key:'evenings',min:2,label:'Complete two bedtime rituals'},
   {key:'projects',min:2,label:'Join two real independent projects'},
   {key:'finishedDreams',min:1,label:'Earn both chapters of a chosen childhood dream'}
  ]},
 {name:'The Next Little Horizon',icon:'🪁',description:'An entirely optional early-teen chapter, chosen together after Pip has built both village friendships and a real life at home.',
  goals:[
   {key:'postIndependentDays',min:3,label:'Let three village days pass after Pip becomes an Independent Child'},
   {key:'peerDays',min:3,label:'Complete three genuine Pip and Wren friendship outings'},
   {key:'clubChapters',min:1,label:'Make a real Friendship Corner chapter'},
   {key:'homeStories',min:1,label:'Bring a genuine earlier friendship story home'},
   {key:'familyBond',min:1,label:'Share an earned Poppy and Pip family-bond chapter'}
  ]}
];
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const dayOK=n=>Number.isInteger(n)&&n>=1&&n<=9999;
const capped=(n,min=0,max=100)=>Math.max(min,Math.min(max,n));
const uniqueDays=(arr,predicate,day)=>new Set((Array.isArray(arr)?arr:[]).filter(x=>obj(x)&&dayOK(x.day)&&x.day<=day&&predicate(x)).map(x=>x.day)).size;
function clean(raw){
 const r=obj(raw)?raw:{},first=dayOK(r.firstDay)?r.firstDay:0,
  second=dayOK(r.secondDay)&&r.secondDay>=first?r.secondDay:0;
 const requested=Number.isInteger(r.stage)?r.stage:0;
 const third=dayOK(r.thirdDay)&&r.thirdDay>second?r.thirdDay:0;
 const choice=[0,1].includes(r.thirdChoice)?r.thirdChoice:-1;
 const stage=requested===3&&first&&second&&third&&choice!==-1?3:
   requested>=2&&first&&second?2:requested>=1&&first?1:0;
 const base={stage,firstDay:stage>=1?first:0,secondDay:stage>=2?second:0};
 return stage===3?{...base,thirdDay:third,thirdChoice:choice}:base;
}
function evidence(child,day,peerData=null){
 const peer=root.HearthYoungNeighbors?.clean?.(peerData)||{friendships:[],club:{chapters:[]}};
 const outings=Array.isArray(peer.friendships)?peer.friendships.filter(x=>x.day<=day):[];
 const club=Array.isArray(peer.club?.chapters)?peer.club.chapters.filter(x=>x.day<=day):[];
 const homeStories=root.HearthPipHomeEchoes?.clean?.(child?.homeEchoes,child?.guardianDay)?.records||[];
 const bonds=root.HearthPipFamilyBond?.clean?.(child?.familyBond,child?.guardianDay)?.chapters||[];
 const raw=clean(child?.growth);
 const postIndependentDays=raw.stage>=2&&raw.secondDay<=day?
   Math.max(0,day-raw.secondDay):0;
 const c=obj(child)?child:{},skills=obj(c.skills)?c.skills:{};
 const measured={};
 for(const kind of ['story','garden','art']){
  const persisted=Number.isInteger(skills[kind])&&skills[kind]>=0&&skills[kind]<=999?skills[kind]:0;
  const validMemories=uniqueDays(c.memories,x=>x.kind===kind&&Number.isInteger(x.choiceMask)&&x.choiceMask>=0&&x.choiceMask<=7,day);
  measured[kind]=Math.max(persisted,validMemories);
 }
 const aids=Array.isArray(c.homeHelps)?c.homeHelps:[],home=uniqueDays(aids,x=>['read','tidy','meal','hobby'].includes(x.kind),day);
 const evenings=uniqueDays(c.evenings,x=>Number.isInteger(x.mask)&&x.mask>=0&&x.mask<=3,day);
 const projects=uniqueDays(c.projects,x=>['stories','kindness','discover'].includes(x.dream)&&[1,2].includes(x.slot)&&Number.isInteger(x.mask)&&x.mask>=0&&x.mask<=3,day);
 const scores=obj(c.mentor?.counts)?c.mentor.counts:{};let neighbors=0,neighborKinds=0;
 for(const id of ['mabel','rosie','oliver','jun','bea','finn']){
  const count=Number.isInteger(scores[id])&&scores[id]>=0&&scores[id]<=999?scores[id]:0;
  const history=uniqueDays(c.meetings,x=>x.id===id&&Number.isInteger(x.mask)&&x.mask>=0&&x.mask<=3,day);
  const total=Math.max(count,history);
  if(total>0)neighborKinds++;
  neighbors+=total;
 }
 let finishedDreams=0;
 if(obj(c.dream?.achievements)){
  for(const key of ['stories','kindness','discover']){
   const list=c.dream.achievements[key];
   if(Array.isArray(list)&&[1,2].every(stage=>list.some(x=>obj(x)&&x.stage===stage&&dayOK(x.day)&&x.day<=day)))finishedDreams++;
  }
 }
 const practice=measured.story+measured.garden+measured.art;
 return {practice,kinds:Object.values(measured).filter(x=>x>0).length,
  kindsAdvanced:Object.values(measured).filter(x=>x>=2).length,
  home,neighbors,neighborKinds,evenings,projects,finishedDreams,skills:measured,
  postIndependentDays,peerDays:new Set(outings.map(x=>x.day)).size,
  clubChapters:club.length,homeStories:homeStories.filter(x=>x.day<=day).length,
  familyBond:bonds.filter(x=>x.day<=day).length};
}
function lifeStage(child,now){
 const c=obj(child)?child:{},raw=clean(c.growth);
 if(c.guardian!=='player'||!dayOK(c.guardianDay)||c.guardianDay>now||raw.stage<1||raw.firstDay>now)return 0;
 if(raw.stage>=3&&raw.secondDay<=now&&raw.thirdDay<=now)return 3;
 return raw.stage>=2&&raw.secondDay<=now?2:1;
}
function progress(child,now,peerData=null){
 const c=obj(child)?child:{},raw=clean(c.growth);
 const guarded=c.guardian==='player'&&dayOK(c.guardianDay)&&c.guardianDay<=now;
 const stage=lifeStage(c,now);
 const counts=evidence(c,now,peerData);
 const chapters=CHAPTERS.map((cfg,i)=>{
  const level=i+1,claimed=stage>=level,prerequisite=i===0||stage>=i;
  const goals=cfg.goals.map(g=>({...g,current:Math.min(g.min,counts[g.key]),actual:counts[g.key],done:counts[g.key]>=g.min}));
  return {...cfg,level,claimed,ready:guarded&&!claimed&&prerequisite&&goals.every(g=>g.done),goals};
 });
 return {stage,label:STAGES[stage].name,scale:STAGES[stage].scale,title:STAGES[stage].title,
  firstDay:raw.firstDay,secondDay:raw.secondDay,thirdDay:raw.thirdDay||0,thirdChoice:raw.thirdChoice,chapters,counts,guarded};
}
function setup(api){
 const state=()=>api.getState(),child=()=>api.getChild();
 const today=()=>dayOK(state().day)?state().day:1;
 const actual=()=>progress(child(),today(),state().youngResidents?.wren);
 const phase=()=>lifeStage(child(),today());
 const isNear=()=>api.getScene?.()==='home'&&api.nearChild?.(130)===true;
 const canClaim=level=>[1,2].includes(level)&&isNear()&&actual().chapters[level-1]?.ready===true;
 let teenPrompt=null;
 const teenStory=[
  {choice:0,title:'Explore with Curiosity',text:'Pip will use their growing confidence to plan thoughtful new adventures, with their own sketchbook and map.'},
  {choice:1,title:'Grow Through Kindness',text:'Pip will use their growing confidence to make everyday spaces more welcoming, with a care journal and handmade ribbons.'}
 ];
 const teenReady=()=>isNear()&&actual().stage===2&&
  actual().chapters[2]?.ready===true&&
  !api.isOtherFamilyActivity?.()&&!api.isPlayerMoving?.();
 function consider(){
  if(!teenReady()||teenPrompt)return false;
  teenPrompt={day:today(),secondDay:clean(child().growth).secondDay};
  api.showModal?.('little-sprouts','<section class="pg280-book"><div class="pg280-cover"><small>🌼 GENERATIONS v3.0 · A CHOICE, NEVER A TIMER</small><h3>🪁 The Next Little Horizon</h3><p>Pip has lived many different days: with Wren, at the Friendship Corner, and with Poppy in their cottage. You can choose whether Pip is ready for an early-teen chapter.</p></div><p>This is optional. Pip stays in your household with their chosen guardian, keeps every memory, and receives no adult jobs, romance, wages or automatic aging. How should this next chapter feel?</p><div class="ls272-activity">'+teenStory.map((t,i)=>'<button data-act="pg300-choose" data-id="'+i+'"><strong>'+t.title+'</strong><small>'+t.text+'</small></button>').join('')+'</div><button data-act="pg300-cancel">Keep our childhood as it is</button></section>');
  return true;
 }
 function decide(choice){
  const old=teenPrompt;teenPrompt=null;
  if(!old||![0,1].includes(choice)||old.day!==today()||
   old.secondDay!==clean(child().growth).secondDay||!teenReady()||
   api.isDialogOpen?.()===false)return false;
  const cur=clean(child().growth);
  if(cur.stage!==2)return false;
  const next=clean({...cur,stage:3,thirdDay:today(),thirdChoice:choice});
  if(next.stage!==3)return false;
  child().growth=next;api.save?.();api.updateUI?.();
  api.notify?.('🪁 Pip chose a new early-teen chapter. Their life at home and their real friendships continue.');
  api.showModal?.('little-sprouts','<section class="pg280-book"><div class="pg280-cover"><small>🪁 AN OPTIONAL GROWING YEAR · DAY '+today()+'</small><h3>'+teenStory[choice].title+'</h3><p>'+teenStory[choice].text+'</p></div><p>The real Pip sprite, cottage growth chart and daily creative routine will now reflect this choice. All friendships and family memories remain intact.</p><button data-act="pg300-book">Return to Pip’s Daybook</button></section>');
  return true;
 }
 function cancelTeen(){const had=!!teenPrompt;teenPrompt=null;return had}
 function advance(){
  if(teenPrompt&&(teenPrompt.day!==today()||api.getScene?.()!=='home'||
   api.isDialogOpen?.()===false))teenPrompt=null;
 }
 function celebrate(level){
  if(!canClaim(level))return false;
  const c=child(),r=clean(c.growth),d=today(),next={...r};
  if(level===1){next.stage=1;next.firstDay=d}
  if(level===2&&r.stage===1){next.stage=2;next.secondDay=d}
  if(next.stage!==level)return false;
  c.growth=clean(next);
  c.needs.confidence=capped((Number.isFinite(c.needs.confidence)?c.needs.confidence:50)+8);
  c.needs.joy=capped((Number.isFinite(c.needs.joy)?c.needs.joy:60)+6);
  api.save?.();api.updateUI?.();
  api.notify?.('🌼 Pip reached a real new childhood milestone: '+STAGES[level].title+'! Confidence +8 · Joy +6.');
  api.openBook?.();
  return true;
 }
 function panel(){
  const p=actual(),near=isNear();
  const header='<div class="pg280-cover"><small>GENERATIONS · GROWING TOGETHER</small><h3>🌱 Pip’s Growing Seasons</h3><p>Childhood progresses through real shared life—not an automatic timer. Pip changes visibly only when you choose to celebrate a genuinely earned milestone.</p><strong>'+STAGES[p.stage].icon+' '+p.label+' · '+p.title+'</strong></div>';
  const content=CHAPTERS.map((ch,i)=>{
   const g=p.chapters[i],checks=g.goals.map(goal=>'<li class="'+(goal.done?'pg280-complete':'')+'"><span>'+(goal.done?'✓':'○')+'</span><div>'+goal.label+'<small>'+goal.current+' / '+goal.min+'</small></div></li>').join('');
   const button=g.claimed?'<small>✓ Earned on Day '+([p.firstDay,p.secondDay,p.thirdDay][i])+'</small>':
    g.ready?(near?(i===2?'<button data-act="pg300-consider">🪁 Talk about growing into the teen years</button>':'<button data-act="pg280-celebrate" data-id="'+g.level+'">🌟 Celebrate '+ch.name+'</button>'):'<small>All goals earned! Stand beside Pip inside your cottage to celebrate.</small>'):
    '<small>'+(i&&p.stage<1?'First celebrate the earlier milestone.':'Complete the genuine life experiences above.')+'</small>';
   return '<article class="pg280-chapter"><header><span>'+ch.icon+'</span><div><strong>Chapter '+g.level+' · '+ch.name+'</strong><p>'+ch.description+'</p></div></header><ul>'+checks+'</ul>'+button+'</article>';
  }).join('');
  return '<section class="pg280-book">'+header+(p.guarded?content:'<p>Choose guardianship through real shared care before beginning these optional family milestones.</p>')+
   '<p class="pg280-fine">Each milestone changes Pip’s real sprite, cottage growth chart and interests. The optional third chapter represents early teen years, not adulthood: no invented birthday, biological parent, school, adult romance, job or passive coins.</p></section>';
 }
 function drawAccessory(g,x,y,tick=0){
  const stage=phase();if(stage<1||!g)return false;
  g.save();const sway=Math.round(Math.sin(tick*1.9)*1.5),xx=Math.round(x+19),yy=Math.round(y-39+sway);
  g.fillStyle='#654c56';g.fillRect(xx-1,yy-17,4,20);
  g.fillStyle=stage===1?'#d5a880':'#9fa7c8';g.fillRect(xx-5,yy-7,18,19);
  g.fillStyle='#f4dfb8';g.fillRect(xx-2,yy-3,12,8);
  g.fillStyle='#8b655c';g.fillRect(xx+2,yy,4,4);
  if(stage===3){
   const choice=clean(child().growth).thirdChoice;
   g.fillStyle=choice===0?'#83b9ab':'#bc98ac';
   g.fillRect(xx-12,yy-31,28,8);
   g.fillStyle='#f9dfb4';g.fillRect(xx-9,yy-29,20,4);
   g.fillStyle='#596f79';g.fillRect(xx+7,yy-12,7,15);
   g.fillStyle='#fce6ce';g.fillRect(xx+9,yy-9,3,9);
  }
  if(stage>=2){
   g.fillStyle='#e3bd8d';g.fillRect(xx-11,yy-27,24,6);
   g.fillStyle='#fff1d5';g.fillRect(xx-6,yy-24,12,3);
  }
  g.restore();return true;
 }
 function drawWall(g,tick=0){
  const stage=phase();if(stage<1||api.getScene?.()!=='home'||!g)return false;
  g.save();const x=278,y=270;
  g.fillStyle='#94735e';g.fillRect(x-36,y-37,73,90);
  g.fillStyle='#f5e5c8';g.fillRect(x-32,y-33,65,80);
  g.fillStyle='#c7a596';g.fillRect(x-26,y-23,53,5);
  g.fillStyle='#9db8aa';g.fillRect(x-21,y-8,6,54);
  g.fillStyle='#d4ab93';g.fillRect(x-5,y-16,6,62);
  if(stage>=2){g.fillStyle='#ab98c1';g.fillRect(x+11,y-23,7,69)}
  if(stage>=3){
   const choice=clean(child().growth).thirdChoice;
   g.fillStyle=choice===0?'#87bdad':'#d3a7b8';
   g.fillRect(x+23,y-31,7,77);
   g.fillStyle='#fff0d0';g.fillRect(x+17,y-34,17,5);
  }
  g.fillStyle='#e4b67b';g.fillRect(x-24,y+31,42,3);
  g.fillStyle='#735d60';g.font='bold 9px monospace';g.textAlign='center';g.fillText('PIP GROWS',x,y-42);
  if(stage>=2){g.fillStyle='#f2cb86';g.fillRect(x+19,y-30+Math.round(Math.sin(tick*2)*2),8,8)}
  g.restore();return true;
 }
 function handle(action,id){if(action==='pg280-celebrate')return celebrate(Number(id));if(action==='pg280-book')return api.openBook?.();
 if(action==='pg300-consider')return consider();
 if(action==='pg300-choose')return id==='0'||id==='1'?decide(Number(id)):false;
 if(action==='pg300-cancel'){cancelTeen();return api.openBook?.()}
 if(action==='pg300-book')return api.openBook?.();
 return false}
 return {celebrate,canClaim,consider,decide,cancelTeen,advance,panel,drawAccessory,drawWall,progress:actual,handle,visual:()=>STAGES[phase()],get stage(){return phase()},get teenPrompt(){return teenPrompt}};
}
root.HearthPipGrowth={setup,clean,evidence,progress,lifeStage,STAGES,CHAPTERS};
})(window);
