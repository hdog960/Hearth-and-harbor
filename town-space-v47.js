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
// v5.2: the map is drawn larger than the village. Districts beyond the first village open up over the years
// (see DISTRICTS); until then they are woods you can see but not walk into.
const W=3500,H=3300;
const LAYOUT={
 cottage:{x:560,y:735},cafe:{x:1250,y:730},library:{x:700,y:1745},townhall:{x:1300,y:1150},
 res:[{x:1850,y:745},{x:1400,y:1755},{x:560,y:1220}],          // Rosewood, Willow Lane, Clover Court
 museum:{x:1990,y:1215},grovegate:{x:2600,y:1302},stall:{x:1075,y:1312},festivalstand:{x:1505,y:1246},
 tradeboard:{x:810,y:990},projectboard:{x:1520,y:1110},board:{x:880,y:1700},bugstand:{x:1575,y:1930},fairgate:{x:1565,y:470},
 picnic:{x:2130,y:1700},arch:{x:1050,y:1560}
};
// v5.1 The Village Charter: empty lots where the village's new places can be built. Each has a footpath to a lane.
const LOTS=[
 {id:'hearth-east',name:'Hearth Lane, east end',x:2085,y:740},{id:'hearth-west',name:'Hearth Lane, west end',x:300,y:730},
 {id:'pond-east',name:'Pond Lane, by the water',x:1965,y:1760},
 {id:'orchard-1',name:'Orchard Row, first lot',x:340,y:2075},{id:'orchard-2',name:'Orchard Row, middle lot',x:615,y:2075},{id:'orchard-3',name:'Orchard Row, last lot',x:890,y:2075}
];
const PLAZA={x:1300,y:1290,rx:156,ry:112};
// v5.0: Clover Meadow, the wildflower field off Pond Lane where the bugs live
const MEADOW={x0:1130,x1:1830,y0:1950,y1:2250};
// v4.10: Mirror Lake fills the south-east corner and runs off the map; the Willowrun leaves it and flows north
// along the east edge, so water closes the village in on two sides. Main Street crosses it on a bridge.
const LAKE={x:2390,y:2250,rx:560,ry:400};
const lakeShape=a=>1+.10*Math.sin(3*a+.7)+.06*Math.sin(5*a+2.1)+.035*Math.sin(9*a+.4);
// the river's course: a few control points smoothed into a gentle meander (Catmull-Rom), sampled every ~18 units
const RIVER_CTRL=[[2440,2000],[2430,1760],[2480,1560],[2415,1400],[2405,1300],[2445,1170],[2490,1000],[2430,840],[2380,690],[2430,520],[2470,340],[2425,140],[2440,-80]];
const RIVER=[];for(let i=0;i<RIVER_CTRL.length-1;i++){const p0=RIVER_CTRL[Math.max(0,i-1)],p1=RIVER_CTRL[i],p2=RIVER_CTRL[i+1],p3=RIVER_CTRL[Math.min(RIVER_CTRL.length-1,i+2)];
 const n=Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/18);for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;
  RIVER.push([0,1].map(c=>.5*((2*p1[c])+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3)))}}
