/* Hearth & Harbor v4.7 — Room to Breathe: Maplewood spread out.
 * The village layout was authored on a tight grid. Rather than re-place every house, stall, bench,
 * routine stop and festival stand by hand, every *position* in the village is stretched by one factor
 * from the map origin, while every *drawing* keeps its size. Houses stay the same size; the space
 * between them grows. Each module passes its village positions through these helpers once, at load.
 * Loaded before every other script. */
(function(root){
'use strict';
const S=1.4;
const k=v=>Math.round(v*S);
const marked=new WeakSet();
const KEYS=['x','y','walkX','walkY','cx','cy'];
const HT={
 S,
 x:k,y:k,
 // a single [x,y] pair, returned as a new array
 p:a=>[k(a[0]),k(a[1])],
 xy:(x,y)=>({x:k(x),y:k(y)}),
 // how far an old point moves; translate a drawing cluster by this to move it whole, without scaling it
 dx:v=>k(v)-v,dy:v=>k(v)-v,
 shift(g,x,y){g.translate(k(x)-x,k(y)-y)},
 // stretch one object's own position keys in place (once)
 o(obj,keys=KEYS){if(!obj||typeof obj!=='object'||marked.has(obj))return obj;for(const key of keys)if(typeof obj[key]==='number')obj[key]=k(obj[key]);marked.add(obj);return obj},
 // stretch every position inside a village data table in place (once): [x,y] pairs whose values are both
 // map-sized (>= 60), and the x/y/walkX/walkY/cx/cy keys of objects. Small pairs such as costs are left alone.
 deep(v){
  if(!v||typeof v!=='object'||marked.has(v))return v;marked.add(v);
  if(Array.isArray(v)){
   if(v.length===2&&typeof v[0]==='number'&&typeof v[1]==='number'){if(v[0]>=60&&v[1]>=60){v[0]=k(v[0]);v[1]=k(v[1])}return v}
   for(const x of v)HT.deep(x);return v}
  for(const key of Object.keys(v)){const val=v[key];if(KEYS.includes(key)&&typeof val==='number')v[key]=k(val);else if(val&&typeof val==='object')HT.deep(val)}
  return v},
 // the village's extent after spreading (the ground is painted a little beyond this)
 W:Math.round(1650*S),H:Math.round(1600*S),
 bounds:{minx:k(80),maxx:k(1440),miny:k(190),maxy:k(1460)},
 // the lily pond: centre moves, the water grows a little
 POND:{x:k(940),y:k(1249),rx:Math.round(151*1.22),ry:Math.round(89*1.22)},
 // the garden's four plots keep their spacing; only the group moves
 GARDEN:{x:k(683),y:k(326)}
};
root.HearthTown=HT;
})(typeof window!=='undefined'?window:globalThis);
