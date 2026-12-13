/* Hearth & Harbor v5.3 — relaxing music that writes itself, and a clock of time spent playing. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const game=read('game.js'),html=read('index.html'),sw=read('sw.js');
const root={};new Function('window','globalThis',read('music-v53.js'))(root,root);const M=root.HearthMusic;
test('four seasons, each with its own key, tempo, lead voice and 8-bar progressions of real chords',()=>{
 assert.equal(M.SEASONS.length,4);assert.equal(new Set(M.SEASONS.map(s=>s.key)).size,4);assert.equal(new Set(M.SEASONS.map(s=>s.lead)).size,4);
 for(const s of M.SEASONS){assert.ok(s.tempo>=60&&s.tempo<=82,'relaxed tempo');for(const p of s.progs){assert.equal(p.length,8);for(const [d,c] of p){assert.ok(M.CH[c],c);assert.ok(d>=0&&d<12)}}}
});
test('a tune is written in phrases that return with small changes',()=>{
 const e=M.engine({getState:()=>({season:1,minute:600,audio:{music:true,volume:.6}}),save(){}});const song=e._compose(1);
 assert.equal(song.motifs.length,8);assert.equal(song.motifs[3],song.motifs[0],'the opening phrase comes back');
 assert.ok(song.motifs.flat().every(n=>n.b===0||n.b===1));assert.ok(['AABA','ABAB','AABB'].includes(song.form));
});
test('settings are cleaned, and music is on by default at a gentle volume',()=>{
 assert.deepEqual(M.clean(undefined),{music:true,volume:.6});assert.deepEqual(M.clean({music:false,volume:7}),{music:false,volume:1});
 const st={season:0,minute:600};const e=M.engine({getState:()=>st,save(){}});assert.deepEqual(e.settings(),{music:true,volume:.6});
 e.set(false,.3);assert.deepEqual(st.audio,{music:false,volume:.3});assert.equal(e.playing(),false);
});
test('the game starts music on the first tap, pauses it when hidden, and has a Music panel; play time is counted',()=>{
 assert.ok(game.includes("for(const ev of ['pointerdown','touchend','click'])document.addEventListener(ev,()=>music?.unlock(),{passive:true});"));
 assert.ok(game.includes('music?.visibility(document.hidden)'));assert.ok(game.includes("label:'Music'")&&game.includes('function musicPanel()'));
 assert.ok(game.includes('if(!document.hidden)state.playMs=(state.playMs||0)+dt*1000;'));
 assert.ok(game.includes('res.playMs=Number.isFinite(+raw.playMs)')&&game.includes('((+res.day||1)-1)*8*60000'),'older saves are credited for days lived');
 assert.ok(game.includes('res.audio=window.HearthMusic'));
 assert.ok(html.includes('music-v53.js')&&sw.includes('music-v53.js'));assert.ok(html.indexOf('music-v53.js')<html.indexOf('game.js?v='));
 assert.ok(!/https?:\/\//.test(read('music-v53.js')),'no outside hosts or downloads');
});