RIVER.push(RIVER_CTRL[RIVER_CTRL.length-1]);
// wider where it leaves the lake, and never quite the same width twice
const riverHalf=y=>44+Math.max(0,(y-1450)/500)*26+Math.sin(y/97)*6+Math.sin(y/41+1)*3;
// a little wooded island out on the lake
const ISLAND={x:2350,y:2275,rx:125,ry:72};
const BRIDGE={x0:2318,x1:2522,y0:1252,y1:1352};          // Main Street's crossing
const DOCK={x0:1899,x1:1959,y0:1975,y1:2105};             // the fishing dock at the end of Pond Lane
// where Poppy fishes from: the end of the dock
const POND={x:1929,y:2088,rx:60,ry:40};
const GARDEN={x:722,y:612};
function segD(x,y,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;let t=((x-ax)*dx+(y-ay)*dy)/l;t=Math.max(0,Math.min(1,t));return [Math.hypot(x-ax-t*dx,y-ay-t*dy),ay+t*dy]}
// signed distance to open water in world units: negative in the water, positive on land
function islandDist(x,y){const dx=(x-ISLAND.x)/ISLAND.rx,dy=(y-ISLAND.y)/ISLAND.ry,a=Math.atan2(dy,dx);return (Math.hypot(dx,dy)/(1+.12*Math.sin(3*a+1)+.06*Math.sin(7*a))-1)*ISLAND.ry}
function lakeDist(x,y){if(x<LAKE.x-LAKE.rx*1.2-230||y<LAKE.y-LAKE.ry*1.2-230||x>LAKE.x+LAKE.rx*1.2+230||y>LAKE.y+LAKE.ry*1.2+230)return 400;// far from the lake: skip the maths
 const dx=(x-LAKE.x)/LAKE.rx,dy=(y-LAKE.y)/LAKE.ry,q=Math.hypot(dx,dy),a=Math.atan2(dy,dx);return Math.max((q/lakeShape(a)-1)*Math.min(LAKE.rx,LAKE.ry),-islandDist(x,y))}
function riverDist(x,y){if(x<2200||x>2700||y>2080)return 1e9;let best=1e9;for(let i=1;i<RIVER.length;i++){const a=RIVER[i-1],b=RIVER[i];if((a[1]<y-140&&b[1]<y-140)||(a[1]>y+140&&b[1]>y+140))continue;const [d,yy]=segD(x,y,a[0],a[1],b[0],b[1]);best=Math.min(best,d-riverHalf(yy))}return best}
// the river's centre line at height y (the river is the village's east edge)
function riverX(y){for(let i=1;i<RIVER.length;i++){const a=RIVER[i-1],b=RIVER[i];if((y<=a[1]&&y>=b[1])||(y>=a[1]&&y<=b[1])){const t=(y-a[1])/((b[1]-a[1])||1);return a[0]+(b[0]-a[0])*t}}return RIVER[0][0]}
function waterDist(x,y){return Math.min(lakeDist(x,y),riverDist(x,y))}
const onMainBridge=(x,y)=>x>BRIDGE.x0&&x<BRIDGE.x1&&y>BRIDGE.y0+16&&y<BRIDGE.y1-16;
// ------------------------------------------------------------------ v5.2 Maplewood grows: districts that open over the years
const DISTRICTS=[
 {id:'willowbank',name:'Across the Willowrun',short:'the east bank',icon:'🌉',after:2,cost:300,days:4,host:'finn',
  pitch:'Finn leans on the bridge rail and looks across the river. “The village is running out of room. The woods on the far bank are full of good flat ground. With a footbridge at the end of Hearth Lane, we could start a whole new street over there.”',
  done:'A footbridge now crosses the Willowrun at the end of Hearth Lane, and Willowbank Lane runs along the far bank with five new lots.',
  area:{x0:2470,x1:3400,y0:380,y1:1430},bridge:{x0:2340,x1:2530,y0:808,y1:878},sign:{x:2250,y:905},
  roads:[[[[2140,840],[2330,843],[2540,843],[2720,852],[3020,842],[3330,858]],42],[[[2760,1292],[2900,1300],[3100,1310],[3340,1300]],42],[[[2900,1300],[2880,1080],[2905,850]],42],
   [[[2720,770],[2720,850]],24],[[[3020,770],[3020,842]],24],[[[3290,770],[3290,855]],24],[[[3050,1225],[3050,1307]],24],[[[3300,1225],[3300,1302]],24]],
  lots:[{id:'willow-1',name:'Willowbank Lane, by the footbridge',x:2720,y:760},{id:'willow-2',name:'Willowbank Lane, middle',x:3020,y:760},{id:'willow-3',name:'Willowbank Lane, east end',x:3290,y:760},
   {id:'mill-1',name:'Mill Lane, west',x:3050,y:1215},{id:'mill-2',name:'Mill Lane, east',x:3300,y:1215}]},
 {id:'hillside',name:'Orchard Hills',short:'the hills south of Orchard Row',icon:'🌳',after:5,cost:450,days:5,host:'mabel',
  pitch:'Mabel shades her eyes and looks south past Orchard Row. “Those hills used to be orchards, you know, before the woods crept back. Clear them, lay a couple of lanes, and there’s room for a whole new neighbourhood.”',
  done:'The woods south of Orchard Row have been cleared. Hillside Lane and Brook Lane wind through Orchard Hills, with eight new lots.',
  area:{x0:180,x1:1760,y0:2240,y1:3150},sign:{x:1110,y:2230},
  roads:[[[[1050,2155],[1045,2400],[1060,2590],[1040,2800],[1050,3010]],42],[[[240,2590],[660,2600],[1060,2590],[1480,2605],[1720,2590]],42],[[[240,3010],[660,3015],[1050,3010],[1480,3020],[1720,3005]],42],
   [[[340,2500],[340,2596]],24],[[[650,2500],[650,2600]],24],[[[1320,2500],[1320,2600]],24],[[[1600,2500],[1600,2596]],24],
   [[[340,2920],[340,3012]],24],[[[650,2920],[650,3015]],24],[[[1320,2920],[1320,3018]],24],[[[1600,2920],[1600,3012]],24]],
  lots:[{id:'hill-1',name:'Hillside Lane, west end',x:340,y:2490},{id:'hill-2',name:'Hillside Lane, by the oak',x:650,y:2490},{id:'hill-3',name:'Hillside Lane, east',x:1320,y:2490},{id:'hill-4',name:'Hillside Lane, far east',x:1600,y:2490},
   {id:'brook-1',name:'Brook Lane, west end',x:340,y:2910},{id:'brook-2',name:'Brook Lane, middle',x:650,y:2910},{id:'brook-3',name:'Brook Lane, east',x:1320,y:2910},{id:'brook-4',name:'Brook Lane, far east',x:1600,y:2910}]}
];
const OPEN=new Set();
const inArea=(a,x,y)=>x>a.x0&&x<a.x1&&y>a.y0&&y<a.y1;
// v5.9 The Skyport: Skyfield, the flat ground east of the Willowrun and south of Main Street. It stays woods until
// the Skyport is begun (see skyport-v59.js); then the trees come down, Airfield Road runs south from Main Street,
// and there is room for the terminal, the hangar, a runway and one more lot (Runway Row).
const SKYFIELD={id:'skyfield',name:'Skyfield',area:{x0:2540,x1:3400,y0:1372,y1:1860},busy:{x0:2570,x1:3385,y0:1385,y1:1805},
 port:{x:2860,y:1560},runway:{x0:2600,x1:3360,y0:1692,y1:1770},
 roads:[[[[2560,1302],[2598,1420],[2672,1548],[2760,1638]],42],[[[2640,1640],[2860,1636],[3080,1644],[3330,1638]],40],[[[2860,1566],[2860,1636]],26],[[[3240,1565],[3240,1640]],24]],
 lots:[{id:'runway-row',name:'Runway Row, by the Skyport',x:3240,y:1555}]};
