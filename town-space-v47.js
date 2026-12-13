/* Hearth & Harbor v4.9 — Maplewood, laid out properly.
 * Buildings sit in three rows along three lanes, every front door has its own little footpath down to the
 * lane in front of it, and no road ever runs behind a building. The plaza sits on Main Street with Town Hall
 * looking over it. Connecting roads wind between the buildings, never through them.
 *
 * Everything the village used to place on its old, cramped grid (neighbours' routine stops, festival stalls,
 * town projects, meetup spots, Pip's and Wren's routes…) is carried across by moving each old position along
 * with the landmark it was near: a spot beside the café moves with the café, a spot by the pond moves with
 * the pond. Drawings keep their size. Loaded before every other script. */
(function(root){
'use strict';
// ------------------------------------------------------------------ the new village
const W=2700,H=2500;
const LAYOUT={
 cottage:{x:560,y:735},cafe:{x:1250,y:730},library:{x:700,y:1745},townhall:{x:1300,y:1150},
 res:[{x:1850,y:745},{x:1400,y:1755},{x:560,y:1220}],          // Rosewood, Willow Lane, Clover Court
 museum:{x:1990,y:1215},grovegate:{x:2470,y:1302},stall:{x:1075,y:1312},festivalstand:{x:1505,y:1246},
 tradeboard:{x:1110,y:1455},projectboard:{x:1520,y:1110},board:{x:880,y:1700},bugstand:{x:2310,y:2120},
 picnic:{x:2330,y:1790},arch:{x:1050,y:1560}
};
const PLAZA={x:1300,y:1290,rx:156,ry:112};
const POND={x:2060,y:1975,rx:184,ry:109};
const GARDEN={x:722,y:612};                       // the four plots keep their spacing; garden object sits at +80,+90
// roads: [points, half-width]. Lanes run *in front of* each row; door paths run from each door down to its lane.
const ROADS=[
 // Main Street, west edge to the grove gate and on into the woods
 [[[150,1318],[420,1300],[760,1310],[1060,1302],[1300,1292],[1560,1300],[1840,1312],[2150,1300],[2470,1302],[2700,1290]],56],
 // Hearth Lane, in front of the top row
 [[[330,818],[600,808],[880,820],[1250,812],[1560,824],[1850,822],[2140,840]],46],
 // Pond Lane, in front of the bottom row, ending at the pond's shore
 [[[420,1840],[700,1828],[1050,1838],[1400,1832],[1720,1842],[1900,1858]],46],
 // the west loop, the two cross streets between rows, and the east loop
 [[[330,818],[270,980],[300,1160],[300,1318]],42],[[[300,1318],[330,1560],[420,1840]],42],
 [[[880,820],[905,1000],[880,1180],[900,1305]],42],[[[1660,824],[1700,1000],[1670,1180],[1690,1300]],42],
 [[[1040,1305],[1020,1480],[1060,1680],[1050,1838]],42],[[[1760,1304],[1800,1520],[1760,1700],[1740,1842]],42],
 [[[2140,840],[2230,1020],[2210,1200],[2200,1300]],42],
 // front-door footpaths
 [[[560,745],[560,808]],24],[[[1250,740],[1250,812]],24],[[[1850,755],[1850,822]],24],
 [[[560,1230],[560,1305]],24],[[[1300,1160],[1300,1200]],26],[[[1990,1225],[1990,1306]],26],
 [[[700,1755],[700,1830]],24],[[[1400,1765],[1400,1832]],24],
 // garden gate, pond shore, picnic meadow
 [[[801,712],[801,812]],22],[[[1900,1858],[2010,1860]],30],[[[2150,1300],[2280,1520],[2330,1760]],28]
];
// ------------------------------------------------------------------ carrying the old village across
// each old landmark → where it stands now
const OLD={cottage:[385,470],cafe:[925,455],library:[385,1070],townhall:[1060,970],res0:[1326,405],res1:[1295,1068],res2:[213,1265],
 museum:[1314,850],grovegate:[1270,700],stall:[530,752],festivalstand:[820,667],plaza:[604,646],pond:[940,1250],garden:[763,416],
 tradeboard:[479,957],projectboard:[1250,990],board:[1032,790],bugstand:[674,980],picnic:[1125,830],arch:[820,1025]};
const NEW={...Object.fromEntries(Object.entries(LAYOUT).filter(([k])=>k!=='res').map(([k,v])=>[k,[v.x,v.y]])),
 res0:[LAYOUT.res[0].x,LAYOUT.res[0].y],res1:[LAYOUT.res[1].x,LAYOUT.res[1].y],res2:[LAYOUT.res[2].x,LAYOUT.res[2].y],
 plaza:[PLAZA.x,PLAZA.y],pond:[POND.x,POND.y],garden:[GARDEN.x+80,GARDEN.y+90]};
const ANCHORS=Object.keys(OLD).map(k=>({o:OLD[k],d:[NEW[k][0]-OLD[k][0],NEW[k][1]-OLD[k][1]]}));
// the old map's corners go to the new map's corners, so far-off spots stay at the edges
for(const [o,n] of [[[80,190],[200,380]],[[1440,190],[2500,380]],[[80,1460],[200,2250]],[[1440,1460],[2500,2250]]])ANCHORS.push({o,d:[n[0]-o[0],n[1]-o[1]]});
// a spot follows the landmarks nearest it (inverse-distance weighting, sharp enough to move with one landmark)
function warp(x,y){let sx=0,sy=0,sw=0;for(const a of ANCHORS){const dx=x-a.o[0],dy=y-a.o[1],d2=dx*dx+dy*dy;if(d2<1)return [Math.round(x+a.d[0]),Math.round(y+a.d[1])];const w=1/(d2*d2*d2);sx+=w*a.d[0];sy+=w*a.d[1];sw+=w}
 return [Math.round(x+sx/sw),Math.round(y+sy/sw)]}
const marked=new WeakSet();
const PAIRS=[['x','y'],['walkX','walkY'],['cx','cy']];
const HT={
 W,H,LAYOUT,PLAZA,POND,GARDEN,ROADS,warp,
 bounds:{minx:150,maxx:W-150,miny:330,maxy:H-170},
 // one old position → new, as [x,y] / {x,y} / spread into translate(...)
 p:a=>warp(a[0],a[1]),pp:(x,y)=>warp(x,y),xy:(x,y)=>{const [a,b]=warp(x,y);return {x:a,y:b}},
 // move a drawing cluster authored at old (x,y) to its new place whole, without stretching it
 shift(g,x,y){const [a,b]=warp(x,y);g.translate(a-x,b-y)},
 // carry one object's own positions across in place (once)
 o(obj){if(!obj||typeof obj!=='object'||marked.has(obj))return obj;for(const [kx,ky] of PAIRS)if(typeof obj[kx]==='number'&&typeof obj[ky]==='number'){const [a,b]=warp(obj[kx],obj[ky]);obj[kx]=a;obj[ky]=b}marked.add(obj);return obj},
 // carry every position inside a village data table across in place (once): [x,y] pairs whose values are both
 // map-sized (>= 60), and x/y, walkX/walkY, cx/cy pairs of objects. Small pairs such as costs are left alone.
 deep(v){
  if(!v||typeof v!=='object'||marked.has(v))return v;
  if(Array.isArray(v)){
   if(v.length===2&&typeof v[0]==='number'&&typeof v[1]==='number'){marked.add(v);if(v[0]>=60&&v[1]>=60){const [a,b]=warp(v[0],v[1]);v[0]=a;v[1]=b}return v}
   marked.add(v);for(const x of v)HT.deep(x);return v}
  HT.o(v);for(const key of Object.keys(v)){const val=v[key];if(val&&typeof val==='object')HT.deep(val)}
  return v},
 // is (x,y) on a road, and how deep? used to keep scenery off the roads
 roadDist(x,y){let best=1e9;for(const [pts,w] of ROADS)for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i],dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;let t=((x-ax)*dx+(y-ay)*dy)/l;t=Math.max(0,Math.min(1,t));best=Math.min(best,Math.hypot(x-ax-t*dx,y-ay-t*dy)-w)}return best}
};
root.HearthTown=HT;
})(typeof window!=='undefined'?window:globalThis);
