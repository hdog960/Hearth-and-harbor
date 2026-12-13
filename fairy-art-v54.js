/* Hearth & Harbor v5.4 — the fairy garden's pixel art: little sprites drawn as text, one character per pixel.
 * Each sprite is cached to a small canvas once and drawn three times bigger, like everything else in the game.
 * Palette letters below; '.' is transparent. Anchored at the bottom centre. */
(function(root){
'use strict';
const PAL={k:'#3b2b3a',w:'#fbf2df',W:'#ffffff',r:'#d9475e',R:'#f08b84',p:'#ee9fb4',P:'#fad0da',y:'#f4d05c',Y:'#fff3a8',o:'#ee9a4b',O:'#c65f2e',
 b:'#5f7fe0',B:'#a9c6f7',c:'#5fd0d8',C:'#c9f6f8',v:'#9c7ad9',V:'#d3bdf5',m:'#c58bc4',g:'#2d5a47',G:'#3e7a52',l:'#579a57',L:'#7db862',x:'#a9d47a',
 n:'#523530',N:'#7a4f3e',t:'#a06d4d',T:'#c69868',u:'#e2c190',s:'#727086',S:'#9896a8',z:'#c0beca',Z:'#e3e1e8',a:'#4a959d',A:'#7dc0bc',q:'#2e6c7b',
 h:'#f3c3a0',e:'#e8a87c'};
const S={
 glowbell:["..kkk..",".kBBBk.","kBbbbBk","kbbbbbk",".kbkbk.","...G...","..lG...","...Gl..","...G..."],
 moonlily:["...k...","..kWk..",".kWwWk.","kWwywWk",".kWwWk.","..kGk..","...G...","..LG...","...GL.."],
 starpetal:["...k...","..kyk..","kkyYykk","kyyoyyk",".kyyyk.",".kykyk.","..kGk..","...G...","..LGL.."],
 rosebud:["..kkk..",".kRrRk.","kRrrrRk",".krRrk.","..kkk..","..LG...","...GL..","...G..."],
 violets:[".k...k.","kvk.kVk",".kvkvk.","..kVk..",".LlGlL.","LlGGGlL"],
 foxglove:["...k...","..kmk..","..kVk..",".kmVmk.",".kVmVk.",".kmVmk.","..kmk..","...G...","..lG...","...Gl..","..lG...","...G..."],
 sunburst:["..k.k..",".kokok.","kooOook",".kOyOk.","kooOook",".kokok.","..kGk..","...G...","..LG...","...GL.."],
 redcap:["..kkkk..",".kRrrRk.","kRrWrrrk","krrrWrRk","kkkkkkkk","..kwwk..","..kwwk..","..kkkk.."],
 glowcaps:["..kk.......",".kCck..kk..","kcccck.kCk.","kkkkkk.kcck",".kwk...kkkk",".kwk.kk.kw.",".kwkkCck.k.","..k.kkkk...",".....kw...."],
 puffballs:["..kk......","kZzZk..kk.","kzZzk.kZZk","kZzzk.kzzk",".kkk..kkk."],
 fern:["...L.L...","..LlLlL..",".LlGlGlL.","LlG.G.GlL",".lG.G.Gl.","..G.G.G..","...GGG...","....G...."],
 clover:[".LL.LL.","LxLLxLL",".LLGLL.","LxLGLxL",".LLGLL."],
 lavender:[".V.V.V.",".v.V.v.",".V.v.V.","Vv.V.vV",".vVvVv.","..lGl..","..GGG..",".lGGGl.","..GGG.."],
 firefly:["...kk...","..kSSk..",".kkkkkk.",".kCYCCk.",".kCCYCk.",".kYCCCk.",".kCCYCk.",".kkkkkk."],
 crystals:["...k......","..kVk..k..","..kVvk.kVk",".kVvvk.kvk",".kVvvkkVvk","kVvvvkkvvk","kvvvvkkvvk","kkkkkkkkkk"],
 glowstone:["..kkkk..",".kcCCck.","kcCcccck","kcccCcck",".kcccck.","..kkkk.."],
 birdbath:["kkkkkkkkk","kAAaAAaAk",".kkkkkkk.","...kzk...","...kzk...","...kzk...","..kzzzk..",".kkkkkkk."],
 stump:["....kkkk....","..kkNNNNkk..",".kNtTTTTtNk.",".kNNNNNNNNk.",".kNNkkkkNNk.",".kNkyyyykNk.",".kNkytyykNk.",".kNkyyyykNk.",".kNkyyyTkNk.",".kNkyyyykNk.","kkNkkkkkkNkk","kGGlGkGGlGGk"],
 beehive:["....kk....","..kkyykk..",".kyyyyyyk.",".kOOOOOOk.","kyyyyyyyyk","kOOOkkOOOk","kyyykkyyyk",".kkkkkkkk.","....kk....","....kk...."],
 birdhouse:["....kk....","..kkrrkk..",".krrrrrrk.","kkkkkkkkkk",".kTTTTTTk.",".kTTkkTTk.",".kTTkkTTk.",".kTTTTTTk.",".kkkkkkkk.","....kk....","....kk....","....kk...."],
 chime:["kkkkkkk",".k.k.k.",".k.k.k.",".z.k.z.",".z.z.z.",".z.z.z.","...z...","...c..."],
 fox:["k.....k...","kok..kok..","kookkook..","kooooook..","kowkkowk..",".koook..kk",".kwwok.kook","kooooookok","kooowoooook","kkkkkkkkkk"],
 bunny:[".k.k.....",".kpk.....",".kwk.....","kwwwk....","kwkwk.kk.","kwwwwkwwk",".kwwwwwwk",".kwwwwwwk","..kkkkkk."],
 bunny2:["..k.k....","..kpk....","..kwk....",".kwwwk...",".kwkwkkk.",".kwwwkwwk",".kwwwwwwk","..kwwwwwk","...kkkkk."],
 snail:["...k.k....","...k.k...",".kkkkkk...","kmPmmPmk..","kPmkkmPk..","kmmkmmmkkk","kkkkkkkkhk","khhhhhhhhk",".kkkkkkkk."],
 hedgehog:["..kkkkkk..",".kNtNtNtk.","kNtNtNtNtk","kNtNtNthhk","kkkkkkkhkk",".kk..kk..."],
 frog:[".kk..kk..","kLwk.kwLk","kLLLLLLLk","kLLLLLLLk",".kLLrrLk.","kLlLLLlLk","kk.kkk.kk"],
 stranger:["......kkkk......",".....kzSSzk.....","....kzSSSSzk....","...kSSkkkkSSk...","...kSkkkkkkSk...","...kSkkkkkkSk...","...kSkkkkkkSk...","...kSSkkkkSSk...","..kSzSSkkSSzSk..",".kSSSzSSSSzSSSk.",".kSzSSSSSSSSzSk.","kSSSzSSSSSSzSSSk","kSSSSSzSSzSSSSSk","kSzSSSSSSSSSSzSk","kSSSzSSSSSSzSSSk","kSSSSSzSSzSSSSSk","kSzSSSSSSSSSSzSk","kSSSzSSSSSSzSSSk","kSSSSSzSSzSSSSSk","kSzSSSSSSSSSSzSk","kSSSzSSSSSSzSSSk","kSSSSSzSSzSSSSSk","kSzSSSSSSSSSSzSk","kSSSzSSSSSSzSSSk","kSSSSSzSSzSSSSSk","kSzSSSSSSSSSSzSk","kSSSzSSSSSSzSSSk","kSSSSSzSSzSSSSSk","kSSSSSSSSSSSSSSk","kkkkkkkkkkkkkkkk"],
 sprout:["..l.l..","..LlL..","...G...","...G..."]
};
const cache=new Map();
function canvasFor(id){if(cache.has(id))return cache.get(id);const rows=S[id];if(!rows||!root.document)return null;
 const h=rows.length,w=Math.max(...rows.map(r=>r.length)),c=root.document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)return null;
 for(let j=0;j<h;j++)for(let i=0;i<rows[j].length;i++){const col=PAL[rows[j][i]];if(col){g.fillStyle=col;g.fillRect(i,j,1,1)}}
 cache.set(id,c);return c}
function draw(g,id,x,y,flip=false,scale=3){const c=canvasFor(id);if(!c)return false;const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
 const w=c.width*scale,h=c.height*scale,X=Math.round(x-w/2),Y=Math.round(y-h);
 if(flip){g.save();g.translate(X+w,Y);g.scale(-1,1);g.drawImage(c,0,0,w,h);g.restore()}else g.drawImage(c,X,Y,w,h);g.imageSmoothingEnabled=sm;return true}
function size(id){const r=S[id];return r?{w:Math.max(...r.map(x=>x.length)),h:r.length}:{w:0,h:0}}
root.HearthFairyArt={PAL,S,draw,size,canvasFor};
})(typeof window!=='undefined'?window:globalThis);