let skyOpen=false;
const openArea=(x,y)=>DISTRICTS.some(d=>OPEN.has(d.id)&&inArea(d.area,x,y))||(skyOpen&&inArea(SKYFIELD.area,x,y));
function openSkyfield(){if(skyOpen)return false;skyOpen=true;for(const r of SKYFIELD.roads)ROADS.push(r);for(const l of SKYFIELD.lots)LOTS.push(l);
 const b=HT.bounds;b.maxx=Math.max(b.maxx,SKYFIELD.area.x1-60);b.maxy=Math.max(b.maxy,SKYFIELD.area.y1-40);return true}
const onBridge=(x,y)=>onMainBridge(x,y)||DISTRICTS.some(d=>d.bridge&&OPEN.has(d.id)&&x>d.bridge.x0&&x<d.bridge.x1&&y>d.bridge.y0+14&&y<d.bridge.y1-14);
function openDistrict(id){const d=DISTRICTS.find(x=>x.id===id);if(!d||OPEN.has(id))return false;OPEN.add(id);
 for(const r of d.roads)ROADS.push(r);for(const l of d.lots)LOTS.push(l);
 const b=HT.bounds;b.maxx=Math.max(b.maxx,d.area.x1-60);b.maxy=Math.max(b.maxy,d.area.y1-40);return true}
