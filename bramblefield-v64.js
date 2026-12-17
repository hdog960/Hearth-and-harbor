/* Hearth & Harbor v6.4 — Bramblefield: the fourth city the Skylark flies to.
 *   Farm country. A dirt Main Street with a plank sidewalk, red barns, a village green with a big old oak and a gazebo,
 *   and fields of gold running off to the edge of the sky. The Skylark lands in the wildflower meadow.
 *   Four doors to walk through: Abernathy's Feed & Seed, Gus Abernathy's general store (penny candy, the seed of the day,
 *   the post-office cubbies and a checkers table by the stove); the Sweet Clover Bakery, where Marigold Oyelaran bakes the
 *   bread of the day and will build a pie with you; the Grange Hall, where Clem Halloway keeps the piano tuned, the friendship
 *   quilt grows a square at a time and everybody eats supper together at seven; and Ada Bellweather's big red barn, with Clover
 *   and Buttercup the cows, kittens in the straw, a butter churn and a ladder up to the hayloft.
 *   Toby Finch will take you out on the tractor into the wheat. Silas Kettering keeps the bees on the green, and Rosa Delgado,
 *   the vet, raises the lambs in the pen by the orchard.
 *   Seven residents, every one a friend you can make: no crowds, nobody who is only scenery. A flower to press each day in the
 *   meadow, supper at the Grange, a hoedown at the gazebo every night, four festivals a year (the County Fair in summer), keepsakes
 *   for your cottage, and a town that changes the more often you come. Skye maps the way here after a few days in Coralita.
 * The Skyport module (skyport-v59.js) owns the people, hearts and moving to Maplewood; this file adds Bramblefield's
 * people to it and draws and runs the town. Saved inside state.skyport as .bf. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const ids=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&(!ok||ok(x))))].slice(0,60):[];
// ---------------------------------------------------------------- content
const ID='bramblefield',PREFIX='sp-bf-',KEY='bf',AFTER=3;// Skye maps the way to Bramblefield after this many days in Coralita
const PEOPLE={
 ada:{city:'bramblefield',name:'Ada Bellweather',first:'Ada',role:'dairy farmer',icon:'🐄',extra:['sp-bf-milk','🐄 Milk Clover with Ada'],skin:'#f0c8a8',hair:'#c8642a',outfit:'#4a6a9a',kind:'overalls',style:1,
  likes:'carrot',likeName:'a bunch of Maplewood carrots',
  lines:['“Clover gives the creamiest milk in the county. Buttercup gives the most opinions.”','“Up at four, cows at five, coffee at half past. In that order, or Clover sulks.”',
   '“Carrots! The cows go silly for them. So do I, if I’m honest.”','“Every cow in this barn has a name, a birthday and a favourite song. Clover’s is anything Clem plays.”','“The barn was red before I was born. I paint it every spring so it stays that way.”'],
  chapters:['Ada leans on the stall door and scratches Clover between the ears. “My gran ran this dairy with forty cows and a bad knee. When she got too old, everyone said sell up. I was seventeen. I said no.”',
   'Ada is quiet for a moment. “The first winter on my own, the pipes froze, the tractor wouldn’t start and Clover had a calf at two in the morning. Toby came over in his pyjamas with a lantern. We sat in the straw till sunrise.”',
   'Ada pats the barn wall. “Two cows now, not forty. Gran would laugh at me.” She smiles. “But I know every one of them, and they know me. That feels like enough, most days.”'],
  invite:'“A little farm in Maplewood?” Ada looks at Clover, and Clover looks back. “She’d need a field. And a shed. And someone to sing to her.” She grins. “Go on, then. Clover’s coming too.”',
  home:['“Clover has taken one look at the Maplewood grass and decided she lives here now.”','“I made butter this morning and brought half the town a pat. Nobody said no.”','“There’s no barn to paint yet, so I painted the gate. Red, of course.”','“I still wake up at four. The birds here are very surprised to see me.”'],
  gift:['A little pat of butter wrapped in waxed paper, with a cow stamped on top','A blue ribbon Clover won at the County Fair','A tin milk-bottle cap with BELLWEATHER DAIRY on it'],
  house:'A red farmhouse with a white porch, a milk churn by the door full of flowers, and a little paddock round the back for Clover.'},
 toby:{city:'bramblefield',name:'Toby Finch',first:'Toby',role:'wheat farmer',icon:'🚜',extra:['sp-bf-ride','🚜 Ride the tractor with Toby'],skin:'#8a5a3a',hair:'#2a1a14',outfit:'#3a6ad0',kind:'overalls',style:0,
  likes:'bread',likeName:'a loaf of Maplewood bread',
  lines:['“Wheat’s simple. Sun, rain, patience. Mostly patience.”','“My tractor’s older than me. Her name’s Rosie. She doesn’t like Mondays.”',
   '“Bread’s just wheat that went to school. Marigold says that’s not how it works. I say it’s close enough.”','“You can hear the wheat if you stand still. Sounds like the sea, Clem says. I’ve never seen the sea.”','“Hares in the top field again. I drive round them. They’re here first.”'],
  chapters:['Toby wipes his hands on a rag and looks out at the gold. “My dad grew wheat, his dad grew wheat. I wanted to be a pilot. Watched every plane that went over and drew them on the barn door.”',
   'Toby gets quiet. “Year Dad got sick, the harvest came in early. Too early. I was nineteen and had no idea what I was doing. The whole town came out with sickles and wagons. Even Gus. Even Silas, with his back.”',
   'Toby sits on Rosie’s big back wheel. “I fly now, sort of. Up on the tractor at sunset, the whole field moves under you like wind on water.” He laughs. “Your Skylark makes me jealous though.”'],
  invite:'“Maplewood?” Toby rubs the back of his neck. “There’d be fields? And I could watch the Skylark come in every week?” He grins so wide it looks painful. “Rosie’s coming. She’ll complain the whole way.”',
  home:['“I planted a strip of wheat behind the cottage. Just a little one. For the hares.”','“I watched the Skylark land yesterday. Took my hat off and everything.”','“Rosie started first time this morning. I think she likes it here.”','“Baked my first loaf. Marigold would cry. Not in a good way.”'],
  gift:['A sheaf of golden wheat tied with twine','A little tin tractor, painted red like Rosie','A drawing of a biplane he did on a feed sack, years ago'],
  house:'A yellow cottage with a tin roof, a wheat sheaf over the door for luck, and Rosie the tractor parked out front under a tarp.'},
 marigold:{city:'bramblefield',name:'Marigold Oyelaran',first:'Marigold',role:'baker',icon:'🥧',extra:['sp-bf-pie','🥧 Bake a pie with Marigold'],skin:'#6a4028',hair:'#1b1416',outfit:'#e8a040',kind:'apron',style:2,
  likes:'berry',likeName:'a basket of Maplewood berries',
  lines:['“The secret to a good crust is cold butter, cold hands and a warm heart. In that order.”','“I’ve won the pie contest six years running. Gus says I should let someone else win. I say they should bake better.”',
   '“Berries! Oh, I could do a lattice with these that would make a grown farmer weep.”','“The bakery opens at six because farmers eat breakfast at six. Simple maths.”','“Flour on my nose? Always. It’s my lucky flour.”'],
  chapters:['Marigold dusts flour off the counter. “My mother baked bread in Lagos, then in a tiny flat in the city, then here. Wherever she went, she said, the oven is the heart of the house.”',
   'Marigold laughs, a big laugh. “My first County Fair, my pie slid off the plate on the way to the judging table. Face down, in the dust, in front of everyone. Gus ate a slice anyway and gave it third place. For bravery.”',
   'Marigold pulls a tray of rolls out of the oven and breathes in. “Every morning the whole street smells of this. People tell me it’s how they know they’re home.” She smiles. “That’s what I bake. Home.”'],
  invite:'“A bakery in Maplewood?” Marigold sets down her rolling pin very slowly. “With your berries? And your apples?” She is already untying her apron. “I’ll need a big oven. A very big oven. When do we leave?”',
  home:['“The first loaf out of the new oven went straight to your door. Did you get it? Was it warm?”','“Maplewood berries make the best pie I’ve ever baked. Don’t tell Bramblefield.”','“A little girl asked me if I was a famous baker. I said yes.”','“The smell of bread is going up the street every morning now. People keep stopping and sniffing.”'],
  gift:['A blue-ribbon rolling pin, worn smooth','A jar of her pie spice, hand-mixed','A little tin pie dish with your name scratched on the bottom'],
  house:'A warm orange cottage with a big chimney, a stable-door kitchen that opens onto the path, and a windowsill always cooling something.'},
 silas:{city:'bramblefield',name:'Silas Kettering',first:'Silas',role:'beekeeper',icon:'🐝',extra:['sp-bf-hives','🍯 Visit the hives with Silas'],skin:'#e8c0a0',hair:'#e8e4e0',outfit:'#c8b070',kind:'sweater',style:3,
  likes:'apple',likeName:'a crisp Maplewood apple',
  lines:['“Bees don’t mind who you are. They mind if you’re calm. Be calm.”','“Sixty years I’ve kept bees. Been stung about four thousand times. I stopped counting at four thousand.”',
   '“An apple a day, and a spoon of honey on it. That’s the whole secret.”','“Hear that hum? That’s the sound of a hive that’s happy. Like a kettle that never boils over.”','“Gus cheats at checkers. I’ve never caught him. That’s how I know he’s good at it.”'],
  chapters:['Silas lifts the lid of a hive very slowly. “My wife kept the first hive. I only carried the boxes. Then one summer she taught me to listen to them, and I never stopped.”',
   'Silas sits on the bench by the hives. “She passed nine winters ago. That spring the bees swarmed and settled on her rose bush by the gate. Stayed there a whole afternoon.” He is quiet. “I like to think they were saying goodbye.”',
   'Silas holds up a jar of honey to the light. “Every jar tastes of where the bees went. Clover, apple blossom, Ada’s lavender.” He smiles. “Bramblefield in a jar. Not a bad thing to leave behind.”'],
  invite:'“Maplewood,” Silas says, and looks at his hives for a long time. “Plenty of flowers? Apple trees?” He nods slowly. “The bees could use a change. So could I. We’ll come quietly, and we’ll come calm.”',
  home:['“The bees found the Maplewood clover on the first morning. Lazy beggars, sitting in it.”','“The first jar of Maplewood honey is on your doorstep. Light, like summer.”','“Children come and watch the hives from behind the fence. I tell them the bees are shy. Mostly true.”','“I miss Gus’s cheating. Nobody here cheats properly.”'],
  gift:['A comb of honey in a little wooden frame','A wax candle he rolled himself','His old bee brush, soft as a cat'],
  house:'A low stone cottage covered in climbing roses, with a row of white hives along the bottom of the garden and a bench in the sun.'},
 rosa:{city:'bramblefield',name:'Rosa Delgado',first:'Rosa',role:'vet',icon:'🐑',extra:['sp-bf-lambs','🍼 Feed the lambs with Rosa'],skin:'#c08a60',hair:'#3a2418',outfit:'#5aa86a',kind:'dress',style:4,
  likes:'herb',likeName:'a bundle of Maplewood herbs',
  lines:['“Every animal in the county knows my car. Half of them hide when they hear it.”','“The lambs have names. Pudding, Biscuit, Dumpling and Steve. Steve named himself.”',
   '“Fresh herbs! Mint for the lambs’ tummies, sage for my soup. Thank you.”','“Ada’s cows are the healthiest in the county. Don’t tell her I said that, she’ll be smug for a week.”','“Something with four legs is always having a baby somewhere. I sleep in my boots.”'],
  chapters:['Rosa leans on the pen fence. “I grew up in the city. First time I saw a lamb, I was nine, at a petting farm. I cried because it was so small. Decided right there.”',
   'Rosa looks down at her hands. “My first spring here, I lost a lamb. Born too early, too little. I sat in Ada’s barn and couldn’t stop shaking. Silas brought me tea with honey and didn’t say anything at all. It was the right thing.”',
   'Rosa watches the lambs bounce. “People think a vet is about medicine. Mostly it’s about showing up. Two in the morning, snow on the road, you show up.” She smiles. “That’s the job. That’s the whole job.”'],
  invite:'“A practice in Maplewood?” Rosa’s face lights up. “Do people there have pets? Sheep? A badly behaved goat?” She laughs. “Pudding, Biscuit and Dumpling are coming. Steve will come whether I ask him or not.”',
  home:['“Someone in Maplewood brought me a hedgehog in a hat box. He’s fine. He was just cold.”','“Steve has learned to open the garden gate. I have no idea how.”','“Every dog in Maplewood knows my bag already. Smell of biscuits.”','“I planted mint by the door, for the lambs. They ate it all on the first day.”'],
  gift:['A little knitted lamb, a bit lopsided','A bottle of lavender balm she makes for chapped paws and hands','A photo of Steve, looking very pleased with himself'],
  house:'A sage-green cottage with a big gate and a small paddock, a paw-print sign that says THE VET IS IN, and a lamb or two on the lawn.'},
 gus:{city:'bramblefield',name:'Gus Abernathy',first:'Gus',role:'storekeeper',icon:'🏪',extra:['sp-bf-checkers','♟️ Play checkers with Gus'],skin:'#e0b090',hair:'#8a8a8a',outfit:'#8a3a3a',kind:'apron',style:1,
  likes:'fish',likeName:'a fresh Maplewood fish',
  lines:['“If we don’t have it, you don’t need it. If you need it, I can order it. Takes about a fortnight.”','“Penny candy is still a penny. I lose money on every one. Worth it.”',
   '“A fish! I haven’t had a proper fish supper since the river flooded in ’89.”','“I’ve judged the pie contest for thirty years. I have the waistline to prove it.”','“Silas says I cheat at checkers. I say I’m very lucky. Thirty years in a row.”'],
  chapters:['Gus leans on the counter. “Abernathy’s has been on this street a hundred and twelve years. My great-grandad sold nails and flour out of a wagon before there was a building.”',
   'Gus gets serious for once. “Bad year, the store nearly went under. Big shop opened two towns over. Everyone went there for a while.” He taps the counter. “Then the snow came, and the road closed, and guess who had flour and candles and coffee.” He grins. “People remember.”',
   'Gus straightens a jar of humbugs. “I know what everyone in Bramblefield needs before they do. Clem’s strings, Marigold’s flour, Rosa’s boot laces.” He shrugs. “A store isn’t things. It’s knowing people.”'],
  invite:'“Maplewood?” Gus takes off his apron, looks at it and puts it back on. “There’s a general store there already?” He thinks hard. “Then I’ll be the competition. Friendly competition. With better candy.”',
  home:['“I set up a little stall on the green. Penny candy, still a penny.”','“Somebody here challenged me to checkers. I won. Pure luck, of course.”','“I’ve ordered a barrel of pickles. Should be here in about a fortnight.”','“Every morning I sweep my porch and say hello to whoever comes by. Same as always.”'],
  gift:['A striped paper bag of penny candy','A checkers piece, worn smooth, from the store’s board','An old seed catalogue from 1931, full of pictures'],
  house:'A tall brick house with a deep porch, two rocking chairs, a checkerboard painted on the porch table and a hand-lettered sign: ABERNATHY’S, EST. AGAIN.'},
 clem:{city:'bramblefield',name:'Clem Halloway',first:'Clem',role:'fiddler and Grange keeper',icon:'🎻',extra:['sp-bf-reel','🎻 Ask Clem for a reel'],skin:'#d8a880',hair:'#e0b040',outfit:'#6a4a8a',kind:'sweater',style:0,
  likes:'honey',likeName:'a jar of Maplewood honey',
  lines:['“A fiddle is a box of wood and some string. Then you play it, and it’s weather.”','“The Grange is open to everyone. Bring a dish to the potluck, or bring an appetite. Both count.”',
   '“Honey for my throat. I sing the high bits at the hoedown and pretend I can.”','“I know two hundred and eleven tunes. Silas has requested the same one every night for six years.”','“Swing your partner. Mind the gazebo step. Somebody always forgets the gazebo step.”'],
  chapters:['Clem tunes a string with a little frown. “My grandma played this fiddle at every barn dance in the county. Weddings, funerals, harvest suppers. She said a town without music forgets how to be a town.”',
   'Clem lowers the bow. “When I was twenty, the Grange closed. Roof leaked, nobody came. I stood in here alone and played anyway. Next week, Gus came. The week after, Silas. Then Ada fixed the roof.” Clem smiles. “Took a year. We’ve had supper here every night since.”',
   'Clem looks round the hall, at the quilt, the long tables, the piano. “Some people build houses. I suppose I built a room where everybody fits.” Clem plays a soft little tune. “That’s the best thing I know how to make.”'],
  invite:'“Maplewood,” Clem says, plucking a string. “Do you have a hall? A barn? A porch big enough to dance on?” Clem grins. “Never mind. I’ll find one. Wherever there’s a fiddle, there’s a dance. Wherever there’s a dance, there’s a town.”',
  home:['“I played on the green last night and three families came out in their slippers. Best audience I’ve ever had.”','“I’m teaching the children to clap in time. We’re getting there.”','“Maplewood has a lovely echo by the lake. I play to the ducks in the mornings.”','“I started a potluck. Seven people came. Then eleven. I think it’s working.”'],
  gift:['A spare fiddle string, coiled in a little envelope','A handwritten tune called “The Maplewood Reel”','A little bow-rosin cake in a tin, smelling of pine'],
  house:'A purple cottage with a wide porch for dancing, fiddle-shaped shutters, and a lantern by the door that Clem lights whenever there is music.'}};
const PERSON_IDS=Object.keys(PEOPLE);
// each Bramblefield friend's usual day, for the notice board and the People panel at home
const SCHED=[['🐄','ada','Ada','the barn from 5am (milking at dawn and again at 4pm), lunch at the Sweet Clover at noon, supper at the Grange at 7, and the hoedown till half past ten'],
 ['🚜','toby','Toby','on Rosie the tractor by the field gate 7am to 5pm (lunch at the bakery at noon), fishing at the duck pond after, then supper at the Grange and the hoedown'],
 ['🥧','marigold','Marigold','the Sweet Clover Bakery 6am to 6pm, supper at the Grange at 7 (she always brings a pie), then home to bed early: bread waits for no one'],
 ['🐝','silas','Silas','the hives on the green 8am to noon, lunch at the bakery, a nap under the old oak, then checkers by the store stove 3pm to 6pm, and supper at 7'],
 ['🏪','gus','Gus','sweeping the store porch at 7, behind the counter 8am to 3pm, checkers by the stove till 6, then supper at the Grange and a seat at the hoedown'],
 ['🐑','rosa','Rosa','the lamb pen 8am to 11am, the barn with Ada till noon, rounds on the farms, the lamb pen again 1pm to 4pm, then the quilt at the Grange till supper'],
 ['🎻','clem','Clem','the Grange Hall all day (tuning the piano, sweeping, quilting), a tune at the gazebo at noon, supper at 7, and the hoedown at the gazebo 8pm to 10:30']];
// the Sweet Clover Bakery: the bread of the day, and a pie you build with Marigold
const BREAD_FEE=5,PIE_FEE=8;
const BREADS=[['sourdough','🍞','Sourdough','with a crust that crackles when it cools'],['cinnamon','🌀','A cinnamon roll','as big as your hand and twice as sticky'],['cornbread','🌽','Cornbread','warm, in a cast-iron pan, with a pat of Ada’s butter'],
 ['rye','🥖','A dark rye loaf','with caraway seeds, the way Silas likes it'],['honeyoat','🍯','Honey oat bread','sweet with Silas’s clover honey'],['scone','🧀','A cheddar scone','still steaming in the middle']];
const FRUITS=[['apple','🍎','Apple','#d84a3a'],['cherry','🍒','Cherry','#a8243a'],['peach','🍑','Peach','#f0a060'],['blueberry','🫐','Blueberry','#4a5ab0']];
const CRUSTS=[['lattice','🥧','Lattice top','woven strips of crust in a criss-cross'],['crumble','🍪','Crumble top','buttery crumbs with brown sugar'],['double','🫓','Double crust','a whole lid of pastry with a leaf cut in the middle'],['stars','⭐','Star cut-outs','little pastry stars scattered across the top']];
// Abernathy's Feed & Seed: a seed packet of the day for your tin, and a penny candy
const SEEDS=[['sunflower','🌻','Mammoth sunflower'],['pumpkin','🎃','Big Max pumpkin'],['bean','🫘','Scarlet runner bean'],['corn','🌽','Golden bantam corn'],['tomato','🍅','Brandywine tomato'],
 ['zinnia','🌸','Zinnia, mixed colours'],['pea','🟢','Sugar snap pea'],['radish','🔴','French breakfast radish'],['cosmos','🌼','Cosmos, candy stripe'],['squash','🟡','Crookneck squash']];
const CANDIES=['a humbug, striped like a barber’s pole','a sherbet lemon that fizzes on your tongue','a pink sugar mouse with a string tail','a liquorice bootlace','a peppermint the size of a button','a toffee that sticks your teeth together for ten minutes'];
// the hives on the green: Silas gives you a jar of the day's honey
const HONEY=[['clover','🍀','Clover honey','pale and gentle, like a summer morning'],['wildflower','🌼','Wildflower honey','a bit of everything in the meadow'],['blossom','🌸','Apple blossom honey','light and flowery, from the orchard in spring'],
 ['lavender','💜','Lavender honey','from the bushes along Ada’s lane'],['buckwheat','🟤','Buckwheat honey','dark as treacle, Silas’s favourite'],['sunflower','🌻','Sunflower honey','golden, and it sets thick and creamy'],['comb','🍯','A whole honeycomb','in its own wax, just as the bees left it']];
// the meadow by the Skylark: press one flower a day, to keep in your cottage
const FLOWERS=[['poppy','A red poppy','#d8402a'],['cornflower','A cornflower','#3a6ad0'],['daisy','An ox-eye daisy','#f4f1ea'],['buttercup','A buttercup','#f0d24a'],['clover','A pink clover','#e88aa8'],['bluebell','A bluebell','#6a7ad8'],
 ['foxglove','A foxglove','#c060a0'],['goldenrod','A spray of goldenrod','#e0b030'],['aster','A purple aster','#8a5ac0'],['sweetpea','A sweet pea','#f0a0c0'],['thistle','A thistle head','#9a5ab0'],['sunflower','A little sunflower','#f0b030']];
// out in the wheat with Toby: one critter each ride
const CRITTERS=[['hare','🐇','a brown hare','sitting up in the stubble with its ears like two spoons'],['mouse','🐭','a harvest mouse','curled round a wheat stalk, holding on with its tail'],['pheasant','🐦','a cock pheasant','in copper and green, who shouts at Rosie and runs'],
 ['fox','🦊','a fox','trotting along the hedge with somewhere important to be'],['ladybird','🐞','a ladybird','walking up your thumb and taking off from the top'],['hedgehog','🦔','a hedgehog','snuffling along the field edge, very busy'],
 ['deer','🦌','a deer','standing in the far corner, perfectly still, then gone'],['skylark','🐦','a skylark','singing straight up into the blue until you lose it'],['quail','🐣','a mother quail and her chicks','crossing the track in a little line'],
 ['swallowtail','🦋','a swallowtail butterfly','sunning itself on a thistle']];
// from the hayloft door
const SIGHTS=[['balloon','🎈','a hot-air balloon drifting over the fields, low enough to hear the burner'],['owl','🦉','the barn owl gliding out of the loft at dusk, white as paper'],['combine','🌾','a combine harvester crawling along the far hill at sunset, trailing gold dust'],
 ['rainbow','🌈','a double rainbow over the wheat after the rain'],['fireflies','✨','fireflies over the whole field, like the stars came down to look'],['star','🌠','a shooting star, right over the silo'],
 ['geese','🪿','geese going south in a long wobbly V'],['storm','⛈️','a storm far out over the prairie, all lightning and no thunder']];
const VIEWS=['The fields are every green there is, and the hedges are full of white blossom. Somewhere a tractor is putting along.','The wheat is gold right to the edge of the sky, and it moves in the wind like water.',
 'The fields are stubble and round bales now, and the woods along the river have gone orange and red.','Everything is white and quiet. The fields are a smooth sheet of snow, and smoke rises straight up from every chimney.'];
// supper at the Grange Hall, 7pm every night
const SUPPERS=['Marigold’s chicken pot pie and a big green salad','Ada’s mac and cheese with a crunchy top, and corn on the cob','Gus’s famous chilli (he won’t say what’s in it) with cornbread','a ham, a pot of beans, and three kinds of pie',
 'Silas’s honey-roast carrots, mashed potatoes and gravy','Rosa’s black bean soup and warm tortillas','Clem’s Sunday stew, even when it isn’t Sunday'];
// the friendship quilt at the Grange: a square a day until it's done
const QUILT_DAYS=6;
// Four festivals, one each season, on days 2 and 3 of the season. Each has a keepsake to take home once.
const FESTS=[
 {id:'maypole',icon:'🎀',name:'May Day',when:'Spring',about:'A maypole goes up on the green with long ribbons of every colour, and everybody dances round it till the ribbons are woven tight. Clem plays, and Marigold brings strawberry tarts.',btn:'🎀 Dance round the maypole',
  did:'You take a yellow ribbon and dance round the pole with Rosa and Toby, under and over, until it’s woven like a basket. Clem plays faster and faster. Nobody falls over, which Gus says is a first.',keep:'A maypole ribbon'},
 {id:'fair',icon:'🎡',name:'the County Fair',when:'Summer',about:'The whole county comes to Bramblefield: a Ferris wheel in Toby’s top field, the pie contest, Clover in the show ring, hayrides, honey and lemonade, and fiddling at the gazebo till late.',btn:'🎡 Go to the fair',
  did:'You ride the Ferris wheel with Toby and see the whole county laid out like a quilt. Marigold wins the pie contest (again), Clover gets a blue ribbon, and Gus gives you a rosette just for coming.',keep:'A blue rosette'},
 {id:'harvest',icon:'🎃',name:'the Harvest Moon',when:'Autumn',about:'A huge orange moon rises over the stubble fields. There’s a hayride round the farms on Toby’s wagon, pumpkins to carve on the green, cider, and lanterns in every window.',btn:'🎃 Go on the hayride',
  did:'You ride on the hay wagon behind Rosie, wrapped in a blanket, as the big orange moon comes up over the fields. Back on the green you carve a pumpkin with Ada. It has three teeth and looks a bit surprised.',keep:'A pumpkin lantern'},
 {id:'sleigh',icon:'🔔',name:'the Sleigh Bell Social',when:'Winter',about:'Snow on the fields, sleigh bells on the horses, hot cider and gingerbread at the Grange, carols at the gazebo and a sleigh ride along the lane under the stars.',btn:'🔔 Take a sleigh ride',
  did:'You ride in the sleigh with Silas, under three blankets, the bells jingling all along the lane. At the Grange, Marigold gives you gingerbread and Clem plays carols until the windows steam up.',keep:'A silver sleigh bell'}];
// Bramblefield changes the more often you come
const GROW=[[3,'swing','Toby has hung a tire swing from the big oak on the green. Silas has already been seen on it, very early in the morning.'],
 [6,'quilt','Ada has painted a big barn quilt on the front of the red barn: a star made of four colours, with a little Skylark in the middle.'],
 [10,'lanterns','Lanterns hang along the store porch and down Main Street now, and Clem lights them every evening before the hoedown.'],
 [15,'sign','There’s a new arm on the signpost at the edge of town. It says MAPLEWOOD, with a little hand-painted plane.']];
// things from Bramblefield you can place in your cottage
const KEEPSAKES=[...FLOWERS.map(f=>({id:'sp-bf-flower-'+f[0],name:'Pressed '+f[1].replace(/^(A|An) /,'').toLowerCase(),emoji:'🌼',cost:0,keepsake:true})),
 ...FESTS.map(f=>({id:'sp-bf-fest-'+f.id,name:f.keep,emoji:f.icon,cost:0,keepsake:true})),{id:'sp-bf-quilt',name:'The Bramblefield friendship quilt',emoji:'🧵',cost:0,keepsake:true}];
// ---------------------------------------------------------------- saving
function clean(raw){const r=obj(raw)?raw:{};
 return {visits:num(r.visits,0,99999),visitDay:num(r.visitDay,0,99999),grown:num(r.grown,0,GROW.length),told:r.told===true,
  breads:ids(r.breads,x=>BREADS.some(p=>p[0]===x)),breadDay:num(r.breadDay,0,99999),
  pies:ids(r.pies,x=>{const [a,b,...z]=x.split('-');return !z.length&&FRUITS.some(p=>p[0]===a)&&CRUSTS.some(p=>p[0]===b)}),pieDay:num(r.pieDay,0,99999),
  seeds:ids(r.seeds,x=>SEEDS.some(p=>p[0]===x)),seedDay:num(r.seedDay,0,99999),candyDay:num(r.candyDay,0,99999),
  jars:ids(r.jars,x=>HONEY.some(p=>p[0]===x)),honeyDay:num(r.honeyDay,0,99999),
  flowers:ids(r.flowers,x=>FLOWERS.some(p=>p[0]===x)),pressDay:num(r.pressDay,0,99999),
  critters:ids(r.critters,x=>CRITTERS.some(p=>p[0]===x)),rideDay:num(r.rideDay,0,99999),
  sights:ids(r.sights,x=>SIGHTS.some(p=>p[0]===x)),loftDay:num(r.loftDay,0,99999),
  milkDay:num(r.milkDay,0,99999),churnDay:num(r.churnDay,0,99999),lambDay:num(r.lambDay,0,99999),checkersDay:num(r.checkersDay,0,99999),wins:num(r.wins,0,999),
  reelDay:num(r.reelDay,0,99999),danceDay:num(r.danceDay,0,99999),supperDay:num(r.supperDay,0,99999),appleDay:num(r.appleDay,0,99999),hayDay:num(r.hayDay,0,99999),
  quilt:num(r.quilt,0,QUILT_DAYS),quiltDay:num(r.quiltDay,0,99999),signed:r.signed===true,festDay:num(r.festDay,0,99999),
  keeps:ids(r.keeps,x=>FESTS.some(f=>f.id===x))}}
// ---------------------------------------------------------------- the town
// kit comes from the Skyport: {T, PEOPLE, heartsUp, away, talk, flyHome, drawPlane, SKYE, esc, A, sign, SH, RR}
function setup(api,kit){
 const {T,heartsUp,away,talk,flyHome,drawPlane,SKYE,esc,A,sign,SH,RR}=kit;
 const C=()=>{const s=T();if(!obj(s[KEY]))s[KEY]=clean(s[KEY]);return s[KEY]};
 const st=()=>api.getState(),day=()=>st().day,season=()=>((st().season%4)+4)%4,minute=()=>((st().minute%1440)+1440)%1440,hour=()=>Math.floor(minute()/60);
 const night=()=>{const m=minute();return m>=1140||m<330};
 const CITY='city-bramblefield',STORE='city-bramblefield-store',BAKERY='city-bramblefield-bakery',GRANGE='city-bramblefield-grange',BARN='city-bramblefield-barn',FIELD='city-bramblefield-field',LOFT='city-bramblefield-loft',
  ROOMS=[STORE,BAKERY,GRANGE,BARN],DEEP=[FIELD,LOFT];
 const has=sc=>sc===CITY||ROOMS.includes(sc)||DEEP.includes(sc);
 const ROOM={[STORE]:{name:'Abernathy’s Feed & Seed',open:480,close:1080,door:{x:240,y:470},shut:'🏪 Abernathy’s is shut. Gus opens at 8am, after he’s swept the porch, and stays open till the checkers finish at 6.'},
  [BAKERY]:{name:'The Sweet Clover Bakery',open:360,close:1080,door:{x:645,y:470},shut:'🥧 The Sweet Clover is closed. Marigold opens at 6am with bread still warm, and shuts at 6pm.'},
  [GRANGE]:{name:'The Grange Hall',open:420,close:1380,door:{x:1040,y:470},shut:'🎻 The Grange Hall is locked for the night. Clem opens up at 7am.'},
  [BARN]:{name:'The Red Barn',open:300,close:1260,door:{x:1450,y:470},shut:'🐄 The barn doors are shut for the night. The cows are asleep, and Ada will be back at 5am.'}};
 // on festival days Gus, Marigold and Ada take their work out onto the green, so their doors are shut while the fair is on
 const fair=()=>!!fest()&&minute()>=600&&minute()<1080,fairShut=sc=>(sc===STORE||sc===BAKERY||sc===BARN)&&fair();
 const FAIR_SHUT={[STORE]:'🎪 Abernathy’s is shut for the festival. Gus is out on the green with his clipboard, judging everything.',[BAKERY]:'🎪 The Sweet Clover is shut for the festival. Marigold has a pie stall on the green.',
  [BARN]:'🎪 The barn is shut for the festival. Ada has Clover out on the green, brushed till she shines.'};
 const roomOpen=sc=>{const m=minute(),r=ROOM[sc];if(fairShut(sc))return false;return !!r&&m>=r.open&&m<r.close},shutMsg=sc=>fairShut(sc)?FAIR_SHUT[sc]:ROOM[sc]?.shut||'';
 // the wheat and the hayloft: you only get to the field with Toby, and you climb to the loft from the barn
 let riding=false,critterToday='',found=false,rideFrom='gate',looked=false;
 let backAt=null,fromRoom=false,pickFruit='';const seen=new Set();
 // ---------------------------------------------------------------- through the year
 const dayOfSeason=()=>((day()-1)%7+7)%7;
 const fest=()=>{const k=dayOfSeason();return k===1||k===2?FESTS[season()]:null};
 const nextFest=()=>{const k=dayOfSeason();return k<1?{f:FESTS[season()],n:1-k}:k<3?{f:FESTS[season()],n:0}:{f:FESTS[(season()+1)%4],n:8-k}};
 const hash=n=>{const h=Math.sin(n*12.9898)*43758.5453;return h-Math.floor(h)};
 // farm weather: spring showers, summer thunderstorms in the afternoon, autumn mist in the mornings, snow in winter
 function weather(){const k=season(),r=hash(day()*17+3);if(fest())return k===3?'snow':'clear';return k===0?(r<.35?'rain':'clear'):k===1?(r<.3?'storm':'clear'):k===2?(r<.35?'fog':r<.5?'rain':'clear'):(r<.5?'snow':'clear')}
 const raining=()=>{const w=weather(),m=minute();return (w==='rain'&&m>=660&&m<960)||(w==='storm'&&m>=900&&m<1080)};
 const afterRain=()=>{const w=weather(),m=minute();return (w==='rain'&&m>=960&&m<1140)||(w==='storm'&&m>=1080&&m<1170)};
 const foggy=()=>weather()==='fog'&&minute()<630,snowing=()=>weather()==='snow'&&minute()>=480&&minute()<1260,snowy=()=>season()===3;
 const grownTo=()=>GROW.filter(x=>C().visits>=x[0]).length,grew=id=>{const x=GROW.find(g=>g[1]===id);return !!x&&C().visits>=x[0]};
 const hoedown=()=>{const m=minute();return m>=1200&&m<1350},supperNow=()=>{const m=minute();return m>=1140&&m<1200};
 const bread=()=>BREADS[(day()*5+1)%BREADS.length],seed=()=>SEEDS[(day()*3+2)%SEEDS.length],jar=()=>HONEY[(day()*4+season())%HONEY.length];
 function todayLine(){const f=fest(),w=weather(),m=minute();
  if(f)return `${f.icon} It’s ${f.name} in Bramblefield${dayOfSeason()===1?' today and tomorrow':', and today is the last day'}! ${f.about}`;
  if(w==='rain')return m<660?'🌦️ Grey clouds are rolling in over the fields. Toby says a good soaking by eleven, and the wheat will thank it.':m<960?'🌧️ Rain on the tin roofs, rain on the wheat. Everybody’s indoors at the bakery or the Grange.':'🌈 The rain has blown over, and everything smells of wet grass and warm bread.';
  if(w==='storm')return m<900?'⛈️ It’s hot and heavy, and Silas says a thunderstorm will roll in after lunch. The bees are home early.':m<1080?'⛈️ Thunder over the prairie! Rain comes down in sheets, and the cows are all in the barn.':'🌈 The storm has gone east. The air is cool and clean, and the wheat is shining.';
  if(w==='fog'&&m<630)return '🌫️ A white mist is lying over the fields. You can hear Rosie the tractor somewhere, but you can’t see her.';
  if(w==='snow')return '❄️ Snow is falling softly over Bramblefield. Smoke rises from every chimney, and Clem has lit the stove at the Grange.';
  const x=nextFest(),name=x.f.name[0].toUpperCase()+x.f.name.slice(1);return `🌾 The wheat is ${season()===1?'gold':season()===0?'green and growing':season()===2?'in, and the fields are stubble':'under the snow'}, the bakery smells wonderful, and supper is at the Grange at seven. ${name} is ${x.n===0?'on now':x.n===1?'tomorrow':`in ${x.n} days`}.`}
 // ---------------------------------------------------------------- where everybody is
 // supper is at the Grange at 7pm, and the hoedown at the gazebo runs from 8pm till half past ten
 const SUPPER_SEATS={ada:[590,646],toby:[660,646],silas:[730,646],gus:[800,646],rosa:[610,724],clem:[700,724],marigold:[790,724]};
 const supperAt=id=>({sc:GRANGE,x:SUPPER_SEATS[id][0],y:SUPPER_SEATS[id][1],act:'supper'});
 function spot(id){if(away(id))return null;const m=minute(),wet=raining(),f=fest(),fair=!!f&&m>=600&&m<1080,dance=hoedown();
  if(supperNow())return supperAt(id);
  if(id==='ada'){if(fair)return {sc:CITY,x:930,y:704,act:'show'};if((m>=300&&m<720)||(m>=780&&m<1140))return {sc:BARN,x:330,y:560,act:'milk'};
   if(m>=720&&m<780)return {sc:BAKERY,x:230,y:690,act:'stool'};if(dance)return {sc:CITY,x:770,y:840,act:'dance'};return null}
  if(id==='toby'){if(riding)return {sc:FIELD,x:620,y:600,act:'drive'};if(fair)return {sc:CITY,x:1110,y:776,act:'hayride'};
   if((m>=420&&m<720)||(m>=780&&m<1020))return wet?{sc:STORE,x:700,y:780}:{sc:CITY,x:1090,y:776,act:'tractor'};if(m>=720&&m<780)return {sc:BAKERY,x:730,y:690,act:'stool'};
   if(m>=1020&&m<1140)return wet?{sc:STORE,x:700,y:780}:{sc:CITY,x:290,y:744,act:'fish'};if(dance)return {sc:CITY,x:890,y:850,act:'dance'};return null}
  if(id==='marigold'){if(fair)return {sc:CITY,x:600,y:690,act:'pie'};if(m>=360&&m<1080)return {sc:BAKERY,x:480,y:452};if(m>=1080&&m<1140)return {sc:CITY,x:900,y:540,act:'pie'};return null}
  if(id==='silas'){if(fair)return {sc:CITY,x:1290,y:724,act:'stall'};if(m>=480&&m<720)return wet?{sc:GRANGE,x:170,y:690,act:'quilt'}:{sc:CITY,x:1284,y:700,act:'hives'};
   if(m>=720&&m<780)return wet?{sc:GRANGE,x:170,y:690,act:'quilt'}:{sc:CITY,x:470,y:724,act:'picnic'};if(m>=780&&m<900)return wet?{sc:GRANGE,x:170,y:690,act:'quilt'}:grew('swing')?{sc:CITY,x:566,y:722,act:'swing'}:{sc:CITY,x:600,y:712,act:'nap'};
   if(m>=900&&m<1080)return {sc:STORE,x:640,y:706,act:'checkers'};if(dance)return {sc:CITY,x:700,y:842,act:'clap'};return null}
  if(id==='gus'){if(fair)return {sc:CITY,x:700,y:704,act:'judge'};if(m>=420&&m<480)return {sc:CITY,x:240,y:520,act:'sweep'};if(m>=480&&m<900)return {sc:STORE,x:480,y:452};
   if(m>=900&&m<1080)return {sc:STORE,x:820,y:706,act:'checkers'};if(dance)return {sc:CITY,x:930,y:846,act:'clap'};return null}
  if(id==='rosa'){if(fair)return {sc:CITY,x:1000,y:756,act:'lambs'};if((m>=480&&m<660)||(m>=780&&m<960))return wet?{sc:BARN,x:600,y:600,act:'vet'}:{sc:CITY,x:1010,y:756,act:'lambs'};
   if(m>=660&&m<720)return {sc:BARN,x:600,y:600,act:'vet'};if(m>=960&&m<1140)return {sc:GRANGE,x:430,y:690,act:'quilt'};if(dance)return {sc:CITY,x:800,y:870,act:'dance'};return null}
  if(id==='clem'){if(fair)return {sc:CITY,x:830,y:770,act:'fiddle'};if(m>=720&&m<780&&!wet)return {sc:CITY,x:830,y:770,act:'fiddle'};
   if(m>=420&&m<960)return {sc:GRANGE,x:480,y:440,act:'fiddle'};if(m>=960&&m<1140)return {sc:GRANGE,x:300,y:724,act:'quilt'};if(dance)return {sc:CITY,x:830,y:770,act:'fiddle'};return null}
  return null}
 const here=(id,sc)=>spot(id)?.sc===sc,there=(id,act)=>{const p=spot(id);return !!p&&(!act||p.act===act)};
 const done=(k,t)=>{api.save();api.updateUI();api.closeModal();api.notify(t)};
 const gusServes=()=>here('gus',STORE)&&spot('gus').y<470,mariServes=()=>here('marigold',BAKERY)||there('marigold','pie');
 const row=(dim,emo,title,small,btn)=>`<div class="hh-row${dim?' dim':''}"><span class="hh-emo">${emo}</span><div><b>${title}</b><small>${small}</small></div>${btn||''}</div>`;
 const panel=(id,ico,title,sub,body)=>api.showModal(id,`<div class="hh-panel"><header><span class="hh-ico">${ico}</span><div><h2>${title}</h2><p>${sub}</p></div></header>${body}</div>`);
 // ---------------------------------------------------------------- Abernathy's Feed & Seed
 function storeCounter(){const s=C(),gus=gusServes(),sd=seed(),gotSeed=s.seedDay===day(),gotCandy=s.candyDay===day();if(!roomOpen(STORE))return api.notify(shutMsg(STORE));
  panel('sp-bf-store','🏪','Abernathy’s Feed & Seed',gus?'Gus leans on the counter. “What’ll it be?”':away('gus')?'Gus’s nephew minds the store now, and keeps the candy at a penny.':'The counter bell sits by the till. Gus is over by the stove.',
   `<div class="hh-list">${row(gotSeed,sd[1],`Seed of the day: ${esc(sd[2])}`,gotSeed?'In your tin. Gus says plant it with a wish.':'🪙 3 · a packet for your seed tin',gotSeed?'':'<button data-act="sp-bf-seed">🪙 3</button>')}
    ${row(gotCandy,'🍬','A penny candy from the big jars',gotCandy?'You’ve had your penny’s worth today.':'🪙 1 · Gus picks one for you',gotCandy?'':'<button data-act="sp-bf-candy">🪙 1</button>')}
    ${row(s.checkersDay===day(),'♟️','Checkers by the stove',s.checkersDay===day()?'You’ve played your game today.':there('gus','checkers')||there('silas','checkers')?'The board is set up. Tap the table.':'Gus and Silas play 3pm to 6pm. Pull up a chair.')}</div>
    <p class="hh-section">Your seed tin · ${s.seeds.length}/${SEEDS.length}</p><div class="hh-chips">${SEEDS.map(x=>`<span title="${s.seeds.includes(x[0])?esc(x[2]):'Not yet'}">${s.seeds.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
    <p class="hh-note">🌻 A new packet on the counter every day. Gus says no two gardens are the same.</p>`)}
 function buySeed(){const s=C(),x=seed();if(s.seedDay===day()||!roomOpen(STORE))return;if(st().coins<3)return api.notify('A seed packet is 🪙 3.');api.coins(-3);s.seedDay=day();
  const fresh=!s.seeds.includes(x[0]);if(fresh)s.seeds.push(x[0]);if(!away('gus'))heartsUp('gus',1);let msg=`🌻 Gus slides a paper packet across the counter: ${x[2]}, with a picture on the front and his handwriting on the back. “Plant it when the soil’s warm.”${fresh?` (${s.seeds.length}/${SEEDS.length} in your tin)`:''}`;
  if(fresh&&s.seeds.length===SEEDS.length){api.coins(40);msg+=' That’s every seed in the drawers! Gus gives you a little tin trowel with your initials stamped on the handle, and 🪙 40.'}done(s,msg)}
 function candy(){const s=C();if(s.candyDay===day()||!roomOpen(STORE))return;if(st().coins<1)return api.notify('Penny candy is 🪙 1.');api.coins(-1);s.candyDay=day();api.changeNeed('fun',4);api.changeNeed('hunger',3);
  if(!away('gus'))heartsUp('gus',1);done(s,`🍬 Gus lifts the lid of a big glass jar and fishes out ${CANDIES[day()%CANDIES.length]}. “Still a penny,” he says. “Always will be.”`)}
 function checkersTalk(){api.closeModal();if(away('gus'))return api.notify('♟️ Gus has taken the old board to Maplewood. Silas says it’s not the same without the cheating.');checkers()}
 function checkers(){const s=C(),who=PERSON_IDS.filter(id=>there(id,'checkers'));
  if(!who.length)return api.notify(here('gus',STORE)?'♟️ “After three,” says Gus. “When Silas gets here. He likes to watch me win.”':'♟️ A checkerboard on an upturned cracker barrel, by the stove. Gus and Silas play here 3pm to 6pm.');
  if(s.checkersDay===day())return api.notify('♟️ “Once a day,” says Gus. “Any more and Silas starts accusing people.”');
  s.checkersDay=day();for(const id of who)heartsUp(id,2);api.changeNeed('social',12);api.changeNeed('fun',8);const win=(day()*7+s.wins)%3===0;if(win)s.wins++;
  done(s,`♟️ You play checkers with ${who.map(id=>PEOPLE[id].first).join(' and ')} by the warm stove. ${win?`You win! You jump three pieces in a row and get crowned. ${who.includes('gus')?'Gus checks under the board for a hidden piece. There isn’t one.':''}${s.wins>1?` (${s.wins} wins)`:''}`:who.includes('gus')?'Gus wins, somehow. Silas narrows his eyes. Nobody saw anything.':'Silas wins with one old king and a lot of patience.'}`)}
 function cubbies(){api.notify(['📮 The little post-office cubbies, one for every house. There’s a postcard in the BELLWEATHER one with a picture of a cow on it.','📮 A parcel for Clem in the H cubby, the shape of fiddle strings. Gus says it came all the way from the city.','📮 Somebody has put a pressed flower in the empty cubby with a note: FOR WHOEVER MOVES IN NEXT.'][day()%3])}
 function seedDrawers(){if(roomOpen(STORE))return storeCounter();api.notify('🌱 Rows of little wooden drawers, each with a brass handle and a hand-painted label: BEANS, PEAS, SQUASH, ZINNIAS.')}
 function stove(){api.changeNeed('energy',4);api.notify(snowy()?'🔥 The potbelly stove is glowing red. You hold your hands out to it and your fingers come back to life.':'🔥 A fat black potbelly stove with a kettle on top. Even in summer Gus keeps a little fire going “for the kettle”.')}
 function shelves(){api.notify(['🥫 Shelves of everything: twine, lamp oil, jam, nails, buttons, a single cowboy boot. Gus says someone will want it.','🥫 Jars of pickles, jars of honey with Silas’s label, and a whole shelf of Marigold’s jams.','🥫 Bolts of gingham, a box of seed potatoes, and a rubber chicken. Nobody knows why.'][day()%3])}
 function barrel(){api.notify(here('gus',STORE)?'🥒 “Help yourself,” says Gus, and you fish out a pickle with the wooden tongs. It’s enormous and very sour.':'🥒 A wooden barrel of dill pickles with a pair of tongs hanging on a nail.')}
 function rocker(){api.changeNeed('energy',5);api.notify(['🪑 You sit in the old rocking chair by the stove. It creaks in a way that sounds a lot like a sigh.','🪑 You rock slowly and listen to the stove tick. The store cat comes and sits on your feet.'][day()%2])}
 // ---------------------------------------------------------------- the Sweet Clover Bakery
 const pieHave=(a,b)=>C().pies.includes(a+'-'+b);
 function bakeCounter(){const s=C(),br=bread(),ate=s.breadDay===day(),made=s.pieDay===day(),mari=mariServes();if(!roomOpen(BAKERY)&&!there('marigold','pie'))return api.notify(shutMsg(BAKERY));
  panel('sp-bf-bakery','🥧',there('marigold','pie')&&fair()?'Marigold’s pie stall':'The Sweet Clover Bakery',mari?'Marigold dusts flour off her hands. “What can I get you, love?”':away('marigold')?'Marigold’s apprentice runs the bakery now, and keeps her recipes in a locked tin.':'The bell over the door jingles. Marigold calls “Just a minute!” from the back.',
   `<div class="hh-list">${row(ate,br[1],`Bread of the day: ${esc(br[2])}`,ate?'You’ve had yours today. Crumbs on your shirt.':`🪙 ${BREAD_FEE} · ${esc(br[3])}`,ate?'':`<button data-act="sp-bf-bread">🪙 ${BREAD_FEE}</button>`)}
    ${row(made,'🥧','Bake a pie with Marigold',made?'Your pie is cooling on the rack. One a day.':`🪙 ${PIE_FEE} · pick the fruit and the top`,made||!mari||away('marigold')?'':`<button data-act="sp-bf-pie">🥧 Bake</button>`)}</div>
    <p class="hh-section">Breads you’ve tried · ${s.breads.length}/${BREADS.length}</p><div class="hh-chips">${BREADS.map(x=>`<span title="${s.breads.includes(x[0])?esc(x[2]):'Not yet'}">${s.breads.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
    <p class="hh-section">Pies · ${s.pies.length}/16</p><div class="hh-chips">${FRUITS.flatMap(a=>CRUSTS.map(b=>`<span title="${a[2]} · ${b[2]}">${pieHave(a[0],b[0])?a[1]:'❔'}</span>`)).join('')}</div>`)}
 function eatBread(){const s=C(),x=bread();if(s.breadDay===day()||!mariServes())return;if(st().coins<BREAD_FEE)return api.notify(`A loaf is 🪙 ${BREAD_FEE}.`);
  api.coins(-BREAD_FEE);s.breadDay=day();const fresh=!s.breads.includes(x[0]);if(fresh)s.breads.push(x[0]);api.changeNeed('hunger',22);api.changeNeed('fun',4);for(const id of PERSON_IDS.filter(id=>here(id,BAKERY)))heartsUp(id,1);
  if(x[0]==='honeyoat'||x[0]==='sourdough')api.addIngredient?.('bread',1);
  done(s,`🍞 ${x[2]}, ${x[3]}. Marigold wraps it in brown paper, and it’s still warm through the paper.${fresh?` (${s.breads.length}/${BREADS.length} breads)`:''}`)}
 function pie(){const s=C();api.closeModal();if(away('marigold'))return api.notify('🥧 Marigold took her rolling pin to Maplewood. The bakery still sells her pies, but nobody bakes with you.');
  if(!mariServes())return api.notify(roomOpen(BAKERY)?'🥧 Marigold is in the back. She’ll be out in a minute.':'🥧 “Come and find me at the Sweet Clover,” says Marigold. “Six till six. Bring an appetite.”');
  if(s.pieDay===day())return api.notify('🥧 “One pie a day,” says Marigold. “Pies need love, and love needs a rest.”');
  api.showModal('sp-bf-piemake',`<div class="hh-panel"><header><span class="hh-ico">🥧</span><div><h2>A pie with Marigold</h2><p>🪙 ${PIE_FEE} · ${s.pies.length}/16 pies baked</p></div></header>
   <p class="hh-body">${pickFruit?`“${FRUITS.find(x=>x[0]===pickFruit)?.[2]||''}, lovely. Now, how shall we top it?”`:'Marigold rolls out the pastry and lines the dish. “Right, what’s going inside?”'}</p>
   <p class="hh-section">${pickFruit?'And on top?':'Which fruit?'}</p>
   <div class="hh-seg hh-wrap">${pickFruit?CRUSTS.map(b=>`<button data-act="sp-bf-crust" data-id="${b[0]}">${b[1]} ${b[2]}</button>`).join(''):FRUITS.map(a=>`<button data-act="sp-bf-fruit" data-id="${a[0]}">${a[1]} ${a[2]}</button>`).join('')}</div>
   <div class="hh-chips">${FRUITS.flatMap(a=>CRUSTS.map(b=>`<span title="${a[2]} · ${b[2]}">${pieHave(a[0],b[0])?a[1]:'❔'}</span>`)).join('')}</div></div>`)}
 function fruit(id){if(!FRUITS.some(x=>x[0]===id))return;pickFruit=id;pie()}
 function crust(id){const s=C(),a=FRUITS.find(x=>x[0]===pickFruit),b=CRUSTS.find(x=>x[0]===id);if(!a||!b||s.pieDay===day()||!mariServes())return;
  if(st().coins<PIE_FEE)return api.notify(`A pie is 🪙 ${PIE_FEE}.`);api.coins(-PIE_FEE);s.pieDay=day();pickFruit='';heartsUp('marigold',3);api.changeNeed('fun',12);api.changeNeed('hunger',18);
  const key=a[0]+'-'+b[0],fresh=!s.pies.includes(key);if(fresh)s.pies.push(key);
  let msg=`🥧 You and Marigold fill the dish with ${a[2].toLowerCase()}${a[0]==='blueberry'||a[0]==='cherry'?'ies':a[0]==='peach'?'es':'s'}, and finish it with ${b[3]}. Forty minutes later it comes out of the oven golden and bubbling, and the whole street can smell it.${fresh?` (${s.pies.length}/16 pies)`:''}`;
  if(fresh&&s.pies.length===16){api.coins(80);msg+=' That’s every pie on Marigold’s chalkboard! She writes your name under hers on the wall of champions, and gives you 🪙 80.'}
  done(s,msg)}
 function oven(){api.notify(here('marigold',BAKERY)?'🔥 The big brick oven roars. Marigold slides a paddle in and pulls out six loaves at once, like a magic trick.':'🔥 A big brick oven, still warm. There’s a smell of bread that seems to live in the walls.')}
 function rack(){api.notify(['🥖 A tall cooling rack: baguettes, cottage loaves, a tray of rolls and one lopsided loaf with a note on it that says TOBY’S.','🥧 Three pies cooling on the rack under a cloth. One has a little pastry cow on top. That one’s for Ada.'][day()%2])}
 function menu(){const b=bread();api.notify(`🧾 The chalkboard menu: ${b[2].toUpperCase()} · PIE OF THE WEEK · COFFEE · MILK FROM BELLWEATHER DAIRY · “EVERYTHING BAKED TODAY, EVERYTHING BAKED WITH LOVE”`)}
 function bakeWin(){api.notify(raining()?'🪟 Rain streams down the bakery window. Inside it’s warm and smells of cinnamon. Perfect.':night()?'🪟 Main Street is dark except for the lanterns and the Grange windows. Somebody is playing the fiddle.':'🪟 Through the window: Main Street, Rosie the tractor going by, and Gus sweeping his porch for the third time today.')}
 function stool(){api.changeNeed('energy',3);api.notify(['🪑 You sit at the little table by the window with a cup of coffee and watch Main Street go by. Mostly it’s Rosie the tractor.','🪑 You sit on a stool and swing your legs. A crumb-sized sparrow hops in through the door and out again.'][day()%2])}
 function bench(){api.changeNeed('energy',3);api.notify('🪑 A painted bench under the window, with a cushion made from an old flour sack. It says SWEET CLOVER in faded blue.')}
 function cookies(){if(st().coins<1)return api.notify('🍪 The cookie jar says HELP YOURSELF · 🪙 1.');api.coins(-1);api.changeNeed('hunger',5);api.changeNeed('fun',3);api.save();api.updateUI();
  api.notify(['🍪 An oatmeal raisin cookie, soft in the middle. Marigold says that’s the trick: take them out too soon.','🍪 A snickerdoodle, rolled in cinnamon sugar.','🍪 A peanut butter cookie with fork marks on top.'][day()%3])}
 // ---------------------------------------------------------------- the Grange Hall
 function supper(){const s=C();if(!supperNow())return api.notify(minute()<1140?'🍲 Supper’s at seven, every night. Everybody brings a dish, or brings an appetite. Both count.':'🍲 Supper’s over. The dishes are washed and the long tables are pushed back for the morning.');
  if(s.supperDay===day())return api.notify('🍲 You’re full. Gus is trying to give you a third slice of pie. Be strong.');
  s.supperDay=day();const who=PERSON_IDS.filter(id=>there(id,'supper'));for(const id of who)heartsUp(id,2);api.changeNeed('hunger',40);api.changeNeed('social',16);
  done(s,`🍲 You squeeze onto the bench between ${who.length>1?who.slice(0,2).map(id=>PEOPLE[id].first).join(' and '):'the empty seats'} and eat ${SUPPERS[day()%SUPPERS.length]}. ${who.includes('clem')?'Clem says grace, which is a little song about butter.':'Everybody talks at once.'} ${who.includes('marigold')?'Marigold’s pie goes in about four minutes.':''}`)}
 function quilt(){const s=C();if(s.quilt>=QUILT_DAYS)return api.notify('🧵 The finished friendship quilt hangs on the Grange wall, with a square of the Skylark in one corner. Your square.');
  if(s.quiltDay===day())return api.notify(`🧵 You’ve stitched your square for today. The quilt is ${Math.round(s.quilt/QUILT_DAYS*100)}% done. Rosa says your stitches are “very enthusiastic”.`);
  s.quiltDay=day();s.quilt++;api.changeNeed('fun',8);const who=PERSON_IDS.filter(id=>there(id,'quilt'));for(const id of who)heartsUp(id,2);
  if(s.quilt>=QUILT_DAYS){api.coins(40);return done(s,'🧵 The last stitch! Rosa ties it off and everybody holds the quilt up: twenty-five squares of Bramblefield, the barn, the bees, the gazebo, and in one corner your Skylark. Clem makes a little copy for you to take home, and 🪙 40.')}
  done(s,`🧵 ${who.length?`You and ${who.map(id=>PEOPLE[id].first).join(' and ')}`:'You'} sit at the big wooden frame and stitch ${['a square with a red barn on it','a square of yellow wheat','a little bee, in gold thread','a square with the gazebo on it','a blue square for the pond, with a duck'][(s.quilt-1)%5]}. (${Math.round(s.quilt/QUILT_DAYS*100)}% done)`)}
 function rollBook(){const s=C();api.showModal('sp-bf-roll',`<div class="hh-panel hh-letter"><header><span class="hh-ico">📜</span><div><h2>The Grange membership roll</h2><p>Bramblefield Grange No. 112</p></div></header>
   <p class="hh-body">A big leather book, with every member’s name since 1898 in fountain pen: Abernathy, Bellweather, Finch, Halloway, Kettering, and lately Delgado and Oyelaran.</p>
   <div class="hh-list">${row(s.signed,'✍️','Sign the roll',s.signed?'Your line: “From Maplewood, by biplane. Here for supper.”':'Clem says anybody who’s eaten supper here counts.',s.signed?'':'<button data-act="sp-bf-sign">✍️ Sign</button>')}</div></div>`)}
 function signRoll(){const s=C();if(s.signed)return;s.signed=true;if(!away('clem'))heartsUp('clem',2);
  done(s,'✍️ You write: “From Maplewood, by biplane. Here for supper.” Clem blots it carefully and says you’re a member now, which means you can vote on the pie contest rules. Nobody has ever changed them.')}
 function board(){const s=C(),x=nextFest(),g=grownTo(),nxt=GROW[g];
  api.showModal('sp-bf-board',`<div class="hh-panel"><header><span class="hh-ico">📌</span><div><h2>The Grange notice board</h2><p>Supper at 7 · Hoedown at 8 · Everyone welcome</p></div></header>
   <p class="hh-body">${esc(todayLine())}</p>
   <p class="hh-section">Festivals · days 2 and 3 of every season</p><div class="hh-list">${FESTS.map(f=>row(false,f.icon,esc(f.name[0].toUpperCase()+f.name.slice(1)),`${f.when}${x.f===f?(x.n===0?' · on now!':` · in ${x.n} day${x.n===1?'':'s'}`):''}`)).join('')}</div>
   <p class="hh-section">Who’s where</p><div class="hh-list">${SCHED.filter(r=>!away(r[1])).map(r=>row(false,r[0],r[2],esc(r[3]))).join('')}</div>
   <p class="hh-section">Bramblefield lately · ${s.visits} visit${s.visits===1?'':'s'}</p><div class="hh-list">${GROW.slice(0,g).map(r=>row(false,'✨','',esc(r[2]))).join('')}
    ${nxt?`<div class="hh-row dim"><span class="hh-emo">🔨</span><div><small>Something is being planned for your ${nxt[0]}th visit.</small></div></div>`:''}</div></div>`)}
 function stage(){api.notify(there('clem','fiddle')&&here('clem',GRANGE)?'🎻 Clem is up on the stage, tuning. “Come back at eight,” Clem says. “Or stay and listen to me get it wrong first.”':'🎻 A little wooden stage with bunting along the edge and a sign: NO STOMPING (EXCEPT AT HOEDOWNS).')}
 function piano(){api.changeNeed('fun',4);api.notify(['🎹 You play the only tune you know on the old upright piano. Two keys stick. It still sounds like a party.','🎹 The piano has a vase of wheat on top and a photo of the Grange in 1920, with everyone in hats.','🎹 You press middle C. It rings out through the whole hall and comes back off the rafters.'][day()%3])}
 function pew(){api.changeNeed('energy',5);api.notify('🪑 You sit on the long wooden pew by the wall. It’s been polished by a hundred years of people sitting through speeches about drainage.')}
 function coats(){api.notify(snowy()?'🧥 The coat rack is piled with scarves and snowy hats, steaming gently.':'🧥 A coat rack with a straw hat, a beekeeper’s veil and somebody’s fiddle case hanging on it.')}
 function potluckTable(){if(supperNow())return supper();api.notify(minute()<1140?'🍲 The long tables, set with mismatched plates. Supper is at seven. Marigold always brings a pie.':'🍲 The long tables are wiped and the chairs are stacked. Somebody left a pie dish with one slice in it.')}
 // ---------------------------------------------------------------- the red barn and the hayloft
 function milkTalk(){api.closeModal();if(away('ada'))return api.notify('🐄 Ada took Clover to Maplewood. Buttercup gives you a long, offended look.');milk()}
 function milk(){const s=C();if(!there('ada','milk'))return api.notify(there('ada')?'🐄 “Milking’s in the barn,” says Ada. “Five till noon, and again after lunch. Clover won’t come out for it.”':'🐄 Ada isn’t in the barn just now. She’s there from 5am.');
  if(s.milkDay===day())return api.notify('🐄 “That’s Clover done for today,” says Ada. “She’ll want a rest and a song.”');
  s.milkDay=day();heartsUp('ada',3);api.changeNeed('fun',12);api.changeNeed('energy',-6);api.addIngredient?.('milk',1);
  moment(s,'milk',['🐄 Ada shows you how: warm hands, a gentle squeeze, and a slow rhythm like a song. The first squirts miss the pail completely. Then it rings, ping, ping, ping, and Clover munches her hay and doesn’t mind a bit. Ada gives you a bottle to take home.',
   '🐄 You sit on the little three-legged stool and lean your head against Clover’s warm side. She smells of hay and sunshine. Ada hums, and the pail fills up with a sound like rain on a tin roof. You take home a bottle of fresh milk.',
   '🐄 Clover turns round to see who’s milking her, decides you’re fine, and goes back to her breakfast. Ada says that’s the highest praise a cow can give. A bottle of milk goes in your bag.'][day()%3])}
 function churn(){const s=C();if(s.churnDay===day())return api.notify('🧈 Your arms remember the churn from earlier. That’s enough butter for one day.');
  if(!here('ada',BARN))return api.notify('🧈 A tall wooden butter churn by the wall. Ada makes butter here in the mornings. You’d better wait for her.');
  s.churnDay=day();heartsUp('ada',2);api.changeNeed('fun',6);api.changeNeed('energy',-8);api.addIngredient?.('butter',1);
  done(s,'🧈 You push the dasher up and down, up and down, while Ada tells you about the time Buttercup ate a whole straw hat. After ten minutes your arms ache, and then all at once it goes thick and there’s butter. Ada pats it into a block and wraps half for you.')}
 function cows(){api.notify(away('ada')?'🐄 Buttercup has the barn to herself now. She seems to like it that way.':[here('ada',BARN)?'🐄 Clover puts her big soft nose in your hand. Buttercup moos at you from the next stall, just to be part of it.':'🐄 Clover and Buttercup, side by side in their stalls, chewing slowly and watching you with big dark eyes.',
  '🐄 A painted sign over each stall: CLOVER (brown and white, very sweet) and BUTTERCUP (all brown, opinions).','🐄 Buttercup sneezes. A bit of hay lands on your head. She looks pleased with herself.'][day()%3])}
 function kittens(){api.changeNeed('fun',6);api.notify(['🐱 Four kittens in a nest of straw, all tumbling over each other. One grabs your shoelace and won’t let go.','🐱 The barn cat watches from a beam while her kittens climb all over your lap. One falls asleep in your pocket.','🐱 A ginger kitten pounces on a bit of straw, misses, and pretends it meant to.'][day()%3])}
 function tack(){api.notify('🧰 Halters, buckets, a milking stool, Clover’s show ribbon, and a calendar from 1987 that Ada says she keeps “for the picture of the cow”.')}
 function barnWin(){api.notify(raining()?'🪟 Rain is drumming on the barn roof. The cows don’t mind. It’s the best sound in the world, Ada says.':snowy()?'🪟 Snow on the fields as far as you can see, and a robin on the windowsill.':night()?'🪟 Stars over the fields, and the lights of the Grange across the green.':'🪟 Wheat right up to the horizon, and Rosie the tractor crawling along the far edge.')}
 function bale(){api.changeNeed('energy',4);api.notify('🌾 You sit on a hay bale. It’s prickly and warm and smells like summer, even in winter.')}
 function cans(){api.notify('🥛 Silver milk cans lined up by the door, each one stamped BELLWEATHER DAIRY. Ada drives them to the creamery on Tuesdays.')}
 function ladder(){api.closeModal();if(!roomOpen(BARN))return api.notify(shutMsg(BARN));looked=C().loftDay===day();api.go(LOFT);api.notify('🪜 You climb the wooden ladder up into the hayloft. It’s dusty and golden and full of sunlight coming through the cracks.')}
 function lookOut(){const s=C();if(s.loftDay===day())return api.notify('🌾 You’ve had your look for today. Ada says the view will still be there tomorrow, and probably a balloon.');
  const m=minute(),w=weather(),k=season(),dk=m>=1170||m<330,dsk=m>=1050&&m<1170;
  const can={balloon:m>=420&&m<660&&w==='clear'&&k<3,owl:dsk||(dk&&m<1290),combine:dsk&&k===1,rainbow:afterRain(),fireflies:dk&&k===1,star:dk&&w!=='snow',geese:k===2&&!dk,storm:w==='storm'&&m>=840&&m<1080};
  s.loftDay=day();api.changeNeed('fun',8);const left=SIGHTS.filter(x=>can[x[0]]&&!s.sights.includes(x[0]));
  if(left.length){const x=left[0];s.sights.push(x[0]);let msg=`🌾 You sit on the edge of the big loft door with your legs hanging over, and there is ${x[2]}. (${s.sights.length}/${SIGHTS.length} from the loft)`;
   if(s.sights.length===SIGHTS.length){api.coins(60);msg+=' That’s everything the loft can show you. Ada carves your initials into the beam by the door, next to hers, and gives you 🪙 60.'}return done(s,msg)}
  done(s,`🌾 ${foggy()?'The mist is so thick you can’t see the fence. Somewhere out there, a cow says something.':VIEWS[k]} ${s.sights.length<SIGHTS.length?'Ada says different times of day and different weather show you different things.':''}`)}
 function owl(){api.notify(night()||minute()>=1050?'🦉 The barn owl is awake, swivelling her head to look at you. Then she drops off the beam and glides out of the loft door without a sound.':'🦉 A barn owl asleep on the top beam, a little white heart-shaped face with its eyes shut tight. Ada calls her the Night Shift.')}
 function swallows(){api.notify(season()===3?'🐦 An empty swallows’ nest of mud and straw under the roof. They’ll be back in spring, Ada says, same nest every year.':'🐦 Swallows zip in and out of the loft door, feeding a nest full of open beaks under the rafters.')}
 function jump(){const s=C();if(s.hayDay===day())return api.notify('🌾 You’ve already jumped in the hay today. You’re still finding bits of it in your hair.');s.hayDay=day();api.changeNeed('fun',14);api.save();api.updateUI();
  api.notify(['🌾 You take a run and jump into the big pile of hay. It goes WHUMPH and swallows you up. You lie there laughing at the rafters.','🌾 You climb to the top of the hay and slide down the side like a slide. Dust and sunlight everywhere.'][day()%2])}
 function down(){backAt=null;if(roomOpen(BARN)){fromRoom=true;api.go(BARN);fromRoom=false}else{backAt=ROOM[BARN].door;fromRoom=true;api.go(CITY);backAt=null;fromRoom=false}api.notify('🪜 Back down the ladder, one rung at a time.')}
 // ---------------------------------------------------------------- out in the wheat with Toby
 function rideTalk(){api.closeModal();if(away('toby'))return api.notify('🚜 Toby took Rosie to Maplewood. The field gate is latched, and the wheat whispers to itself.');ride()}
 function ride(){const s=C();if(!there('toby','tractor')&&!there('toby','hayride'))return api.notify(raining()?'🚜 “Not in this,” says Toby. “Rosie hates getting her feet wet.”':spot('toby')?'🚜 “Find me by the field gate,” says Toby. “Seven till five. Rosie will be warmed up.”':'🚜 Toby has gone home for the night. Rosie is asleep under her tarp.');
  if(s.rideDay===day())return api.notify('🚜 “Rosie’s had her run for today,” says Toby, patting the big back wheel. “Come back tomorrow.”');
  s.rideDay=day();heartsUp('toby',3);api.changeNeed('fun',16);api.changeNeed('energy',-6);critterToday=critterPick();found=false;rideFrom=there('toby','hayride')?'fair':'gate';riding=true;api.save();api.updateUI();api.go(FIELD);
  api.notify(`🚜 You climb up behind Toby, Rosie coughs twice and then putters off through the gate and down the track into the ${season()===1?'gold':season()===0?'green':season()===2?'stubble':'snow'}. ${season()===1?'The wheat is taller than you on both sides.':''} Toby says to keep your eyes peeled.`)}
 function critterPick(){const s=C(),m=minute(),ok=x=>x[0]==='hedgehog'?m>=960:x[0]==='swallowtail'?season()===1:x[0]==='fireflies'?false:true,left=CRITTERS.filter(x=>!s.critters.includes(x[0])&&ok(x));
  return (left.length?left[(day()*3)%left.length]:CRITTERS[day()%CRITTERS.length])[0]}
 function spotCritter(quiet){const s=C(),x=CRITTERS.find(r=>r[0]===critterToday);if(!x)return '';if(found){if(!quiet)api.notify(`${x[1]} You’ve seen ${x[2]} today. Toby says the field has lots more, but one is plenty.`);return ''}
  found=true;const fresh=!s.critters.includes(x[0]);if(fresh)s.critters.push(x[0]);heartsUp('toby',1);let msg=`${x[1]} There, right by the track: ${x[2]}, ${x[3]}. Toby stops Rosie so you can watch.${fresh?` (${s.critters.length}/${CRITTERS.length} in your field notes)`:''}`;
  if(fresh&&s.critters.length===CRITTERS.length){api.coins(60);msg+=' That’s every creature in the fields! Toby gives you his old field notebook, full of drawings of planes, and 🪙 60.'}
  if(quiet)return msg;done(s,msg);return msg}
 function wheat(){api.notify(season()===1?['🌾 You run your hand along the top of the wheat. It’s warm and whispery and moves like water.','🌾 You pull a single ear of wheat and rub it in your palms like Toby showed you. The grains come out, gold and hard.'][day()%2]:season()===0?'🌱 Bright green wheat, ankle-high, in long straight rows. Toby says it grows an inch a day in May.':season()===2?'🌾 Stubble and round bales. A crow walks along a row, very pleased with what it finds.':'❄️ The field is white and smooth. Your footprints are the only ones, apart from a hare’s.')}
 function rosie(){api.notify(there('toby','drive')?'🚜 Rosie ticks and steams in the sun. Toby pats her bonnet. “Good girl.”':'🚜 Rosie, the old red tractor. Toby says she was built before there were seatbelts, or opinions.')}
 function rideBack(){const s=C(),late=found?'':spotCritter(true);riding=false;st().minute+=60;api.save();api.updateUI();backAt=rideFrom==='fair'?{x:1090,y:800}:{x:1090,y:800};fromRoom=true;api.go(CITY);backAt=null;fromRoom=false;
  api.notify(late?`🚜 On the way back, Toby points. ${late}`:'🚜 Rosie putters back up the track and through the gate. Toby gives her a pat and you a nod. “Same time tomorrow.”')}
 // ---------------------------------------------------------------- on the green
 function press(){const s=C();if(snowy())return api.notify('❄️ The meadow is under the snow. A few dry seed heads poke through, waiting for spring.');
  if(s.pressDay===day())return api.notify('🌼 You’ve picked your flower for today. The meadow will have another tomorrow.');
  s.pressDay=day();api.changeNeed('fun',8);const left=FLOWERS.filter(x=>!s.flowers.includes(x[0])&&(x[0]!=='sunflower'||season()>=1)&&(x[0]!=='bluebell'||season()===0)&&(x[0]!=='goldenrod'||season()>=1));
  if(!left.length){api.coins(3);return done(s,'🌼 You pick a little bunch of clover and buttercups and give it to the first person you see. You find a 🪙 3 coin in the grass.')}
  const x=left[(day()*5)%left.length];s.flowers.push(x[0]);let msg=`🌼 You pick ${x[1].toLowerCase()} from the meadow and press it flat in your Travel Album, between two pages. (${s.flowers.length}/${FLOWERS.length} pressed flowers) You can put it up in your cottage.`;
  if(s.flowers.length===FLOWERS.length){api.coins(60);msg+=' That’s every flower in the meadow! Rosa gives you a little wooden flower press with a bee carved on the lid, and 🪙 60.'}done(s,msg)}
 function hivesTalk(){api.closeModal();if(away('silas'))return api.notify('🍯 Silas took his bees to Maplewood. One hive is left on the green, for the clover.');honey()}
 function honey(){const s=C();if(!there('silas','hives')&&!there('silas','stall'))return api.notify(raining()?'🐝 The bees are all home in the rain. Silas is at the Grange with the quilt.':'🐝 “Mornings,” says Silas. “Eight till noon. The bees are calmest when the sun’s on them.”');
  if(s.honeyDay===day())return api.notify('🍯 “That’s your jar,” says Silas. “The bees need the rest for winter.”');
  const x=jar();s.honeyDay=day();heartsUp('silas',3);api.changeNeed('fun',10);api.addIngredient?.('honey',1);const fresh=!s.jars.includes(x[0]);if(fresh)s.jars.push(x[0]);
  let msg=`🍯 Silas puts a veil on your head, puffs a little smoke from his tin smoker, and lifts out a frame heavy with honey and humming bees. They walk over your gloves and don’t mind you at all. He gives you a jar of ${x[2].toLowerCase()}, ${x[3]}.${fresh?` (${s.jars.length}/${HONEY.length} honeys)`:''}`;
  if(fresh&&s.jars.length===HONEY.length){api.coins(50);msg+=' That’s every honey Silas makes! He gives you his spare smoker, polished up, and 🪙 50.'}done(s,msg)}
 function hives(){if(there('silas','hives'))return honey();api.notify(raining()?'🐝 The hives are quiet in the rain. Everybody’s home.':night()?'🐝 The hives hum softly in the dark, like a kettle that never boils.':'🐝 Three white hives in a row, humming. Bees go in and out of the little doors, their legs yellow with pollen.')}
 function lambsTalk(){api.closeModal();if(away('rosa'))return api.notify('🐑 Rosa took the lambs to Maplewood. The pen is quiet, apart from Steve’s mum, who is glad of the rest.');lambs()}
 function lambs(){const s=C();if(!there('rosa','lambs'))return api.notify(spot('rosa')?'🍼 “Find me at the pen,” says Rosa. “Eight till eleven, and one till four. Bring your sleeves rolled up.”':'🍼 Rosa has gone home. The lambs are asleep in a heap.');
  if(s.lambDay===day())return api.notify('🍼 “They’re full,” says Rosa. “Any more and Steve won’t be able to walk.”');
  s.lambDay=day();heartsUp('rosa',3);api.changeNeed('fun',14);api.changeNeed('social',6);
  moment(s,'lambs',['🍼 Rosa hands you a big bottle of warm milk, and three lambs come running so fast they fall over each other. Pudding gets there first. Steve headbutts your knee until it’s his turn. Their tails go round like propellers.','🍼 You sit in the straw with a bottle in each hand. Biscuit and Dumpling drink with their eyes shut. Rosa says that means they’re happy. Steve is drinking with his eyes open, watching you, as usual.','🍼 The lambs bounce straight up in the air, all four feet at once, which Rosa says is called pronking. Then they drink their milk and fall asleep in a pile on your feet.'][day()%3])}
 function pen(){if(there('rosa','lambs'))return lambs();api.notify(['🐑 Three ewes and four lambs. One lamb is standing on top of a ewe. The ewe has decided not to notice.','🐑 The lambs are racing round the pen in circles for no reason at all. Rosa says that’s the reason.','🐑 A lamb pokes its nose through the fence and nibbles your sleeve.'][day()%3])}
 function apple(){const s=C(),k=season();if(k===3)return api.notify('🍎 The apple trees are bare and asleep under the snow. Silas wraps their trunks in sacking.');if(k===0)return api.notify('🌸 The apple trees are covered in pink and white blossom, and the bees are going mad for it.');
  if(s.appleDay===day())return api.notify('🍎 You’ve had your apple today. Silas says the trees need to keep a few for the cider.');s.appleDay=day();api.addIngredient?.('apple',1);api.changeNeed('hunger',6);
  done(s,`🍎 You reach up and twist an apple off a low branch. It comes away with a little snap. ${k===1?'It’s still a bit green and very sharp.':'It’s red, crisp and sweet, and there’s a second one in your bag for later.'}`)}
 function oak(){api.changeNeed('energy',5);api.notify(there('silas','nap')?'🌳 Silas is asleep against the oak with his hat over his face. You sit on the other side and listen to the leaves.':['🌳 The great oak on the green, three hundred years old. Everybody in Bramblefield has carved their initials somewhere on it. Silas’s are very high up.','🌳 You lie under the oak and watch the sun come through the leaves in little gold spots.'][day()%2])}
 function swing(){if(!grew('swing'))return oak();if(there('silas','swing'))return api.notify('🛞 Silas is on the tire swing, going gently back and forth with his eyes shut. He says he’s “testing it”.');api.changeNeed('fun',8);api.save();api.notify('🛞 You climb into the tire swing and kick off. The whole green tips back and forth, the oak creaks, and for a moment you’re eight years old.')}
 function pond(){api.notify(there('toby','fish')?'🎣 Toby is fishing at the pond. He says he’s never caught anything. He says that’s not the point.':['🦆 Five ducks on the pond, and a duckling who is very far behind.','🐸 A frog plops into the pond and leaves a ring that goes all the way to the reeds.','🦆 A duck swims up to see if you have bread. You don’t. It swims away, disappointed in you.'][day()%3])}
 function tractor(){if(there('toby','tractor'))return ride();api.notify('🚜 Rosie, Toby’s old red tractor, under a tarp. One headlight is a bit wonky, which makes her look like she’s winking.')}
 function gate(){if(there('toby','tractor')||there('toby','hayride'))return ride();api.notify(snowy()?'🚪 The field gate is snowed shut. The fields beyond are white and silent.':'🚪 The field gate is latched. A sign: PLEASE CLOSE THE GATE · THANK YOU · THE COWS.')}
 function signpost(){api.notify(`🪧 A white wooden signpost: ← THE MEADOW · MAIN STREET ↑ · THE FIELDS →. ${grew('sign')?'And a new arm, freshly painted: MAPLEWOOD, with a little biplane. ':''}Underneath, BRAMBLEFIELD · POP. 7.`)}
 function hay(){api.changeNeed('energy',4);api.notify(['🌾 You sit on a round hay bale and look at the sky. It’s very big here.','🌾 You lean against a warm hay bale. A cricket is singing somewhere inside it.'][day()%2])}
 function porch(){api.changeNeed('energy',3);api.notify(there('gus','sweep')?'🧹 Gus is sweeping the porch. “Morning! Store’s open at eight. Mind the wet boards.”':'🪑 Two rocking chairs on the store porch, and a sign: SIT A SPELL.')}
 function gazebo(){if(hoedown())return dance();api.notify(there('clem','fiddle')?'🎻 Clem is playing a noon tune in the gazebo, foot tapping. A robin sits on the railing to listen.':'🎻 The white gazebo on the green, with fairy lights round the roof. The hoedown is here every night from 8pm.')}
 function dance(){const s=C();if(!hoedown())return gazebo();if(s.danceDay===day())return api.notify('🤠 You’ve danced yourself silly already. Clem plays a slow one, and you sit on a hay bale and clap along.');
  s.danceDay=day();const who=PERSON_IDS.filter(id=>there(id,'dance')||there(id,'clap')||there(id,'fiddle'));for(const id of who)heartsUp(id,2);api.changeNeed('fun',16);api.changeNeed('social',14);api.changeNeed('energy',-8);
  moment(s,'reel',`🤠 Clem strikes up a reel, and you’re pulled into the circle. Swing your partner, round you go, promenade under the lanterns. ${who.includes('ada')?'Ada swings you so hard your hat flies off. ':''}${who.includes('gus')?'Gus calls the steps, mostly wrong. ':''}${who.includes('silas')?'Silas claps from his hay bale, keeping perfect time.':''}`)}
 function reel(){const s=C();api.closeModal();if(away('clem'))return;if(s.reelDay===day())return api.notify('🎻 “I’ve played you your tune for today,” says Clem. “Save your feet for tonight.”');
  s.reelDay=day();heartsUp('clem',2);api.changeNeed('fun',10);api.save();
  api.notify(there('clem','fiddle')?`🎻 Clem plays “${['The Bramblefield Reel','Silas’s Waltz','Over the Wheat','Clover’s Hornpipe','The Skylark’s Jig'][day()%5]}”, quick and bright, and your feet start going by themselves. Clem grins. “That one’s for you.”`:'🎻 Clem hums a reel and taps it out on the nearest table, then laughs. “You’ll have to come to the hoedown for the real thing.”')}
 // festivals
 function booth(){const s=C(),f=fest();if(!f)return;const m=minute(),did=s.festDay===day();
  if(m<540||m>=1380)return api.notify(`${f.icon} The festival starts at 9 in the morning.`);
  api.showModal('sp-bf-fest',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">${f.icon}</span><div><h2>${esc(f.name[0].toUpperCase()+f.name.slice(1))}</h2><p>Bramblefield’s ${f.when.toLowerCase()} festival · ${dayOfSeason()===1?'today and tomorrow':'last day today'}</p></div></header>
   <p class="hh-body">${esc(f.about)}</p>
   <div class="hh-actions">${did?'<span class="hh-tag">✓ You joined in today</span>':`<button class="hh-primary" data-act="sp-bf-fest-do">${esc(f.btn)}</button>`}</div>
   <p class="hh-note">${s.keeps.includes(f.id)?`✓ You have ${esc(f.keep.toLowerCase())} at home.`:`🎁 Join in and take home ${esc(f.keep.toLowerCase())} for your cottage.`}</p></div>`)}
 function festDo(){const s=C(),f=fest();if(!f||s.festDay===day())return;s.festDay=day();api.changeNeed('fun',15);api.changeNeed('social',10);
  for(const id of PERSON_IDS)if(spot(id))heartsUp(id,2);const fresh=!s.keeps.includes(f.id);if(fresh)s.keeps.push(f.id);
  done(s,`${f.icon} ${f.did}${fresh?` You take home ${f.keep.toLowerCase()}: tap 🪑 Arrange the cottage at home to put it out.`:''}`)}
 function judgeTable(){if(there('gus','judge'))return booth();api.notify('🏆 The judging table.')}
 function pieStall(){if(there('marigold','pie')&&fair())return bakeCounter();api.notify('🥧 Marigold is carrying a pie to the Grange for supper. “Hands off,” she says, smiling.')}
 function honeyStall(){if(there('silas','stall'))return honey();hives()}
 function showRing(){api.notify(there('ada','show')?'🐄 Ada has Clover on a halter, brushed till she shines, with a blue ribbon on her collar. Clover is eating the ribbon.':'🐄 The show ring.')}
 // a short moving picture of the moment, shown with the result
 function moment(s,kind,msg){api.save();api.updateUI();
  api.showModal('sp-bf-moment',`<div class="hh-panel"><canvas id="sp-bf-vig" width="480" height="240" style="width:100%;height:auto;image-rendering:pixelated;border-radius:12px;display:block;margin:0 0 10px;background:#a6daf2"></canvas><p class="hh-body">${msg}</p><div class="hh-actions"><button class="hh-primary" data-act="sp-bf-ok">${kind==='milk'?'🥛 Lovely':kind==='lambs'?'🐑 Aww':'🤠 Yee-haw'}</button></div></div>`);
  if(typeof document==='undefined'||typeof requestAnimationFrame!=='function')return;const cv=document.getElementById('sp-bf-vig'),HP=HP0();if(!cv||!HP?.ready)return;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;const t0=performance.now();
  const frame=now=>{if(!cv.isConnected)return;const t=(now-t0)/1000;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,480,240);g.setTransform(.5,0,0,.5,0,0);vig(g,HP.P,HP,kind,t);requestAnimationFrame(frame)};requestAnimationFrame(frame)}
 // ---------------------------------------------------------------- the Travel Album, Bramblefield's pages
 function albumHtml(){const s=C(),chips=(list,have,ti,em)=>list.map(x=>`<span title="${have(x)?esc(ti(x)):'Not yet'}">${have(x)?em(x):'❔'}</span>`).join('');
  if(!T().stamps.includes(ID))return '';
  return `<p class="hh-section">Bramblefield · ${s.visits} day${s.visits===1?'':'s'} in farm country</p>
   <p class="hh-section">Pressed flowers · ${s.flowers.length}/${FLOWERS.length}</p><div class="hh-chips">${chips(FLOWERS,x=>s.flowers.includes(x[0]),x=>x[1],()=>'🌼')}</div>
   <p class="hh-section">Field notes with Toby · ${s.critters.length}/${CRITTERS.length}</p><div class="hh-chips">${chips(CRITTERS,x=>s.critters.includes(x[0]),x=>x[2],x=>x[1])}</div>
   <p class="hh-section">From the hayloft · ${s.sights.length}/${SIGHTS.length}</p><div class="hh-chips">${chips(SIGHTS,x=>s.sights.includes(x[0]),x=>x[2],x=>x[1])}</div>
   <div class="hh-list">${row(false,'🥧','Pies and breads',`${s.pies.length}/16 pies with Marigold · ${s.breads.length}/${BREADS.length} breads`)}
    ${row(false,'🍯','Silas’s honey shelf',`${s.jars.length}/${HONEY.length}${s.jars.length?': '+HONEY.filter(h=>s.jars.includes(h[0])).map(h=>h[1]).join(' '):''}`)}
    ${row(false,'🌻','Your seed tin',`${s.seeds.length}/${SEEDS.length}${s.seeds.length?': '+SEEDS.filter(h=>s.seeds.includes(h[0])).map(h=>h[1]).join(' '):''}`)}
    ${row(false,'🧵','The friendship quilt',s.quilt>=QUILT_DAYS?'Finished, with your Skylark in the corner':`${Math.round(s.quilt/QUILT_DAYS*100)}% stitched`)}
    ${row(false,'🎉','Bramblefield festival keepsakes',`${s.keeps.length}/${FESTS.length}${s.keeps.length?': '+FESTS.filter(f=>s.keeps.includes(f.id)).map(f=>esc(f.keep)).join(' · '):' · one festival each season, days 2 and 3'}`)}</div>`}
 const keepsakes=()=>{const s=C();return [...s.flowers.map(k=>'sp-bf-flower-'+k),...s.keeps.map(k=>'sp-bf-fest-'+k),...(s.quilt>=QUILT_DAYS?['sp-bf-quilt']:[])]};
 // ---------------------------------------------------------------- moving about
 function enterRoom(sc){if(!ROOMS.includes(sc))return;if(!roomOpen(sc))return api.notify(shutMsg(sc));api.closeModal();api.go(sc)}
 function leaveRoom(sc){backAt=ROOM[sc]?.door||null;fromRoom=true;api.go(CITY);backAt=null;fromRoom=false}
 const ROOM_HELLO={[STORE]:'🏪 Abernathy’s Feed & Seed: creaky floorboards, a potbelly stove, a hundred little drawers of seeds and big glass jars of penny candy. Smells of coffee and pickles.',
  [BAKERY]:'🥧 The Sweet Clover Bakery: warm as a hug, flour in the air, a brick oven roaring and a chalkboard of today’s bread. Smells exactly like you hoped.',
  [GRANGE]:'🎻 The Grange Hall: long wooden tables, bunting on the rafters, a little stage, an old piano and a big quilt on its frame. Everybody eats supper here at seven.',
  [BARN]:'🐄 The red barn: hay dust in the sunbeams, two big cows chewing, kittens somewhere in the straw, and a ladder up to the hayloft.'};
 const CW=1640,CH=1080,RW=960,RH=900;
 const OAK={x:520,y:660},POST={x:330,y:640},BOOTH={x:690,y:630},GAZEBO={x:830,y:770},POND={x:170,y:770},TRACTOR={x:1300,y:900},
  HIVES=[[1236,646],[1284,646],[1332,646]],TREES=[[1440,636],[1560,652],[1484,748],[1586,764]],HAY=[[436,822],[484,836]],LANTERNS=[[420,572],[820,572],[1230,572]];
 const ROOM_PROMPT={[STORE]:'THE COUNTER · THE SEED DRAWERS · THE POST CUBBIES · THE STOVE · THE CHECKERS TABLE · ↓ OUT',[BAKERY]:'THE COUNTER · THE OVEN · THE COOLING RACK · THE MENU · THE COOKIE JAR · ↓ OUT',
  [GRANGE]:'THE STAGE · THE QUILT · THE SUPPER TABLE · THE NOTICE BOARD · THE MEMBERSHIP ROLL · THE PIANO · ↓ OUT',[BARN]:'CLOVER AND BUTTERCUP · THE BUTTER CHURN · THE KITTENS · THE LADDER TO THE LOFT · ↓ OUT'};
 const S=sc=>sc===CITY?{name:'Bramblefield',title:'✦ BRAMBLEFIELD ✦',prompt:'THE FEED & SEED · THE BAKERY · THE GRANGE · THE RED BARN · THE GREEN · THE MEADOW · THE SKYLARK HOME',W:CW,H:CH,spawn:backAt||{x:300,y:1000}}
  :sc===FIELD?{name:'The Wheat Field',title:'✦ THE WHEAT FIELD ✦',prompt:'TOBY · ROSIE THE TRACTOR · THE WHEAT · ↓ BACK TO THE GATE',W:RW,H:RH,spawn:{x:480,y:800}}
  :sc===LOFT?{name:'The Hayloft',title:'✦ THE HAYLOFT ✦',prompt:'THE LOFT DOOR · THE OWL · THE SWALLOWS · THE HAY · ↓ THE LADDER',W:RW,H:RH,spawn:{x:480,y:800}}
  :{name:ROOM[sc].name,title:`✦ ${ROOM[sc].name.toUpperCase()} ✦`,prompt:ROOM_PROMPT[sc],W:RW,H:RH,spawn:{x:480,y:806}};
 const inbox=(x,y,a,b,c,d)=>x>a&&x<c&&y>b&&y<d;
 const inField=(x,y)=>x>950&&y>812;
 function walkable(sc,x,y){
  if(sc===CITY){if(x<50||x>1600||y<450||y>1052)return false;if(inField(x,y))return false;if(x>950&&y>800&&y<=812&&!(x>1060&&x<1120))return false;// the field fence, with its gate
   if(Math.hypot(x-POND.x,(y-POND.y)*2.4)<110)return false;if(Math.hypot(x-OAK.x,(y-OAK.y)*2)<26)return false;if(Math.hypot(x-GAZEBO.x,(y-GAZEBO.y)*2.2)<84)return false;
   if(inbox(x,y,990,618,1190,734))return false;for(const [hx,hy] of HIVES)if(inbox(x,y,hx-18,hy-14,hx+18,hy+6))return false;for(const [tx,ty] of TREES)if(Math.hypot(x-tx,(y-ty)*2)<18)return false;
   for(const [hx,hy] of HAY)if(Math.hypot(x-hx,(y-hy)*2)<26)return false;if(inbox(x,y,TRACTOR.x-50,TRACTOR.y-28,TRACTOR.x+56,TRACTOR.y+12))return false;
   if(inbox(x,y,POST.x-12,POST.y-12,POST.x+12,POST.y+4))return false;for(const [lx,ly] of LANTERNS)if(grew('lanterns')&&inbox(x,y,lx-8,ly-8,lx+16,ly+4))return false;
   if(fest()&&inbox(x,y,BOOTH.x-62,BOOTH.y-30,BOOTH.x+62,BOOTH.y+4))return false;
   if(fair()&&(inbox(x,y,556,648,644,672)||inbox(x,y,1250,676,1330,700)))return false;return true}
  if(sc===FIELD){if(x<120||x>840||y<330||y>860)return false;if(inbox(x,y,620,540,830,622))return false;return (x>=400&&x<=560)||(y>=560&&y<=650)}
  if(sc===LOFT){if(x<100||x>860||y<400||y>852)return false;if(inbox(x,y,560,500,866,700))return false;return true}
  if(x<96||x>864||y<372||y>852)return false;if((FURN[sc]||[]).some(b=>inbox(x,y,b[0],b[1],b[2],b[3])))return false;
  if(sc===STORE||sc===BAKERY){if(inbox(x,y,296,420,664,548))return false;
   if(sc===STORE&&(inbox(x,y,96,420,240,560)||inbox(x,y,770,372,866,620)||inbox(x,y,690,672,770,712)))return false;
   if(sc===BAKERY&&(inbox(x,y,760,400,866,548)||inbox(x,y,96,420,236,540)))return false;for(const tx of [230,730])if(sc===BAKERY&&inbox(x,y,tx-52,672,tx+52,712))return false;return true}
  if(sc===GRANGE){if(inbox(x,y,300,372,660,460)||inbox(x,y,96,372,276,470)||inbox(x,y,196,640,404,700)||inbox(x,y,560,666,860,704))return false;return true}
  if(inbox(x,y,96,372,560,520)||inbox(x,y,700,372,790,520)||inbox(x,y,200,612,280,660)||inbox(x,y,640,660,780,712))return false;return true}
 const bounds=sc=>sc===CITY?{minx:50,maxx:1600,miny:450,maxy:1052}:sc===FIELD?{minx:120,maxx:840,miny:330,maxy:860}:sc===LOFT?{minx:100,maxx:860,miny:400,maxy:856}:{minx:90,maxx:870,miny:366,maxy:858};
 const FURN={[STORE]:[[110,700,190,752],[200,770,290,816]],[BAKERY]:[[180,760,380,806],[700,770,762,812]],[GRANGE]:[[100,770,320,814],[800,770,856,818]],[BARN]:[[100,770,230,816],[740,770,850,814]]};
 const CRIT={hare:[330,600],mouse:[590,420],pheasant:[180,590],fox:[790,600],ladybird:[372,720],hedgehog:[592,770],deer:[800,470],skylark:[480,360],quail:[240,612],swallowtail:[372,470]};
 const standAt=(sc,id,p)=>{if(sc===CITY){if(p.act==='fiddle')return {ax:p.x,ay:p.y+62};if(p.act==='fish')return {ax:p.x+50,ay:p.y+12};if(p.act==='nap'||p.act==='swing'||p.act==='picnic')return {ax:p.x,ay:p.y+40};
   return {ax:p.x+(p.x<800?52:-52),ay:Math.min(inField(p.x,p.y+16)?800:1040,p.y+16)}}
  if(sc===FIELD)return {ax:540,ay:p.y+40};
  if(p.act==='supper')return {ax:p.x,ay:p.y<690?620:760};
  if(sc===GRANGE&&p.y<470)return {ax:480,ay:490};
  if((sc===STORE||sc===BAKERY)&&p.y<470)return {ax:480,ay:584};
  return {ax:p.x+(p.x<480?60:-60),ay:Math.min(840,p.y+46)}};
 const personAt=(sc,x,y)=>{for(const id of PERSON_IDS){const p=spot(id);if(p&&p.sc===sc&&Math.abs(x-p.x)<30&&y>p.y-(p.act==='nap'?60:100)&&y<p.y+10)return {kind:'person',id,...standAt(sc,id,p)}}return null};
 function hit(sc,x,y){
  if(sc===CITY){const who=personAt(sc,x,y);if(who)return who;
   if(inbox(x,y,320,880,640,1050))return {kind:'plane',ax:284,ay:960};
   if(fest()&&inbox(x,y,BOOTH.x-72,BOOTH.y-150,BOOTH.x+72,BOOTH.y+8))return {kind:'booth',ax:BOOTH.x,ay:BOOTH.y+40};
   if(fair()&&there('marigold','pie')&&inbox(x,y,550,600,650,676))return {kind:'pieStall',ax:600,ay:706};
   if(fair()&&there('silas','stall')&&inbox(x,y,1244,640,1336,704))return {kind:'honeyStall',ax:1240,ay:730};
   if(inbox(x,y,60,120,410,445))return {kind:'store',ax:240,ay:470};
   if(inbox(x,y,470,130,822,445))return {kind:'bakery',ax:645,ay:470};
   if(inbox(x,y,860,60,1214,445))return {kind:'grange',ax:1040,ay:470};
   if(inbox(x,y,1300,-80,1610,445))return {kind:'barn',ax:1450,ay:470};
   if(Math.hypot(x-GAZEBO.x,(y-GAZEBO.y)*1.6)<104)return {kind:'gazebo',ax:GAZEBO.x,ay:GAZEBO.y+64};
   if(grew('swing')&&inbox(x,y,540,620,600,724))return {kind:'swing',ax:570,ay:748};
   if(inbox(x,y,OAK.x-110,OAK.y-210,OAK.x+110,OAK.y+20))return {kind:'oak',ax:OAK.x,ay:OAK.y+44};
   if(inbox(x,y,POST.x-30,POST.y-110,POST.x+50,POST.y+6))return {kind:'signpost',ax:POST.x+30,ay:POST.y+30};
   if(Math.hypot(x-POND.x,(y-POND.y)*2.4)<130)return {kind:'pond',ax:300,ay:784};
   for(const [hx,hy] of HAY)if(inbox(x,y,hx-30,hy-40,hx+30,hy+6))return {kind:'hay',ax:hx,ay:hy+30};
   if(inbox(x,y,980,560,1200,740))return {kind:'pen',ax:1090,ay:760};
   if(inbox(x,y,1210,600,1360,672))return {kind:'hives',ax:1284,ay:704};
   if(inbox(x,y,1380,540,1610,790))return {kind:'apple',ax:1520,ay:800};
   if(inbox(x,y,TRACTOR.x-100,TRACTOR.y-130,TRACTOR.x+100,TRACTOR.y+6))return {kind:'tractor',ax:1100,ay:800};
   if(inbox(x,y,1046,760,1134,840))return {kind:'gate',ax:1090,ay:800};
   if(inField(x,y))return {kind:'gate',ax:Math.max(980,Math.min(1590,x)),ay:798};
   if(inbox(x,y,660,880,950,1052))return {kind:'meadow',ax:Math.max(680,Math.min(940,x)),ay:Math.max(890,Math.min(1040,y))};
   return null}
  if(sc===FIELD){if(inbox(x,y,380,830,580,900))return {kind:'back',ax:480,ay:850};const who=personAt(sc,x,y);if(who)return who;const c=CRIT[critterToday];
   if(c&&!found&&inbox(x,y,c[0]-60,c[1]-60,c[0]+60,c[1]+30))return {kind:'critter',ax:Math.max(410,Math.min(550,c[0])),ay:Math.max(340,Math.min(850,c[1]))};
   if(inbox(x,y,620,450,830,630))return {kind:'rosie',ax:590,ay:640};if(y>200)return {kind:'wheat',ax:Math.max(410,Math.min(550,x)),ay:Math.max(340,Math.min(850,y))};return null}
  if(sc===LOFT){if(Math.abs(x-480)<80&&y>820)return {kind:'down',ax:480,ay:840};
   if(inbox(x,y,330,60,630,420))return {kind:'loftDoor',ax:480,ay:450};if(inbox(x,y,100,40,300,220))return {kind:'owl',ax:220,ay:460};if(inbox(x,y,680,40,880,200))return {kind:'swallows',ax:520,ay:460};
   if(inbox(x,y,556,460,880,720))return {kind:'jump',ax:520,ay:620};return null}
  if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};const who=personAt(sc,x,y);if(who)return who;const fu=(FURN[sc]||[]).findIndex(b=>inbox(x,y,b[0]-10,b[1]-50,b[2]+10,b[3]+6));
  if(fu>=0){const b=FURN[sc][fu];return {kind:{[STORE]:['barrel','rocker'],[BAKERY]:['bench','cookies'],[GRANGE]:['pew','coats'],[BARN]:['bale','cans']}[sc][fu],ax:Math.round((b[0]+b[2])/2),ay:Math.min(850,b[3]+24)}}
  if(sc===STORE){if(inbox(x,y,290,330,670,550))return {kind:'storeCounter',ax:480,ay:584};if(inbox(x,y,84,90,290,340))return {kind:'seeds',ax:190,ay:600};if(inbox(x,y,680,70,890,330))return {kind:'cubbies',ax:720,ay:650};
   if(inbox(x,y,90,410,246,566))return {kind:'stove',ax:270,ay:600};if(inbox(x,y,766,340,880,624))return {kind:'shelves',ax:740,ay:650};if(inbox(x,y,600,640,860,724))return {kind:'checkers',ax:730,ay:760};return null}
  if(sc===BAKERY){if(inbox(x,y,290,330,670,550))return {kind:'bakeCounter',ax:480,ay:584};if(inbox(x,y,754,380,880,550))return {kind:'oven',ax:720,ay:590};if(inbox(x,y,90,410,240,545))return {kind:'rack',ax:270,ay:580};
   if(inbox(x,y,84,60,300,330))return {kind:'menu',ax:200,ay:600};if(inbox(x,y,680,60,890,300))return {kind:'bakeWin',ax:720,ay:590};if(inbox(x,y,170,620,790,720))return {kind:'stool',ax:x<480?230:730,ay:750};return null}
  if(sc===GRANGE){if(inbox(x,y,290,120,670,462))return {kind:'stage',ax:480,ay:490};if(inbox(x,y,90,300,280,474))return {kind:'piano',ax:190,ay:510};if(inbox(x,y,180,600,420,710))return {kind:'quilt',ax:300,ay:760};
   if(inbox(x,y,550,630,870,712))return {kind:'potluck',ax:700,ay:760};if(inbox(x,y,84,60,290,300))return {kind:'board',ax:190,ay:510};if(inbox(x,y,680,60,890,300))return {kind:'roll',ax:760,ay:540};return null}
  if(inbox(x,y,90,200,566,524))return {kind:'cows',ax:300,ay:580};if(inbox(x,y,690,150,800,524))return {kind:'ladder',ax:745,ay:560};if(inbox(x,y,190,580,290,664))return {kind:'churn',ax:240,ay:700};
  if(inbox(x,y,630,630,790,716))return {kind:'kittens',ax:710,ay:750};if(inbox(x,y,800,60,890,340))return {kind:'tack',ax:830,ay:560};if(inbox(x,y,580,60,690,220))return {kind:'barnWin',ax:630,ay:560};return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(sc){const s=C(),k=T();if(sc!==FIELD)riding=false;
  if(sc===FIELD){if(!riding){riding=true;critterToday=critterPick();found=false;rideFrom='gate'}return}
  if(sc===LOFT)return;
  if(ROOMS.includes(sc)){if(!seen.has(sc)){seen.add(sc);api.notify(ROOM_HELLO[sc])}return}
  if(fromRoom)return;if(s.visitDay!==day()){s.visitDay=day();s.visits++}
  const g=grownTo(),news=g>s.grown?GROW[g-1][2]:'';if(g>s.grown)s.grown=g;
  if(!k.stamps.includes(ID)){k.stamps.push(ID);api.save();
   return api.notify('🌾 Welcome to Bramblefield! A fourth passport stamp for your Travel Album. Main Street is just up the meadow, the red barn is at the end, and Skye will wait by the Skylark among the wildflowers.')}
  api.save();return api.notify(news?`✨ Something’s new in Bramblefield: ${news}`:todayLine())}
 function act(sc,s){if(s.kind==='exit')return leaveRoom(sc);if(s.kind==='person')return talk(s.id);
  ({plane:flyHome,store:()=>enterRoom(STORE),bakery:()=>enterRoom(BAKERY),grange:()=>enterRoom(GRANGE),barn:()=>enterRoom(BARN),booth,pieStall,honeyStall,gazebo,swing,oak,signpost,pond,hay,pen,hives,apple,tractor,gate,meadow:press,
   back:rideBack,critter:()=>spotCritter(false),rosie,wheat,down,loftDoor:lookOut,owl,swallows,jump,
   barrel,rocker,bench,cookies,pew,coats,bale,cans,storeCounter,seeds:seedDrawers,cubbies,stove,shelves,checkers,bakeCounter,oven,rack,menu,bakeWin,stool,stage,piano,quilt,potluck:potluckTable,board,roll:rollBook,
   cows,ladder,churn,kittens,tack,barnWin})[s.kind]?.()}
 const navSig=sc=>sc===CITY?`${fest()?.id||''}|${fair()?1:0}|${grownTo()}`:'';
 function handle(action,id){return ({'sp-bf-milk':milkTalk,'sp-bf-ride':rideTalk,'sp-bf-pie':()=>{pickFruit='';pie()},'sp-bf-fruit':()=>fruit(id),'sp-bf-crust':()=>crust(id),'sp-bf-bread':eatBread,
  'sp-bf-hives':hivesTalk,'sp-bf-lambs':lambsTalk,'sp-bf-checkers':checkersTalk,'sp-bf-reel':reel,'sp-bf-seed':buySeed,'sp-bf-candy':candy,'sp-bf-churn':churn,'sp-bf-dance':dance,
  'sp-bf-supper':supper,'sp-bf-sign':signRoll,'sp-bf-board':board,'sp-bf-roll':rollBook,'sp-bf-fest-do':festDo,'sp-bf-booth':booth,'sp-bf-store':storeCounter,'sp-bf-bakery':bakeCounter,
  'sp-bf-ok':()=>api.closeModal(),'sp-bf-room':()=>enterRoom({store:STORE,bakery:BAKERY,grange:GRANGE,barn:BARN}[id])})[action]?.()}
 // ---------------------------------------------------------------- art
 const HP0=()=>root.HearthPixel;
 const look=id=>{const p=PEOPLE[id];return {name:p.first,skin:p.skin,hair:p.hair,outfit:p.outfit,kind:p.kind,style:p.style}};
 const PL=['#5a3c26','#7a5236','#946840','#ae8458','#c8a070'];// weathered planks
 const DIRT=['#7a5a3a','#94704a','#ac875c','#c09e70','#d0b488'];
 const dark=()=>{const m=minute();return m>=1170||m<330},dusk=()=>{const m=minute();return !dark()&&(m>=1050||m<420)};
 const grass=()=>snowy()?['#c8d6e0','#dce6ee','#eef4f8','#ffffff']:season()===2?['#7a8a3a','#94a04a','#aeb05a','#c8b868']:season()===1?['#6a9a3a','#82b04a','#9cc45a','#b8d470']:['#4a9a44','#5eb050','#78c460','#98d478'];
 const wheatCol=()=>snowy()?['#d8e2ea','#e8eff4','#f6f9fb','#c8d4de']:season()===2?['#a08a50','#b89c5a','#ccb070','#8a7444']:season()===1?['#c8922a','#e0ac3a','#f0c85a','#f8e088']:['#4a9a3a','#5cae46','#76c25a','#94d070'];
 function skyBands(){const m=minute();if(raining())return ['#5a6270','#6a7280','#7a828e','#8a929c','#9aa2aa'];if(foggy())return ['#c4c8c8','#ccd0d0','#d6d8d6','#dee0dc','#e6e6e2'];
  if(snowing())return ['#a8b4c0','#b4bec8','#c0c8d0','#ccd2d8','#d8dce0'];
  if(m>=420&&m<1050)return ['#4a9ee0','#62aee6','#80c0ec','#a4d4f0','#cce6f2'];if(dusk())return fest()?.id==='harvest'?['#2a2850','#5a3a6a','#c0504a','#f08040','#f8b860']:['#3a3f78','#7a4f8a','#d0607a','#f08a6a','#f8c080'];return ['#0c1630','#121e3c','#182646','#1e2e52','#26365c']}
 function cityGround(g,P,tick){const R=RR,m=minute(),dk=dark(),ds=dusk(),gr=grass(),wc=wheatCol();
  const b=skyBands();R(g,b[4],-300,300,CW+600,150);for(let i=0;i<5;i++){R(g,b[i],-300,-300+i*120,CW+600,120);if(i<4)for(let x=-300;x<CW+300;x+=12)R(g,b[i+1],x+((x/12|0)%2?6:0),-300+i*120+114,6,6)}
  const harvestMoon=fest()?.id==='harvest'&&(dk||ds);
  if(dk||harvestMoon){if(dk)for(let i=0;i<110;i++){const x=((i*263)%(CW+500))-250,y=-260+((i*97)%420);if(Math.sin(tick*1.3+i*2.1)>-.3)R(g,i%7?'#f0ecd8':'#bcd8f0',x,y,3,3)}
   const big=harvestMoon?12:6,mc=harvestMoon?'#f0a050':'#f3ecd2',mx=harvestMoon?1180:420,my=harvestMoon?-110:-150;
   for(let y=-big;y<big;y++){const w=Math.round(Math.sqrt(big*big-(y+.5)**2));R(g,mc,mx-w*3,my+y*3,w*6,3)}R(g,harvestMoon?'#d88a40':'#d8d0b4',mx-12,my-6,6,6);R(g,harvestMoon?'#d88a40':'#d8d0b4',mx+6,my+6,9,6)}
  else if(!raining()&&!foggy()&&!snowing()){const sx=ds?(m>=1050?1260:200):760,sy=ds?150:-170;for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(144-(r-6)**2)*3.4);R(g,ds?'#ffcf7a':'#fff4c8',sx-w,sy+r*6-36,w*2,6)}}
  if(!dk&&!raining()&&!snowing())for(const [cx,cy,s] of [[180,-130,1],[900,-210,1.3],[1450,-100,.9]]){const x=Math.round((cx+tick*4*s)%(CW+400))-200;for(const [dx,dy,w] of [[0,12,96],[18,0,54],[48,6,42]])R(g,ds?'#f8d8c0':'#ffffff',x+dx*s,cy+dy,w*s,18)}
  if(afterRain()&&!dk){g.globalAlpha=.45;['#e8574a','#f0a03a','#f0d24a','#6abf5a','#4a8fd0','#7b5fb0'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=9;g.beginPath();g.arc(820,420,640-i*9,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.globalAlpha=1}
  // the patchwork hills behind the town: fields in strips, hedges between them, and a little farm on the skyline
  const far=dk?['#1e3428','#26402e','#2e4a34','#1a2c22']:foggy()?['#a8b4a8','#b0bcae','#b8c2b4','#9aa89c']:snowy()?['#d8e2ea','#e4ecf2','#eef3f6','#b8c4cc']:season()===2?['#8a8a44','#a89a50','#7a6a3a','#5a6a34']:season()===1?['#6a9a44','#d4a840','#8aae4e','#4a7a3a']:['#4e9a48','#6cb058','#88b24c','#3e7a3a'];
  const hy=x=>440-Math.round((132+42*Math.sin(x/230)+20*Math.sin(x/90+2))/6)*6;
  for(let x=-300;x<CW+300;x+=12){const h=hy(x),band=Math.floor((x+300)/132);R(g,far[band%3],x,h,12,440-h);R(g,far[3],x,h,12,3);if(((x+300)%132)<12)R(g,far[3],x,h,6,440-h)}
  for(let y=310;y<440;y+=30)for(let x=-300;x<CW+300;x+=12)if(hy(x)<y)R(g,far[3],x,y,12,2);// hedgerows running across the fields
  for(const tx of [420,560,1290,1630]){const ty=hy(tx);R(g,far[3],tx,ty-30,6,30);for(const [dx,dy,w] of [[-12,-54,30],[-18,-42,42],[-12,-30,30]])R(g,far[3],tx+dx,ty+dy,w,12)}// lone trees on the hills
  {const wx=1268,wy=hy(1268)-20;R(g,P.out,wx-3,wy-120,42,6);for(const lx of [0,33])R(g,P.out,wx+lx,wy-114,3,114);R(g,P.out,wx+3,wy-60,30,3);R(g,P.out,wx+3,wy-90,30,3);
   R(g,P.out,wx-9,wy-186,54,66);R(g,dk?'#3a4a5a':'#b8c4cc',wx-6,wy-183,48,60);R(g,dk?'#4a5a6a':'#d8e0e4',wx-6,wy-183,48,9);R(g,P.out,wx-12,wy-192,60,9);R(g,dk?'#2a3440':'#8a96a0',wx+12,wy-207,12,15);
   R(g,dk?'#c8a050':'#c0402a',wx-3,wy-162,42,12);R(g,'#f4f1ea',wx,wy-159,36,6)}// the water tower, with a red band
  // Main Street: a plank sidewalk under the shop fronts, then the dirt road
  R(g,PL[0],-300,440,CW+600,60);R(g,'rgba(30,18,10,.28)',-300,440,CW+600,9);
  for(let y=446,r=0;y<494;y+=12,r++){R(g,r%2?PL[2]:PL[3],-300,y,CW+600,9);R(g,PL[4],-300,y,CW+600,2);for(let x=-300+((r*157)%270);x<CW+300;x+=270){R(g,PL[0],x,y,3,9);R(g,PL[1],x+12,y+3,3,3)}}
  R(g,PL[1],-300,494,CW+600,6);R(g,P.out,-300,500,CW+600,3);
  const road=snowy()?['#b8b4b4','#c8c4c2','#d8d6d4','#e6e4e2']:raining()||afterRain()?['#6a4e34','#7e6040','#94744e','#a0805a']:[DIRT[1],DIRT[2],DIRT[3],DIRT[4]];
  R(g,road[1],-300,503,CW+600,87);for(let x=-300;x<CW+300;x+=30)R(g,road[(x/30|0)%3===0?0:2],x+((x*7)%18),506+((x*13)%78),9,3);
  for(const ry of [522,566]){R(g,road[0],-300,ry,CW+600,6);R(g,road[3],-300,ry+6,CW+600,3)}// wheel ruts
  if(raining()||afterRain())for(const [px,pw] of [[200,90],[760,120],[1320,72]]){R(g,'#5a6a7a',px,528,pw,12);R(g,'#8a9aaa',px+6,528,pw-30,3)}// puddles in the ruts
  R(g,gr[0],-300,587,CW+600,9);
  // the village green
  R(g,gr[1],-300,596,CW+600,CH+300);for(let i=0;i<420;i++){const x=((i*173)%(CW+500))-250,y=600+((i*89)%560);R(g,i%3?gr[2]:gr[0],Math.round(x/3)*3,Math.round(y/3)*3,i%4?6:9,3);if(i%5===0)R(g,gr[3],Math.round(x/3)*3+3,Math.round(y/3)*3-3,3,3)}
  // a worn footpath up from the meadow to Main Street
  for(let y=596;y<1060;y+=6){const x=300+Math.round(Math.sin(y/90)*30);R(g,snowy()?'#cdd6de':DIRT[3],x-21,y,42,6);R(g,snowy()?'#dfe6ec':DIRT[4],x-15,y,30,3)}
  // the pond, with reeds and lily pads (frozen in winter)
  {const W=snowy()?['#a8c4d8','#c4dcea','#e0eef6']:dk?['#1a3048','#24405a','#3a5a78']:['#3a7aa8','#4a92c0','#8ac4e0'];
   for(let y=-14;y<15;y++){const w=Math.round(Math.sqrt(1-(y/15)**2)*36);R(g,P.out,POND.x-w*3-3,POND.y+y*3,w*6+6,3);R(g,y<-8?W[0]:W[1],POND.x-w*3,POND.y+y*3,w*6,3)}
   for(let k=0;k<6;k++)R(g,W[2],POND.x-80+k*28+Math.round(Math.sin(tick+k)*3),POND.y-12+((k*11)%30),15,3);
   if(!snowy()){for(const [lx,ly] of [[110,780],[214,792],[150,746]]){R(g,P.out,lx-1,ly-1,20,11);R(g,'#4a9a44',lx,ly,18,9);R(g,'#2e7a32',lx+9,ly,3,3)}if(season()<2)R(g,'#f4a7c0',115,778,6,6);
    for(const [rx,dir] of [[56,-1],[68,0],[284,1],[272,0],[262,1]])for(let k=0;k<10;k++)R(g,k%3?'#4a8a3a':'#6a9a4a',rx+Math.round(dir*k*.6),POND.y-6-k*6,3,6);for(const rx of [58,286])R(g,'#7a4a2a',rx,POND.y-60,6,15)}// bulrushes
   else for(let k=0;k<4;k++)R(g,'#f4fbff',POND.x-60+k*36,POND.y-4+((k*5)%9),24,3)}// skate marks on the ice
  // the wildflower meadow where the Skylark lands
  if(!snowy())for(let i=0;i<170;i++){const x=660+((i*131+i*i*17)%290),y=876+((i*53+i*i*7)%176);const c=['#d8402a','#3a6ad0','#f4f1ea','#f0d24a','#e88aa8','#8a5ac0','#f0a0c0'][i%7];R(g,'#4a8a3a',x+1,y+3,3,6);R(g,season()===2&&i%3?'#c8a050':c,x,y,6,6);if(i%4===0)R(g,'#f0d24a',x+1,y+1,3,3)}
  // the fields beyond the fence: rows of wheat right to the bottom edge
  R(g,wc[3],950,812,CW-950+300,CH-812+300);
  for(let y=816,r=0;y<CH+60;y+=18,r++){const sway=Math.round(Math.sin(tick*1.2+r*.7)*1);
   if(snowy()){R(g,wc[1],950,y,CW,12);for(let x=950+(r%2?9:0);x<CW+300;x+=36)R(g,wc[0],x,y+9,9,3);continue}
   if(season()===2){R(g,wc[1],950,y,CW,12);for(let x=950+(r%2?12:0);x<CW+300;x+=24)R(g,wc[3],x,y+6,3,6);continue}// stubble
   R(g,wc[1],950,y,CW,9);for(let x=950+((r*7)%18);x<CW+300;x+=12){R(g,wc[2],x+sway*3,y-3,6,6);R(g,wc[3],x,y+6,3,6)}if(season()===1)for(let x=950+((r*11)%30);x<CW+300;x+=30)R(g,wc[3+0],x+sway*3,y-6,3,3)}
  if(season()===2)for(const [bx,by] of [[1240,920],[1420,1000],[1100,1030],[1540,880]]){R(g,P.out,bx-33,by-36,66,42);R(g,'#c8a060',bx-30,by-33,60,36);for(let k=0;k<4;k++)R(g,'#a8803a',bx-24+k*15,by-30,3,30);R(g,'#e0c080',bx-30,by-33,60,6)}// round bales in the stubble
  if(snowy())for(let i=0;i<60;i++){const x=((i*211)%(CW+200))-100,y=600+((i*137)%460);R(g,'#ffffff',Math.round(x/3)*3,Math.round(y/3)*3,9,3)}
  return true}
 // ---------------------------------------------------------------- the shop fronts along Main Street
 function clap(a,x,y,w,h,c0,c1,c2){a(c0,x,y,w,h);for(let r=0;r<h;r+=4){a(c1,x,y+r,w,1);a(c2,x,y+r+1,w,1)}}// clapboard siding
 function boards(a,x,y,w,h,c0,c1,c2){a(c0,x,y,w,h);for(let k=0;k<w;k+=5){a(c1,x+k,y,1,h);a(c2,x+k+1,y,1,h)}}// board and batten
 function winBox(a,P,x,y,w,h,lit,shutter){a(P.out,x,y,w,h);a(lit?'#f6d890':'#8ed0e0',x+1,y+1,w-2,h-2);if(!lit){a('#c4ecf0',x+1,y+1,w-2,2);a('rgba(255,255,255,.45)',x+2,y+3,1,h-5)}a(P.out,x+(w>>1),y+1,1,h-2);a(P.out,x+1,y+(h>>1),w-2,1);
  if(shutter){a(P.out,x-4,y,4,h);a(shutter,x-3,y+1,2,h-2);a(P.out,x+w,y,4,h);a(shutter,x+w+1,y+1,2,h-2)}a(P.out,x-1,y+h,w+2,2);a('#f4f1ea',x,y+h,w,1)}
 function doorBox(a,P,x,y,open,col,w=14){a(P.out,x,y,w,24);a(open?'#f6d890':col,x+1,y+1,w-2,23);if(!open){a('rgba(255,255,255,.18)',x+2,y+2,4,20);a(P.gold,x+w-4,y+13,2,2)}else a(col,x+1,y+1,3,23)}
 function snowCap(a,x,y,w){if(!snowy())return;a('#ffffff',x,y-2,w,3);for(let k=2;k<w;k+=7)a('#ffffff',x+k,y+1,2,1+(k%3))}
 function wreath(a,P,x,y){if(season()!==3)return;a(P.out,x,y,9,9);a('#2e7a42',x+1,y+1,7,7);a(P.out,x+3,y+3,3,3);a('#d8453f',x+3,y+6,3,2);a('#d8453f',x+1,y+2,1,1);a('#d8453f',x+7,y+4,1,1)}
 function storeFront(g,P,tick){const a=A(g,80,140),n=night(),open=roomOpen(STORE);
  // a tall false front with the name painted across it, and a deep porch underneath
  a(P.out,4,0,102,30);boards(a,5,1,100,29,'#a8603a','#8a4a2c','#c07a4e');a(P.out,2,-2,106,3);a('#f4f1ea',3,-1,104,1);for(let k=0;k<9;k++){a(P.out,6+k*11,-5,6,3);a('#c07a4e',7+k*11,-4,4,2)}// a stepped top
  a('#f6e8cc',12,6,86,18);a(P.out,12,6,86,1);a(P.out,12,23,86,1);snowCap(a,2,-2,106);
  a(P.out,0,30,110,70);boards(a,1,31,108,69,'#b86e44','#9a5434','#d08a5a');
  winBox(a,P,8,40,26,22,n&&open,null);winBox(a,P,76,40,26,22,n&&open,null);
  for(const [x,c] of [[11,'#e8574a'],[17,'#f0d24a'],[23,'#5aa86a'],[29,'#4a8fd0']]){a(c,x,55,4,6);a('#f4f1ea',x,55,4,1)}// seed packets in the window
  a(P.out,80,52,18,9);a('#8a6040',81,53,16,7);for(let k=0;k<4;k++)a(['#e8574a','#f0a03a','#f0d24a','#5aa86a'][k],82+k*4,52,3,3);// a crate of apples in the window
  doorBox(a,P,46,74,open,'#2e6a4a',16);a(P.out,44,72,20,2);
  // the porch roof on posts, and the steps
  a(P.out,-2,64,114,4);a('#8a4a2c',-1,65,112,2);for(const px of [0,36,70,106]){a(P.out,px,68,4,32);a('#f4f1ea',px+1,68,2,32)}
  for(let k=0;k<26;k++)if(k<10||k>16){a(P.out,1+k*4,86,1,10);a('#f4f1ea',1+k*4,86,1,1)}a(P.out,0,85,42,2);a(P.out,68,85,42,2);a('#f4f1ea',0,85,42,1);a('#f4f1ea',68,85,42,1);// the porch rail
  for(const [rx,occ] of [[12,there('silas','checkers')&&false],[86,false]]){a(P.out,rx,88,12,2);a('#8a5a3a',rx+1,88,10,1);a(P.out,rx+1,82,2,8);a(P.out,rx+9,82,2,8);a(P.out,rx,96,13,2)}// two rocking chairs
  a(P.out,92,70,10,6);a('#3b3b44',93,71,8,4);a('#e8574a',94,72,6,1);// the post box
  wreath(a,P,51,64);
  sign(g,['ABERNATHY’S','FEED & SEED'],245,155,{edge:P.out,bg:'#2e6a4a',fg:'#f6e8cc'})}
 function bakeryFront(g,P,tick){const a=A(g,470,152),n=night(),open=roomOpen(BAKERY);
  for(let r=0;r<12;r++){a(P.out,4+r*4,24-r*2,110-r*8,3);a(r%2?'#8a5a4a':'#a06a58',5+r*4,25-r*2,108-r*8,2)}snowCap(a,4,22,110);// a steep shingled roof
  a(P.out,86,0,12,18);a('#b8604a',87,1,10,17);a('#d8806a',87,1,10,2);a(P.out,85,0,14,2);// the chimney
  if(minute()>=300&&minute()<1080)for(let k=0;k<5;k++){const t=(tick*.25+k*.2)%1;a(`rgba(240,236,228,${(.8-t*.7).toFixed(2)})`,90+Math.round(Math.sin(t*6+k)*3),-4-Math.round(t*40),4+Math.round(t*4),3)}// baking smoke
  a(P.out,0,26,118,70);clap(a,1,27,116,69,'#f6e8cc','#e0ccaa','#fff6e0');
  winBox(a,P,52,4,14,14,n,null);
  // a bay window full of loaves and pies
  a(P.out,6,44,36,30);a(open||n?'#f6d890':'#8ed0e0',7,45,34,28);for(const wx of [18,30])a(P.out,6+wx-6,45,1,28);a(P.out,4,74,40,4);a('#f4f1ea',5,74,38,1);
  for(let k=0;k<3;k++){a(P.out,9+k*11,62,9,6);a('#c8883a',10+k*11,63,7,4);a('#e8b06a',10+k*11,63,7,1)}for(let k=0;k<2;k++){a(P.out,12+k*14,52,10,5);a('#d8a058',13+k*14,53,8,3);a(['#7b2d5a','#d8453f'][k],14+k*14,53,6,1)}
  winBox(a,P,82,44,24,22,n&&open,'#d8728a');
  // a striped awning over the door
  a(P.out,44,48,40,4);for(let k=0;k<10;k++){a(k%2?'#f4f1ea':'#d8728a',45+k*4,49,4,9);a(P.out,45+k*4,58,4,1)}
  doorBox(a,P,51,72,open,'#d8728a');
  a(P.out,92,78,14,14);a('#c8783a',93,79,12,12);a('#5aa86a',91,72,16,8);for(const fx of [92,97,102])a(season()===3?'#d8453f':'#f4a7c0',fx,73,3,3);// a window box
  wreath(a,P,53,62);
  // a sandwich board on the sidewalk: today's bread
  a(P.out,30,86,14,10);a('#3b3b44',31,87,12,8);a('#f4f1ea',33,89,8,1);a('#f4f1ea',33,92,6,1);a(P.out,30,96,2,1);a(P.out,42,96,2,1);
  sign(g,'THE SWEET CLOVER',645,234,{edge:P.out,bg:'#c0507a',fg:'#fbf2df'})}
 function grangeFront(g,P,tick){const a=A(g,866,62),n=night(),open=roomOpen(GRANGE),hall=open||n&&minute()<1380;
  // the white hall with its gable end to the street, a cupola, and the bell
  for(let r=0;r<36;r++){const w=116-r*3,x=(116-w)>>1;a(P.out,x-1,46-r,w+2,1);a(r%4?'#f4f1ea':'#dcd8d0',x,46-r,w,1)}for(let r=0;r<36;r+=2){const w=116-r*3,x=(116-w)>>1;a(P.out,x-2,46-r,3,2);a(P.out,x+w-1,46-r,3,2)}
  a(P.out,-4,46,124,3);a('#4a4a54',-3,47,122,1);snowCap(a,-4,46,124);
  for(let r=0;r<14;r++){const w=Math.max(4,40-r*3);a(P.out,58-(w>>1)-1,12-r+0,w+2,1);a('#7a7a86',58-(w>>1),12-r,w,1)}// the roof behind the gable
  a(P.out,50,-10,16,14);a('#f4f1ea',51,-9,14,13);a(P.out,53,-7,10,9);a('#3b3b44',54,-6,8,8);
  const sw=Math.round(Math.sin(tick*(fest()?3:.6))*(fest()||hoedown()?2:0));a(P.out,56+sw,-5,5,5);a('#c89a3a',57+sw,-4,3,3);// the bell swings on dance nights and fair days
  for(let r=0;r<6;r++){a(P.out,48+r,-11-r,20-r*2,1);a('#8a8a94',49+r,-11-r,18-r*2,1)}a(P.out,57,-22,2,6);a('#c89a3a',55,-23,6,1);a('#c89a3a',57,-25,2,3);// a little spire and a weathervane
  winBox(a,P,52,22,12,14,hall,null);a(P.out,48,18,20,2);
  a(P.out,0,48,116,78);clap(a,1,49,114,77,'#f4f1ea','#dcd8d0','#ffffff');
  for(const wx of [8,28,74,94])winBox(a,P,wx,60,14,24,hall,'#2e5a8a');
  a(P.out,44,84,28,4);a('#f4f1ea',45,85,26,2);for(let r=0;r<5;r++)a(P.out,46+r*2,84-r*2,24-r*4,1);// a pediment over the doors
  doorBox(a,P,45,100,open,'#2e5a8a');doorBox(a,P,57,100,open,'#2e5a8a');
  a(P.out,36,118,44,8);a('#b8b4ac',37,119,42,3);a('#d8d4cc',37,119,42,1);a('#b8b4ac',39,122,38,4);// stone steps
  for(const px of [40,74]){a(P.out,px,104,4,16);a('#d8d4cc',px+1,104,2,16)}
  if(fest()||hoedown())for(let k=0;k<14;k++){const x=2+k*8,y=50+Math.round(Math.sin(k)*1);a(['#e8574a','#f0d24a','#3a6ad0','#f4f1ea'][k%4],x,y,4,4)}// bunting across the front
  wreath(a,P,53,92);
  sign(g,['GRANGE HALL','No. 112'],1040,186,{edge:P.out,bg:'#2e5a8a',fg:'#f4f1ea'})}
 function barnFront(g,P,tick){const a=A(g,1330,-58),n=night(),open=roomOpen(BARN),fd=dark()||dusk(),quilt=grew('quilt');
  // the silo, round and tall, with a dome
  a(P.out,68,26,24,140);for(let x=0;x<22;x++){const c=x<4?'#8a8a94':x<14?'#b8b8c0':'#9a9aa4';a(c,69+x,30,1,136)}for(let y=40;y<166;y+=14)a('#6a6a74',69,y,22,1);
  for(let r=0;r<8;r++){const w=Math.round(Math.sqrt(64-r*r)*1.4)*2;a(P.out,80-(w>>1)-1,30-r*1.5|0,w+2,2);a('#9a9aa4',80-(w>>1),30-r*1.5|0,w,2)}a('#c8c8d0',72,26,6,2);snowCap(a,70,22,20);
  a(P.out,82,40,4,120);for(let k=0;k<12;k++)a(P.out,81,44+k*10,6,1);// the ladder up the silo
  // the barn: a gambrel roof, red boards with white trim
  const roofW=[70,70,68,66,64,60,56,50,44,36,28];for(let r=0;r<44;r++){const i=Math.min(10,Math.floor(r/4)),w=roofW[i]+((r%4)*-0.5|0),x=(70-w)>>1;a(P.out,x-1,88-r*2,w+2,2);a(r%3?'#5a5660':'#6a6670',x,88-r*2,w,2)}
  snowCap(a,0,88,70);
  a(P.out,-2,86,74,4);a('#f4f1ea',-1,87,72,2);
  a(P.out,0,88,70,78);boards(a,1,89,68,77,'#c0402a','#9c3020','#d85a40');
  // the hayloft door up top with the hay hood, and the hay showing
  a(P.out,24,54,22,24);a('#f4f1ea',25,55,20,22);a('#c0402a',27,57,16,18);a('#e8c060',28,66,14,9);for(let k=0;k<4;k++)a('#c8a040',29+k*3,66,1,9);a(P.out,25,66,20,1);
  a(P.out,30,44,10,8);a('#9c3020',31,45,8,6);a(P.out,34,50,2,6);// the hay hood and pulley
  if(quilt){a(P.out,22,24,26,26);a('#f4f1ea',23,25,24,24);const q=['#d8453f','#f0d24a','#3a6ad0','#5aa86a'];for(let y=0;y<4;y++)for(let x=0;x<4;x++)a(q[(x+y)%4],25+x*5,27+y*5,5,5);a('#f4f1ea',32,34,6,6);a('#d8453f',33,35,4,4)}// the barn quilt Silas and Rosa made
  // the big doors with their white Xs
  a(P.out,16,114,40,52);for(const [dx,w] of [[17,19],[36,19]]){a(open?'#5a3a26':'#c0402a',dx,115,w,51);if(!open){a('#f4f1ea',dx,115,w,2);a('#f4f1ea',dx,164,w,2);a('#f4f1ea',dx,115,2,51);a('#f4f1ea',dx+w-2,115,2,51);for(let k=0;k<w-4;k++){a('#f4f1ea',dx+2+k,117+Math.round(k*47/(w-4)),2,2);a('#f4f1ea',dx+w-4-k,117+Math.round(k*47/(w-4)),2,2)}}}
  if(open){a('#8a6040',17,150,38,16);a('#e8c060',18,154,10,10);a('#f6d890',40,124,10,8);a(P.out,30,140,10,12);a('#f4f1ea',31,141,8,6);a(P.out,32,147,2,4);a(P.out,37,147,2,4);a(P.out,32,141,3,2)}// inside: hay, a lamp, and a cow looking out
  a(P.out,14,110,44,4);a('#3b3b44',15,111,42,2);// the door track
  for(const wx of [4,58])winBox(a,P,wx,120,8,10,fd&&open,null);
  // the weathervane on top: a rooster
  const vs=Math.round(Math.sin(tick*.3)*1);a(P.out,34,-2,2,10);a(P.out,28+vs,-6,14,1);a(P.out,31+vs,-12,8,5);a('#3b3b44',32+vs,-11,6,3);a(P.out,38+vs,-14,3,3);a('#d8453f',39+vs,-15,1,1);a(P.out,30+vs,-15,2,4);
  wreath(a,P,31,104);
  sign(g,'THE RED BARN',1435,222,{edge:P.out,bg:'#9c3020',fg:'#f4f1ea'})}
 // ---------------------------------------------------------------- the green
 const shadow=(g,x,y,rx,ry,al=.18)=>{g.fillStyle=`rgba(40,60,30,${al})`;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()};
 function leafCols(){const s=season();return snowy()?['#2e3a2e','#ffffff','#e4ecf2','#c8d4dc']:s===2?['#7a3a1a','#c0502a','#e0802a','#f0b040']:s===1?['#2e6a2e','#3e8a3a','#56a448','#74bc5a']:['#2e6a2e','#4a9a44','#6cb85a','#f4c8d8']}
 function crown(a,P,cx,cy,r,L,tick,k){for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(Math.max(0,r*r-y*y))*(1+.12*Math.sin(y*1.7+k)));a(P.out,cx-w-1,cy+y,w*2+2,1)}
  for(let y=-r+1;y<r;y++){const w=Math.round(Math.sqrt(Math.max(0,r*r-y*y))*(1+.12*Math.sin(y*1.7+k)))-1;a(y<-r/3?L[2]:y<r/3?L[1]:L[0],cx-w,cy+y,w*2,1);if(y<-r/2)a(L[2],cx-w+2,cy+y,Math.max(1,w),1)}
  for(let i=0;i<r*2;i++){const t=i*2.4+k,rr=(i*7%r)*.8;a(L[i%2?2:0],cx+Math.round(Math.cos(t)*rr)-1,cy+Math.round(Math.sin(t)*rr*.8)-1,3,2)}}
 function oakArt(g,P,tick){const a=A(g,OAK.x,OAK.y),L=leafCols(),sway=Math.round(Math.sin(tick*.6)*1);shadow(g,OAK.x,OAK.y+4,96,18);
  for(let y=-46;y<0;y++){const w=y>-6?7:5;a(P.out,-w-1,y,w*2+2,1);a('#7a5236',-w,y,w*2,1);a('#5a3c26',w-3,y,3,1);if(y%7===0)a('#5a3c26',-w+2,y,2,1)}// a broad trunk with roots
  for(const [dx,dy,len,dir] of [[-4,-34,18,-1],[4,-38,20,1],[0,-44,10,0]])for(let i=0;i<len;i++){a(P.out,dx+Math.round(dir*i)-2,dy-Math.round(i*.6)-1,5,4);a('#7a5236',dx+Math.round(dir*i)-1,dy-Math.round(i*.6),3,2)}
  if(season()===3&&snowy()){for(const [dx,dy,len,dir] of [[-14,-46,14,-1],[14,-50,14,1],[-6,-56,10,-.4],[6,-58,10,.4]])for(let i=0;i<len;i++){a(P.out,dx+Math.round(dir*i)-1,dy-Math.round(i*.7)-1,3,3);a('#6a4a30',dx+Math.round(dir*i),dy-Math.round(i*.7),1,1);if(i%3===0)a('#ffffff',dx+Math.round(dir*i),dy-Math.round(i*.7)-1,2,1)}return}
  crown(a,P,-18+sway,-54,16,L,tick,1);crown(a,P,18+sway,-56,17,L,tick,2);crown(a,P,0+sway,-68,18,L,tick,3);
  if(season()===2)for(let k=0;k<8;k++){const t=(tick*.15+k*.13)%1;a(L[k%2?2:3],-40+((k*23)%80)+Math.round(Math.sin(t*8+k)*4),-40+Math.round(t*44),2,2)}}// leaves coming down
 function swingArt(g,P,tick){if(!grew('swing'))return;const busy=there('silas','swing'),t=busy?Math.sin(tick*1.6)*6:Math.sin(tick*.6)*1.5,x=566+Math.round(t*3/3)*3,a=A(g,x,0);
  g.strokeStyle=P.out;g.lineWidth=3;g.beginPath();g.moveTo(566,604);g.lineTo(x,700);g.stroke();
  if(busy)return;a(P.out,-8,233,16,6);a('#3b3b44',-7,234,14,4);a(P.out,-4,235,8,2);a('#5a5660',-3,235,6,1)}// a tyre on a rope from the low branch
 function tyreFront(g,P,tick){if(!grew('swing')||!there('silas','swing'))return;const t=Math.sin(tick*1.6)*6,x=566+Math.round(t),a=A(g,x,0);a(P.out,-8,236,16,6);a('#3b3b44',-7,237,14,4)}
 function postArt(g,P){const a=A(g,POST.x-9,POST.y-96),arm=grew('sign');a(P.out,7,6,4,26);a('#8a5a3a',8,6,2,26);
  const arms=[[6,1,'#c07a4e'],[12,-1,'#d8a070'],[18,1,'#e8c08a']];if(arm)arms.push([24,-1,'#a8603a']);
  for(const [y,dir,c] of arms){const x=dir>0?11:-8;a(P.out,x,y,12,5);a(c,x+1,y+1,10,3);a(P.out,dir>0?x+12:x-1,y+1,1,3)}snowCap(a,7,6,4);
  sign(g,['BRAMBLEFIELD','POP. 7'],POST.x+12,POST.y-128,{edge:P.out,bg:'#2e6a4a',fg:'#f6e8cc'})}
 function gazeboArt(g,P,tick,front){const lit=dusk()||dark()||hoedown(),R=RR,x=GAZEBO.x,y=GAZEBO.y;
  if(!front){shadow(g,x,y+6,96,30,.16);// the octagonal deck, two steps up
   for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(1-((r-6)/6.5)**2)*84);R(g,P.out,x-w-3,y-36+r*6,w*2+6,6);R(g,r%2?'#e8e2d6':'#f4f1ea',x-w,y-36+r*6,w*2,6)}
   R(g,P.out,x-66,y+36,132,6);R(g,'#d8d2c6',x-63,y+36,126,3);R(g,P.out,x-48,y+42,96,6);R(g,'#c8c2b6',x-45,y+42,90,3);
   for(const px of [-78,-48,48,78])R(g,P.out,x+px-3,y-150,9,120);for(const px of [-78,-48,48,78])R(g,'#f4f1ea',x+px,y-150,3,118);// the back posts
   return}
  for(const px of [-84,-30,30,84]){R(g,P.out,x+px-4,y-156,10,150);R(g,'#ffffff',x+px-1,y-156,4,148);R(g,'#d8d2c6',x+px+2,y-156,2,148)}// the front posts
  for(let k=0;k<28;k++){const px=x-84+k*6;if(Math.abs(px-x)<30)continue;R(g,P.out,px,y-30,2,24)}R(g,P.out,x-87,y-33,174,4);R(g,'#ffffff',x-86,y-32,172,2);// the rail, open at the steps
  // the roof: white trim, a shingled cone and a little finial
  for(let r=0;r<16;r++){const w=Math.round(102-r*6);R(g,P.out,x-w-3,y-210+(-r*6)+96,w*2+6,6);R(g,r%2?'#7a8a9a':'#8a9aaa',x-w,y-210-r*6+96,w*2,6)}
  R(g,P.out,x-105,y-117,210,9);R(g,'#ffffff',x-102,y-114,204,4);for(let k=0;k<17;k++)R(g,'#ffffff',x-96+k*12,y-108,6,6);// the gingerbread trim
  R(g,P.out,x-3,y-224,6,18);R(g,'#c89a3a',x-1,y-222,3,15);R(g,'#c89a3a',x-4,y-226,9,4);
  if(snowy()){for(let r=0;r<16;r+=3){const w=Math.round(102-r*6);R(g,'#ffffff',x-w,y-210-r*6+96,w*2,3)}}
  // fairy lights round the eaves, on after dark
  for(let k=0;k<22;k++){const px=x-100+k*9.5,py=y-104+Math.round(Math.abs(Math.sin(k*.5))*6);R(g,P.out,Math.round(px)-1,py-1,5,5);R(g,lit?(Math.sin(tick*2+k)>-.6?['#f6d890','#f8a8a0','#a8d8f0'][k%3]:'#c8b880'):'#d8d4cc',Math.round(px),py,3,3)}}
 function penArt(g,P,tick,front){const a=A(g,990,618),R=RR;
  if(!front){R(g,snowy()?'#e8f0f4':season()===2?'#9aa050':'#6aaa4a',996,624,188,104);for(let i=0;i<40;i++)R(g,snowy()?'#ffffff':'#4e8a3a',996+((i*37)%184),626+((i*23)%96),6,3);
   R(g,P.out,1100,640,54,30);R(g,'#c0402a',1103,643,48,24);for(let r=0;r<6;r++)R(g,'#8a8a94',1100+r*3,628+r*2,54-r*6,3);R(g,P.out,1118,655,15,15);R(g,'#3a2018',1121,658,9,12);// a little lambing shed
   R(g,P.out,1010,700,36,12);R(g,'#8a6040',1013,703,30,6);R(g,'#8ac4e0',1013,703,30,2);// the water trough
   for(const [sx,sy,k] of [[1040,660,0],[1070,690,1],[1150,700,2]])sheepArt(g,P,sx,sy,tick,k,false);
   if(season()<2||fest()?.id==='fair')for(const [sx,sy,k] of [[1080,668,3],[1010,680,4],[1124,712,5]])sheepArt(g,P,sx,sy,tick,k,true);
   for(let k=0;k<34;k++){const px=990+k*6;R(g,P.out,px,606,2,18)}R(g,P.out,986,612,208,3);R(g,'#f4f1ea',987,612,206,1);return}// the back rail
  for(let k=0;k<34;k++){const px=990+k*6;R(g,P.out,px,718,2,18)}for(const ry of [722,730])R(g,P.out,986,ry,208,3),R(g,'#f4f1ea',987,ry,206,1);
  for(const px of [986,1190]){R(g,P.out,px,606,6,132);R(g,'#c8b8a0',px+1,606,4,130)}}// the front rail and posts
 function sheepArt(g,P,x,y,tick,k,lamb){const a=A(g,Math.round(x/3)*3,y),graze=Math.floor(tick*.5+k*1.7)%4===0,hop=lamb&&Math.floor(tick*2+k)%6===0?-2:0,s=lamb?.6:1,W=snowy()?'#f8f8f4':'#f4f1ea';
  shadow(g,x,y+2,lamb?14:22,4,.15);const w=Math.round(14*s),h=Math.round(9*s);
  a(P.out,-w/2-1|0,-h-2+hop,w+2,h+1);a(W,-w/2|0,-h-1+hop,w,h-1);a('#ffffff',(-w/2|0)+1,-h-1+hop,w-3,2);a('#dcd8d0',-w/2|0,-3+hop,w,1);
  for(const lx of [-w/2+1,w/2-3]){a(P.out,lx|0,-2+hop,2,3)}a(P.out,w/2-2|0,graze?-4+hop:-h-1+hop,Math.round(6*s)+1,Math.round(6*s));a('#3b3b44',(w/2-1)|0,graze?-3+hop:-h+hop,Math.round(5*s),Math.round(4*s));a('#f4f1ea',(w/2)|0,graze?-3+hop:-h+hop,1,1)}
 function hiveArt(g,P,x,y,k,tick){const a=A(g,x-18,y-42),c=['#f4f1ea','#f0d8a0','#a8d0e8'][k];shadow(g,x,y+3,22,5,.16);
  a(P.out,1,30,34,12);a('#8a6040',2,31,32,10);// the stand
  for(let r=0;r<3;r++){a(P.out,2,8+r*8,32,8);a(c,3,9+r*8,30,7);a('#ffffff',3,9+r*8,30,1);a('rgba(0,0,0,.12)',3,15+r*8,30,1)}a(P.out,0,4,36,5);a('#8a8a94',1,5,34,3);snowCap(a,0,4,36);// boxes and a tin lid
  a(P.out,12,30,12,2);if(!snowy()&&!raining()&&minute()>=420&&minute()<1140)for(let i=0;i<4;i++){const t=tick*1.3+i*1.7+k;a(P.out,18+Math.round(Math.sin(t)*16),24+Math.round(Math.cos(t*1.4)*12),2,2);a('#f0d24a',18+Math.round(Math.sin(t)*16),24+Math.round(Math.cos(t*1.4)*12),1,1)}}
 function appleTree(g,P,x,y,k,tick){const a=A(g,Math.round(x/3)*3,y),L=leafCols(),s=season();shadow(g,x,y+3,40,8);
  for(let yy=-24;yy<0;yy++){a(P.out,-3,yy,6,1);a('#7a5236',-2,yy,4,1)}
  if(snowy()){for(const [dx,dir] of [[-1,-1],[1,1],[0,0]])for(let i=0;i<10;i++){a(P.out,dx+Math.round(dir*i)-1,-24-i-1,3,3);a('#6a4a30',dx+Math.round(dir*i),-24-i,1,1)}a('#ffffff',-8,-34,16,2);return}
  crown(a,P,0,-34,13,s===0?['#4a8a3a','#f4c8d8','#ffffff','#f8e0e8']:L,tick,k+5);
  if(s===1||s===2)for(let i=0;i<9;i++){const ax=-9+((i*7+k*3)%18),ay=-42+((i*5+k)%16);a(P.out,ax-1,ay-1,4,4);a(s===2&&i%3?'#e0a030':'#d8402a',ax,ay,2,2);a('#ffffff',ax,ay,1,1)}
  if(s===2&&k===0){a(P.out,10,-4,14,8);a('#a07448',11,-3,12,6);for(let i=0;i<4;i++)a('#d8402a',12+i*3,-5,2,2)}}// a basket of windfalls
 function tractorArt(g,P,x,y,tick,driver){const a=A(g,x-99,y-162),on=!!driver&&!raining(),j=on?Math.round(Math.sin(tick*10)*.6):0;shadow(g,x,y+3,66,9);
  // Rosie: an old red tractor with a big back wheel
  a(P.out,10,30+j,46,16);a('#d8453f',11,31+j,44,14);a('#f07a62',11,31+j,44,3);a('#9c2f34',11,42+j,44,3);for(let k=0;k<4;k++)a('#9c2f34',14+k*4,34+j,2,8);// the bonnet and its grille
  a(P.out,2,32+j,10,12);a('#3b3b44',3,33+j,8,10);a(P.out,44,14+j,3,18);a('#3b3b44',45,15+j,1,16);if(on)for(let k=0;k<3;k++){const t=(tick*.9+k*.33)%1;a(`rgba(80,80,90,${(.6-t*.5).toFixed(2)})`,44+Math.round(t*4),12-Math.round(t*20),3+Math.round(t*3),2)}// a stack puffing
  a(P.out,48,20+j,6,14);a('#3b3b44',49,21+j,4,12);a(P.out,50,18+j,10,3);// the steering wheel
  a(P.out,52,30+j,14,14);a('#d8453f',53,31+j,12,6);a('#5a3a26',54,26+j,10,5);// the seat
  for(const [wx,wy,r] of [[16,46,8],[58,40,14]]){for(let yy=-r;yy<=r;yy++){const w=Math.round(Math.sqrt(r*r-yy*yy));a(P.out,wx-w,wy+yy,w*2,1)}for(let yy=-r+2;yy<r-1;yy++){const w=Math.round(Math.sqrt((r-2)**2-yy*yy));a('#3b3b44',wx-w,wy+yy,w*2,1)}
   const hub=Math.max(2,r>>2);a('#f0d24a',wx-hub,wy-hub,hub*2,hub*2);a(P.out,wx-1,wy-1,2,2);const sp=(tick*(on?2:0)+wx)%3|0;for(let i=0;i<8;i++)if((i+sp)%2)a('#5a5660',wx+Math.round(Math.cos(i*.8)*(r-2))-1,wy+Math.round(Math.sin(i*.8)*(r-2))-1,2,2)}
}
 function fenceArt(g,P,front){const R=RR,gc=grew('lanterns')||true;if(front)return;
  for(let x=950;x<CW;x+=24){if(x>1060&&x<1120)continue;R(g,P.out,x,770,6,42);R(g,'#c8b090',x+1,770,4,40)}
  for(const ry of [780,796]){R(g,P.out,950,ry,110,4);R(g,'#e0caa4',951,ry,108,2);R(g,P.out,1120,ry,CW-1120,4);R(g,'#e0caa4',1121,ry,CW-1122,2)}
  for(let y=812;y<CH;y+=24){R(g,P.out,944,y-30,6,36)}R(g,P.out,944,800,4,CH-800);// the fence down the side of the wheat
  // the gate, standing open when Toby's in the field
  const open=riding||there('toby','tractor')||there('toby','hayride');if(open){R(g,P.out,1056,776,6,36);R(g,P.out,1118,776,6,36);for(const ry of [780,796]){R(g,P.out,1060,ry-6,4,22)}R(g,P.out,1060,772,4,40);R(g,'#e0caa4',1061,774,2,36)}
  else{R(g,P.out,1056,776,6,36);R(g,P.out,1118,776,6,36);for(const ry of [780,790,800])R(g,P.out,1062,ry,56,4),R(g,'#e0caa4',1063,ry,54,2);for(let k=0;k<5;k++)R(g,P.out,1062+k*12-((k*12)>40?0:0),780+Math.min(20,k*5),4,4)}}
 function hayArt(g,P,x,y,k){const a=A(g,Math.round(x/3)*3-18,y-27);shadow(g,x,y+2,30,6);a(P.out,0,0,36,18);a(snowy()?'#e8e0c8':'#d8b860',1,1,34,16);a(snowy()?'#ffffff':'#f0d488',1,1,34,3);for(let i=0;i<6;i++)a('#b89838',3+i*6,4,1,13);a('#8a6a2a',1,7,34,1);a('#8a6a2a',1,12,34,1)}
 function lanternPost(g,P,x,y,tick){if(!grew('lanterns'))return;const a=A(g,x-6,y-78),lit=dark()||dusk()||foggy();a(P.out,1,4,3,22);a('#7a5236',2,4,1,22);a(P.out,0,2,11,2);a(P.out,8,4,1,3);a(P.out,6,7,5,6);a(lit?'#f6d890':'#c8b8a0',7,8,3,4);a(P.out,6,13,5,1)}
 function ducks(g,P,tick){if(snowy())return;for(let k=0;k<3;k++){const t=tick*.08+k*2.1,x=Math.round((POND.x+Math.cos(t)*70)/3)*3,y=POND.y+Math.round(Math.sin(t)*16/3)*3,a=A(g,x,y),d=Math.sin(t)>0?-1:1;
  a(P.out,-4,-4,9,5);a(k?'#a07448':'#f4f1ea',-3,-3,7,3);a(P.out,d>0?3:-5,-7,4,4);a(k?'#2e7a42':'#f4f1ea',d>0?4:-4,-6,2,2);a('#f0a03a',d>0?6:-6,-5,2,1)}}
 function maypole(g,P,tick){const R=RR,x=800,y=990,t=tick*.6;R(g,P.out,x-3,y-210,9,210);R(g,'#f4f1ea',x-1,y-210,4,210);R(g,P.out,x-12,y-222,24,15);R(g,'#f0d24a',x-9,y-219,18,9);
  ['#e8574a','#3a6ad0','#f0d24a','#5aa86a','#f4a7c0','#a878d0'].forEach((c,i)=>{const ang=t+i*Math.PI/3,ex=x+Math.round(Math.cos(ang)*110),ey=y-20+Math.round(Math.sin(ang)*26);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(x,y-206);g.lineTo(ex,ey);g.stroke()});
  for(let k=0;k<10;k++)R(g,['#f4a7c0','#f4f1ea','#f0d24a'][k%3],x-15+((k*7)%30),y-226+((k*3)%6),6,6)}// a crown of flowers on top
 function ferris(g,P,tick){const R=RR,x=1380,y=900,r=120,lit=dusk()||dark(),t=tick*.12;
  for(const dx of [-70,70]){g.strokeStyle=P.out;g.lineWidth=9;g.beginPath();g.moveTo(x,y-r+r);g.lineTo(x+dx,y+150);g.stroke();g.strokeStyle='#e8e4dc';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+150);g.stroke()}
  g.strokeStyle=P.out;g.lineWidth=7;g.beginPath();g.arc(x,y-r+r-0,r,0,Math.PI*2);g.stroke();g.strokeStyle='#f4f1ea';g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke();
  for(let i=0;i<10;i++){const ang=t+i*Math.PI/5;g.strokeStyle='#d8d2c6';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(ang)*r,y+Math.sin(ang)*r);g.stroke()}
  for(let i=0;i<10;i++){const ang=t+i*Math.PI/5,cx=Math.round((x+Math.cos(ang)*r)/3)*3,cy=Math.round((y+Math.sin(ang)*r)/3)*3,c=['#e8574a','#f0d24a','#3a6ad0','#5aa86a','#f4a7c0'][i%5];
   R(g,P.out,cx-1,cy,3,9);R(g,P.out,cx-15,cy+9,30,21);R(g,c,cx-12,cy+12,24,15);R(g,'#ffffff',cx-12,cy+12,24,3);R(g,'#8ed0e0',cx-9,cy+16,18,6)}
  R(g,P.out,x-9,y-9,18,18);R(g,'#c89a3a',x-6,y-6,12,12);
  if(lit)for(let i=0;i<20;i++){const ang=t+i*Math.PI/10;R(g,Math.sin(tick*3+i)>0?'#f6d890':'#f8a8a0',Math.round(x+Math.cos(ang)*r)-2,Math.round(y+Math.sin(ang)*r)-2,5,5)}}
 function bunting(g,P,tick,x1,y1,x2,y2){const R=RR,n=Math.round(Math.abs(x2-x1)/24);for(let i=0;i<=n;i++){const t=i/n,x=Math.round((x1+(x2-x1)*t)/3)*3,y=Math.round((y1+(y2-y1)*t+Math.sin(t*Math.PI)*30)/3)*3;R(g,P.out,x,y,3,3);
   const c=['#e8574a','#f0d24a','#3a6ad0','#f4f1ea','#5aa86a'][i%5];for(let r=0;r<5;r++)R(g,c,x-6+r*1.2|0,y+3+r*3,Math.max(3,15-r*3),3)}}
 function pumpkins(g,P,tick){const R=RR,lit=dusk()||dark();for(const [px,py,k] of [[600,690,0],[660,700,1],[420,612,2],[1220,620,3],[920,640,4],[1340,778,5]]){const a=A(g,Math.round(px/3)*3,py),w=k%2?10:12;shadow(g,px,py+2,w*2,5);
   a(P.out,-w/2-1|0,-9,w+2,9);a('#e07a2a',-w/2|0,-8,w,7);a('#f0a040',(-w/2|0)+1,-8,2,6);a('#b85a1a',-1,-8,1,7);a(P.out,-1,-11,2,3);a('#5a7a2a',0,-11,2,2);
   if(k<3&&lit){a('#f6d890',-3,-6,2,2);a('#f6d890',1,-6,2,2);a('#f6d890',-3,-3,6,1)}}}// carved ones glow after dark
 function hayWagon(g,P,tick){const a=A(g,1110-60,776-60);shadow(g,1110,780,72,8);a(P.out,0,22,44,6);a('#8a5a3a',1,23,42,4);for(const wx of [8,36]){a(P.out,wx-5,26,10,10);a('#5a3a26',wx-4,27,8,8);a('#c8a070',wx-1,30,2,2)}
  a(P.out,2,8,40,15);a('#e0c060',3,9,38,13);for(let k=0;k<8;k++)a('#c8a040',4+k*5,10,1,12);a('#f0d888',3,9,38,2);a(P.out,-6,24,8,2)}// the hay wagon Toby pulls
 function sleigh(g,P,tick){const a=A(g,1100-48,780-54),bell=Math.floor(tick*4)%2;shadow(g,1100,782,60,7);
  a(P.out,2,10,30,12);a('#c0402a',3,11,28,10);a('#e8574a',3,11,28,2);a(P.out,26,2,8,20);a('#c0402a',27,3,6,18);a('#c89a3a',3,18,28,1);a(P.out,0,22,38,2);for(let k=0;k<4;k++)a(P.out,4+k*9,20,1,3);a(P.out,36,16,2,6);
  a('#2e7a42',6,8,10,4);a('#d8453f',9,8,3,2);a(P.out,34,8+bell,3,3);a('#f0d24a',35,9+bell,1,1)}// a red sleigh with a wreath and bells
 function stallArt(g,P,x,y,cols,goods){const a=A(g,x-45,y-75);a(P.out,2,22,86,24);a('#f4f1ea',3,23,84,23);for(let k=0;k<14;k++)a(cols[k%2],3+k*6,23,6,22);a(P.out,0,40,90,8);a('#a07448',1,41,88,6);a('#cfa070',1,41,88,1);
  for(let r=0;r<8;r++)for(let i=0;i<90;i++)a(((i/6)|0)%2?cols[0]:'#f4f1ea',i,r+4,1,1);a(P.out,0,4,90,1);a(P.out,0,12,90,1);for(const px of [2,86]){a(P.out,px,4,2,40)}goods(a)}
 function boothArt(g,P,tick){const f=fest();if(!f)return;const a=A(g,BOOTH.x-60,BOOTH.y-144),c={maypole:['#f4a7c0','#a8e0a0','#f6e08a'],fair:['#e8574a','#f4f1ea','#3a6ad0'],harvest:['#e07a2a','#c0402a','#f0d24a'],sleigh:['#2e7a42','#f4f1ea','#d8453f']}[f.id];
  a(P.out,2,22,38,26);a('#f4f1ea',3,23,36,25);for(let k=0;k<6;k++)a(c[k%2],3+k*6,23,6,25);a(P.out,0,40,42,8);a('#a07448',1,41,40,6);a('#cfa070',1,41,40,1);
  for(let r=0;r<10;r++){a(P.out,20-r*2-1,12+r,r*4+3,1);for(let i=0;i<r*4+1;i++)a(((i/4)|0)%2?c[0]:c[2],20-r*2+i,12+r,1,1)}a(P.out,20,4,1,8);a(c[1],21,4,6,4);
  for(let k=0;k<3;k++){a(P.out,6+k*11,34,8,6);a(c[(k+1)%3],7+k*11,35,6,4)}
  sign(g,f.name.toUpperCase(),BOOTH.x,BOOTH.y-172,{edge:P.out,bg:f.id==='sleigh'?'#2e7a42':f.id==='harvest'?'#a8501a':f.id==='maypole'?'#c0507a':'#2e5a8a',fg:'#fbf2df'})}
 function cloverCow(g,P,x,y,tick,k,ribbon){const a=A(g,Math.round(x/3)*3,y),tail=Math.floor(tick*1.5+k)%3,chew=Math.floor(tick*2)%2;shadow(g,x,y+3,36,7);
  a(P.out,-16,-22,30,16);a('#f4f1ea',-15,-21,28,14);a('#3b3b44',-10,-21,8,6);a('#3b3b44',2,-16,7,6);a('#3b3b44',-14,-13,5,4);a('#f4b8c0',-6,-9,8,3);// a black-and-white cow with a pink udder
  for(const lx of [-14,-8,4,10]){a(P.out,lx,-8,3,8);a('#f4f1ea',lx,-8,2,6)}a(P.out,-18,-22+tail,3,10);a('#3b3b44',-19,-13+tail,3,3);
  a(P.out,12,-28,12,12);a('#f4f1ea',13,-27,10,10);a('#3b3b44',13,-27,4,4);a('#f4b8c0',15,-20+chew,8,4);a(P.out,16,-19+chew,1,1);a(P.out,21,-19+chew,1,1);a(P.out,15,-25,2,2);a(P.out,11,-30,4,3);a('#e8d8b4',22,-30,4,3);// the head, with a pink nose
  if(ribbon){a(P.out,8,-30,8,8);a('#3a6ad0',9,-29,6,6);a('#f0d24a',11,-27,2,2);a('#3a6ad0',9,-23,2,5);a('#3a6ad0',13,-23,2,5)}// a blue ribbon for best in show
  else{a(P.out,8,-16,5,6);a('#c89a3a',9,-15,3,4)}}// her bell
 // ---------------------------------------------------------------- the people
 function figure(g,HP,o,x,y,dir,moving,tick,left){const sx=Math.round(x/3)*3;g.save();g.translate(sx,0);if(left)g.scale(-1,1);HP.drawCharacter(g,o,0,y,dir,moving,'happy',tick);g.restore()}
 function sitting(g,HP,o,x,seatY,tick,left){g.save();g.beginPath();g.rect(x-60,seatY-140,120,140);g.clip();figure(g,HP,o,x,seatY+30,'side',false,tick,left);g.restore()}
 function fiddleArt(a,P,tick){const bow=Math.round(Math.sin(tick*5)*3);a(P.out,-12,-24,12,6);a('#a0522d',-11,-23,10,4);a('#c8783a',-10,-23,3,2);a(P.out,-1,-23,6,2);a('#3b2b3a',0,-23,5,1);// a fiddle under the chin
  for(let k=0;k<14;k++)a(P.out,-16+k+bow,-30+Math.round(k*.6),1,1);if(Math.sin(tick*3)>.2){a(P.out,10,-38,2,2);a(P.out,11,-42,1,4);a(P.out,14,-34,2,2);a(P.out,15,-38,1,4);a(P.out,11,-42,4,1)}}// the bow, and a note in the air
 function drawWho(g,P,id,p,tick){const HP=HP0(),o=look(id);
  if(p.act==='checkers'||p.act==='stool'||p.act==='supper'||p.act==='quilt')return sitting(g,HP,o,p.x,p.y-6,tick,p.act==='checkers'?p.x>700:p.act==='quilt'?p.x>300:false);
  if(p.act==='nap'){sitting(g,HP,o,p.x,p.y-18,tick,false);const a=A(g,Math.round(p.x/3)*3,p.y-96);if(Math.floor(tick*1.2)%3){a(P.out,8,0,4,1);a(P.out,11,1,1,1);a(P.out,8,2,4,1)}const b=A(g,Math.round(p.x/3)*3,p.y-6);b(P.out,-20,-1,40,4);b('#d8453f',-19,0,38,2);for(let k=0;k<5;k++)b('#f4f1ea',-19+k*8,0,4,2);return}// a doze on a gingham blanket
  if(p.act==='picnic'){sitting(g,HP,o,p.x,p.y-6,tick,false);const a=A(g,Math.round(p.x/3)*3,p.y-6);a(P.out,-22,-1,44,4);for(let k=0;k<11;k++)a(k%2?'#f4f1ea':'#3a6ad0',-21+k*4,0,4,2);a(P.out,10,-9,12,8);a('#c89a6a',11,-8,10,6);a(P.out,12,-12,8,2);a(P.out,-12,-6,6,5);a('#f0d24a',-11,-5,4,3);a('#c89a3a',-11,-5,4,1);return}// a lunch basket and a jar of his own honey
  if(p.act==='swing'){const t=Math.sin(tick*1.6)*6,x=566+Math.round(t);sitting(g,HP,o,x,p.y-4,tick,false);return}
  if(p.act==='drive'){tractorArt(g,P,720,620,tick,true);sitting(g,HP,o,798,548,tick,false);return}
  if(p.act==='tractor'){tractorArt(g,P,TRACTOR.x,TRACTOR.y,tick,false)}
  if(p.act==='dance'){const k=PERSON_IDS.indexOf(id),bounce=Math.abs(Math.round(Math.sin(tick*4+k)*2))*3,left=Math.sin(tick*2+k)>0;figure(g,HP,o,p.x,p.y-bounce,'side',true,tick,left);return}
  if(p.act==='clap'){const bounce=Math.floor(tick*4)%2?3:0;HP.drawCharacter(g,o,p.x,p.y-bounce,'front',false,'happy',tick);const a=A(g,Math.round(p.x/3)*3,p.y-bounce);if(Math.floor(tick*4)%2){a(P.out,-2,-22,4,3);a('#f6d890',-6,-26,2,2);a('#f6d890',4,-26,2,2)}return}
  HP.drawCharacter(g,o,p.x,p.y,'front',false,'happy',tick);const a=A(g,Math.round(p.x/3)*3,p.y);
  if(p.act==='fiddle')fiddleArt(a,P,tick);
  else if(p.act==='fish'){for(let k=0;k<30;k++)a(P.out,-6-k,-15+Math.round(k*.35),1,1);a(P.out,-37,-5,1,10);a('#e8574a',-38,5,3,2);a(P.out,8,-3,10,6);a('#6e8a9a',9,-2,8,4);a('#9ab8c8',9,-2,8,1)}// a rod over the pond, a float, and his tackle tin
  else if(p.act==='milk'){a(P.out,-18,-6,10,6);a('#8a6040',-17,-5,8,4);a(P.out,8,-10,10,10);a('#c8c8d0',9,-9,8,8);a('#ffffff',9,-9,8,2);a('#e8e4dc',10,-9,6,1)}// a stool, and a pail of milk
  else if(p.act==='show'){cloverCow(g,P,p.x+66,p.y+6,tick,0,true);a(P.out,8,-16,6,3);a('#c89a3a',9,-15,4,1)}// Clover on a halter, in her blue ribbon
  else if(p.act==='hayride'){hayWagon(g,P,tick)}
  else if(p.act==='hives'){a(P.out,-8,-40,16,4);a('#f4f1ea',-7,-39,14,2);a(P.out,-6,-36,12,8);a('rgba(220,220,220,.7)',-5,-35,10,6);a(P.out,8,-14,6,10);a('#a8a8b0',9,-13,4,8);a('#f0a03a',9,-17,4,3);if(Math.floor(tick*3)%2)a('#e8e4dc',11,-22,3,4)}// a veil, and a smoker going
  else if(p.act==='stall'){a(P.out,8,-14,8,10);a('#f0d24a',9,-13,6,8);a('#c89a3a',9,-13,6,2);a('#f4f1ea',10,-10,4,3)}// a jar of honey to show you
  else if(p.act==='judge'){a(P.out,8,-20,9,12);a('#c89a6a',9,-19,7,10);a('#f4f1ea',10,-17,5,7);a('#9a8a7a',11,-15,3,1);a('#9a8a7a',11,-13,3,1);a(P.out,-13,-22,6,6);a('#3a6ad0',-12,-21,4,4);a('#f0d24a',-11,-20,2,2);a('#3a6ad0',-12,-17,1,4);a('#3a6ad0',-9,-17,1,4);
   a(P.out,-6,-44,12,3);a('#8a6040',-5,-43,10,1);a(P.out,-4,-50,8,7);a('#8a6040',-3,-49,6,5)}// a clipboard, a blue rosette, and his good straw hat
  else if(p.act==='pie'){a(P.out,8,-14,14,6);a('#c8883a',9,-13,12,4);a('#e8b06a',9,-13,12,1);a('#7b2d5a',11,-12,2,1);a('#7b2d5a',16,-12,2,1);a(P.out,-16,-12,12,10);a('#c89a6a',-15,-11,10,8);a('#f4f1ea',-15,-11,10,2)}// a pie, and a basket of them under a cloth
  else if(p.act==='lambs'){sheepArt(g,P,p.x-30,p.y+6,tick,9,true);a(P.out,8,-14,6,8);a('#f4f1ea',9,-13,4,6);a('#e8e4dc',9,-15,4,2);a(P.out,10,-18,2,3)}// a bottle of milk for the lamb at her feet
  else if(p.act==='vet'){a(P.out,-3,-24,6,1);a(P.out,-4,-24,1,8);a(P.out,3,-24,1,8);a('#9a9aa4',-2,-17,4,3);a(P.out,8,-12,12,9);a('#c8402a',9,-11,10,7);a('#f4f1ea',13,-10,2,5);a('#f4f1ea',11,-8,6,1)}// a stethoscope and her bag
  else if(p.act==='sweep'){const s=Math.floor(tick*3)%2;a(P.out,8+s,-24,1,22);a(P.out,5+s*2,-3,8,3);a('#d8b870',6+s*2,-2,6,2);if(s)a(PL[3],1,0,3,1)}// sweeping the porch
 }
 function weatherFx(g,P,tick,W,H){const R=RR;if(foggy()){g.fillStyle='rgba(230,234,230,.4)';g.fillRect(-300,-300,W+600,H+600)}
  if(raining()){g.fillStyle='rgba(40,50,70,.2)';g.fillRect(-300,-300,W+600,H+600);g.fillStyle='rgba(200,215,235,.55)';
   for(let i=0;i<190;i++){const x=((i*97+tick*40*(1+i%3))%(W+200))-100,y=((i*61+tick*620*(1+(i%4)*.2))%(H+100))-50;g.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,15)}
   if(weather()==='storm'&&Math.floor(tick*1.7)%23===0){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-300,-300,W+600,H+600)}return}
  if(snowing())for(let i=0;i<140;i++){const x=((i*97+Math.sin(tick+i)*20+tick*10)%(W+200))-100,y=((i*61+tick*60*(1+(i%4)*.2))%(H+100))-50;R(g,'#ffffff',Math.round(x/3)*3,Math.round(y/3)*3,i%3?3:6,i%3?3:6)}
  if(!raining()&&!snowy()&&(dusk()||dark())&&season()===1)for(let i=0;i<18;i++){const x=600+((i*137)%1000)+Math.round(Math.sin(tick*.7+i)*20),y=640+((i*53)%380)+Math.round(Math.cos(tick*.5+i)*12);if(Math.sin(tick*2+i*1.3)>.2)R(g,'#f6f0a0',Math.round(x/3)*3,Math.round(y/3)*3,3,3)}}// fireflies over the meadow on summer evenings
 const skyeSpot={x:628,y:1004};
 function cityLayer(g,P,tick,front,py){const items=[],HP=HP0(),f=fest()?.id;
  items.push({y:440,d:()=>storeFront(g,P,tick)},{y:440,d:()=>bakeryFront(g,P,tick)},{y:440,d:()=>grangeFront(g,P,tick)},{y:441,d:()=>barnFront(g,P,tick)});
  for(const [lx,ly] of LANTERNS)items.push({y:ly,d:()=>lanternPost(g,P,lx,ly,tick)});
  if(grew('lanterns'))items.push({y:574,d:()=>{const R=RR,lit=dark()||dusk();for(let i=0;i+1<LANTERNS.length;i++){const [x1,y1]=LANTERNS[i],[x2]=LANTERNS[i+1];for(let k=0;k<=12;k++){const t=k/12,x=Math.round((x1+12+(x2-x1)*t)/3)*3,y=y1-72+Math.round(Math.sin(t*Math.PI)*18/3)*3;R(g,P.out,x,y,3,3);if(k%2)R(g,lit?['#f6d890','#f8a8a0','#a8d8f0'][k%3]:'#c8b880',x-1,y+3,5,5)}}}});// string lights along Main Street
  for(const bx of [470,1270])items.push({y:500,d:()=>{const a=A(g,bx-36,470);a(P.out,0,0,24,3);a(PL[3],1,1,22,1);a(P.out,0,4,24,3);a(PL[2],1,5,22,1);for(const lx of [1,20]){a(P.out,lx,0,3,10);a(PL[1],lx+1,1,1,8)}}});// benches on the boardwalk
  items.push({y:OAK.y,d:()=>oakArt(g,P,tick)},{y:OAK.y+1,d:()=>swingArt(g,P,tick)},{y:POST.y,d:()=>postArt(g,P)});
  items.push({y:GAZEBO.y-38,d:()=>gazeboArt(g,P,tick,false)},{y:GAZEBO.y+40,d:()=>gazeboArt(g,P,tick,true)});
  items.push({y:606,d:()=>penArt(g,P,tick,false)},{y:736,d:()=>penArt(g,P,tick,true)});
  HIVES.forEach(([x,y],k)=>items.push({y,d:()=>hiveArt(g,P,x,y,k,tick)}));
  TREES.forEach(([x,y],k)=>items.push({y,d:()=>appleTree(g,P,x,y,k,tick)}));
  HAY.forEach(([x,y],k)=>items.push({y,d:()=>hayArt(g,P,x,y,k)}));
  items.push({y:770,d:()=>fenceArt(g,P,false)});
  if(!there('toby','tractor')&&!riding&&!fair())items.push({y:TRACTOR.y,d:()=>tractorArt(g,P,TRACTOR.x,TRACTOR.y,tick,false)});
  items.push({y:POND.y+40,d:()=>ducks(g,P,tick)});
  if(f)items.push({y:BOOTH.y,d:()=>boothArt(g,P,tick)});
  if(f==='maypole')items.push({y:990,d:()=>maypole(g,P,tick)});
  if(f==='fair')items.push({y:812,d:()=>ferris(g,P,tick)},{y:500,d:()=>{bunting(g,P,tick,420,470,1260,470)}});
  if(f==='harvest')items.push({y:700,d:()=>pumpkins(g,P,tick)});
  if(f==='sleigh')items.push({y:780,d:()=>sleigh(g,P,tick)},{y:500,d:()=>bunting(g,P,tick,420,470,1260,470)});
  if(fair()&&there('marigold','pie'))items.push({y:672,d:()=>stallArt(g,P,600,672,['#d8728a','#f4f1ea'],a=>{for(let k=0;k<5;k++){a(P.out,6+k*16,34,13,6);a(['#c8883a','#b8603a','#d8a058','#c8883a','#e8b06a'][k],7+k*16,35,11,4);a(['#7b2d5a','#d8453f','#f0d24a','#5aa86a','#e07a2a'][k],9+k*16,35,7,1)}})});// Marigold’s pie stall
  if(fair()&&there('silas','stall'))items.push({y:700,d:()=>stallArt(g,P,1290,700,['#c89a3a','#f4f1ea'],a=>{for(let k=0;k<8;k++){a(P.out,6+k*10,32,8,9);a(['#f8e4a0','#f0d070','#f0c050','#e0a030','#c88020','#a86018','#7a4010'][k%7],7+k*10,33,6,7);a('#f4f1ea',7+k*10,32,6,2)}})});// Silas’s honey stall, jars from pale to dark
  for(const id of PERSON_IDS){const p=spot(id);if(!p||p.sc!==CITY)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push({y:1040,d:()=>drawPlane(g,P,340,906,tick,{big:true})});
  items.push({y:skyeSpot.y,d:()=>HP.drawCharacter(g,{name:'Skye',...SKYE},skyeSpot.x,skyeSpot.y,'front',false,'happy',tick)});
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();
  if(front){tyreFront(g,P,tick);weatherFx(g,P,tick,CW,CH)}}
 // ---------------------------------------------------------------- the rooms
 function shell(g,P,wall,floor,wains,mat){const R=RR;R(g,P.out,-300,-300,RW+600,RH+600);R(g,wall[0],60,0,RW-120,336);for(let x=60;x<RW-60;x+=30){R(g,wall[1],x,0,3,336);R(g,wall[2],x+3,0,3,336)}// board walls
  if(wains){R(g,wains[0],60,252,RW-120,84);for(let x=60;x<RW-60;x+=48){R(g,wains[1],x+6,262,36,64);R(g,wains[2],x+6,262,36,3)}R(g,P.out,60,249,RW-120,6);R(g,wains[2],60,249,RW-120,3)}// a painted wainscot
  R(g,wall[1],60,0,RW-120,12);R(g,P.out,60,333,RW-120,3);
  for(let y=336,r=0;y<RH-36;y+=24,r++){R(g,floor[0],60,y,RW-120,24);for(let x=60-((r*53)%160);x<RW-60;x+=160){const x0=Math.max(60,x+3),w=Math.min(154,RW-63-x0);if(w>0){R(g,floor[1],x0,y+3,w,18);R(g,floor[2],x0,y+3,w,3)}}}// plank floors
  R(g,wall[1],36,0,27,RH);R(g,wall[1],RW-63,0,27,RH);R(g,wall[2],60,0,6,RH-36);R(g,wall[2],RW-66,0,6,RH-36);R(g,wall[1],36,RH-36,RW-72,36);
  const m=mat||['#a8603a','#f0d24a'];R(g,P.out,414,RH-42,132,42);R(g,m[0],420,RH-39,120,39);for(let k=0;k<5;k++)R(g,m[1],432+k*21,RH-30,12,6);return true}// a braided rug by the door
 // a window onto the farm, showing the weather and the time of day
 function farmWin(g,P,x,y,w,h){const a=A(g,x,y),b=skyBands(),gr=grass(),wc=wheatCol();a(P.out,0,0,w,h);a(b[2],1,1,w-2,h-2);a(b[4],1,(h*.4)|0,w-2,3);
  a(gr[0],1,(h*.55)|0,w-2,3);a(season()===2?'#b89c5a':season()===1?wc[1]:gr[1],1,((h*.55)|0)+3,w-2,h-((h*.55)|0)-4);a(wc[2],2,((h*.55)|0)+5,(w/3)|0,1);a(P.out,(w*.7)|0,((h*.55)|0)-4,1,4);a('#c0402a',((w*.7)|0)-2,((h*.55)|0)-6,5,3);
  if(raining())for(let i=0;i<w/3;i++)a('#c8dcf0',2+i*3,3+((i*7)%(h-8)),1,3);if(snowing())for(let i=0;i<w/2;i++)a('#ffffff',2+((i*5)%(w-4)),2+((i*7)%(h-6)),1,1);if(foggy())a('rgba(230,236,238,.7)',1,1,w-2,h-2);if(dark()){a('#f3ecd2',(w*.7)|0,3,2,2);a('#f6d890',3,((h*.55)|0)+2,2,2)}
  a(P.out,(w>>1),1,1,h-2);a(P.out,1,(h*.45)|0,w-2,1);a(P.out,-2,h,w+4,3);a('#f4f1ea',-1,h,w+2,1);a('#e8574a',-3,-2,4,h+2);a('#f4f1ea',-3,-2,4,2);a('#e8574a',w-1,-2,4,h+2);a('#f4f1ea',w-1,-2,4,2)}// with gingham curtains
 function counterArt(g,P,top,front,trim,x0=296){const a=A(g,x0,420);a(P.out,0,0,124,43);a(top,1,1,122,6);a('#ffffff',1,1,122,1);a(front,1,7,122,35);for(let k=0;k<12;k++)a(trim,4+k*10,10,6,29);a(P.out,0,42,124,1)}
 function storeGround(g,P){shell(g,P,['#c89a6a','#a87a4a','#dcb080'],['#8a6040','#a07850','#b8906a'],['#2e6a4a','#3a7a5a','#5a9a7a']);return true}
 function storeLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=C(),R=RR;
  items.push({y:300,d:()=>{
   const a=A(g,90,96);a(P.out,0,0,66,78);a('#8a5a3a',1,1,64,76);for(let r=0;r<6;r++)for(let k=0;k<5;k++){a(P.out,3+k*13,3+r*12,11,10);a('#c89a6a',4+k*13,4+r*12,9,8);a('#e8d8b4',5+k*13,6+r*12,7,3);a(P.out,7+k*13,10+r*12,3,1)}// the seed drawers, each with a paper label
   a(P.out,10,-14,46,12);a('#f6e8cc',11,-13,44,10);for(let k=0;k<6;k++)a(['#e8574a','#f0d24a','#5aa86a','#4a8fd0','#f4a7c0','#a878d0'][k],14+k*7,-10,4,4);// a seed chart pinned above
   const u=A(g,690,80);u(P.out,0,0,62,72);u('#8a5a3a',1,1,60,70);for(let r=0;r<4;r++)for(let k=0;k<4;k++){u(P.out,3+k*15,3+r*17,13,15);u('#5a3a26',4+k*15,4+r*17,11,13);if((r*4+k)%3!==1){u('#f4f1ea',5+k*15,8+r*17,9,7);u('#e8574a',11+k*15,9+r*17,2,2)}}// the post cubbies, with a letter or two waiting
   u(P.out,14,-12,34,10);u('#2e6a4a',15,-11,32,8);u('#f6e8cc',18,-8,26,2);
   farmWin(g,P,400,70,50,56);farmWin(g,P,510,70,50,56);
   const c=A(g,460,20),hr=Math.floor(minute()/60)%12,mn=minute()%60;c(P.out,0,0,14,14);c('#f4f1ea',1,1,12,12);c(P.out,7,7-Math.round(Math.cos(hr/12*Math.PI*2)*3),1,1);c(P.out,7+Math.round(Math.sin(mn/60*Math.PI*2)*5),7-Math.round(Math.cos(mn/60*Math.PI*2)*5),1,1);c(P.out,6,6,2,2)}});// a clock
  items.push({y:560,d:()=>{const a=A(g,100,410);// the pot-bellied stove
   a(P.out,16,-20,8,20);a('#3b3b44',17,-20,6,20);a(P.out,8,0,26,10);a('#3b3b44',9,1,24,8);a(P.out,4,10,34,30);a('#3b3b44',5,11,32,28);a('#5a5660',6,12,6,24);a(P.out,12,20,18,12);a(dark()||season()===3?'#f0a03a':'#5a3a26',13,21,16,10);if(dark()||season()===3){a('#f6e08a',16,24,10,6)}
   a(P.out,8,40,6,6);a(P.out,28,40,6,6);a(P.out,0,44,42,4);a('#8a8a94',1,45,40,2);a(P.out,40,30,10,14);a('#8a6040',41,31,8,12);for(let k=0;k<3;k++)a('#a07448',42,32+k*4,6,2)}});// and a box of kindling
  items.push({y:548,d:()=>{counterArt(g,P,'#c8a070','#8a5a3a','#a8784a');const a=A(g,296,420);a(P.out,8,-14,12,14);a('#c8c8d0',9,-13,10,12);a('#f0d24a',10,-10,8,6);a(P.out,98,-12,18,12);a('#5a3a26',99,-11,16,10);a('#c89a3a',100,-9,14,3);// a jar of penny candy and the cash register
   for(let k=0;k<3;k++){a(P.out,40+k*12,-8,10,8);a(['#e8574a','#f0a03a','#f0d24a'][k],41+k*12,-7,8,6)}a(P.out,78,-10,10,10);a('#a07448',79,-9,8,8);a('#e8d8b4',80,-8,6,2)}});// apples, and a ball of string
  items.push({y:620,d:()=>{const a=A(g,770,330);a(P.out,0,0,32,96);a('#8a5a3a',1,1,30,94);for(let r=0;r<4;r++){a(P.out,1,20+r*22,30,2);for(let k=0;k<5;k++){const h=8+((k+r)%3)*3;a(['#c8a070','#e8574a','#5aa86a','#f0d24a','#4a8fd0','#f4f1ea'][(k+r*2)%6],3+k*6,20+r*22-h,5,h)}}}});// shelves of jars, tins and twine
  if(there('silas','checkers')||there('gus','checkers'))0;
  items.push({y:712,d:()=>{const a=A(g,688,672);a(P.out,0,0,28,14);a('#8a5a3a',1,1,26,12);a(P.out,4,-2,20,4);for(let y=0;y<2;y++)for(let x=0;x<10;x++)a((x+y)%2?'#d8453f':'#3b3b44',4+x*2,-2+y*2,2,2);a(P.out,4,14,3,8);a(P.out,21,14,3,8);
   const t=Math.floor(tick*.5)%4;for(const [x,c] of [[6+t,'#f4f1ea'],[16,'#3b3b44'],[10,'#f4f1ea'],[20-t,'#3b3b44']]){a(P.out,x,-3,2,2);a(c,x,-3,1,1)}}});// the checkers board on a cracker barrel
  items.push({y:752,d:()=>{const a=A(g,110,700);a(P.out,0,0,27,18);a('#a87a4a',1,1,25,16);for(const y of [3,13])a('#5a5660',1,y,25,2);for(let k=0;k<4;k++)a('#8a5a3a',3+k*6,1,1,16);a(P.out,2,-4,23,5);a('#e8d8b4',3,-3,21,3);for(let k=0;k<5;k++)a('#f0d24a',4+k*4,-4,2,2)}});// a barrel of feed corn
  items.push({y:816,d:()=>{const a=A(g,200,770),r=Math.sin(tick*.9)*.8;a(P.out,2,-8+Math.round(r),26,4);a('#8a5a3a',3,-7+Math.round(r),24,2);a(P.out,4,-24,3,18);a(P.out,23,-24,3,18);a(P.out,4,-24,22,3);for(let k=0;k<3;k++)a(P.out,8+k*6,-22,2,14);a(P.out,0,-2,30,4);a('#5a3a26',1,-1,28,2);a('#d8453f',6,-12,18,4);a('#f4f1ea',8,-12,4,2)}});// a rocking chair with a cushion
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==STORE)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function bakeGround(g,P){shell(g,P,['#f6e8cc','#e0ccaa','#fff6e0'],['#b8784a','#c8885a','#d8a070'],['#d8728a','#e88aa0','#f4b8c8'],['#d8728a','#f4f1ea']);const R=RR;
  for(let y=336;y<RH-36;y+=48)for(let x=60;x<RW-60;x+=48)if(((x+y)/48)%2<1)R(g,'rgba(255,255,255,.06)',x,y,48,48);return true}
 function bakeLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=C();
  items.push({y:300,d:()=>{const a=A(g,96,90);a(P.out,0,0,64,70);a('#3b3b44',1,1,62,68);a('#8a6040',0,0,64,3);a('#8a6040',0,67,64,3);// the chalkboard menu
   a('#f4f1ea',5,7,30,2);a('#f4f1ea',5,13,44,1);a('#f4f1ea',5,19,38,1);a('#f4f1ea',5,25,48,1);a('#f0d24a',5,33,20,2);a('#f4f1ea',5,39,40,1);a('#f4f1ea',5,45,34,1);a('#f4a7c0',44,40,12,12);a('#f4f1ea',47,43,6,6);a('#f4f1ea',5,56,28,1);
   farmWin(g,P,700,70,60,60);
   const sh=A(g,380,60);for(let r=0;r<2;r++){sh(P.out,0,24+r*30,74,3);sh('#8a5a3a',1,24+r*30,72,1);for(let k=0;k<6;k++){sh(P.out,3+k*12,8+r*30,10,16);sh(['#f4f1ea','#e8d8b4','#c8a070','#f0d24a','#d8728a','#a8e0c8'][(k+r)%6],4+k*12,9+r*30,8,15);sh('#ffffff',5+k*12,10+r*30,2,10)}}// shelves of flour tins and jam
   for(const [x,c] of [[310,'#d8728a'],[600,'#a8e0c8']]){const h=A(g,x,40);h(P.out,6,0,1,10);h(P.out,0,10,14,14);h(c,1,11,12,12);h('#f4f1ea',3,13,8,8);h(c,5,15,4,4)}}});// two hanging pot-holders
  items.push({y:548,d:()=>{const a=A(g,764,396);// the big brick oven
   a(P.out,0,0,34,52);for(let r=0;r<13;r++)for(let k=0;k<5;k++)a(((r+k)%3)?'#b8503a':'#c8604a',1+k*7-(r%2?3:0)+(k===0&&r%2?3:0),1+r*4,6,3);a(P.out,7,18,20,18);a('#1a1010',8,19,18,17);if(minute()>=300&&minute()<1080){a('#f0a03a',10,28,14,8);a('#f6e08a',12,31,10,4)}
   for(let r=0;r<6;r++){a(P.out,8-r,18-r,20+r*2,1)}a(P.out,4,-30,26,30);a('#8a8a94',5,-30,24,30);a('#a8a8b0',5,-30,4,30);a(P.out,0,52,34,4);a('#5a5660',1,53,32,2)}});
  items.push({y:540,d:()=>{const a=A(g,100,410);a(P.out,0,0,44,46);a('#c8a070',1,1,42,44);for(let r=0;r<5;r++){a(P.out,1,8+r*8,42,2);for(let k=0;k<4;k++){a(P.out,3+k*10,2+r*8,8,6);a(r%2?'#c8883a':'#d8a058',4+k*10,3+r*8,6,4);a('#e8c088',4+k*10,3+r*8,6,1)}}}});// the cooling rack, full of loaves
  items.push({y:548,d:()=>{counterArt(g,P,'#f4f1ea','#d8728a','#f4b8c8');const a=A(g,296,420);a(P.out,6,-18,30,18);a('rgba(200,230,240,.7)',7,-17,28,16);for(let k=0;k<3;k++){a('#c8883a',9+k*9,-8,7,5);a('#7b2d5a',10+k*9,-8,5,1)}// a glass case of pies
   a(P.out,44,-14,22,14);a('#c8a070',45,-13,20,12);for(let k=0;k<4;k++)a('#e8c088',46+k*5,-12,3,10);a(P.out,74,-10,14,10);a('#f4f1ea',75,-9,12,8);a('#f0d24a',77,-8,8,4);a(P.out,100,-12,16,12);a('#5a3a26',101,-11,14,10);a('#c89a3a',102,-9,12,3)}});// bread, a butter dish, the till
  for(const tx of [230,730])items.push({y:712,d:()=>{const a=A(g,tx-48,672);a(P.out,0,0,32,10);a('#f4f1ea',1,1,30,8);for(let k=0;k<8;k++)a(k%2?'#d8728a':'#f4f1ea',1+k*4,1,4,8);a(P.out,14,10,4,12);a(P.out,8,20,16,3);// a little table with a gingham cloth
   a(P.out,12,-6,8,6);a('#f4f1ea',13,-5,6,4);a('#5aa86a',14,-9,2,4);a('#f4a7c0',13,-11,4,3)}});// and a jar of flowers
  items.push({y:806,d:()=>{const a=A(g,180,760);a(P.out,0,0,66,10);for(let k=0;k<11;k++)a(k%2?'#f4b8c8':'#f4f1ea',1+k*6,1,6,8);a(P.out,3,10,3,5);a(P.out,60,10,3,5)}});// a cushioned bench
  items.push({y:812,d:()=>{const a=A(g,700,770);a(P.out,2,0,18,4);a('#c8c8d0',3,1,16,2);a(P.out,3,-14,16,15);a('rgba(220,236,240,.8)',4,-13,14,13);for(let k=0;k<5;k++)a('#c8883a',5+((k*3)%11),-8+((k*5)%6),3,3);a(P.out,4,4,14,10);a('#a07448',5,5,12,8)}});// the cookie jar on a stand
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==BAKERY)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function grangeGround(g,P){shell(g,P,['#e8e0d0','#c8bca8','#f4ecdc'],['#a8784a','#b8885a','#c89a6a'],['#2e5a8a','#3a6a9a','#5a8aba'],['#2e5a8a','#f0d24a']);const R=RR;
  R(g,P.out,297,120,366,342);R(g,'#7a2a2a',300,123,360,240);for(let k=0;k<12;k++)R(g,k%2?'#8a3434':'#6a2424',300+k*30,123,30,240);// the stage curtains
  R(g,'#9a3a3a',300,123,360,24);for(let k=0;k<12;k++)R(g,'#c89a3a',300+k*30,144,30,6);R(g,P.out,297,363,366,9);R(g,'#8a5a3a',300,372,360,84);for(let k=0;k<12;k++)R(g,'#a07448',300+k*30,375,27,78);R(g,'#c8a070',300,372,360,6);return true}
 function grangeLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=C(),lit=dark()||dusk()||hoedown();
  items.push({y:300,d:()=>{const a=A(g,96,90);a(P.out,0,0,64,64);a('#c89a6a',1,1,62,62);for(const [x,y,w,h,c] of [[3,3,16,12,'#f4f1ea'],[22,4,18,14,'#f6e08a'],[44,3,16,12,'#f4b8c8'],[4,20,14,14,'#a8e0c8'],[22,22,16,12,'#f4f1ea'],[42,18,18,16,'#8ed0e8'],[6,40,22,14,'#f4f1ea'],[34,40,22,18,'#f6e08a']]){a(P.out,x,y,w,h);a(c,x+1,y+1,w-2,h-2);a('#9a8a7a',x+2,y+4,w-4,1);a('#9a8a7a',x+2,y+7,w-6,1);a('#e8574a',x+(w>>1),y,1,1)}// the notice board: the fair, a lost goat, quilting Thursdays
   const r=A(g,700,90);r(P.out,0,0,58,66);r('#8a5a3a',1,1,56,64);r('#f6e8cc',4,4,50,58);for(let k=0;k<7;k++)r('#9a8a7a',8,10+k*7,32+((k*7)%10),1);if(s.signed){r('#2e5a8a',8,58,26,1);r('#2e5a8a',8,57,4,1)}r(P.out,40,50,8,8);r('#c0402a',41,51,6,6);// the membership roll, with your name on it if you've signed
   const fl=A(g,460,28);fl(P.out,0,0,40,24);fl('#f4f1ea',1,1,38,22);fl('#3a6ad0',1,1,14,10);for(let k=0;k<6;k++)fl(k%2?'#f4f1ea':'#d8453f',1+((k>2)?0:14),11+(k%3)*4,38-((k>2)?0:14),2);
   if(lit)for(let k=0;k<20;k++)RR(g,['#f6d890','#f8a8a0','#a8d8f0'][k%3],100+k*40,30+Math.round(Math.abs(Math.sin(k*.6))*14),6,6);// strings of lights for the dance
   if(grew('lanterns')||fest())for(let k=0;k<16;k++){RR(g,['#e8574a','#f0d24a','#3a6ad0','#f4f1ea'][k%4],80+k*50,60,15,12)}}});// bunting
  items.push({y:470,d:()=>{const a=A(g,100,372);a(P.out,0,0,58,30);a('#3b2a20',1,1,56,28);a('#5a3a26',1,1,56,4);for(let k=0;k<13;k++){a('#f4f1ea',3+k*4,18,3,6);if(k%2&&k<12)a(P.out,5+k*4,18,2,4)}a(P.out,3,30,4,4);a(P.out,51,30,4,4);a(P.out,18,-8,22,9);a('#f6e8cc',19,-7,20,7);for(let k=0;k<4;k++)a('#3b3b44',21+k*5,-5,3,1)}});// the old upright piano, with the hymn book open on it
  items.push({y:462,d:()=>{const a=A(g,300,372);for(let k=0;k<3;k++){a(P.out,20+k*36,-4,4,4);a('#c89a3a',21+k*36,-3,2,2)}}});// footlights
  items.push({y:700,d:()=>{const a=A(g,196,640),pct=Math.min(1,s.quilt/QUILT_DAYS);a(P.out,0,0,70,20);a('#8a5a3a',1,1,68,18);a(P.out,3,20,3,6);a(P.out,64,20,3,6);
   const q=['#d8453f','#f0d24a','#3a6ad0','#5aa86a','#f4a7c0','#f4f1ea'];for(let y=0;y<3;y++)for(let x=0;x<12;x++){if((y*12+x)/36>pct&&pct<1){a('#f4f1ea',4+x*5,3+y*5,5,5);a('#e0d8c8',4+x*5,3+y*5,5,1);continue}a(q[(x+y*2)%6],4+x*5,3+y*5,5,5);a('#ffffff',4+x*5,3+y*5,1,1)}}});// the quilt in its frame: it fills in a little every time you sit and stitch
  items.push({y:704,d:()=>{const a=A(g,560,666),hot=supperNow();a(P.out,0,0,100,12);a('#f4f1ea',1,1,98,10);for(let k=0;k<25;k++)a(k%2?'#f4f1ea':'#3a6ad0',1+k*4,1,4,3);a(P.out,4,12,3,4);a(P.out,93,12,3,4);// the long supper table
   if(hot||there('marigold','pie')||fest()){for(const [x,c,w] of [[8,'#c8883a',12],[26,'#e0a030',10],[42,'#a8603a',14],[62,'#5aa86a',10],[78,'#d8453f',12]]){a(P.out,x,2,w,6);a(c,x+1,3,w-2,4);a('#ffffff',x+1,3,2,1)}if(hot)for(let k=0;k<4;k++){const t=(tick*.4+k*.25)%1;a('rgba(255,255,255,.5)',12+k*20+Math.round(Math.sin(t*6)*2),-2-Math.round(t*10),2,3)}}// potluck dishes, steaming at supper
   else for(let k=0;k<5;k++){a(P.out,10+k*18,3,8,6);a('#f4f1ea',11+k*18,4,6,4)}}});// set with plates
  items.push({y:814,d:()=>{const a=A(g,100,770);a(P.out,0,0,74,8);a('#8a5a3a',1,1,72,6);a(P.out,0,-14,74,4);a('#8a5a3a',1,-13,72,2);for(const px of [2,70]){a(P.out,px,-14,3,22)}}});// a wooden pew
  items.push({y:818,d:()=>{const a=A(g,800,700);a(P.out,8,0,3,40);a(P.out,0,4,20,3);for(const [x,c] of [[1,'#c0402a'],[12,'#3a6ad0']]){a(P.out,x,6,9,20);a(c,x+1,7,7,18);a(P.out,x+3,6,3,3)}a(P.out,4,-4,14,4);a('#8a6040',5,-3,12,2)}});// the coat stand with two coats and a hat
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==GRANGE)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function barnGround(g,P){shell(g,P,['#9c3020','#7c2018','#b84a34'],['#8a6a40','#a0804e','#b8965e'],null,['#c8a040','#8a6a2a']);const R=RR;
  for(let i=0;i<120;i++)R(g,i%3?'#d8b860':'#c8a040',60+((i*173)%840),340+((i*89)%520),9,3);// straw on the floor
  R(g,P.out,93,369,470,153);R(g,'#7c2018',96,372,464,147);for(const sx of [96,250,404,560])R(g,P.out,sx,372,6,150);for(let k=0;k<3;k++){R(g,'#f4f1ea',99+k*154,432,148,6)}// two stalls with a white rail
  return true}
 function barnLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=C();
  items.push({y:300,d:()=>{const R=RR;R(g,P.out,60,0,RW-120,20);for(let x=60;x<RW-60;x+=120)R(g,'#5a2a18',x,0,18,336);// the beams
   const a=A(g,582,66);a(P.out,0,0,34,40);a('#5a3a26',1,1,32,38);farmWin(g,P,588,72,90,100);
   const t=A(g,804,70);for(let k=0;k<3;k++){t(P.out,2,6+k*28,22,3);t('#8a6040',3,6+k*28,20,1)}t(P.out,4,10,14,16);t('#8a5a3a',5,11,12,14);t(P.out,6,13,10,10);t(P.out,8,38,8,14);t('#3b3b44',9,39,6,12);for(let k=0;k<4;k++)t(P.out,4+k*5,64,2,14);t('#c89a3a',6,80,12,3);// the tack wall: a saddle, a bridle, a pitchfork and a lantern
   const lit=dark()||dusk();for(const lx of [300,700]){const l=A(g,lx,20);l(P.out,3,0,1,14);l(P.out,0,14,8,10);l(lit?'#f6d890':'#c8b8a0',1,15,6,8);l(P.out,0,24,8,2)}}});
  items.push({y:520,d:()=>{for(const [x,k,name] of [[180,0,'CLOVER'],[480,1,'BUTTERCUP']]){cloverCow(g,P,x,500,tick,k,false);if(k===1){const a=A(g,x-30,470);}}// the two cows in their stalls
   for(const [x,name] of [[180,'CLOVER'],[480,'BUTTERCUP']])sign(g,name,x,378,{edge:'#3b2b3a',bg:'#f4f1ea',fg:'#3b2b3a'})}});
  items.push({y:520,d:()=>{const a=A(g,706,150);for(const rx of [0,22]){a(P.out,rx,0,4,124);a('#a07448',rx+1,0,2,124)}for(let k=0;k<12;k++){a(P.out,0,4+k*10,26,3);a('#c89a6a',1,5+k*10,24,1)}a(P.out,-8,-4,42,6);a('#e8c060',-7,-3,40,4)}});// the ladder up to the loft
  items.push({y:660,d:()=>{const a=A(g,208,600),c=s.churnDay===day();a(P.out,2,6,22,30);a('#c8a070',3,7,20,28);for(const y of [10,22,32])a('#8a6040',3,y,20,2);a(P.out,0,2,26,6);a('#a07448',1,3,24,4);a(P.out,12,-16,2,20);a(P.out,8,-18,10,3);if(c)a('#f6e08a',6,4,14,2)}});// the butter churn
  items.push({y:712,d:()=>{const a=A(g,640,660);a(P.out,0,2,46,16);a('#c8a040',1,3,44,14);for(let k=0;k<8;k++)a('#a8803a',3+k*5,4,1,12);a(P.out,0,0,46,4);a('#e8c060',1,1,44,2);
   for(let k=0;k<3;k++){const t=tick*1.2+k*2,x=6+k*13+Math.round(Math.sin(t)*2),bl=Math.floor(t)%5===0,c=['#e8a050','#3b3b44','#f4f1ea'][k];a(P.out,x,-4,10,7);a(c,x+1,-3,8,5);a(P.out,x+1,-7,3,4);a(P.out,x+6,-7,3,4);a(c,x+2,-6,1,2);a(c,x+7,-6,1,2);if(!bl){a(P.out,x+2,-2,1,1);a(P.out,x+6,-2,1,1)}a('#f4b8c0',x+4,-1,1,1);a(P.out,x+9,-2+Math.round(Math.sin(t*2)),3,2)}}});// three kittens in a hay box
  items.push({y:816,d:()=>hayArt(g,P,166,816,0)},{y:806,d:()=>hayArt(g,P,200,790,1)});
  items.push({y:814,d:()=>{const a=A(g,740,770);for(let k=0;k<3;k++){a(P.out,k*12,-8,10,14);a('#c8c8d0',1+k*12,-7,8,12);a('#e8e8ec',1+k*12,-7,2,12);a(P.out,2+k*12,-11,6,3);a('#9a9aa4',3+k*12,-10,4,1)}}});// milk cans
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==BARN)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 // ---------------------------------------------------------------- out in the wheat, with Toby
 function fieldGround(g,P,tick){const R=RR,b=skyBands(),wc=wheatCol(),dk=dark();R(g,P.out,-300,-300,RW+600,RH+600);
  for(let i=0;i<5;i++)R(g,b[i],-300,-300+i*96,RW+600,96);R(g,b[4],-300,180,RW+600,60);
  const far=snowy()?['#dce6ee','#c8d4de']:season()===2?['#a89a50','#8a7a3a']:season()===1?['#d4a840','#b8902a']:['#6cb058','#4e9a48'];
  for(let x=-300;x<RW+300;x+=12){const h=240-Math.round((24+14*Math.sin(x/120)+8*Math.sin(x/47))/3)*3;R(g,far[1],x,h,12,300-h);R(g,far[0],x,h,12,6)}
  {const a=A(g,700,150);a(P.out,0,10,20,14);a('#c0402a',1,11,18,13);for(let r=0;r<6;r++)a(P.out,-1+r,10-r,22-r*2,1);a(P.out,22,4,6,20);a('#9a9aa4',23,5,4,19)}// the red barn far off, and its silo
  if(!dk&&!raining()&&!snowing()){const bx=Math.round((120+tick*6)%1100)-80,a=A(g,bx,40);a(P.out,0,0,14,16);for(let k=0;k<12;k++)a(['#e8574a','#f0d24a','#3a6ad0','#f4f1ea'][k%4],1+k,1,1,14);a(P.out,3,16,1,6);a(P.out,10,16,1,6);a(P.out,3,22,8,5);a('#a07448',4,23,6,3)}// a balloon drifting over
  R(g,wc[3],-300,300,RW+600,RH+300);
  for(let y=306,r=0;y<RH+40;y+=18,r++){const sway=Math.round(Math.sin(tick*1.3+r*.6)*1);
   if(snowy()){R(g,wc[1],-300,y,RW+600,12);continue}if(season()===2){R(g,wc[1],-300,y,RW+600,12);for(let x=-300+(r%2?12:0);x<RW+300;x+=24)R(g,wc[3],x,y+6,3,6);continue}
   R(g,wc[1],-300,y,RW+600,9);for(let x=-300+((r*7)%18);x<RW+300;x+=12){R(g,wc[2],x+sway*3,y-3-(r>20?3:0),6,6);R(g,wc[3],x,y+6,3,6)}}
  // the tracks: down the middle, and across
  const tr=snowy()?['#c8ced6','#dde2e8']:['#8a6a48','#a88a5e'];R(g,tr[0],400,330,160,RH);R(g,tr[0],-300,560,RW+600,90);R(g,P.out,397,330,3,230);R(g,P.out,560,330,3,230);
  for(const tx of [430,520])R(g,tr[1],tx,330,12,RH);for(const ty of [584,624])R(g,tr[1],-300,ty,RW+600,9);
  for(let i=0;i<30;i++)R(g,tr[1],400+((i*37)%150),340+((i*61)%540),6,3);
  R(g,P.out,380,856,200,44);R(g,'#c8b090',383,859,194,38);for(let k=0;k<6;k++)R(g,'#e0caa4',390+k*32,862,24,6);return true}// the gate at the bottom, back to town
 function critterArt(g,P,id,x,y,tick){const a=A(g,Math.round(x/3)*3,y),f=Math.floor(tick*3)%2,peek=Math.sin(tick*.8)>-.2;
  if(id==='hare'){a(P.out,-8,-10,14,9);a('#a07448',-7,-9,12,7);a('#c8a070',-7,-4,10,2);a(P.out,4,-16,7,8);a('#a07448',5,-15,5,6);a(P.out,5,-24,2,9);a(P.out,8,-24,2,9);a('#e8c0a8',5,-23,1,7);a(P.out,8,-13,1,1);a('#f4f1ea',-9,-8,3,3);return}
  if(id==='mouse'){a(P.out,-1,-30,2,30);a('#e0ac3a',-3,-34,6,6);a(P.out,-4,-16,8,6);a('#c8843a',-3,-15,6,4);a(P.out,-5,-18,3,3);a('#e8b0a0',-4,-17,1,1);a(P.out,3,-12,1,6);return}
  if(id==='pheasant'){a(P.out,-10,-10,16,8);a('#b8602a',-9,-9,14,6);a(P.out,4,-18,6,9);a('#2e6a4a',5,-17,4,6);a('#d8453f',6,-17,2,2);a('#f4f1ea',5,-12,4,1);for(let k=0;k<10;k++)a(P.out,-10-k,-8+Math.round(k*.3),1,1);a(P.out,-4,-2,1,4);a(P.out,0,-2,1,4);return}
  if(id==='fox'){a(P.out,-10,-10,18,8);a('#e07a2a',-9,-9,16,6);a('#f4f1ea',2,-5,6,2);a(P.out,6,-16,8,8);a('#e07a2a',7,-15,6,6);a(P.out,7,-19,2,4);a(P.out,11,-19,2,4);a(P.out,13,-12,2,2);a(P.out,-18,-10,9,6);a('#e07a2a',-17,-9,7,4);a('#f4f1ea',-17,-9,2,4);for(const lx of [-7,-3,3,6])a(P.out,lx,-2,2,4);return}
  if(id==='ladybird'){a('#4a8a3a',-1,-26,2,26);a(P.out,-4,-22,8,6);a('#d8453f',-3,-21,6,4);a(P.out,-1,-21,1,4);a(P.out,-3,-19,1,1);a(P.out,2,-20,1,1);a(P.out,-2,-24,4,2);return}
  if(id==='hedgehog'){a(P.out,-9,-9,16,9);a('#7a5a3a',-8,-8,14,7);for(let k=0;k<6;k++)a('#5a3a26',-7+k*2,-9+(k%2),1,3);a(P.out,6,-6,5,5);a('#c8a070',7,-5,3,3);a(P.out,10,-4,1,1);return}
  if(id==='deer'){a(P.out,-12,-24,20,10);a('#b07a4a',-11,-23,18,8);a('#f4f1ea',-12,-22,3,3);for(const lx of [-10,-6,3,6])a(P.out,lx,-14,2,14);a(P.out,6,-34,6,12);a('#b07a4a',7,-33,4,10);a(P.out,7,-40,8,8);a('#b07a4a',8,-39,6,6);a(P.out,12,-37,1,1);a(P.out,14,-35,2,2);a(P.out,7,-42,2,3);a(P.out,12,-42,2,3);return}
  if(id==='skylark'){const up=Math.round(Math.sin(tick*2)*4);a(P.out,-4,-8+up,9,5);a('#a07448',-3,-7+up,7,3);a(P.out,-8+(f?0:2),-12+up+(f?0:4),6,3);a(P.out,3-(f?0:2),-12+up+(f?0:4),6,3);a(P.out,4,-10+up,3,3);a('#c8a070',4,-9+up,2,1);if(f){a(P.out,8,-14+up,2,2);a(P.out,11,-16+up,1,3)}return}
  if(id==='quail'){a(P.out,-6,-8,12,8);a('#9a7a5a',-5,-7,10,6);for(let k=0;k<3;k++)a('#f4f1ea',-4+k*3,-5,1,1);a(P.out,4,-12,5,5);a('#9a7a5a',5,-11,3,3);a(P.out,6,-15,1,3);a(P.out,7,-16,2,1);return}
  if(id==='swallowtail'){const w=f?6:3;a(P.out,-1,-28,2,8);a(P.out,-1-w,-30,w,6);a('#f0d24a',-w,-29,w-1,4);a(P.out,1,-30,w,6);a('#f0d24a',2,-29,w-1,4);a('#3a6ad0',-w+1,-26,1,1);a(P.out,-2,-24,1,4);a(P.out,1,-24,1,4);return}}
 function fieldLayer(g,P,tick,front,py){const items=[],HP=HP0(),c=CRIT[critterToday];
  if(c&&!found)items.push({y:c[1],d:()=>critterArt(g,P,critterToday,c[0],c[1],tick)});
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==FIELD)continue;items.push({y:p.y+20,d:()=>drawWho(g,P,id,p,tick)})}
  if(!there('toby','drive'))items.push({y:620,d:()=>tractorArt(g,P,720,620,tick,false)});
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();
  if(front){const R=RR,wc=wheatCol();if(!snowy()&&season()!==2)for(let x=-300;x<RW+300;x+=12)if(x<400||x>560)R(g,wc[2],x+Math.round(Math.sin(tick*1.3+x)*1)*3,RH-18,6,18);weatherFx(g,P,tick,RW,RH)}}
 // ---------------------------------------------------------------- the hayloft
 function loftGround(g,P,tick){const R=RR,b=skyBands(),wc=wheatCol(),dk=dark();R(g,P.out,-300,-300,RW+600,RH+600);
  R(g,'#7c2018',60,0,RW-120,420);for(let x=60;x<RW-60;x+=30){R(g,'#6a1810',x,0,3,420);R(g,'#9c3020',x+3,0,3,420)}// the inside of the roof
  for(let r=0;r<14;r++){R(g,P.out,60+r*14,0+r*30,9,30);R(g,P.out,RW-69-r*14,0+r*30,9,30)}// the rafters
  R(g,P.out,60,36,RW-120,15);R(g,'#5a2a18',60,39,RW-120,9);// the beam the owl sits on
  // the big loft door, swung open on the fields
  R(g,P.out,327,57,306,366);for(let i=0;i<5;i++)R(g,b[i],330,60+i*40,300,40);R(g,b[4],330,260,300,20);
  if(!dk&&!raining()&&!snowing())for(const [cx,cy] of [[380,90],[540,130]]){const x=Math.round((cx+tick*6)%340)+300;if(x<612)R(g,'#ffffff',x,cy,Math.min(54,630-x),12)}
  if(dk)for(let i=0;i<20;i++)R(g,'#f0ecd8',336+((i*67)%288),66+((i*41)%180),3,3);
  const far=snowy()?['#dce6ee','#c8d4de']:season()===2?['#a89a50','#8a7a3a']:season()===1?['#d4a840','#6cb058']:['#6cb058','#4e9a48'];
  for(let x=330;x<630;x+=6){const h=280-Math.round((10+8*Math.sin(x/40))/3)*3;R(g,far[0],x,h,6,140)}for(let y=290;y<420;y+=14)R(g,wc[(y/14|0)%2?1:2],330,y,300,7);
  for(let x=330;x<630;x+=36)R(g,'#5a7a3a',x,282+((x*7)%12),3,8);// hedges on the hill
  R(g,'#9a9aa4',600,200,18,80);R(g,'#c0402a',560,240,36,40);// the silo and a neighbour's barn far off
  R(g,P.out,327,420,306,6);R(g,'#5a3a26',330,420,300,3);R(g,P.out,327,57,9,366);R(g,P.out,624,57,9,366);
  R(g,P.out,264,60,63,360);boards(A(g,267,63),0,0,19,118,'#c0402a','#9c3020','#d85a40');R(g,'#f4f1ea',267,63,57,6);R(g,'#f4f1ea',267,411,57,6);// the door, swung back on its hinge
  R(g,P.out,469,0,22,60);R(g,'#5a5660',472,0,16,48);R(g,P.out,462,48,36,12);R(g,'#8a8a94',465,51,30,6);// the hay pulley
  // the loft floor, boards with straw
  for(let y=426;y<RH-36;y+=24){R(g,'#8a6a40',60,y,RW-120,24);R(g,'#a0804e',60,y+3,RW-120,18);R(g,'#b8965e',60,y+3,RW-120,3)}for(let i=0;i<140;i++)R(g,i%3?'#d8b860':'#c8a040',60+((i*173)%840),430+((i*89)%430),9,3);
  R(g,P.out,0,0,63,RH);R(g,P.out,RW-63,0,63,RH);R(g,'#5a2a18',36,0,27,RH);R(g,'#5a2a18',RW-63,0,27,RH);
  R(g,P.out,420,RH-60,120,60);R(g,'#1a1010',426,RH-54,108,54);for(let k=0;k<3;k++){R(g,'#a07448',430,RH-50+k*16,100,6)}return true}// the hole the ladder comes up through
 function loftLayer(g,P,tick,front,py){const items=[],dk=dark()||dusk(),R=RR;
  items.push({y:300,d:()=>{
   const a=A(g,180,12),blink=Math.floor(tick*.7)%7===0,turn=Math.floor(tick*.2)%3===1;if(!(minute()>=1200||minute()<300)){a(P.out,0,0,14,16);a('#e8d8b4',1,1,12,14);a('#f4f1ea',2,2,10,8);a(P.out,3,4,3,3);a(P.out,8,4,3,3);if(!blink){a('#3b2b3a',4,5,1,1);a('#3b2b3a',9,5,1,1)}else{a('#c8a070',3,5,3,1);a('#c8a070',8,5,3,1)}a('#c8a070',6,8,2,2);for(let k=0;k<3;k++)a('#c8a070',2+k*4,11,2,3);a(P.out,3,16,2,2);a(P.out,9,16,2,2);if(turn)a('#e8d8b4',1,1,4,2)}
    else{a('rgba(0,0,0,.12)',0,14,14,2)}// the barn owl on the beam, asleep with one eye open; off hunting at night
   if(season()<3&&!raining())for(let k=0;k<3;k++){const t=tick*.9+k*2.2,x=720+Math.round(Math.sin(t)*90)+k*30,y=60+Math.round(Math.cos(t*1.3)*40)+k*20,s=A(g,x,y),w=Math.floor(tick*6+k)%2;s(P.out,-3,0,7,3);s('#2a3a6a',-2,0,5,2);s('#d8453f',2,0,2,1);s(P.out,w?-7:-6,w?-2:1,5,2);s(P.out,w?3:2,w?-2:1,5,2);s(P.out,-5,2,2,2);s(P.out,-6,3,1,2)}// swallows looping under the roof
   if(season()<3){const n=A(g,760,40);n(P.out,0,0,16,6);n('#8a6040',1,1,14,4);for(let k=0;k<3;k++){n(P.out,3+k*4,-3,3,3);n('#f0d24a',4+k*4,-2,1,1)}}}});// their mud nest, with three beaks in it
  items.push({y:700,d:()=>{for(let r=0;r<16;r++){const w=Math.round(Math.sqrt(1-((r-16)/16)**2)*150);R(g,P.out,713-w-3,520+r*12,w*2+6,12);R(g,r%2?'#e0c060':'#d0b050',713-w,520+r*12,w*2,12);for(let k=0;k<w*2;k+=18)R(g,'#c8a040',713-w+k,522+r*12,3,9)}
   for(let k=0;k<6;k++)R(g,'#f0d888',600+k*40,524+((k*5)%20),18,6)}});// the big heap of loose hay you can jump into
  items.push({y:520,d:()=>{const a=A(g,96,450);for(let k=0;k<2;k++){a(P.out,k*24,0,22,14);a('#d8b860',k*24+1,1,20,12);a('#f0d488',k*24+1,1,20,2);for(let i=0;i<4;i++)a('#b89838',k*24+3+i*5,3,1,11)}a(P.out,12,-14,22,14);a('#d8b860',13,-13,20,12);a('#f0d488',13,-13,20,2)}});// stacked square bales
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();
  if(front){if(dk)for(let k=0;k<6;k++){g.fillStyle='rgba(255,230,160,.05)';g.fillRect(330,60,300,360)}
   for(let k=0;k<12;k++){const t=(tick*.05+k*.083)%1;R(g,'rgba(255,240,200,.6)',350+((k*67)%260)+Math.round(Math.sin(tick+k)*6),420-Math.round(t*300),3,3)}}}// dust in the light from the door
 // ---------------------------------------------------------------- little moments
 function vigSky(g,t,hz){const R=RR,b=skyBands();for(let i=0;i<5;i++)R(g,b[i],0,i*(hz/5),960,hz/5+1)}
 function vigMilk(g,P,HP,t){const R=RR;R(g,'#7c2018',0,0,960,300);for(let x=0;x<960;x+=30){R(g,'#6a1810',x,0,3,300);R(g,'#9c3020',x+3,0,3,300)}R(g,'#5a2a18',0,30,960,18);
  R(g,'#a0804e',0,300,960,180);for(let i=0;i<60;i++)R(g,i%3?'#d8b860':'#c8a040',(i*157)%960,306+((i*71)%170),9,3);
  R(g,P.out,0,180,180,12);R(g,'#f4f1ea',0,183,180,6);R(g,P.out,174,90,12,240);// the stall rail
  const a=A(g,0,0);g.save();g.translate(0,0);g.scale(2,2);cloverCow(g,P,210,190,t,0,false);g.restore();
  const swish=Math.floor(t*2)%2;R(g,P.out,250,234+swish*6,9,60);
  sitting(g,HP,look('ada'),620,372,t,true);// Ada on her stool, showing you
  const lvl=Math.min(9,Math.floor(t*1.2)),p=A(g,500,330);p(P.out,0,0,24,24);p('#c8c8d0',1,1,22,22);p('#e8e8ec',1,1,4,22);p(P.out,-2,-2,28,3);p('#ffffff',1,22-lvl*2,22,lvl*2);if(Math.floor(t*4)%2){p('#ffffff',8,-14,2,10);p('#ffffff',14,-12,2,8)}// the pail filling, a squirt at a time
  const k=A(g,780,330);k(P.out,0,0,10,8);k('#e8a050',1,1,8,6);k(P.out,1,-3,3,3);k(P.out,6,-3,3,3);k(P.out,9,2,6,2);if(Math.floor(t)%3===0){k('#f4b8c0',4,5,2,2)}// a kitten waiting for a drop
  R(g,'#f4f1ea',806,316,6,6)}
 function vigLambs(g,P,HP,t){const R=RR,gr=grass();vigSky(g,t,200);for(let x=0;x<960;x+=12){const h=200-Math.round((20+12*Math.sin(x/90))/3)*3;R(g,'#6cb058',x,h,12,40)}R(g,gr[1],0,220,960,260);for(let i=0;i<80;i++)R(g,i%2?gr[2]:gr[0],(i*137)%960,224+((i*53)%250),9,3);
  for(let k=0;k<20;k++){R(g,P.out,k*48,250,6,60)}R(g,P.out,0,262,960,6);R(g,'#f4f1ea',0,263,960,3);R(g,P.out,0,286,960,6);R(g,'#f4f1ea',0,287,960,3);// the pen fence behind
  HP.drawCharacter(g,look('rosa'),560,440,'front',false,'happy',t);const b=A(g,560,440);b(P.out,-16,-18,10,6);b('#f4f1ea',-15,-17,8,4);b('#e8e4dc',-15,-17,3,4);b(P.out,-19,-16,4,2);// Rosa tips the bottle
  g.save();g.translate(380,452);g.scale(3,3);sheepArt(g,P,0,0,t,1,true);g.restore();const wag=Math.floor(t*8)%2;R(g,P.out,330,382+wag*6,9,12);// a lamb, drinking, tail going like mad
  g.save();g.translate(760,460);g.scale(2.4,2.4);sheepArt(g,P,0,0,t*1.3,4,true);g.restore();// another, impatient
  if(Math.floor(t*2)%3===0){R(g,P.out,420,330,12,9);R(g,'#f4f1ea',423,333,6,3)}}
 function vigReel(g,P,HP,t){const R=RR;vigSky(g,t,300);for(let i=0;i<30;i++)R(g,'#f0ecd8',(i*131)%960,(i*47)%200,3,3);R(g,'#3a5a3a',0,300,960,180);for(let i=0;i<60;i++)R(g,'#2e4a2e',(i*137)%960,306+((i*53)%170),9,3);
  for(let k=0;k<24;k++){const x=k*42,y=40+Math.round(Math.abs(Math.sin(k*.5))*30);g.strokeStyle='rgba(0,0,0,.4)';R(g,Math.sin(t*3+k)>-.5?['#f6d890','#f8a8a0','#a8d8f0'][k%3]:'#8a7a50',x,y,9,9)}// lantern strings overhead
  sitting(g,HP,look('silas'),120,420,t,false);const cl=Math.floor(t*4)%2;if(cl)R(g,'#f6d890',140,330,6,6);
  const clem=A(g,820,430);HP.drawCharacter(g,look('clem'),820,430,'front',false,'happy',t);fiddleArt(clem,P,t);
  const ring=['ada','toby','rosa','gus'];ring.forEach((id,i)=>{const ang=t*1.6+i*Math.PI/2,x=480+Math.round(Math.cos(ang)*170),y=420+Math.round(Math.sin(ang)*36),bounce=Math.abs(Math.round(Math.sin(t*6+i)*2))*3;figure(g,HP,look(id),x,y-bounce,'side',true,t,Math.sin(ang)>0)});
  const ang=t*1.6+Math.PI/4,yx=480+Math.round(Math.cos(ang)*170),yy=420+Math.round(Math.sin(ang)*36),a=A(g,yx,yy-Math.abs(Math.round(Math.sin(t*6))*2)*3);// you, in the circle
  a(P.out,-5,-28,10,10);a('#f0c8a4',-4,-27,8,8);a('#6a4a3a',-4,-28,8,3);a(P.out,-2,-23,1,1);a(P.out,2,-23,1,1);a(P.out,-5,-18,10,12);a('#4a8fd0',-4,-17,8,10);a(P.out,-4,-6,3,6);a(P.out,1,-6,3,6)}
 function vig(g,P,HP,kind,t){return kind==='milk'?vigMilk(g,P,HP,t):kind==='lambs'?vigLambs(g,P,HP,t):vigReel(g,P,HP,t)}
 // ---------------------------------------------------------------- dispatch, lights and the way here
 function drawGround(g,sc,tick){const HP=HP0();if(!HP?.ready)return false;const P=HP.P;
  return sc===CITY?cityGround(g,P,tick):sc===FIELD?fieldGround(g,P,tick):sc===LOFT?loftGround(g,P,tick):sc===STORE?storeGround(g,P):sc===BAKERY?bakeGround(g,P):sc===GRANGE?grangeGround(g,P):barnGround(g,P)}
 function drawLayer(g,sc,tick,front,py){const HP=HP0();if(!HP?.ready)return;const P=HP.P;
  return sc===CITY?cityLayer(g,P,tick,front,py):sc===FIELD?fieldLayer(g,P,tick,front,py):sc===LOFT?loftLayer(g,P,tick,front,py):sc===STORE?storeLayer(g,P,tick,front,py):sc===BAKERY?bakeLayer(g,P,tick,front,py):sc===GRANGE?grangeLayer(g,P,tick,front,py):barnLayer(g,P,tick,front,py)}
 function lamps(sc){const n=night(),dk=dark();
  if(sc===FIELD)return [];if(sc===LOFT)return [{type:'glow',x:480,y:240,r:60,c:'255,240,200',a:dk?.08:.3}];
  if(sc===STORE)return [{type:'glow',x:166,y:500,r:16,c:'255,160,90',a:dk||season()===3?.45:.12,core:true},{type:'glow',x:480,y:100,r:14,c:'255,230,180',a:.22}];
  if(sc===BAKERY)return [{type:'glow',x:815,y:500,r:18,c:'255,160,80',a:minute()>=300&&minute()<1080?.5:.1,core:true},{type:'glow',x:480,y:100,r:14,c:'255,230,190',a:.2}];
  if(sc===GRANGE)return [{type:'glow',x:480,y:300,r:30,c:'255,220,160',a:n||hoedown()?.4:.15},{type:'glow',x:480,y:60,r:20,c:'255,230,190',a:.2}];
  if(sc===BARN)return [{type:'glow',x:312,y:90,r:12,c:'255,215,150',a:n?.55:.2,core:n},{type:'glow',x:712,y:90,r:12,c:'255,215,150',a:n?.55:.2,core:n}];
  const out=grew('lanterns')?LANTERNS.map(([x,y])=>({type:'glow',x:x+12,y:y-50,r:12,c:'255,215,150',a:n||foggy()?.5:.12,core:n})):[];
  out.push({type:'glow',x:240,y:400,r:20,c:'255,210,140',a:roomOpen(STORE)&&dk?.35:.08},{type:'glow',x:645,y:400,r:22,c:'255,200,220',a:roomOpen(BAKERY)&&dk?.35:.08},{type:'glow',x:1040,y:380,r:28,c:'255,215,150',a:n||hoedown()?.42:.1},{type:'glow',x:1450,y:390,r:22,c:'255,215,150',a:roomOpen(BARN)&&dk?.3:.06});
  if(n||dusk()||hoedown())for(let k=0;k<8;k++)out.push({type:'glow',x:GAZEBO.x-100+k*28,y:GAZEBO.y-104,r:6,c:'255,225,170',a:.45});
  if(fest()?.id==='harvest'&&(n||dusk()))for(const [px,py] of [[600,690],[660,700],[420,612]])out.push({type:'glow',x:px,y:py-12,r:10,c:'255,170,80',a:.5,core:true});
  if(fest()?.id==='fair'&&(n||dusk()))out.push({type:'glow',x:1380,y:900,r:90,c:'255,220,180',a:.3});
  return out}
 const unlocked=()=>C().told||(T().cor?.visits||0)>=AFTER;
 function tick(){const s=C();if(!s.told&&(T().cor?.visits||0)>=AFTER&&T().st==='open'){s.told=true;api.save();
  api.notify('🗺️ Skye has mapped the way to Bramblefield, a farm town with a red barn, a county fair and fields of gold as far as you can see! Bramblefield is on the departures board at the Skyport now.')}}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,navSig,handle,spot,fest,weather,albumHtml,keepsakes,todayLine,unlocked,tick,CITY,C,M:C,schedule:id=>SCHED.find(r=>r[1]===id)?.[3]||''}}
// ---------------------------------------------------------------- keepsakes in the cottage
function drawKeepsake(g,kind,x,y){const HP=root.HearthPixel,P=HP?.P;if(!P||typeof kind!=='string'||!kind.startsWith(PREFIX))return false;
 const a=(c,ax,ay,w,h)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(x+ax*3,y+ay*3,w*3,h*3)};
 const sh=r=>{g.fillStyle='rgba(53,94,75,.2)';g.beginPath();g.ellipse(x,y+2,r,r*.28,0,0,Math.PI*2);g.fill()};
 const [,,group,...rest]=kind.split('-'),id=rest.join('-');
 if(group==='flower'){const f=FLOWERS.find(v=>v[0]===id);if(!f)return false;const c=f[2];sh(22);// a pressed flower in a little oak frame
  a(P.out,-9,-24,18,22);a('#a07448',-8,-23,16,20);a('#f6efdc',-6,-21,12,16);a('#cfa070',-8,-23,16,1);a(P.out,-1,-2,2,2);
  a('#5a8a3a',0,-14,1,8);a('#5a8a3a',-3,-10,3,1);a('#5a8a3a',1,-12,3,1);
  if(id==='bluebell'||id==='foxglove'){for(let k=0;k<4;k++){a(c,-2+(k%2)*3,-19+k*2,2,2)}return true}
  if(id==='wheat'){for(let k=0;k<5;k++){a('#d8a840',-1,-20+k*2,1,2);a('#d8a840',1,-19+k*2,1,2)}return true}
  a(c,-3,-19,6,5);a(c,-2,-20,4,7);a(id==='daisy'?'#f0d24a':id==='poppy'?'#3b2b3a':'#f6e08a',-1,-18,2,2);return true}
 if(group==='fest'){sh(26);
  if(id==='maypole'){a(P.out,-1,-30,2,28);a('#f4f1ea',0,-30,1,28);a(P.out,-8,-4,16,4);a('#a07448',-7,-3,14,2);for(const [dx,c] of [[-6,'#e8574a'],[-3,'#3a6ad0'],[3,'#f0d24a'],[6,'#5aa86a']]){for(let k=0;k<8;k++)a(c,Math.round(dx*k/8),-28+k*3,1,1)}a(P.out,-3,-33,6,4);a('#f4a7c0',-2,-32,4,2);return true}// a little maypole
  if(id==='fair'){a(P.out,-8,-26,16,16);a('#3a6ad0',-7,-25,14,14);a('#f0d24a',-4,-22,8,8);a('#3a6ad0',-2,-20,4,4);a(P.out,-6,-11,5,10);a('#3a6ad0',-5,-10,3,9);a(P.out,1,-11,5,10);a('#3a6ad0',2,-10,3,9);a('#f4f1ea',-5,-3,3,1);return true}// a blue ribbon from the County Fair
  if(id==='harvest'){a(P.out,-9,-14,18,13);a('#e07a2a',-8,-13,16,11);a('#f0a040',-7,-13,3,10);a('#b85a1a',-1,-13,1,11);a(P.out,-1,-18,3,5);a('#5a7a2a',0,-18,2,4);a('#f6d890',-5,-9,3,2);a('#f6d890',2,-9,3,2);a('#f6d890',-4,-5,8,1);return true}// a carved pumpkin
  if(id==='sleigh'){a(P.out,-10,-14,20,8);a('#c0402a',-9,-13,18,6);a('#e8574a',-9,-13,18,1);a(P.out,6,-20,5,12);a('#c0402a',7,-19,3,10);a(P.out,-12,-6,24,2);a('#c89a3a',-11,-6,22,1);a(P.out,-12,-8,2,3);a('#2e7a42',-6,-16,6,3);a('#d8453f',-4,-16,2,1);return true}// a toy sleigh with a sprig of holly
  return false}
 if(group==='quilt'){sh(30);a(P.out,-14,-30,28,26);const q=['#d8453f','#f0d24a','#3a6ad0','#5aa86a','#f4a7c0','#f4f1ea'];for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++)a(q[(xx+yy*2)%6],-13+xx*6+1,-29+yy*6+1,6,6);a('#f4f1ea',-13,-29,26,1);a(P.out,-16,-4,32,2);a('#8a5a3a',-15,-3,30,1);for(const px of [-15,13])a(P.out,px,-32,2,30);a(P.out,-16,-32,32,2);return true}// the Grange quilt on a little rack
 return false}
// a farmhouse for a Bramblefield friend who moves to Maplewood
function drawHome(g,P,o,tick,{A,night}){const a=A(g,o.x-99,o.y-189),id=o.id,p=PEOPLE[id];if(!p)return false;
 const C={ada:['#c0402a','#9c3020','#f4f1ea'],toby:['#f4f1ea','#dcd8d0','#2e6a4a'],marigold:['#f6e8cc','#e0ccaa','#d8728a'],silas:['#f0d8a0','#d8bc80','#8a5a3a'],rosa:['#a8d0e8','#80b0d0','#f4f1ea'],gus:['#b86e44','#9a5434','#2e6a4a'],clem:['#f4f1ea','#dcd8d0','#2e5a8a']}[id]||['#f4f1ea','#dcd8d0','#c0402a'];
 a(P.p3,6,56,54,6);for(let i=0;i<8;i++)a(P.p2,8+i*7,58,3,2);
 if(!o.built){a(P.out,8,40,50,18);a(C[0],9,41,48,17);for(let k=0;k<48;k+=5)a(C[1],9+k,41,1,17);for(const px of [8,32,57])a(P.out,px,20,1,38);a(P.out,8,24,50,1);a(P.out,8,34,50,1);return true}// boards going up, in scaffolding
 a(P.out,10,22,46,36);a(C[0],11,23,44,35);for(let k=0;k<44;k+=5)a(C[1],11+k,23,1,35);// board-and-batten walls
 for(let r=0;r<12;r++){a(P.out,8+r*2,21-r,50-r*4,2);a(r%2?'#5a5660':'#6a6670',9+r*2,22-r,48-r*4,1)}a(P.out,40,4,6,10);a('#b8604a',41,5,4,9);// a tin roof and a chimney
 for(const wx of [15,41]){a(P.out,wx,30,10,10);a(night()?P.gold2:'#8ed0e0',wx+1,31,8,8);a(P.out,wx+5,31,1,8);a(P.out,wx+1,35,8,1);a(C[2],wx-2,30,2,10);a(C[2],wx+10,30,2,10)}// shuttered windows
 a(P.out,28,42,10,16);a(C[2],29,43,8,15);a(P.gold,35,51,1,2);a(P.out,6,40,54,2);a('#f4f1ea',7,40,52,1);for(const px of [8,24,40,56])a(P.out,px,42,2,14);a(P.out,24,56,18,3);a('#cfa070',25,56,16,2);// a porch and steps
 if(id==='ada'){a(P.out,48,50,10,8);a('#f4f1ea',49,51,8,6);a('#3b3b44',50,51,3,3);a(P.out,56,48,4,4);a('#f4f1ea',57,49,2,2)}// a calf in the yard
 if(id==='toby'){a(P.out,44,50,14,8);a('#d8453f',45,51,12,5);a(P.out,46,56,4,4);a(P.out,53,54,5,5);a('#3b3b44',54,55,3,3)}// a little red tractor
 if(id==='marigold'){a(P.out,12,46,10,6);a('#c8883a',13,47,8,4);a('#7b2d5a',15,47,4,1);a(P.out,14,44,6,2)}// a pie cooling on the sill
 if(id==='silas'){a(P.out,46,46,10,12);a('#f0d8a0',47,47,8,10);a('#ffffff',47,47,8,1);a('#ffffff',47,51,8,1);a(P.out,45,45,12,2);for(let k=0;k<3;k++)a('#f0d24a',44+k*5,42-k,1,1)}// a beehive and a bee or two
 if(id==='rosa'){a(P.out,46,52,12,6);a('#f4f1ea',47,53,10,4);a(P.out,56,50,4,4);a('#3b3b44',57,51,2,2)}// a lamb asleep by the steps
 if(id==='gus'){a(P.out,44,48,8,10);a('#8a5a3a',45,49,6,8);a(P.out,52,48,8,10);a('#8a5a3a',53,49,6,8);a('#d8453f',46,52,4,2)}// two rocking chairs
 if(id==='clem'){a(P.out,46,40,8,10);a('#a0522d',47,41,6,6);a('#3b2b3a',49,43,2,2)}// a fiddle in the window
 return true}
root.HearthBramblefield={ID,PREFIX,KEY,PEOPLE,KEEPSAKES,FESTS,GROW,FLOWERS,CRITTERS,SIGHTS,HONEY,SEEDS,BREADS,FRUITS,CRUSTS,SCHED,AFTER,QUILT_DAYS,clean,setup,drawKeepsake,drawHome};
})(typeof window!=='undefined'?window:globalThis);
