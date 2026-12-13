/* Hearth & Harbor v5.3 — music: a gentle lo-fi score that composes itself as you play.
 *
 * Nothing is a recording. A small Web Audio "band" plays in real time:
 *   · a soft electric piano picking out the chords
 *   · a warm pad underneath, and a round, quiet bass
 *   · a melody on a music box (spring), a plucked guitar (summer), the piano (autumn) or bells (winter)
 *   · a little room reverb and the faintest record crackle
 * Each season has its own key, tempo and chord progressions. Melodies are written in short phrases that come
 * back with small changes, the way a real tune does, and every few minutes the band writes new ones, so it
 * never loops. At night the bass and most of the piano drop out and everything gets slower and softer.
 * Browsers only allow sound after a touch, so it starts on the first tap. It pauses when the app is hidden.
 * Settings live in state.audio = {music:true, volume:0..1}. */
(function(root){
'use strict';
const CH={maj7:[0,4,7,11],m7:[0,3,7,10],sus:[0,5,7,10],dom7:[0,4,7,10],add9:[0,4,7,14],m9:[0,3,7,10,14],maj9:[0,4,7,11,14],six:[0,4,7,9]};
// per season: key (MIDI), tempo, lead voice, scale for melodies, and a few 8-bar progressions [degree, chord]
const SEASONS=[
 {key:60,tempo:74,lead:'box',scale:[0,2,4,7,9],progs:[[[0,'maj7'],[9,'m7'],[5,'maj7'],[7,'sus'],[0,'maj7'],[4,'m7'],[5,'add9'],[7,'dom7']],[[5,'maj7'],[4,'m7'],[2,'m7'],[0,'add9'],[5,'maj7'],[7,'sus'],[9,'m7'],[7,'dom7']]]},
 {key:62,tempo:80,lead:'pluck',scale:[0,2,4,7,9],progs:[[[0,'six'],[5,'maj7'],[9,'m7'],[7,'dom7'],[0,'add9'],[2,'m7'],[5,'maj7'],[7,'sus']],[[9,'m7'],[5,'maj7'],[0,'add9'],[7,'dom7'],[2,'m9'],[7,'sus'],[0,'maj7'],[0,'six']]]},
 {key:57,tempo:68,lead:'keys',scale:[0,3,5,7,10],progs:[[[0,'m9'],[5,'m7'],[10,'dom7'],[3,'maj7'],[8,'maj7'],[5,'m7'],[7,'sus'],[7,'m7']],[[3,'maj7'],[10,'dom7'],[0,'m7'],[8,'maj7'],[5,'m9'],[7,'sus'],[0,'m7'],[0,'m9']]]},
 {key:65,tempo:62,lead:'bell',scale:[0,2,4,7,9],progs:[[[0,'maj7'],[2,'m7'],[9,'m7'],[5,'maj7'],[0,'maj9'],[7,'sus'],[5,'six'],[7,'dom7']],[[5,'maj9'],[0,'maj7'],[9,'m9'],[4,'m7'],[2,'m7'],[7,'sus'],[0,'add9'],[0,'maj7']]]}];
const mtof=m=>440*Math.pow(2,(m-69)/12);
function engine(api){
 let ctx=null,master=null,dry=null,wet=null,running=false,timer=0,nextT=0,bar=0,beat=0,song=null,crackle=null,lastSeason=-1;
 const S=()=>{const s=api.getState();if(!s.audio||typeof s.audio!=='object')s.audio={music:true,volume:.6};return s.audio};
 const rnd=(()=>{let x=(Date.now()%100000)+7;return ()=>{x=(x*16807)%2147483647;return (x-1)/2147483646}})();
 const pick=a=>a[Math.floor(rnd()*a.length)];
 const night=()=>{const m=api.getState().minute%1440;return m<330||m>=1230};
 function init(given){if(ctx&&!given)return true;const AC=root.AudioContext||root.webkitAudioContext;if(!AC&&!given)return false;
  try{if(!given&&root.navigator?.audioSession)root.navigator.audioSession.type='ambient'}catch(e){}
  ctx=given||new AC();master=ctx.createGain();master.gain.value=0;
  const tone=ctx.createBiquadFilter();tone.type='lowpass';tone.frequency.value=5200;tone.Q.value=.3;
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=3;comp.attack.value=.02;comp.release.value=.3;
  dry=ctx.createGain();dry.gain.value=.78;wet=ctx.createGain();wet.gain.value=.34;
  const verb=ctx.createConvolver();verb.buffer=impulse(2.9);
  dry.connect(tone);wet.connect(verb);verb.connect(tone);tone.connect(comp);comp.connect(master);master.connect(ctx.destination);
  crackle=vinyl();return true}
 function impulse(sec){const n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++){const t=i/n;d[i]=(rnd()*2-1)*Math.pow(1-t,2.6)*(t<.01?t*100:1)}}return b}
 function vinyl(){const n=ctx.sampleRate*4,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++){d[i]=(rnd()*2-1)*.012;if(rnd()<.0004)d[i]+=(rnd()*2-1)*.5}
  const src=ctx.createBufferSource();src.buffer=b;src.loop=true;const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=.7;
  const g=ctx.createGain();g.gain.value=.05;src.connect(f);f.connect(g);g.connect(dry);src.start();return g}
 // ---------------------------------------------------------------- the band
 function env(g,t,a,peak,decay,end){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setTargetAtTime(0,t+a,decay);g.gain.setValueAtTime(0,end)}
 function osc(type,f,t,end,dest,detune=0){const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=detune;o.connect(dest);o.start(t);o.stop(end);return o}
 function voice(dest,send=.3){const g=ctx.createGain();g.connect(dest);if(send){const s=ctx.createGain();s.gain.value=send;g.connect(s);s.connect(wet)}return g}
 function keys(m,t,vel=.5,len=2.4){const f=mtof(m),end=t+len+.2,g=voice(dry,.35),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800+vel*1200;lp.connect(g);
  env(g,t,.008,.09*vel,len/3.2,end);osc('sine',f,t,end,lp,(rnd()-.5)*6);const h=ctx.createGain();h.gain.value=.22;h.connect(lp);osc('triangle',f*2,t,end,h,(rnd()-.5)*8);
  const tr=ctx.createGain();tr.gain.value=.05;tr.connect(lp);osc('sine',f*3,t,t+.25,tr)}
 function pad(notes,t,len){const end=t+len+2.4,g=voice(dry,.5),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=night()?520:760;lp.Q.value=.4;lp.connect(g);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.024,t+1.4);g.gain.setValueAtTime(.024,t+len);g.gain.linearRampToValueAtTime(0,end);
  for(const m of notes){osc('sawtooth',mtof(m),t,end,lp,-7);osc('sawtooth',mtof(m),t,end,lp,7)}}
 function bass(m,t,len){const f=mtof(m),end=t+len+.4,g=voice(dry,0);env(g,t,.06,.07,len/2,end);osc('sine',f,t,end,g);const h=ctx.createGain();h.gain.value=.08;h.connect(g);osc('triangle',f*2,t,end,h)}
 function lead(kind,m,t,vel=.6){const f=mtof(m);
  if(kind==='box'||kind==='bell'){const len=kind==='bell'?3.2:1.6,end=t+len,g=voice(dry,.45);env(g,t,.004,.07*vel,len/4,end);osc('sine',f,t,end,g);
   const p=ctx.createGain();p.gain.value=kind==='bell'?.28:.18;p.connect(g);osc('sine',f*(kind==='bell'?2.76:3),t,end,p);const q=ctx.createGain();q.gain.value=.06;q.connect(g);osc('sine',f*(kind==='bell'?5.4:4.2),t,t+.4,q);return}
  if(kind==='pluck'){const end=t+1.1,g=voice(dry,.3),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(500,t+.6);lp.connect(g);
   env(g,t,.003,.1*vel,.22,end);osc('triangle',f,t,end,lp);osc('sawtooth',f,t,end,lp,4);return}
  keys(m,t,vel*1.1,1.8)}
 // ---------------------------------------------------------------- writing the tune
 function phrase(sc,bars){// a short melody: rhythm first, then notes that move mostly by step
  const rhythms=[[0,1,2,3],[0,1.5,2,3],[0,.5,1,2],[0,2,2.5,3],[0,1,1.5,3],[0,3],[0,1,2],[.5,1.5,2.5],[0,2]];
  const notes=[];let idx=2+Math.floor(rnd()*3);
  for(let b=0;b<bars;b++){const r=b===bars-1?pick([[0,2],[0],[0,1]]):pick(rhythms);
   for(const at of r){idx+=pick([-1,-1,1,1,0,2,-2]);idx=Math.max(0,Math.min(sc.length*2-1,idx));notes.push({b,at,i:idx,len:pick([.5,1,1,1.5])})}}
  return notes}
 function vary(p){return p.map(n=>({...n,i:Math.max(0,n.i+(rnd()<.25?pick([-1,1]):0))}))}
 function compose(season){const sea=SEASONS[season],prog=pick(sea.progs),A=phrase(sea.scale,2),B=phrase(sea.scale,2),C=phrase(sea.scale,2);
  return {season,sea,prog,motifs:[A,vary(A),B,A,C,vary(C),B,vary(A)],arp:pick([[0,1,2,3,2,1,2,3],[0,2,1,3,0,2,1,3],[0,1,2,1,3,2,1,2],[0,2,3,2,1,2,3,2]]),bars:0,form:pick(['AABA','ABAB','AABB'])}}
 function scheduleBar(t){const s=api.getState(),season=s.season%4;
  if(!song||song.season!==season||song.bars>=64)song=compose(season);
  const sea=song.sea,beatLen=60/(sea.tempo*(night()?.88:1)),barLen=beatLen*4,i=song.bars%8,[deg,ch]=song.prog[i],root=sea.key+deg,tones=CH[ch];
  const sect=song.form[Math.floor(song.bars/8)%4],quiet=night(),breakdown=Math.floor(song.bars/8)%4===3&&song.form==='AABA';
  // pad: the chord, voiced close around middle C
  pad(tones.slice(0,4).map(x=>{let m=root+x-12;while(m<50)m+=12;while(m>66)m-=12;return m}),t,barLen);
  // bass on the one, sometimes walking to the three
  if(!quiet&&!breakdown){bass(root-24,t,beatLen*2.2);if(rnd()<.45)bass(root-24+pick([7,12,5]),t+beatLen*2,beatLen*1.6)}
  // piano: eighth-note arpeggio, with rests so it breathes
  const ar=song.arp,keep=quiet?.32:breakdown?.35:.82;
  for(let k=0;k<8;k++){if(rnd()>keep)continue;const tone=tones[ar[k]%tones.length]+(k>=4&&ar[k]%2?12:0);keys(root+tone,t+k*beatLen/2+(k%2?beatLen*.06:0),.35+rnd()*.25,1.8)}
  if(!quiet&&rnd()<.5)keys(root+tones[1]+12,t,.25,3);
  // melody: the motif for this bar of the section, fitted to the current chord's scale
  if(sect!=='B'||rnd()<.7){const mot=song.motifs[i],sc=sea.scale;
   for(const n of mot.filter(n=>n.b===i%2)){if(quiet&&rnd()<.4)continue;const oct=Math.floor(n.i/sc.length),deg2=sc[n.i%sc.length];
    lead(sea.lead,sea.key+12+oct*12+deg2+(sect==='B'?-12:0),t+n.at*beatLen+(rnd()-.5)*.02,.55+rnd()*.3)}}
  song.bars++;return barLen}
 function pump(){if(!running||!ctx)return;while(nextT<ctx.currentTime+.6){nextT+=scheduleBar(nextT)}}
 // ---------------------------------------------------------------- controls
 function level(){const a=S();return a.music?Math.max(0,Math.min(1,a.volume))*(night()?1.55:1)*1.75:0}
 function start(){if(!S().music)return;if(!init())return;if(ctx.state==='suspended')ctx.resume();if(running)return;running=true;nextT=ctx.currentTime+.15;
  master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(master.gain.value,ctx.currentTime);master.gain.linearRampToValueAtTime(level(),ctx.currentTime+3);
  pump();timer=setInterval(pump,180)}
 function stop(fade=1.2){if(!ctx||!running)return;running=false;clearInterval(timer);const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(0,t+fade)}
 function refresh(){if(!ctx)return;if(!S().music)return stop();if(!running)return start();const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(level(),t+1.5)}
 function unlock(){if(S().music)start()}
 function visibility(hidden){if(!ctx)return;if(hidden){stop(.2);setTimeout(()=>ctx&&!running&&ctx.suspend(),300)}else if(S().music){ctx.resume().then(()=>start())}}
 function set(music,volume){const a=S();if(typeof music==='boolean')a.music=music;if(Number.isFinite(volume))a.volume=Math.max(0,Math.min(1,volume));api.save();refresh()}
 // render a stretch of music offline (for checking levels and making previews); leaves live playback untouched
 function render(sec){const OAC=root.OfflineAudioContext||root.webkitOfflineAudioContext,keep=[ctx,master,dry,wet,running,nextT,song];
  const off=new OAC(2,Math.ceil(44100*sec),44100);init(off);master.gain.value=level()||.6;song=null;let t=.1;while(t<sec)t+=scheduleBar(t);
  const p=off.startRendering();[ctx,master,dry,wet,running,nextT,song]=keep;return p}
 return {render,start,stop,unlock,visibility,set,refresh,settings:S,playing:()=>running,_compose:compose,_seasons:SEASONS,_ctx:()=>ctx}
}
function clean(raw){const a=raw&&typeof raw==='object'?raw:{};return {music:a.music!==false,volume:Number.isFinite(+a.volume)?Math.max(0,Math.min(1,+a.volume)):.6}}
root.HearthMusic={engine,clean,SEASONS,CH};
})(typeof window!=='undefined'?window:globalThis);