const onDock=(x,y)=>x>DOCK.x0+8&&x<DOCK.x1-8&&y>DOCK.y0&&y<DOCK.y1-8;
// pushes a spot that would land in the water back onto the nearest dry ground
function dry(x,y,m=26){if(waterDist(x,y)>=m||onBridge(x,y)||onDock(x,y))return [x,y];for(let r=12;r<700;r+=12)for(let k=0;k<24;k++){const a=k/24*Math.PI*2,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(waterDist(px,py)>=m)return [Math.round(px),Math.round(py)]}return [x,y]}                       // the four plots keep their spacing; garden object sits at +80,+90
// roads: [points, half-width]. Lanes run *in front of* each row; door paths run from each door down to its lane.
const ROADS=[
 // Main Street, west edge to the grove gate and on into the woods
 [[[150,1318],[420,1300],[760,1310],[1060,1302],[1300,1292],[1560,1300],[1840,1312],[2150,1300],[2420,1302],[2600,1302],[2760,1290]],50],
 // Hearth Lane, in front of the top row
 [[[330,818],[600,808],[880,820],[1250,812],[1560,824],[1850,822],[2140,840]],46],
 // Pond Lane, in front of the bottom row, ending at the pond's shore
 [[[420,1840],[700,1828],[1050,1838],[1400,1832],[1720,1842],[1900,1870],[1929,1985]],46],
 // the west loop, the two cross streets between rows, and the east loop
 [[[330,818],[270,980],[300,1160],[300,1318]],42],[[[300,1318],[330,1560],[420,1840]],42],
 [[[880,820],[905,1000],[880,1180],[900,1305]],42],[[[1660,824],[1700,1000],[1670,1180],[1690,1300]],42],
 [[[1040,1305],[1020,1480],[1060,1680],[1050,1838]],42],[[[1760,1304],[1800,1520],[1760,1700],[1740,1842]],42],
 [[[2140,840],[2230,1020],[2210,1200],[2200,1300]],42],
 // Festival Lane, north through the woods to the Festival Meadow gate
 [[[1560,824],[1585,690],[1555,560],[1565,470],[1560,330]],40],
 // front-door footpaths
 [[[560,745],[560,808]],24],[[[1250,740],[1250,812]],24],[[[1850,755],[1850,822]],24],
 [[[560,1230],[560,1305]],24],[[[1300,1160],[1300,1200]],26],[[[1990,1225],[1990,1306]],26],
 [[[700,1755],[700,1830]],24],[[[1400,1765],[1400,1832]],24],
 // v5.1 Orchard Row: a quiet lane south of Pond Lane, waiting for the village to grow along it
 [[[230,2163],[620,2167],[900,2158],[1050,2155],[1050,1838]],42],
 // footpaths to the empty lots (see LOTS)
 [[[2085,750],[2085,815]],24],[[[300,740],[300,820]],24],[[[1965,1770],[1965,1856]],24],
 [[[340,2085],[340,2163]],24],[[[615,2085],[615,2166]],24],[[[890,2085],[890,2158]],24],
 // garden gate, pond shore, picnic meadow
 [[[801,712],[801,812]],22],[[[2150,1300],[2200,1480],[2140,1660]],28],[[[1720,1842],[1640,1960],[1560,2040]],26]
];
// ------------------------------------------------------------------ carrying the old village across
// each old landmark → where it stands now
const OLD={cottage:[385,470],cafe:[925,455],library:[385,1070],townhall:[1060,970],res0:[1326,405],res1:[1295,1068],res2:[213,1265],
 museum:[1314,850],grovegate:[1270,700],stall:[530,752],festivalstand:[820,667],plaza:[604,646],pond:[940,1250],garden:[763,416],
 tradeboard:[479,957],projectboard:[1250,990],board:[1032,790],bugstand:[674,980],picnic:[1125,830],arch:[820,1025]};
const NEW={...Object.fromEntries(Object.entries(LAYOUT).filter(([k])=>k!=='res').map(([k,v])=>[k,[v.x,v.y]])),
 res0:[LAYOUT.res[0].x,LAYOUT.res[0].y],res1:[LAYOUT.res[1].x,LAYOUT.res[1].y],res2:[LAYOUT.res[2].x,LAYOUT.res[2].y],
 plaza:[PLAZA.x,PLAZA.y],pond:[POND.x,POND.y],garden:[GARDEN.x+80,GARDEN.y+90]};
const ANCHORS0=Object.keys(OLD).map(k=>({o:OLD[k],d:[NEW[k][0]-OLD[k][0],NEW[k][1]-OLD[k][1]]}));
// the old map's corners go to the new map's corners, so far-off spots stay at the edges
const ANCHORS=ANCHORS0;for(const [o,n] of [[[80,190],[200,380]],[[1440,190],[2250,380]],[[80,1460],[200,2250]],[[1440,1460],[1700,2250]]])ANCHORS.push({o,d:[n[0]-o[0],n[1]-o[1]]});
// a spot follows the landmarks nearest it (inverse-distance weighting, sharp enough to move with one landmark)
const memo=new Map();
function warp(x,y){const key=x+','+y;let r=memo.get(key);if(r)return r.slice();
 let sx=0,sy=0,sw=0,hit=null;for(const a of ANCHORS){const dx=x-a.o[0],dy=y-a.o[1],d2=dx*dx+dy*dy;if(d2<1){hit=a;break}const w=1/(d2*d2*d2);sx+=w*a.d[0];sy+=w*a.d[1];sw+=w}
 r=hit?[Math.round(x+hit.d[0]),Math.round(y+hit.d[1])]:dry(Math.round(x+sx/sw),Math.round(y+sy/sw));if(memo.size<5000)memo.set(key,r);return r.slice()}
// v5.8 The Harbor: the old landing on Mirror Lake's north shore. It is not one of the village lots: only the
// Harbor can be built here. Once the Harbor opens, its quay (joined to the old dock) and its pier are walkable.
const LANDING={id:'harbor-landing',name:'The old landing, Mirror Lake',x:2095,y:2010,shore:true};
const HARBOR={on:false,built:false,walks:[{x0:1940,x1:2300,y0:2010,y1:2060},{x0:2122,x1:2166,y0:2056,y1:2190}],light:{x:2144,y:2228}};
const onHarbor=(x,y)=>HARBOR.on&&HARBOR.walks.some(w=>x>=w.x0&&x<=w.x1&&y>=w.y0&&y<=w.y1);
const marked=new WeakSet();
const PAIRS=[['x','y'],['walkX','walkY'],['cx','cy']];
const HT={LOTS,
 W,H,LAYOUT,PLAZA,POND,GARDEN,ROADS,warp,MEADOW,LAKE,RIVER,BRIDGE,DOCK,lakeDist,riverDist,waterDist,riverHalf,lakeShape,onBridge,onDock,dry,
 // can't walk here: open water (the bridge and the dock are fine)
 wet:(x,y)=>(!onBridge(x,y)&&!onDock(x,y)&&!onHarbor(x,y)&&waterDist(x,y)<8)||islandDist(x,y)<20||(y<1900&&x>riverX(y)&&!(y>1236&&y<1372&&x<2680)&&!openArea(x,y))
  ||(y>2240&&!openArea(x,y)),// v5.2: the woods beyond Orchard Row stay closed until Orchard Hills opens
 riverX,ISLAND,islandDist,LANDING,HARBOR,onHarbor,setHarbor:on=>{HARBOR.on=!!on},
 bounds:{minx:150,maxx:2550,miny:330,maxy:2330},
 DISTRICTS,openDistrict,isOpen:id=>OPEN.has(id),openArea,inArea,
 allLots:()=>[...LOTS.filter(l=>!DISTRICTS.some(d=>d.lots.includes(l))&&!SKYFIELD.lots.includes(l)),...DISTRICTS.flatMap(d=>d.lots),...SKYFIELD.lots],
 SKYFIELD,openSkyfield,skyOpen:()=>skyOpen,skyBusy:(x,y)=>skyOpen&&inArea(SKYFIELD.busy,x,y),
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
