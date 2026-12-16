/* Hearth & Harbor v6.0 — Meridian: the second city the Skylark flies to.
 *   A big city of brick and brownstone on a river. The Skylark lands on Pier 9, and Juniper Square is a short walk up:
 *   Iris Kim's café, the Corner Cup (latte art you take home on a mug); the old Starlight Theatre, where Felix Abernathy
 *   runs the shows; and Second Chapter Books, Nadia Okafor's bookshop, where Biscuit the bulldog keeps watch.
 *   Three rooms to walk into, a little subway to ride, the tower to climb, residents who keep their own hours and
 *   duck indoors when it rains, four festivals a year, keepsakes for your cottage, and a square that changes the
 *   more often you visit. Friendships grow slowly, at most a few hearts a day, so a close friend takes many visits.
 *   Skye maps the way here after a few visits to Sunspire.
 * The Skyport module (skyport-v59.js) owns the people, hearts and moving to Maplewood; this file adds Meridian's
 * people to it and draws and runs the city. Saved inside state.skyport as .mer. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const ids=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&(!ok||ok(x))))].slice(0,60):[];
// ---------------------------------------------------------------- content
const AFTER=3;// Skye maps the way to Meridian after this many days in Sunspire
const PEOPLE={
 iris:{city:'meridian',name:'Iris Kim',first:'Iris',role:'café owner',icon:'☕',extra:['sp-mr-latte','☕ Make a latte'],skin:'#f0c8a4',hair:'#221c24',outfit:'#4a8fd0',kind:'apron',style:0,
  likes:'milk',likeName:'a bottle of Maplewood milk',
  lines:['“First coffee is free if you tell me something nice. The second one, you have to tell me something true.”','“I know every regular by their order. You’re becoming a ‘little oat latte, extra foam’. It’s a compliment.”',
   '“The city wakes up at six. I wake up at five, so I can be ready to love it.”','“Steam the milk until it sounds like rain on a window. Not a storm. Rain.”','“See the man by the window? Thirty years, same table. He proposed to his wife at it, and she said ‘finish your coffee first’.”'],
  chapters:['Iris taps a dented copper kettle on the shelf. “This was my halmeoni’s. She ran a tiny tea stall by the subway for forty years. When I opened this place she came on the very first morning, ordered a tea, and told me it was too weak.” Iris smiles. “It was too weak.”',
   'Iris wipes the same spot on the counter three times. “I used to work up in the Tower. Good money, a window with a view, and I was miserable. One morning I came in here for a coffee, and the old owner said he was selling up. I bought the café instead of the coffee.”',
   'Iris slides a cup across to you with a little Skylark drawn in the foam. “I practise new pictures for my regulars. You’re the only one who flies in.” She looks out at the street. “Sometimes I think about a slower place. Mornings with birds instead of buses.”'],
  invite:'“A café in Maplewood?” Iris laughs, then stops wiping the counter. “With an orchard down the lane, and milk from a real cow?” She takes off her apron and folds it very carefully. “My halmeoni always said I’d end up somewhere green. Find me a corner where people walk past in the morning. I’ll bring the kettle.”',
  home:['“The birds start at five here too. They’re much better company than the buses.”','“Your neighbours drink their coffee black and strong. I’m slowly converting them to foam.”','“I drew a fox in somebody’s latte and they cried. Happy crying. Maplewood is very emotional.”','“I miss the noise of the city some nights. Then the frogs start up and I forget.”'],
  gift:['A mug with a tiny Skylark painted on it','A paper bag of her best coffee beans','A jar of honey and cinnamon syrup'],
  house:'A narrow brick house with a striped awning and a window seat, just right for the smell of coffee in the morning.'},
 felix:{city:'meridian',name:'Felix Abernathy',first:'Felix',role:'stage manager',icon:'🎭',extra:['sp-mr-show','🎭 Ask about the show'],skin:'#e9bf9c',hair:'#d0a24c',outfit:'#8a3a4a',kind:'sweater',style:1,
  likes:'bread',likeName:'a loaf of Maplewood bread',
  lines:['“Every show has a moment where something goes wrong. The trick is to make it look like the best part.”','“I’ve worn this scarf to every opening night for twelve years. It has never been washed. It is lucky.”',
   '“Darling! You look like somebody who has never been on a stage. We can fix that.”','“The Starlight is a hundred years old. The ghost in the balcony is only sixty, so he’s still learning.”','“I tell everybody where to stand, and then I stand in the dark and panic very quietly. That’s stage managing.”'],
  chapters:['Felix shows you a ticket stub, soft as cloth from being folded. “My first show. I was seven. I sat right up in the gods and watched a man fly across the stage on a wire, and I decided I would live in a theatre. It turns out you can, if you sleep in the costume room.”',
   'Felix sits on the edge of the stage with his legs dangling. “I trained as an actor. I was terrible. A wonderful voice, and I couldn’t remember a single line.” He laughs. “But I remembered everybody else’s. So now I whisper them from the wings, and every actor in the city owes me a sandwich.”',
   'Felix takes off his lucky scarf and wraps it round your neck. “Opening night tradition. Somebody who believes in the show wears the scarf.” He looks round the empty theatre. “I’ve always wanted to put on a show somewhere small, where the whole town comes. Just once.”'],
  invite:'Felix gasps so loudly that a stagehand drops a ladder. “Maplewood has a stage? A village hall? A barn, at the very least?” He clutches his scarf. “A whole town in the audience. Children on their parents’ shoulders. Yes. Yes! Find me somewhere with a porch. I need somewhere to rehearse in front of the neighbours.”',
  home:['“I’m putting on a play with the village children. It’s about a goose. The goose is magnificent.”','“Nobody here locks their doors. I keep walking into the wrong houses and being given cake.”','“The stars here are so bright, I keep thinking somebody left the lights on.”','“I rehearse in the orchard. Apple trees are a very forgiving audience.”'],
  gift:['A ticket stub from his first show, framed','A tiny paper theatre with fold-out actors','A tin of the Starlight’s famous butter mints'],
  house:'A tall red-brick house with a porch for rehearsing on, and a star painted over the door.'},
 nadia:{city:'meridian',name:'Nadia Okafor',first:'Nadia',role:'bookseller',icon:'📚',extra:['sp-mr-books','📚 Browse the books'],skin:'#7c4a33',hair:'#1b1416',outfit:'#3f8a6a',kind:'dress',style:3,
  likes:'apple',likeName:'a crisp Maplewood apple',
  lines:['“A bookshop is a room full of people who are very good at waiting for you.”','“Biscuit has read none of these books, but he has opinions about all of them.”',
   '“If you can’t decide, take the one with the most creases. Somebody loved it.”','“I don’t sell books, really. I match them. Like matchmaking, with fewer weddings.”','“Rainy days are my busiest. Everyone runs in out of the rain, and then they’re trapped. With books. Wonderful.”'],
  chapters:['Nadia opens a battered notebook full of tiny handwriting. “Every book I’ve read since I was eight. Two thousand, three hundred and six. My father started me on it. He said a life is easier to remember if you write down what you read.”',
   'Nadia straightens a stack of books that is already straight. “This shop nearly closed, three winters ago. A big bookshop opened two streets away. The next Saturday the whole street came in, every one of them, and bought a book. Even Felix. Felix doesn’t read.” She laughs. “He bought a cookbook.”',
   'Nadia hands you a thin book with a ribbon in it. “I wrote this. Nobody knows. It’s a little story about a girl who keeps a lighthouse full of books.” She looks out of the window. “I’d like to write the next one somewhere quiet. Somewhere with a lake.”'],
  invite:'Nadia closes the book she’s holding, very slowly. “Maplewood. There’s a library? And a lake, and quiet afternoons?” She scratches Biscuit behind the ears. “Biscuit, how do you feel about the countryside?” Biscuit sneezes. “That’s a yes. Find us a spot with a good window seat. I have a book to finish.”',
  home:['“I finished a whole chapter yesterday. The lake keeps giving me ideas.”','“Biscuit has made friends with every dog in the village, and two of the cats.”','“I started a little lending shelf on my porch. Somebody left me a jar of jam in return.”','“The library here is small, and perfect. I go in just to smell it.”'],
  gift:['A secondhand book she picked out just for you','A bookmark woven from green ribbon','A note from Biscuit, signed with a paw print'],
  house:'A little brownstone with a bay window full of books, and a doorstep just wide enough for a bulldog.'},
 // v6.2: the neighbours at the Larkspur, the apartment block on the east side of Juniper Square
 walt:{city:'meridian',name:'Walt Duffy',first:'Walt',role:'building super',icon:'🔧',extra:['sp-mr-walt','🔧 Lend Walt a hand'],skin:'#d8a888',hair:'#e8e2dc',outfit:'#4a6a8a',kind:'overalls',style:4,
  likes:'fish',likeName:'a fresh Maplewood fish',
  lines:['“Forty-one apartments, one boiler, and me. The boiler and I have an understanding. I don’t kick it, and it doesn’t quit.”','“Pigeons get a bad name. They pair up for life, you know. That’s more than you can say for most toasters.”',
   '“Up at five, fishing by six. The river doesn’t care what anybody’s rent is.”','“If a tap drips anywhere in the Larkspur, I hear it from the basement. My daughter says that’s a problem, not a gift.”','“Priya practises on the fourth floor, and the whole building goes quiet to listen. Even the lift.”'],
  chapters:['Walt unhooks a ring of keys from his belt, heavy as a horseshoe. “One for every door in the Larkspur. My father was the super here before me. I learned to fix a radiator before I learned to ride a bike. I still can’t ride a bike.”',
   'Walt shows you a photo tucked inside his cap: a little rowing boat with a red stripe. “The Josephine. Mine and my brother’s, when we were boys. We fished off Pier 9 every morning before school. He moved down the coast. I still go out at six and wave in his direction.”',
   'Walt sits on the lobby steps and looks up at the ceiling. “Thirty-eight years I’ve kept this place running. Every pipe, every bulb.” He turns his cap round in his hands. “Some days I think I’d like a little house of my own. A pond out the back. Nothing to fix but a fishing reel.”'],
  invite:'Walt takes his cap off. “Maplewood? There’s a pond?” He looks at the ring of keys on his belt for a long moment, then unclips it and sets it on the desk. “Marco can hold these till they find somebody. Find me a spot near the water. I’ll bring my tackle box and not much else.”',
  home:['“I fixed your neighbour’s gate this morning. Nobody asked me to. Old habits.”','“The fish here aren’t as clever as city fish. I almost feel bad for them.”','“I sent Marco a postcard. It said: Pond. Quiet. Come and visit.”','“No boiler to look after. I keep checking the shed anyway.”'],
  gift:['A hand-tied fishing fly in red and gold','A spare key to the Larkspur lobby, on a brass ring','A little wooden pigeon he whittled on the night shift'],
  house:'A tidy grey cottage with a tool shed, a bench by the door, and a fishing rod always leaning on the porch.'},
 priya:{city:'meridian',name:'Priya Raman',first:'Priya',role:'violinist',icon:'🎻',extra:['sp-mr-song','🎻 Ask for a song'],skin:'#a8704a',hair:'#1b1416',outfit:'#7a4a8a',kind:'dress',style:2,
  likes:'herb',likeName:'a bunch of fresh Maplewood mint',
  lines:['“Busking is the best practice there is. If you can hold a crowd at a subway entrance, you can hold anybody.”','“I play in the Starlight’s pit most nights. Nobody looks at the pit. That’s the freedom of it.”',
   '“My violin is older than this whole street. I call her Mrs Bellweather. Don’t ask why. She told me.”','“Walt says the radiators on my floor knock in time with my scales. I think he’s just being kind.”','“Mint tea before every show. My grandmother swore by it, and her voice could stop traffic.”'],
  chapters:['Priya opens her violin case. Inside the lid is a faded photo of a little girl holding a tiny violin. “That’s me, at four. My grandfather made me a violin out of a cigar box and a coat hanger. It sounded like a goose. I loved it more than anything.”',
   'Priya taps the coins in her open case. “I came to Meridian for a big orchestra audition, and I froze. I couldn’t play a note.” She shrugs. “That afternoon I played by the subway instead, because I didn’t have the fare home. A crowd stopped to listen. I never left.”',
   'Priya plays a slow, soft tune you haven’t heard before, then stops. “I wrote that. It’s for somewhere I haven’t been yet. Somewhere with crickets instead of car horns.” She smiles. “I’d love to play to a room where everybody knows everybody’s name.”'],
  invite:'Priya lowers her bow. “Maplewood? Where everybody knows everybody’s name?” She laughs, a little teary. “Then I can finally finish that song.” She snaps her case shut. “Find me a place with a big porch. I’ll play for whoever walks past.”',
  home:['“I played on my porch last night, and three neighbours brought their own chairs.”','“The crickets here keep perfect time. I’ve hired them.”','“The song is finished. It’s called Maplewood. Of course it is.”','“I teach the children on Saturdays. One of them has a cigar-box violin now.”'],
  gift:['A spare violin string, coiled in a little envelope','A recording of her song, on a tiny reel of tape','A tin of her grandmother’s mint tea'],
  house:'A cosy lilac house with a wide porch for playing on, and a music stand in the front window.'},
 marco:{city:'meridian',name:'Marco Bellini',first:'Marco',role:'newsstand owner',icon:'📰',extra:['sp-mr-paper','📰 Buy the Gazette'],skin:'#e0b090',hair:'#3a2a24',outfit:'#2e6c5a',kind:'sweater',style:0,
  likes:'egg',likeName:'a box of Maplewood eggs',
  lines:['“Every headline in this city crosses my counter before breakfast. I know who won the pie contest before the judges do.”','“A newspaper is just gossip that went to school.”',
   '“This kiosk has been in my family for three generations. My nonno sold papers here when the buses were pulled by horses.”','“Walt and I play chess every night. He has won four hundred and twelve games. I have won four hundred and eleven. I am due.”',
   '“Sunday frittata, every week, for the whole fourth floor. Eggs, onions, a little cheese, and a lot of patience.”'],
  chapters:['Marco pulls a yellowed newspaper from under the counter, wrapped in plastic. “On the day I was born, my nonno kept the front page. The headline is about an elephant who got out of the zoo. My mother still says I was the second most exciting thing that happened that day.”',
   'Marco straightens a stack of postcards. “When I was young I wanted to be a reporter. Big stories, far away. I got as far as the newsroom door.” He laughs. “Then my nonno got sick, and somebody had to open the kiosk. It turns out every story walks past here eventually.”',
   'Marco shows you a battered notebook. “Every good story anybody ever told me at this counter. Forty years of them.” He taps the cover. “One day I’d like to print a little paper of my own. A small one, for a town where the big news is whose hen laid the biggest egg.”'],
  invite:'Marco folds his newspaper very slowly. “Maplewood has no newspaper?” He stands up. “None at all? Then who tells everybody whose hen laid the biggest egg?” He puts on his cap. “Find me a corner with a good view of the street. The Maplewood Gazette starts the day I arrive.”',
  home:['“The first Maplewood Gazette is out. The headline is about your turnips.”','“The hens here lay beautiful eggs. My frittata has never been better.”','“Walt and I still play chess, by post. One move a week. It is very tense.”','“Nobody here has heard my stories before. I’m telling them all again.”'],
  gift:['The Gazette’s front page from the day you first flew in, framed','A little brass pencil sharpener shaped like his kiosk','His nonno’s Sunday frittata recipe, handwritten'],
  house:'A narrow green house with a striped awning, a bench out front, and a fresh newspaper on the step every morning.'},
 ruby:{city:'meridian',name:'Ruby Castillo',first:'Ruby',role:'dog walker',icon:'🐕',extra:['sp-mr-dogs','🐕 Walk the dogs with Ruby'],skin:'#c8906a',hair:'#c8643a',outfit:'#e8a03a',kind:'overalls',style:3,
  likes:'carrot',likeName:'a bunch of Maplewood carrots',
  lines:['“This is Pickle, that’s Duchess, and the little one is Captain. Captain is in charge. Nobody has told Captain he’s small.”','“I walk eleven dogs a day, in shifts. My legs are very strong and my coat is very hairy.”',
   '“Carrots are the best dog treat in the world. Crunchy, sweet, and Captain thinks he’s a rabbit.”','“Dogs know everything about a city. Which lamp post is popular, which bench has crumbs. I just follow them.”','“Biscuit from the bookshop has tried to impress Duchess four times. She’s playing it cool.”'],
  chapters:['Ruby kneels to untangle three leads at once. “I had a dog called Mango when I was little. A great big yellow thing. When we moved to the city he went to live on my uncle’s farm, and I cried for a week. Then I decided every dog in Meridian was going to be my dog.”',
   'Ruby laughs and brushes a muddy paw print off her knee. “I used to work in a bank. Six years at a desk, in a suit. One day a lady asked me to walk her dog on my lunch break. I came back two hours late and very happy. I quit that Friday.”',
   'Ruby watches the dogs sniffing round the fountain. “These dogs love the square, but they’ve never seen a field. Never chased a butterfly across a meadow.” She sighs. “I’d love to see Captain run as far as he wants, just once.”'],
  invite:'Ruby gasps, and all three dogs bark at once. “Maplewood has meadows? Real ones?” Captain spins in a circle. “Captain says yes. Captain says yes very loudly.” She grins. “Find me a place with a big garden and a gate that latches. I’ll start the first dog-walking service in the countryside.”',
  home:['“Captain chased a butterfly for an hour. He didn’t catch it. He doesn’t care.”','“Your neighbours keep asking me to walk their dogs. I’m in heaven.”','“Duchess rolled in something in the meadow. We don’t talk about it.”','“The carrots here are as big as my arm. The dogs think it’s their birthday.”'],
  gift:['A little knitted jumper, for any dog you meet','A photo of Pickle, Duchess and Captain in party hats','A tin of homemade carrot dog biscuits'],
  house:'A cheerful orange house with a big fenced garden, three dog beds on the porch, and a gate that latches.'}};
const PERSON_IDS=Object.keys(PEOPLE);
// v6.1: each Meridian friend's usual day, for the notice board and the People panel at home
const SCHED=[['☕','iris','Iris','the Corner Cup 7am to 7pm, lunch on the square 3pm to 4pm, and the theatre most evenings'],['🎭','felix','Felix','the square 10am to 1pm, rehearsals at the Starlight 1pm to 5pm, a coffee at 5, then the 7pm show from the wings'],
 ['📚','nadia','Nadia','Second Chapter Books 9am to 9pm, a walk round the fountain at noon'],
 ['🔧','walt','Walt','fishing off Pier 9 at dawn, odd jobs on the Larkspur steps all morning, the pigeons at noon, the Larkspur garden 1pm to 5pm, then the lobby desk and chess with Marco, or the Starlight’s 7pm show every other night'],
 ['🎻','priya','Priya','practising in the Larkspur lobby 8am to 10am, busking by the subway 10am to 2pm, the Corner Cup 2pm to 5pm, the fountain at 5, then the Starlight’s pit for the 7pm show'],
 ['📰','marco','Marco','the newsstand kiosk 6am to 6pm, with lunch by the pretzel cart at 1pm, a coffee at the Corner Cup at 6, then chess with Walt in the Larkspur lobby, or the Starlight’s 7pm show every other night'],
 ['🐕','ruby','Ruby','the dogs on the east lawn 7am to 11am, along Pier 9 at lunch, the west lawn 1pm to 4pm, outside the Corner Cup 4pm to 6pm, then home to the Larkspur lobby, or the Starlight’s 7pm show on the nights Walt and Marco play chess']];
// the Corner Cup: a latte with a picture in the foam, on a mug you take home
const MUG_ART=[['heart','💗','Heart'],['leaf','🌿','Leaf'],['swan','🦢','Swan'],['star','⭐','Star']];
const MUG_COLS=[['cream','Cream','#f2e6cf'],['sky','Sky blue','#7fb4e0'],['cherry','Cherry red','#d8505a'],['mint','Mint green','#8ed1b0']];
const LATTE_FEE=8,PASTRY_FEE=8,COFFEE_FEE=3;
const PASTRIES=[['bagel','🥯','A sesame bagel','toasted, with a thick swipe of cream cheese'],['croissant','🥐','An almond croissant','flaky, dusted with sugar, still warm'],
 ['swirl','🌀','A cinnamon swirl','as big as your face, with a lid of icing'],['pie','🥧','Apple pie','a slice of Iris’s halmeoni’s apple pie, with cream'],
 ['cookie','🍪','A black and white cookie','half vanilla, half chocolate, a Meridian classic'],['muffin','🧁','A blueberry muffin','with a crackly sugar top']];
// the Starlight Theatre: a new show each night you come, and the poster to take home
const SHOWS=[['ferry','🌙','The Last Ferry Home','a musical about two strangers on the night ferry who turn out to live next door','#2f3f6a','#f0c26e'],
 ['baker','⚙️','The Clockwork Baker','a comedy about a wind-up robot who only wants to bake the perfect loaf','#c8643a','#f4ead6'],
 ['umbrella','☂️','Umbrellas Up!','a tap-dancing show where it rains on stage, real rain, and the front row gets damp','#3f8ab0','#f6e08a'],
 ['snow','❄️','The Snow Queen of Juniper Street','a winter fairy tale. Felix plays a very grumpy snowman','#9fc4dc','#f4f6fb'],
 ['pirates','⚓','The Pirates of Pier Nine','a swashbuckler about pirates who are mostly scared of seagulls','#2e6c5a','#e8b84f'],
 ['starlight','⭐','Starlight','the theatre’s very first play. They put it on once a year, and the whole cast sings to the ceiling','#7a2633','#f7dd8e']];
const SHOW_FEE=12,POSTER_FEE=20;
// Second Chapter Books
const BOOKS_LIST=[['atlas','The Atlas of Small Towns','#3f7f6a',18],['kettle','A Kettle for Two','#d8775a',15],['owl','The Night Owl Detective','#2f3f6a',16],['moon','Gardening by Moonlight','#7aa85a',18],
 ['stars','Every Star Has a Name','#4a3a7a',20],['soup','One Hundred Soups','#e0b04a',22],['sea','Letters from the Sea','#4a8fb0',16],['fox','The Fox Who Ran a Bookshop','#c8643a',15]];
// the little subway, the Juniper Line: one new stop a ride
const STATIONS=[['harbor','⚓','Harbor Steps','A fish market, a forest of masts, and two gulls having a very loud argument about a chip.'],
 ['museum','🏛️','Museum Mile','Stone lions on the steps, and a man painting the lions. The lions look pleased.'],
 ['garden','🌷','Botanic Gardens','A glass house full of orchids, and a fog of warm air that smells of earth.'],
 ['canal','🧺','Canal Market','Dumplings, flowers, and one stall that sells only spoons. You buy a spoon. You had no choice.'],
 ['heights','🎡','Bellwether Heights','A little Ferris wheel on the hill. From the top, the whole city looks like a toy.'],
 ['terminal','🕰️','Grand Terminal','A great hall with a ceiling painted like the night sky, and a clock everyone meets under.']];
const RIDE_FEE=3;
// what you can see from the top of Meridian Tower after dark
const LIGHTS=[['bridge','🌉','the Bluebell Bridge, strung with lights like a necklace'],['ferry','⛴️','the night ferry crossing the river, slow as a candle'],['marquee','🎭','the Starlight’s marquee, blinking right below you'],
 ['clock','🕰️','the great clock on Grand Terminal, lit up like a second moon'],['wheel','🎡','the Ferris wheel on Bellwether Heights, turning very slowly'],['home','🌲','a tiny warm glow far away to the west. Skye swears it is Maplewood']];
const VIEWS=['The river is full of little sailing boats, and every park in the city is a puff of pink and white.','The whole city shimmers in the heat. Far below, somebody has opened a fire hydrant and children are dancing in it.',
 'The parks have gone red and gold, and the river is the colour of tea. Somebody is roasting chestnuts on every corner.','Snow on every roof, all the way to the edge of the world. The river steams in the cold.'];
// Four festivals, one each season, on days 2 and 3 of the season. Each has a keepsake to take home once.
const FESTS=[
 {id:'cherry',icon:'🌸',name:'the Cherry Walk',when:'Spring',about:'The trees in Juniper Square burst into pink, and everyone strolls under them with a paper cup of tea.',btn:'🌸 Press a cherry blossom',
  did:'Iris shows you how to press a blossom between two pages of Nadia’s heaviest book. Felix recites a poem about it, rather badly.',keep:'A pressed-blossom frame'},
 {id:'block',icon:'🖍️',name:'the Block Party',when:'Summer',about:'Bunting goes up, the square fills with tables, music and chalk drawings, and nobody goes home before dark.',btn:'🖍️ Draw on the square in chalk',
  did:'You draw a giant Skylark in chalk next to the fountain. By the evening, somebody has added a moustache.',keep:'A tin of sidewalk chalk'},
 {id:'parade',icon:'🎈',name:'the Balloon Parade',when:'Autumn',about:'Giant balloons float down the street on ropes: a whale, a teapot, and this year, a little red biplane.',btn:'🎈 Hold a balloon rope',
  did:'You grab a rope of the giant teapot balloon and walk it all the way round the square. Your arms will tell you about it tomorrow.',keep:'A little parade balloon'},
 {id:'rink',icon:'⛸️',name:'Rink Night',when:'Winter',about:'The fountain freezes into a little skating rink, a tall tree is lit beside it, and somebody is selling roasted chestnuts.',btn:'⛸️ Skate round the rink',
  did:'You wobble twice round the rink, holding on to Felix’s scarf. Then you let go and do one whole lap on your own, and everyone cheers.',keep:'A Meridian snow globe'}];
// Meridian changes the more often you come
const GROW=[[3,'cart','Gus has parked his pretzel cart on the square. The pretzels are as big as steering wheels.'],[6,'billboard','A new billboard on the Corner Cup roof says FLY TO MAPLEWOOD, with a picture of the Skylark.'],
 [10,'lights','Little lights are strung through the trees of Juniper Square now, and they come on every evening.'],[15,'maple','There is a little maple tree in Juniper Square now, planted “for our friends in Maplewood”.']];
// things from Meridian you can place in your cottage
const KEEPSAKES=[...MUG_ART.flatMap(x=>MUG_COLS.map(c=>({id:`sp-mr-mug-${x[0]}-${c[0]}`,name:`${c[1]} mug with a ${x[2].toLowerCase()}`,emoji:'☕',cost:0,keepsake:true}))),
 ...SHOWS.map(x=>({id:'sp-mr-poster-'+x[0],name:`Poster: ${x[2]}`,emoji:'🖼️',cost:0,keepsake:true})),...BOOKS_LIST.map(b=>({id:'sp-mr-book-'+b[0],name:b[1],emoji:'📕',cost:0,keepsake:true})),
 ...FESTS.map(f=>({id:'sp-mr-fest-'+f.id,name:f.keep,emoji:f.icon,cost:0,keepsake:true}))];
// ---------------------------------------------------------------- saving
function clean(raw){const r=obj(raw)?raw:{};
 return {visits:num(r.visits,0,99999),visitDay:num(r.visitDay,0,99999),grown:num(r.grown,0,GROW.length),told:r.told===true,
  mugs:ids(r.mugs,x=>{const [a,c,...z]=x.split('-');return !z.length&&MUG_ART.some(m=>m[0]===a)&&MUG_COLS.some(m=>m[0]===c)}),latteDay:num(r.latteDay,0,99999),
  pastries:ids(r.pastries,x=>PASTRIES.some(p=>p[0]===x)),pastryDay:num(r.pastryDay,0,99999),coffeeDay:num(r.coffeeDay,0,99999),
  shows:ids(r.shows,x=>SHOWS.some(p=>p[0]===x)),showDay:num(r.showDay,0,99999),rehDay:num(r.rehDay,0,99999),posters:ids(r.posters,x=>SHOWS.some(p=>p[0]===x)),trunkDay:num(r.trunkDay,0,99999),
  books:ids(r.books,x=>BOOKS_LIST.some(p=>p[0]===x)),readDay:num(r.readDay,0,99999),recordDay:num(r.recordDay,0,99999),dogDay:num(r.dogDay,0,99999),waltDay:num(r.waltDay,0,99999),songDay:num(r.songDay,0,99999),paperDay:num(r.paperDay,0,99999),walkDay:num(r.walkDay,0,99999),chessDay:num(r.chessDay,0,99999),liftDay:num(r.liftDay,0,99999),
  stations:ids(r.stations,x=>STATIONS.some(p=>p[0]===x)),rideDay:num(r.rideDay,0,99999),lights:ids(r.lights,x=>LIGHTS.some(p=>p[0]===x)),towerDay:num(r.towerDay,0,99999),
  squirrelDay:num(r.squirrelDay,0,99999),wishDay:num(r.wishDay,0,99999),postDay:num(r.postDay,0,99999),cartDay:num(r.cartDay,0,99999),festDay:num(r.festDay,0,99999),
  keeps:ids(r.keeps,x=>FESTS.some(f=>f.id===x))}}
// ---------------------------------------------------------------- the city
// kit comes from the Skyport: {T, PEOPLE, heartsUp, away, talk, flyHome, drawPlane, SKYE, esc, A, sign, SH, RR}
function setup(api,kit){
 const {T,heartsUp,away,talk,flyHome,drawPlane,SKYE,esc,A,sign,SH,RR}=kit;
 const M=()=>{const s=T();if(!obj(s.mer))s.mer=clean(s.mer);return s.mer};
 const st=()=>api.getState(),day=()=>st().day,season=()=>((st().season%4)+4)%4,minute=()=>((st().minute%1440)+1440)%1440;
 const coinsNow=()=>Math.floor(st().coins),night=()=>{const m=minute();return m>=1140||m<330};
 const CITY='city-meridian',CAFE='city-meridian-cafe',STAGE='city-meridian-theatre',BOOKS='city-meridian-books',FLATS='city-meridian-flats',ROOMS=[CAFE,STAGE,BOOKS,FLATS];
 const has=sc=>sc===CITY||ROOMS.includes(sc);
 const ROOM={[CAFE]:{name:'The Corner Cup',open:420,close:1140,door:{x:240,y:470},shut:'☕ The Corner Cup is closed. Iris opens at 7am and locks up at 7pm.'},
  [STAGE]:{name:'The Starlight Theatre',open:720,close:1380,door:{x:660,y:470},shut:'🎭 The Starlight’s doors are locked. They open at noon, and the evening show is at 7pm.'},
  [BOOKS]:{name:'Second Chapter Books',open:540,close:1260,door:{x:1110,y:470},shut:'📚 Second Chapter Books is closed. Nadia opens at 9am and reads until 9pm.'},
  [FLATS]:{name:'The Larkspur',open:360,close:1380,door:{x:1445,y:470},shut:'🏢 The Larkspur’s front door is locked for the night. Walt unlocks it at 6am, and not a minute before.'}};
 const roomOpen=sc=>{const m=minute(),r=ROOM[sc];return !!r&&m>=r.open&&m<r.close};
 let backAt=null,fromRoom=false,pickArt='';const seen=new Set();
 // ---------------------------------------------------------------- through the year
 const dayOfSeason=()=>((day()-1)%7+7)%7;
 const fest=()=>{const k=dayOfSeason();return k===1||k===2?FESTS[season()]:null};
 const nextFest=()=>{const k=dayOfSeason();return k<1?{f:FESTS[season()],n:1-k}:k<3?{f:FESTS[season()],n:0}:{f:FESTS[(season()+1)%4],n:8-k}};
 const hash=n=>{const h=Math.sin(n*12.9898)*43758.5453;return h-Math.floor(h)};
 function weather(){const k=season(),r=hash(day()*11+5);if(fest())return 'clear';return k===3?(r<.45?'snow':'clear'):r<[.35,.2,.25][k]?'rain':k===2&&r<.55?'wind':'clear'}
 const raining=()=>weather()==='rain'&&minute()>=660&&minute()<960,afterRain=()=>weather()==='rain'&&minute()>=960&&minute()<1200;
 const grownTo=()=>GROW.filter(x=>M().visits>=x[0]).length,grew=id=>{const x=GROW.find(g=>g[1]===id);return !!x&&M().visits>=x[0]};
 const showNow=()=>{const m=minute();return m>=1140&&m<1320};
 const show=()=>SHOWS[(day()+season())%SHOWS.length];// a different show most nights
 const pastry=()=>PASTRIES[(day()*5+1)%PASTRIES.length];
 function todayLine(){const f=fest(),w=weather(),m=minute();
  if(f)return `${f.icon} It’s ${f.name} in Meridian${dayOfSeason()===1?' today and tomorrow':', and today is the last day'}! ${f.about}`;
  if(w==='rain')return m<660?'🌧️ The sky over the river has gone the colour of a pigeon. Iris says rain by eleven, and she is never wrong.':m<960?'🌧️ Rain is drumming on every awning in Juniper Square. Everybody has ducked indoors.':'🌤️ The rain has stopped. The square is full of puddles, and the whole city smells of wet stone and coffee.';
  if(w==='snow')return '❄️ Snow is falling on Meridian, soft and quiet. Even the taxis seem to be whispering.';
  if(w==='wind')return '🍂 A brisk autumn wind is chasing leaves round and round the fountain.';
  const x=nextFest(),name=x.f.name[0].toUpperCase()+x.f.name.slice(1);return `🏙️ Juniper Square is busy, and the air smells of coffee and warm pretzels. ${name} is ${x.n===1?'tomorrow':`in ${x.n} days`}.`}
 // ---------------------------------------------------------------- where everybody is
 function spot(id){if(away(id))return null;const m=minute(),wet=raining();
  if(id==='iris'){if(m>=900&&m<960&&!wet)return {sc:CITY,x:536,y:652};if(m>=420&&m<1140)return {sc:CAFE,x:480,y:452};if(m>=1170&&m<1320)return {sc:STAGE,x:330,y:632};return null}
  if(id==='felix'){if(m>=600&&m<780)return wet?{sc:CAFE,x:230,y:690}:{sc:CITY,x:770,y:508};if(m>=780&&m<1020)return {sc:STAGE,x:480,y:420};if(m>=1020&&m<1110)return {sc:CAFE,x:230,y:690};if(m>=1140&&m<1320)return {sc:STAGE,...felixSpot()};return null}
  if(id==='nadia'){if(m>=720&&m<780&&!wet)return {sc:CITY,x:560,y:806};if(m>=540&&m<1260)return {sc:BOOKS,x:770,y:468};return null}
  // v6.2: the Larkspur neighbours. Festival days bring three of them out to the square
  const f=fest(),fair=f&&f.id!=='rink'&&m>=600&&m<1080,rink=f?.id==='rink'&&m>=1080&&m<1260;
  if(id==='walt'){if(fair)return {sc:CITY,x:432,y:700};if(m>=360&&m<480)return {sc:CITY,x:1030,y:1000,act:'fish'};if(wet&&m<1020&&m>=480)return {sc:FLATS,x:240,y:456,act:'desk'};
   if(m>=480&&m<720)return {sc:CITY,x:1384,y:520,act:'tools'};if(m>=720&&m<780)return {sc:CITY,x:906,y:840,act:'pigeons'};if(m>=780&&m<1020)return {sc:CITY,x:1452,y:772,act:'water'};
   if(m>=1020&&m<1140)return {sc:FLATS,x:240,y:456,act:'desk'};if(m>=1140&&m<1320)return nightOut()?{sc:STAGE,x:555,y:706,seat:true}:{sc:FLATS,x:552,y:694,act:'chess'};return null}
  if(id==='priya'){if(fair)return {sc:CITY,x:880,y:700,act:'play'};if(m>=480&&m<600)return {sc:FLATS,x:712,y:476,act:'play'};if(m>=600&&m<840)return wet?{sc:CAFE,x:730,y:690}:{sc:CITY,x:276,y:790,act:'busk'};
   if(m>=840&&m<1020)return {sc:CAFE,x:730,y:690};if(m>=1020&&m<1110)return {sc:CITY,x:586,y:826,act:'busk'};if(m>=1110&&m<1320)return {sc:STAGE,x:708,y:486,act:'play'};return null}
  if(id==='marco'){if(m>=780&&m<840&&!wet)return {sc:CITY,x:420,y:800};if(m>=360&&m<1080)return {sc:CITY,x:1214,y:764,act:'kiosk'};if(m>=1080&&m<1140)return {sc:CAFE,x:300,y:700};
   if(m>=1140&&m<1320)return nightOut()?{sc:STAGE,x:615,y:706,seat:true}:{sc:FLATS,x:648,y:694,act:'chess'};return null}
  if(id==='ruby'){if(fair)return {sc:CITY,x:690,y:852,act:'dogs'};if(rink)return {sc:CITY,x:760,y:812,act:'dogs'};if(wet&&m>=660&&m<960)return {sc:FLATS,x:330,y:706,act:'dogs'};
   if(m>=420&&m<660)return {sc:CITY,x:948,y:700,act:'dogs'};if(m>=660&&m<780)return {sc:CITY,x:330,y:978,act:'dogs'};if(m>=780&&m<960)return {sc:CITY,x:384,y:764,act:'dogs'};
   if(m>=960&&m<1080)return {sc:CITY,x:300,y:500,act:'dogs'};if(m>=1140&&m<1320&&rubyOut())return {sc:STAGE,x:375,y:776,seat:true};if(m>=1080&&m<1320)return {sc:FLATS,x:330,y:706,act:'dogs'};return null}
  return null}
 const here=(id,sc)=>spot(id)?.sc===sc;
 // ---------------------------------------------------------------- the Corner Cup
 const ARTS=()=>MUG_ART,mugHave=(a,c)=>M().mugs.includes(a+'-'+c);
 function counter(){const s=M(),p=pastry(),ate=s.pastryDay===day(),drank=s.coffeeDay===day(),lat=s.latteDay===day(),iris=here('iris',CAFE);if(!roomOpen(CAFE))return api.notify(ROOM[CAFE].shut);
  api.showModal('sp-mr-cafe',`<div class="hh-panel"><header><span class="hh-ico">☕</span><div><h2>The Corner Cup</h2><p>${iris?'Iris behind the counter':'Iris’s nephew Danny is minding the counter'} · open 7am to 7pm · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list"><div class="hh-row${drank?' dim':''}"><span class="hh-emo">☕</span><div><b>A cup of coffee</b><small>strong, hot, and poured without a word</small></div>${drank?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-mr-coffee" ${coinsNow()<COFFEE_FEE?'disabled':''}>🪙 ${COFFEE_FEE}</button>`}</div>
    <div class="hh-row${ate?' dim':''}"><span class="hh-emo">${p[1]}</span><div><b>Today: ${esc(p[2])}</b><small>${esc(p[3])}</small></div>${ate?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-mr-pastry" ${coinsNow()<PASTRY_FEE?'disabled':''}>🪙 ${PASTRY_FEE}</button>`}</div>
    <div class="hh-row${lat?' dim':''}"><span class="hh-emo">🎨</span><div><b>A latte with a picture in the foam</b><small>${lat?'You made one today.':iris?'Iris shows you how, and you keep the mug':'Iris makes these herself, from 7am until 3pm and after 4'}</small></div>${lat?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-mr-latte" ${iris?'':'disabled'}>🪙 ${LATTE_FEE}</button>`}</div></div>
   <p class="hh-section">Pastries you’ve tried · ${s.pastries.length}/${PASTRIES.length}</p><div class="hh-chips">${PASTRIES.map(x=>`<span title="${s.pastries.includes(x[0])?esc(x[2]):'Not yet'}">${s.pastries.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
   <button class="hh-link" data-act="sp-mr-notices">📌 The notice board</button></div>`)}
 function coffee(){const s=M();if(s.coffeeDay===day()||!roomOpen(CAFE))return;if(st().coins<COFFEE_FEE)return;api.coins(-COFFEE_FEE);s.coffeeDay=day();api.changeNeed('energy',12);api.save();api.updateUI();api.closeModal();
  api.notify(['☕ Black coffee in a thick white cup. The first sip fixes most things.','☕ “The usual?” You’ve only been here a few times, but apparently you have a usual.','☕ You drink your coffee by the window and watch a man walk six dogs at once.'][day()%3])}
 function eatPastry(){const s=M(),p=pastry();if(s.pastryDay===day()||!roomOpen(CAFE))return;if(st().coins<PASTRY_FEE)return api.notify(`Today’s pastry is 🪙 ${PASTRY_FEE}.`);
  api.coins(-PASTRY_FEE);s.pastryDay=day();const fresh=!s.pastries.includes(p[0]);if(fresh)s.pastries.push(p[0]);api.changeNeed('hunger',30);api.changeNeed('fun',5);
  const who=PERSON_IDS.filter(id=>here(id,CAFE));for(const id of who)heartsUp(id,1);api.save();api.updateUI();api.closeModal();
  api.notify(`${p[1]} ${p[2]}, ${p[3]}.${who.includes('felix')?' Felix steals a corner of it when he thinks you aren’t looking.':''}${fresh?` (${s.pastries.length}/${PASTRIES.length} of the Corner Cup’s pastries tried)`:''}`)}
 function latte(){const s=M();if(!roomOpen(CAFE))return api.notify(ROOM[CAFE].shut);if(away('iris'))return api.notify('☕ Danny makes the lattes now. He can only draw a heart, and it looks like a potato.');
  if(!here('iris',CAFE))return api.notify(spot('iris')?.sc===CITY?'☕ Iris is out on the square eating her lunch. She’s back behind the counter at four.':'☕ Iris makes the latte art herself. Come back when she’s behind the counter.');
  if(s.latteDay===day())return api.notify('☕ Your mug from today is drying on the rack. Iris says one masterpiece a day is plenty.');
  api.showModal('sp-mr-latte',`<div class="hh-panel"><header><span class="hh-ico">🎨</span><div><h2>Latte art with Iris</h2><p>🪙 ${LATTE_FEE} for the coffee and the mug · ${s.mugs.length}/16 mugs yours</p></div></header>
   <p class="hh-section">${pickArt?'Choose a mug':'What will you draw in the foam?'}</p>
   <div class="hh-seg hh-wrap">${pickArt?MUG_COLS.map(c=>`<button data-act="sp-mr-mug" data-id="${c[0]}"><span style="color:${c[2]}">●</span> ${c[1]}</button>`).join(''):MUG_ART.map(x=>`<button data-act="sp-mr-art" data-id="${x[0]}" ${coinsNow()<LATTE_FEE?'disabled':''}>${x[1]} ${x[2]}</button>`).join('')}</div>
   <div class="hh-chips">${MUG_ART.flatMap(x=>MUG_COLS.map(c=>`<span title="${x[2]} · ${c[1]}" style="${mugHave(x[0],c[0])?`color:${c[2]}`:''}">${mugHave(x[0],c[0])?x[1]:'❔'}</span>`)).join('')}</div>
   <p class="hh-note">🏡 Every mug can go in your cottage: tap 🪑 Arrange the cottage at home, then Travel keepsakes.</p></div>`)}
 function art(id){if(!MUG_ART.some(x=>x[0]===id)||coinsNow()<LATTE_FEE)return;pickArt=id;latte()}
 function mug(id){const s=M(),c=MUG_COLS.find(x=>x[0]===id),x=MUG_ART.find(y=>y[0]===pickArt);if(!c||!x||s.latteDay===day()||!here('iris',CAFE))return;
  if(st().coins<LATTE_FEE)return api.notify(`A latte and a mug are 🪙 ${LATTE_FEE}.`);api.coins(-LATTE_FEE);s.latteDay=day();pickArt='';heartsUp('iris',2);api.changeNeed('fun',12);api.changeNeed('energy',8);
  const key=x[0]+'-'+c[0];let msg;
  if(!s.mugs.includes(key)){s.mugs.push(key);msg=`You pour, wiggle, and pull through… a ${x[2].toLowerCase()}! It’s a little lopsided. Iris says that’s the charm. She washes the ${c[1].toLowerCase()} mug and wraps it in newspaper for you (${s.mugs.length}/16). It can go in your cottage now.`;
   if(s.mugs.length===16){api.coins(100);msg+=' That’s every picture on every mug! Iris gives you her old milk jug, the one with the dent, and 🪙 100.'}}
  else{api.coins(4);msg=`Another ${x[2].toLowerCase()} on a ${c[1].toLowerCase()} mug. You already have that one, so Iris puts it on the shelf for customers and gives you 🪙 4 back.`}
  api.save();api.updateUI();api.closeModal();api.notify('☕ '+msg)}
 function mugWall(){const s=M();
  api.showModal('sp-mr-mugs',`<div class="hh-panel"><header><span class="hh-ico">☕</span><div><h2>The mug wall</h2><p>${s.mugs.length}/16 of the mugs on these hooks are yours</p></div></header>
   <div class="hh-list">${MUG_ART.map(x=>`<div class="hh-row"><span class="hh-emo">${x[1]}</span><div><b>${x[2]}</b><small>${MUG_COLS.map(c=>mugHave(x[0],c[0])?`<span style="color:${c[2]}">●</span> ${c[1]}`:'<span>○</span>').join(' · ')}</small></div></div>`).join('')}</div>
   <p class="hh-note">${s.mugs.length?'🏡 Each one can go in your cottage: tap 🪑 Arrange the cottage at home, then Travel keepsakes.':'Make a latte with Iris, one a day, and the mug is yours.'}</p></div>`)}
 function kettle(){api.notify(away('iris')?'🫖 Iris took her halmeoni’s kettle to Maplewood. There’s a little dust shape on the shelf where it sat.':'🫖 A dented copper kettle on the top shelf, polished until it glows. Iris won’t sell it, won’t use it, and dusts it every single morning.')}
 function cafeWindow(){const v=['Commuters with umbrellas, a cyclist with a baguette, and a pigeon walking like it owns the place.','Somebody is busking on the corner with a cello. People keep stopping, then hurrying on, then stopping again.',
  'A small dog in a raincoat drags its person past the window towards the park. It is clearly the boss.','A delivery truck, a street sweeper, and a couple holding hands who walk past three times.'];api.notify('🪟 You watch the street go by. '+v[(day()+minute()/60|0)%v.length])}
 function notices(){const s=M(),x=nextFest(),g=grownTo(),nxt=GROW[g];
  const sched=SCHED;
  api.showModal('sp-mr-notices',`<div class="hh-panel"><header><span class="hh-ico">📌</span><div><h2>The notice board</h2><p>By the Corner Cup’s door, under a lot of lost-cat posters</p></div></header>
   <p class="hh-body">${esc(todayLine())}</p>
   <p class="hh-section">Festivals · days 2 and 3 of every season</p><div class="hh-list">${FESTS.map(f=>`<div class="hh-row"><span class="hh-emo">${f.icon}</span><div><b>${esc(f.name[0].toUpperCase()+f.name.slice(1))} · ${f.when}</b><small>${x.f.id===f.id?(x.n===0?'On now!':x.n===1?'Tomorrow':`In ${x.n} days`):esc(f.about.split(',')[0])}${s.keeps.includes(f.id)?' · ✓ keepsake':''}</small></div></div>`).join('')}</div>
   <p class="hh-section">Tonight at the Starlight</p><div class="hh-list"><div class="hh-row"><span class="hh-emo">${show()[1]}</span><div><b>${esc(show()[2])}</b><small>${esc(show()[3])} · 7pm · 🪙 ${SHOW_FEE}</small></div></div></div>
   <p class="hh-section">Who’s where</p><div class="hh-list">${sched.filter(r=>!away(r[1])).map(r=>`<div class="hh-row"><span class="hh-emo">${r[0]}</span><div><b>${r[2]}</b><small>${r[3]}</small></div></div>`).join('')}</div>
   <p class="hh-section">Meridian lately · ${s.visits} visit${s.visits===1?'':'s'}</p><div class="hh-list">${GROW.slice(0,g).map(r=>`<div class="hh-row"><span class="hh-emo">✨</span><div><small>${esc(r[2])}</small></div></div>`).join('')}
    ${nxt?`<div class="hh-row dim"><span class="hh-emo">🔨</span><div><small>Something is being planned for your ${nxt[0]}th visit.</small></div></div>`:''}</div></div>`)}
 // ---------------------------------------------------------------- the Starlight Theatre
 function box(){const s=M(),sh=show(),m=minute(),saw=s.showDay===day(),felix=here('felix',STAGE);if(!roomOpen(STAGE))return api.notify(ROOM[STAGE].shut);
  const rehearse=felix&&m<1020,reh=s.rehDay===day();
  api.showModal('sp-mr-box',`<div class="hh-panel"><header><span class="hh-ico">🎟️</span><div><h2>The Starlight box office</h2><p>A little brass window, and a lady who knits between customers · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list"><div class="hh-row${saw?' dim':''}"><span class="hh-emo">${sh[1]}</span><div><b>Tonight: ${esc(sh[2])}</b><small>${esc(sh[3])}. Curtain up at 7pm.</small></div>${saw?'<span class="hh-tag">✓ Seen tonight</span>':`<button data-act="sp-mr-watch" ${showNow()&&coinsNow()>=SHOW_FEE?'':'disabled'}>🪙 ${SHOW_FEE}</button>`}</div>
    ${rehearse?`<div class="hh-row${reh?' dim':''}"><span class="hh-emo">📋</span><div><b>Help Felix with the rehearsal</b><small>${reh?'You helped today. Felix says you were “very nearly adequate”.':'hold the script, move the scenery, and try not to fall into the orchestra pit'}</small></div>${reh?'<span class="hh-tag">✓</span>':'<button data-act="sp-mr-rehearse">Help</button>'}</div>`:''}</div>
   <p class="hh-section">Playbills you’ve kept · ${s.shows.length}/${SHOWS.length}</p><div class="hh-chips">${SHOWS.map(x=>`<span title="${s.shows.includes(x[0])?esc(x[2]):'Not yet'}">${s.shows.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
   <p class="hh-note">${showNow()?'🎭 The show is on now. Grab a seat!':m<1140?'🎭 The show starts at 7pm. Rehearsals run from 1pm until 5pm.':'🌙 The last bow was at 10pm.'} Every show you see adds its poster to the wall, to take home.</p></div>`)}
 function watch(){const s=M(),sh=show();if(s.showDay===day()||!showNow()||!roomOpen(STAGE))return;if(st().coins<SHOW_FEE)return api.notify(`A ticket is 🪙 ${SHOW_FEE}.`);
  api.coins(-SHOW_FEE);s.showDay=day();const fresh=!s.shows.includes(sh[0]);if(fresh)s.shows.push(sh[0]);api.changeNeed('fun',22);api.changeNeed('social',8);
  for(const id of PERSON_IDS)if(here(id,STAGE))heartsUp(id,2);api.save();api.updateUI();api.closeModal();
  const bits={ferry:'The last song is so lovely that the man next to you blows his nose like a trumpet.',baker:'The robot’s loaf comes out perfect at the end, and the whole audience cheers for bread.',
   umbrella:'It really does rain on the stage. Somebody in the front row puts up an umbrella and gets a round of applause.',snow:'Felix’s grumpy snowman melts at the end and everybody boos, very affectionately.',
   pirates:'A seagull puppet swoops over the audience and three grown adults scream.',starlight:'At the end the whole cast sings up to the painted stars on the ceiling, and so does the audience.'};
  api.notify(`🎭 ${sh[2]}: ${bits[sh[0]]}${fresh?` You keep the playbill (${s.shows.length}/${SHOWS.length}), and the poster is yours to buy on the wall.`:''}`)}
 function rehearse(){const s=M();if(s.rehDay===day()||!here('felix',STAGE)||minute()>=1020)return;s.rehDay=day();heartsUp('felix',2);api.changeNeed('fun',10);api.changeNeed('energy',-8);api.save();api.closeModal();
  api.notify(['📋 You hold the script while Felix whispers everybody’s lines from the wings. He doesn’t need the script once.','📋 You push a painted cardboard ferry across the stage on wheels. It squeaks. Felix decides the squeak is now part of the show.',
   '📋 You stand in for an actor who is late. Your one line is “The tide waits for no one!” Felix weeps.','📋 You help hang a paper moon from the rafters. Felix makes you move it two inches to the left, then back again.'][day()%4])}
 function posterWall(){const s=M();
  api.showModal('sp-mr-posters',`<div class="hh-panel"><header><span class="hh-ico">🖼️</span><div><h2>The poster wall</h2><p>Every show the Starlight has ever put on · ${s.posters.length}/${SHOWS.length} yours · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list">${SHOWS.map(x=>{const mine=s.posters.includes(x[0]),saw=s.shows.includes(x[0]);return `<div class="hh-row${mine?' dim':''}"><span class="hh-emo">${x[1]}</span><div><b>${esc(x[2])}</b><small>${mine?'Yours: it can go in your cottage':saw?'You saw this one':'See the show first'}</small></div>${mine?'<span class="hh-tag">✓</span>':`<button data-act="sp-mr-poster" data-id="${x[0]}" ${saw&&coinsNow()>=POSTER_FEE?'':'disabled'}>🪙 ${POSTER_FEE}</button>`}</div>`}).join('')}</div>
   <p class="hh-note">🏡 Posters can go in your cottage: tap 🪑 Arrange the cottage at home, then Travel keepsakes.</p></div>`)}
 function poster(id){const s=M(),x=SHOWS.find(y=>y[0]===id);if(!x||s.posters.includes(id)||!s.shows.includes(id)||!roomOpen(STAGE))return;if(st().coins<POSTER_FEE)return api.notify(`A poster is 🪙 ${POSTER_FEE}.`);
  api.coins(-POSTER_FEE);s.posters.push(id);if(!away('felix'))heartsUp('felix',1);api.save();api.updateUI();api.notify(`🖼️ The poster for ${x[2]}, rolled up in a tube. (${s.posters.length}/${SHOWS.length}) It can go in your cottage now.`);posterWall()}
 function trunk(){const s=M();if(s.trunkDay===day())return api.notify('🎩 You’ve already played dress-up today. The feather boa needs a rest.');s.trunkDay=day();api.changeNeed('fun',8);api.save();
  api.notify(['🎩 You try on a top hat three sizes too big and do a little bow to the empty seats.','👑 You find a paper crown and a velvet cape. For five minutes, you are the Snow Queen of Juniper Street.',
   '🏴‍☠️ An eyepatch, a parrot on a spring, and a very floppy hat. Felix says you were born for the Pirates of Pier Nine.','🤖 A cardboard robot head with a little chimney. It smells faintly of bread.'][day()%4])}
 function stageClick(){const m=minute(),f=here('felix',STAGE);if(f&&showNow())return box();if(f)return box();api.notify(away('felix')?'🎭 The stage is empty. A new stage manager is learning the ropes, mostly by tripping over them.':'🎭 An empty stage, one bare bulb, and the smell of dust and paint. Rehearsals start at 1pm.')}
 function seats(){const m=minute();api.notify(showNow()?'💺 You find a seat in the third row. The lights go down, and a hush rolls back through the theatre like a wave.':
  '💺 You sit in the red velvet seats and look up. The ceiling is painted with a hundred little gold stars.')}
 // ---------------------------------------------------------------- Second Chapter Books
 function bookTable(){const s=M();if(!roomOpen(BOOKS))return api.notify(ROOM[BOOKS].shut);
  api.showModal('sp-mr-books',`<div class="hh-panel"><header><span class="hh-ico">📚</span><div><h2>${here('nadia',BOOKS)?'Nadia’s picks':'The front table'}</h2><p>Secondhand, every one, with somebody’s name in the front · ${s.books.length}/${BOOKS_LIST.length} yours · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list">${BOOKS_LIST.map(([id,name,col,price])=>`<div class="hh-row${s.books.includes(id)?' dim':''}"><span class="hh-emo" style="color:${col}">📕</span><div><b>${esc(name)}</b><small>${s.books.includes(id)?'Yours: it can go in your cottage':'A little worn, and well loved'}</small></div>${s.books.includes(id)?'<span class="hh-tag">✓</span>':`<button data-act="sp-mr-buy" data-id="${id}" ${coinsNow()<price?'disabled':''}>🪙 ${price}</button>`}</div>`).join('')}</div>
   <p class="hh-note">🏡 Books can go on a little stand in your cottage: tap 🪑 Arrange the cottage at home, then Travel keepsakes.</p></div>`)}
 function buy(id){const s=M(),b=BOOKS_LIST.find(x=>x[0]===id);if(!b||s.books.includes(id)||!roomOpen(BOOKS))return;if(st().coins<b[3])return api.notify('Not quite enough coins.');
  api.coins(-b[3]);s.books.push(id);if(here('nadia',BOOKS))heartsUp('nadia',2);api.save();api.updateUI();
  api.notify(`📕 ${b[1]}, wrapped in brown paper with a string bow.${here('nadia',BOOKS)?' “You’ll love it,” says Nadia. “Or you’ll hate it, and come back to tell me why. Both are good.”':''} (${s.books.length}/${BOOKS_LIST.length})`);bookTable()}
 function nook(){const s=M();if(s.readDay===day())return api.notify('📖 You’ve had your reading hour today. The armchair has kept your shape, though.');s.readDay=day();st().minute+=45;api.changeNeed('fun',12);api.changeNeed('energy',6);if(here('nadia',BOOKS))heartsUp('nadia',1);api.save();api.updateUI();
  api.notify(`📖 You curl up in the green armchair by the window and read for most of an hour${raining()?' while the rain taps on the glass':''}. ${here('nadia',BOOKS)?'Nadia brings you a cup of tea without asking.':'Nobody bothers you at all.'}`)}
 function records(){const s=M();if(s.recordDay===day())return api.notify('🎶 The record is still turning, crackling softly.');s.recordDay=day();api.changeNeed('fun',6);api.save();
  api.notify(`🎶 You lower the needle on ${['a scratchy old jazz record with a trumpet that sounds like laughing','a piano album that sounds exactly like rain','a crooner singing about the Bluebell Bridge','a big band that makes Biscuit’s ears go up'][day()%4]}.`)}
 function biscuit(){const s=M();if(away('nadia'))return api.notify('🐶 Biscuit’s bed is empty. He went to Maplewood with Nadia, and apparently loves the ducks.');
  if(!here('nadia',BOOKS))return api.notify('🐶 Biscuit has gone home with Nadia for the night.');
  if(s.dogDay===day())return api.notify('🐶 Biscuit is asleep again, snoring like a small motorbike.');s.dogDay=day();api.changeNeed('fun',6);heartsUp('nadia',1);api.save();
  api.notify(['🐶 Biscuit rolls over for a tummy rub and stays rolled over long after you stop.','🐶 Biscuit brings you a chewed-up bookmark. It is his most precious possession. You give it back.','🐶 Biscuit leans his whole heavy head on your knee and sighs. You are now friends for life.'][day()%3])}
 function shelves(){api.notify(['📚 Floor-to-ceiling shelves, with a rolling ladder. A little card says “Ask Nadia. She knows where everything is. Even the things you didn’t know you wanted.”','📚 Poetry, travel, cooking, mysteries, and a whole shelf labelled “Books that made Nadia cry”.'][day()%2])}
 // ---------------------------------------------------------------- around Juniper Square
 function tower(){const s=M();if(s.towerDay===day())return api.notify('🏙️ The lift attendant waves you off. “Once a day, friend. The view will keep.”');const m=minute(),dark=m>=1140||m<300;s.towerDay=day();api.changeNeed('fun',12);
  if(dark){const left=LIGHTS.filter(x=>!s.lights.includes(x[0]));let msg;if(left.length){const x=left[(day()*3)%left.length];s.lights.push(x[0]);msg=`From the top of Meridian Tower the city is a sea of lights. You spot ${x[2]}. (${s.lights.length}/${LIGHTS.length} night lights spotted)`}
   else msg='You lean on the rail and look out at the whole glittering city. You can name every light now.';api.save();return api.notify('🌃 '+msg)}
  api.save();api.notify(`🏙️ The lift hums up ninety floors in about a minute, and your ears pop. ${VIEWS[season()]} Come back after 7pm for the lights.`)}
 function wish(){const s=M();if(fest()?.id==='rink')return api.notify('⛸️ The fountain is frozen into a rink tonight. Your wish will have to wait for spring.');if(s.wishDay===day())return api.notify('🪙 Your coin is sparkling at the bottom of the fountain with everybody else’s.');if(st().coins<1)return;
  api.coins(-1);s.wishDay=day();api.changeNeed('fun',4);api.save();api.updateUI();api.notify('🪙 You toss a coin over your shoulder into the fountain. A little girl nearby tells you that’s the correct method.')}
 function ride(){const s=M(),m=minute();if(m<360||m>=1380)return api.notify('🚇 The gates are pulled shut. The Juniper Line runs from 6am until 11pm.');
  if(s.rideDay===day())return api.notify('🚇 You’ve been out on the Juniper Line today. Your feet say that’s enough.');if(st().coins<RIDE_FEE)return api.notify(`A return ticket is 🪙 ${RIDE_FEE}.`);
  api.coins(-RIDE_FEE);s.rideDay=day();st().minute+=60;api.changeNeed('fun',14);const left=STATIONS.filter(x=>!s.stations.includes(x[0])),x=left.length?left[0]:STATIONS[day()%STATIONS.length];
  const fresh=!s.stations.includes(x[0]);if(fresh)s.stations.push(x[0]);api.save();api.updateUI();
  api.notify(`🚇 The little green train rattles under the city, and you get off at ${x[2]}. ${x[3]}${fresh?` (${s.stations.length}/${STATIONS.length} stops on the Juniper Line)`:''}`)}
 function kiosk(){const s=M(),done=s.postDay===day(),fr=api.friends();
  api.showModal('sp-mr-post',`<div class="hh-panel"><header><span class="hh-ico">📰</span><div><h2>The newsstand</h2><p>Papers, magazines, peppermints, and a spinning rack of postcards · 🪙 5 with a stamp</p></div></header>
   ${done?'<p class="hh-note">✉️ You’ve sent a postcard today.</p>':`<p class="hh-section">Send a postcard of the skyline home to</p><div class="hh-seg hh-wrap">${fr.map(f=>`<button data-act="sp-mr-send" data-id="${esc(f.id)}" ${coinsNow()<5?'disabled':''}>${esc(f.name)}</button>`).join('')}</div>`}
   <p class="hh-note">🗞️ Today’s headline: ${esc(['“PIGEON ELECTED TO CITY COUNCIL (UNOPPOSED)”','“STARLIGHT’S GHOST SPOTTED HUMMING”','“MAYOR LOSES HAT IN WIND, CITY HELPS”','“CORNER CUP VOTED BEST LATTE, AGAIN”'][day()%4])}</p></div>`)}
 function send(fid){const s=M(),k=T();if(s.postDay===day()||!api.friends().some(f=>f.id===fid))return;if(st().coins<5)return;api.coins(-5);s.postDay=day();k.postcards=(k.postcards||0)+1;api.relationUp(fid,3);api.save();api.updateUI();api.closeModal();
  api.notify(`💌 A postcard of the Meridian skyline is on its way to ${api.npcName(fid)}: “The buildings are SO tall. I miss your face. Bringing you a pretzel (it will be stale).”`)}
 function squirrel(){const s=M();if(s.squirrelDay===day())return api.notify('🐿️ The squirrel has buried your peanut and is pretending he’s never seen you before.');s.squirrelDay=day();api.changeNeed('fun',5);api.save();
  api.notify(['🐿️ A fat grey squirrel takes a peanut from your fingers, very politely, then runs up the tree to eat it where you can watch.','🐿️ The squirrel sits up on his back legs and stares at you until you produce a peanut. This is clearly a regular arrangement.','🐿️ Two squirrels chase each other round the tree trunk, round and round, until one of them falls off. He acts like he meant to.'][day()%3])}
 function cart(){const s=M();if(!grew('cart'))return;const m=minute();if(m<480||m>=1200)return api.notify('🥨 Gus’s cart is covered with a tarp. He sells pretzels from 8am until 8pm.');
  if(s.cartDay===day())return api.notify('🥨 Gus salutes you with a pair of tongs. “One a day, or you won’t fit in the plane.”');if(st().coins<4)return api.notify('A pretzel is 🪙 4.');
  api.coins(-4);s.cartDay=day();api.changeNeed('hunger',18);api.changeNeed('fun',3);api.save();api.updateUI();api.notify('🥨 A hot pretzel as big as a steering wheel, with mustard. Gus winks. “Next one’s on the house.” He says that every time.')}
 function maple(){if(!grew('maple'))return;api.notify(`🍁 A little maple tree behind a low iron railing, ${['in its first spring leaves','in full green leaf','burning red and gold','bare, with a red ribbon tied round its trunk'][season()]}. A brass plaque says “For our friends in Maplewood”.`)}
 function booth(){const s=M(),f=fest();if(!f)return;const m=minute(),done=s.festDay===day(),kept=s.keeps.includes(f.id);
  if(m<540||m>=1380)return api.notify(`${f.icon} The festival tent opens at 9 in the morning.`);
  api.showModal('sp-mr-fest',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">${f.icon}</span><div><h2>${esc(f.name[0].toUpperCase()+f.name.slice(1))}</h2><p>Meridian’s ${f.when.toLowerCase()} festival · ${dayOfSeason()===1?'today and tomorrow':'last day today'}</p></div></header>
   <p class="hh-body">${esc(f.about)}</p>
   <div class="hh-actions">${done?'<span class="hh-tag">✓ You joined in today</span>':`<button class="hh-primary" data-act="sp-mr-fest-do">${esc(f.btn)}</button>`}</div>
   <p class="hh-note">${kept?`🏡 ${esc(f.keep)} is yours, and can go in your cottage.`:`🎁 Join in to take home ${esc(f.keep.toLowerCase())}, to put in your cottage.`} Everyone you see today is a little happier to see you.</p></div>`)}
 function festDo(){const s=M(),f=fest();if(!f||s.festDay===day())return;s.festDay=day();api.changeNeed('fun',15);api.changeNeed('social',10);
  for(const id of PERSON_IDS)if(spot(id))heartsUp(id,2);const fresh=!s.keeps.includes(f.id);if(fresh)s.keeps.push(f.id);api.save();api.closeModal();
  api.notify(`${f.icon} ${f.did}${fresh?` You take home ${f.keep.toLowerCase()}: tap 🪑 Arrange the cottage at home to put it out.`:''}`)}
 function signpost(){api.notify('🪧 A green city signpost: PIER 9 ↓ · JUNIPER SQUARE ↑ · MERIDIAN TOWER ↑ · GRAND TERMINAL → (4 stops). Somebody has added a little hand-painted arrow: MAPLEWOOD ←, a long way.')}
 // ---------------------------------------------------------------- the residents' own buttons
 function showTalk(){const f=spot('felix');if(away('felix'))return;api.closeModal();
  if(f?.sc===STAGE)return box();api.notify(`🎭 “Tonight it’s ${show()[2]}!” says Felix. “${show()[3][0].toUpperCase()+show()[3].slice(1)}. Curtain up at seven. I will be in the wings, panicking.”`)}
 function booksTalk(){if(away('nadia'))return;api.closeModal();if(roomOpen(BOOKS)&&spot('nadia')?.sc===BOOKS)return bookTable();api.notify('📚 “Come by the shop,” says Nadia. “I’ve put a book aside for you. Don’t ask which. You’ll know it when you see it.”')}
 function latteTalk(){api.closeModal();if(spot('iris')?.sc===CAFE)return latte();api.notify('☕ “Come and see me at the counter,” says Iris. “Bring your steadiest hand.”')}
 // ---------------------------------------------------------------- the Travel Album, Meridian's pages
 // ---------------------------------------------------------------- v6.2: the Larkspur and its neighbours
 const SONG_FEE=2,PAPER_FEE=2;
 const there=(id,act)=>{const p=spot(id);return !!p&&(!act||p.act===act)};
 function lendHand(){const s=M(),p=spot('walt');if(!p)return api.notify('🔧 Walt has gone home for the night. His toolbox is locked in the basement.');api.closeModal();
  if(s.waltDay===day())return api.notify('🔧 “You’ve done your shift today,” Walt says. “Any more and I’ll have to put you on the payroll.”');
  s.waltDay=day();heartsUp('walt',2);api.changeNeed('fun',8);api.changeNeed('energy',-6);api.save();api.updateUI();
  const jobs={fish:['🎣 You hold the bait tin while Walt casts off the end of Pier 9. He catches a fish, looks it in the eye, and lets it go. “Not today, Gerald.”','🎣 Walt shows you how to tie a proper knot. Yours comes undone. He ties it again for you without a word, then winks.'],
   tools:['🔧 You hold the ladder while Walt fixes the buzzer for flat 3B. It now plays two notes instead of one. Marco is delighted.','🔧 You pass Walt spanners in the right order, mostly. He polishes the brass door handle until you can see your face in it.'],
   pigeons:['🐦 Walt pours you a handful of seed. A pigeon lands on your shoe and stays there. “That’s Doris,” Walt says. “She likes you. She doesn’t like anybody.”','🐦 You and Walt count the pigeons. Walt knows every one of them by name, and two of them by middle name.'],
   water:['🍅 You water the tomatoes in the Larkspur garden while Walt ties up the beans. He gives you the first ripe one to eat on the spot.','🌻 You help Walt pull weeds from the raised beds. He finds a lost key from 1987 in the soil and pockets it, very pleased.'],
   desk:['💡 You hold the torch while Walt changes the bulb above the mailboxes. The lobby goes from gloomy to golden.','📮 You help Walt sort the post into the brass boxes. Somebody on the fourth floor gets a parcel that miaows. It’s a toy cat. Probably.'],
   chess:['♟️ You fetch Walt a cup of tea for his game. He takes Marco’s bishop on his first sip.','♟️ You hold Walt’s cap while he thinks about his next move. He thinks for eleven minutes. Marco falls asleep.']}[p.act]||['🔧 You help Walt carry a radiator up one flight of stairs. It is the heaviest thing you have ever held.'];
  api.notify(jobs[day()%jobs.length])}
 const SONGS=[['a waltz','the whole square sways, and a pigeon walks in a little circle'],['a jig','Captain the dog starts barking along, perfectly in time'],['a lullaby','a baby in a pram falls asleep before the second verse'],['a sea shanty','a taxi driver joins in on the chorus through his window'],['her own song','the one for a place with crickets, and she plays it just for you'],['a show tune from the Starlight','Felix would cry if he heard it, and he very nearly does']];
 function song(){const s=M(),p=spot('priya');if(!p)return api.notify('🎻 Priya has put Mrs Bellweather to bed for the night.');api.closeModal();
  if(s.songDay===day())return api.notify('🎻 “One song a day each,” Priya laughs, “or my fingers fall off. Come back tomorrow.”');if(st().coins<SONG_FEE)return api.notify(`🎻 You need 🪙${SONG_FEE} to drop in Priya’s case.`);
  api.coins(-SONG_FEE);s.songDay=day();heartsUp('priya',2);api.changeNeed('fun',12);api.changeNeed('social',6);api.save();api.updateUI();const x=SONGS[(day()+minute())%SONGS.length];
  api.notify(`🎻 You drop 🪙${SONG_FEE} in Priya’s case and ask for ${x[0]}. She plays it with her eyes shut, and ${x[1]}.`)}
 function gazette(){const f=nextFest(),sh=show(),w=weather(),list=[`🎭 TONIGHT AT THE STARLIGHT: “${sh[2]}”, ${sh[3]}.`,
   f.n===0?`${f.f.icon} ${f.f.name.toUpperCase()} IS ON! The whole city is out on Juniper Square.`:`${f.f.icon} ${f.f.name.toUpperCase()} IN ${f.n===1?'ONE DAY':f.n+' DAYS'}. Marco predicts ${['rain','sunshine','a great many balloons','record crowds'][day()%4]}.`,
   w==='rain'?'🌧️ RAIN BY ELEVEN, SAYS IRIS. Iris is never wrong.':w==='snow'?'❄️ SNOW ON THE SQUARE. Walt has already salted the Larkspur steps.':'☀️ FINE DAY AHEAD. Ruby expects heavy dog traffic on both lawns.',
   ['♟️ CHESS: Walt leads Marco by one game. Marco says this is “temporary”.','🐦 PIGEON NEWS: Doris the pigeon seen standing on a visitor’s shoe. Experts baffled.','📚 BOOKS: Nadia reports Biscuit has eaten a bookmark. He is said to be “not sorry”.','🎻 MUSIC: Priya’s busking crowd blocks the subway steps for ten whole minutes.','☕ COFFEE: Iris draws a swan so good that a customer refuses to drink it.','🥨 PRETZELS: Gus denies his pretzels are “as big as a steering wheel”. They are bigger.'][day()%6]];
  return list}
 function paper(){const s=M(),p=spot('marco');if(!p)return api.notify('📰 Marco’s kiosk is shuttered for the night. A bundle of tomorrow’s papers waits by the door.');
  if(s.paperDay!==day()){if(st().coins<PAPER_FEE)return api.notify(`📰 The Meridian Gazette costs 🪙${PAPER_FEE}.`);api.coins(-PAPER_FEE);s.paperDay=day();heartsUp('marco',1);api.changeNeed('fun',6);api.save();api.updateUI()}
  api.showModal('sp-mr-paper',`<div class="hh-panel"><header><span class="hh-ico">📰</span><div><h2>The Meridian Gazette</h2><p>Day ${day()} · sold by Marco Bellini, who has already read it twice</p></div></header>
   <div class="hh-list">${gazette().map(t=>`<div class="hh-row"><span class="hh-emo">${t.split(' ')[0]}</span><div><small>${esc(t.split(' ').slice(1).join(' '))}</small></div></div>`).join('')}</div>
   <p class="hh-body">“Read it twice,” Marco says. “The second time, it’s history.”</p></div>`)}
 function walkDogs(){const s=M(),p=spot('ruby');if(!p)return api.notify('🐕 Ruby and the dogs are fast asleep in a heap.');api.closeModal();
  if(s.walkDay===day())return api.notify('🐕 Captain is flat on his back, snoring. “I think that’s a no for another walk,” Ruby says.');
  s.walkDay=day();heartsUp('ruby',2);api.changeNeed('fun',10);api.changeNeed('energy',-10);api.coins(3);api.save();api.updateUI();
  api.notify(['🐕 You take Duchess’s lead and walk a lap of the square with Ruby. Duchess walks like a queen. Ruby gives you 🪙3 of her tips.','🐕 Captain pulls you all the way to the fountain and stares at a pigeon for five minutes. Ruby gives you 🪙3 for your trouble.',
   '🐕 Pickle finds a dropped pretzel and is very proud. Ruby laughs so hard she has to sit on a bench. She gives you 🪙3 anyway.','🐕 You and Ruby walk the dogs along Pier 9. Captain barks at a boat. The boat does not bark back. Ruby slips you 🪙3.'][day()%4])}
 function garden(){const s=season(),w=there('walt','water');api.notify(w?['🌱 Walt is staking pea shoots. “Every tenant gets a row,” he says. “Priya grows mint. Ruby grows carrots, for the dogs.”','🍅 Walt hands you a warm tomato straight off the vine. It tastes like the whole of summer.','🎃 Walt is guarding the pumpkins. “Somebody keeps carving faces in them,” he says. “I suspect Marco.”','❄️ Walt is tucking straw round the winter cabbages like a blanket.'][s]
   :['🌱 The Larkspur’s community garden: raised beds of seedlings, each with a little wooden name tag. One just says “MARCO. DO NOT TOUCH.”','🌻 Sunflowers taller than you, tomatoes, beans and a row of mint. A sign says: “Tenants and friends welcome. Pick one, plant one.”','🎃 Pumpkins, squash and a scarecrow wearing one of Walt’s old caps.','❄️ The beds are asleep under the snow. Somebody has given the scarecrow a scarf.'][s])}
 function bell(){if(there('walt','desk'))return talk('walt');api.notify(away('walt')?'🛎️ You ring the bell. Marco calls from the stairs: “Walt’s gone to Maplewood! I’ve got the keys. What’s broken?”':there('walt')?'🛎️ Ding! A note on the desk says: “Out on the job. Back by five. Do not touch the boiler. — W.D.”':'🛎️ Ding! The bell echoes round the empty lobby. Walt is off duty.')}
 function mail(){const ln=[['1A','DUFFY (SUPER)','walt','a fishing magazine and a postcard from the coast'],['2C','CASTILLO','ruby','three letters with paw prints on them'],['3B','BELLINI','marco','tomorrow’s crossword, already filled in'],['4D','RAMAN','priya','a programme from the Starlight with a gold star drawn on it']];
  api.showModal('sp-mr-mail',`<div class="hh-panel"><header><span class="hh-ico">📮</span><div><h2>The Larkspur mailboxes</h2><p>Forty-one little brass doors, polished by Walt every Monday</p></div></header>
   <div class="hh-list">${ln.map(r=>`<div class="hh-row${away(r[2])?' dim':''}"><span class="hh-emo">${PEOPLE[r[2]].icon}</span><div><b>${r[0]} · ${r[1]}</b><small>${away(r[2])?'A forwarding address: Maplewood':'Peeking out: '+r[3]}</small></div></div>`).join('')}</div>
   <p class="hh-body">The rest belong to folk who keep to themselves. A few doors have stickers on, and one has a tiny drawing of a violin.</p></div>`)}
 function lift(){const s=M();if(s.liftDay===day())return api.notify('🛗 The lift creaks and refuses to go up again today. Walt says it needs its rest.');s.liftDay=day();api.changeNeed('fun',6);api.save();
  api.notify([`🛗 You ride the cage lift all the way to the roof. Meridian spreads out below you: the Tower, the river, and ${night()?'a thousand lit windows':'a hundred rooftops with washing on the line'}.`,'🛗 The lift rattles up to the fourth floor. Through a door you hear Priya practising scales, and you stand there for a whole song.',
   '🛗 The lift stops between floors for a moment, then thinks better of it. You arrive on the roof, where somebody has put out deck chairs and a pot of geraniums.'][day()%3])}
 function chess(){const w=there('walt','chess'),m=there('marco','chess'),s=M();if(w&&m){api.showModal('sp-mr-chess',`<div class="hh-panel"><header><span class="hh-ico">♟️</span><div><h2>Walt v Marco</h2><p>Game number eight hundred and something</p></div></header>
   <p class="hh-body">“You play the winner,” Marco says. “Tonight that will be me.” Walt doesn’t look up.</p><div class="hh-seg hh-wrap"><button data-act="sp-mr-chess" ${s.chessDay===day()?'disabled':''}>♟️ ${s.chessDay===day()?'You’ve played today':'Play the winner'}</button></div></div>`);return}
  api.notify(w||m?`♟️ ${w?'Walt':'Marco'} is setting up the pieces and glancing at the door. The other player is late again.`:'♟️ A chess game is frozen halfway through. A note under the board says: “DO NOT TOUCH. — W.D. and M.B.”')}
 function playChess(){const s=M();if(s.chessDay===day()||!there('walt','chess')||!there('marco','chess'))return;s.chessDay=day();heartsUp('walt',1);heartsUp('marco',1);api.changeNeed('fun',12);api.changeNeed('social',8);api.save();api.updateUI();api.closeModal();
  api.notify(['♟️ You play Marco and lose in nine moves. Walt pats your shoulder. “He did that to me for years.”','♟️ You play Walt, and somehow it’s a draw. Marco declares it the greatest game ever played in the Larkspur.','♟️ You beat Marco! He insists on a rematch tomorrow, and writes your name on the score sheet in capital letters.','♟️ Walt beats you, then shows you the one move that would have saved you. Marco says Walt always does that.'][day()%4])}
 function cork(){api.notify(['📌 The lobby notice board: “LOST: one sock, blue. — Walt.” Underneath, in different writing: “FOUND: Walt’s sock. It’s on Captain.”','📌 “Sunday frittata, flat 3B, 10am. Bring a fork. — Marco.” Somebody has added: “and a chair!”','📌 “Quiet practice hours: 8am to 10am. Sorry about the scales! — Priya, 4D.” Somebody has drawn a heart next to it.','📌 “Dog walks available, rain or shine. Ask Ruby, 2C. Carrots accepted as payment.”'][day()%4])}
 function dogbed(){api.notify(there('ruby','dogs')&&spot('ruby').sc===FLATS?'🐶 Pickle, Duchess and Captain are piled in the dog bed, steaming gently by the radiator. Captain opens one eye and thumps his tail.':away('ruby')?'🐶 The dog bed is empty. Ruby left a note: “Gone to Maplewood with the dogs. Captain says goodbye.”':'🐶 A big tartan dog bed by the radiator, covered in fur of three colours. Ruby and the dogs are out.')}
 function armchair(){api.notify('🛋️ A squashy green armchair by the window, with a crocheted blanket. You sit for a while and listen to the radiators tick and the lift hum.')}
 function lobbyWindow(){api.notify(['🪟 Through the lobby window: Juniper Square, the newsstand, and the back of Gus’s pretzel cart.','🪟 A pigeon on the windowsill looks in at you. You look back. It is very sure of itself.','🪟 You can see the river from here, and the Skylark resting by Pier 9.'][day()%3])}
 function albumHtml(){const s=M(),chips=(list,have,ti)=>list.map(x=>`<span title="${have(x)?esc(ti(x)):'Not yet'}">${have(x)?x[1]:'❔'}</span>`).join('');
  if(!T().stamps.includes('meridian'))return '';
  return `<p class="hh-section">Meridian · ${s.visits} day${s.visits===1?'':'s'} in the city</p>
   <p class="hh-section">Latte mugs · ${s.mugs.length}/16</p><div class="hh-chips">${MUG_ART.flatMap(x=>MUG_COLS.map(c=>`<span style="${mugHave(x[0],c[0])?`color:${c[2]}`:''}">${mugHave(x[0],c[0])?x[1]:'❔'}</span>`)).join('')}</div>
   <p class="hh-section">The Juniper Line · ${s.stations.length}/${STATIONS.length}</p><div class="hh-chips">${chips(STATIONS,x=>s.stations.includes(x[0]),x=>x[2])}</div>
   <p class="hh-section">City lights from the Tower · ${s.lights.length}/${LIGHTS.length}</p><div class="hh-chips">${chips(LIGHTS,x=>s.lights.includes(x[0]),x=>x[2])}</div>
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">🎭</span><div><b>Shows at the Starlight</b><small>${s.shows.length}/${SHOWS.length}${s.shows.length?': '+SHOWS.filter(x=>s.shows.includes(x[0])).map(x=>esc(x[2])).join(' · '):''}</small></div></div>
    <div class="hh-row"><span class="hh-emo">📕</span><div><b>Books from Second Chapter</b><small>${s.books.length}/${BOOKS_LIST.length} · posters ${s.posters.length}/${SHOWS.length}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🥐</span><div><b>Corner Cup pastries</b><small>${s.pastries.length}/${PASTRIES.length}${s.pastries.length?': '+PASTRIES.filter(x=>s.pastries.includes(x[0])).map(x=>esc(x[2])).join(' · '):''}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🎉</span><div><b>Meridian festival keepsakes</b><small>${s.keeps.length}/${FESTS.length}${s.keeps.length?': '+FESTS.filter(f=>s.keeps.includes(f.id)).map(f=>esc(f.keep)).join(' · '):' · one festival each season, days 2 and 3'}</small></div></div></div>`}
 const keepsakes=()=>{const s=M();return [...s.mugs.map(k=>'sp-mr-mug-'+k),...s.posters.map(k=>'sp-mr-poster-'+k),...s.books.map(k=>'sp-mr-book-'+k),...s.keeps.map(k=>'sp-mr-fest-'+k)]};
 // ---------------------------------------------------------------- rooms, doors and walking about
 function enterRoom(sc){if(!ROOMS.includes(sc))return;if(!roomOpen(sc))return api.notify(ROOM[sc].shut);api.closeModal();api.go(sc)}
 function leaveRoom(sc){backAt=ROOM[sc]?.door||null;fromRoom=true;api.go(CITY);backAt=null;fromRoom=false}
 const ROOM_HELLO={[CAFE]:'☕ The Corner Cup: the hiss of the steamer, the smell of cinnamon, and a wall of mismatched mugs.',[STAGE]:'🎭 The Starlight: red velvet seats, a gold-starred ceiling, and the stage waiting under one bare bulb.',
  [BOOKS]:'📚 Second Chapter Books: creaky floorboards, shelves up to the ceiling, and a bulldog snoring by the counter.',
  [FLATS]:'🏢 The Larkspur: a tiled lobby that smells of radiator heat and somebody’s Sunday frittata, with a cage lift and a wall of brass mailboxes.'};
 const CW=1640,CH=1080,RW=960,RH=900;
 const TREES=[[330,640],[990,640],[330,826],[990,826]],BENCH=[[470,616],[850,616]],LAMPS=[[440,548],[880,548],[586,872],[734,872],[1592,548]],BEDS=[[1360,736],[1540,736]];
 const FOUNT={x:660,y:722},SUB={x:150,y:700},KIOSK={x:1172,y:700},BOOTH={x:660,y:604},CART={x:480,y:770},MAPLE={x:850,y:770},SQUIRREL={x:1012,y:652},POST={x:1110,y:884};
 const ROOM_PROMPT={[CAFE]:'THE COUNTER · THE MUG WALL · THE WINDOW · THE NOTICE BOARD · ↓ OUT',[STAGE]:'THE STAGE · THE BOX OFFICE · THE POSTERS · THE COSTUME TRUNK · ↓ OUT',[BOOKS]:'THE FRONT TABLE · THE READING NOOK · THE RECORD PLAYER · BISCUIT · ↓ OUT',[FLATS]:'THE DESK BELL · THE MAILBOXES · THE LIFT · THE CHESS TABLE · ↓ OUT'};
 const S=sc=>sc===CITY?{name:'Meridian',title:'✦ MERIDIAN ✦',prompt:'THE CORNER CUP · THE STARLIGHT · MERIDIAN TOWER · SECOND CHAPTER BOOKS · THE LARKSPUR · THE JUNIPER LINE · THE SKYLARK HOME',W:CW,H:CH,spawn:backAt||{x:660,y:905}}
  :{name:ROOM[sc].name,title:`✦ ${ROOM[sc].name.toUpperCase()} ✦`,prompt:ROOM_PROMPT[sc],W:RW,H:RH,spawn:{x:480,y:806}};
 const inbox=(x,y,a,b,c,d)=>x>a&&x<c&&y>b&&y<d;
 const SEATS=[[240,420],[540,720]].flatMap(([a,b])=>[640,710,780].map(y=>[a,b,y]));
 const TABLES=[[230,712],[730,712]];
 function walkable(sc,x,y){
  if(sc===CITY){if(x<50||x>1600||y<440||y>1050)return false;if(y>874&&(x<186||x>1134))return false;// the river either side of the pier
   if(Math.hypot(x-FOUNT.x,(y-FOUNT.y)*1.7)<(fest()?.id==='rink'?120:96))return false;for(const [tx,ty] of TREES)if(Math.hypot(x-tx,(y-ty)*2)<24)return false;
   for(const [bx,by] of BENCH)if(inbox(x,y,bx-42,by-20,bx+42,by+2))return false;if(inbox(x,y,70,640,232,742)||inbox(x,y,1096,630,1252,742))return false;
   if(inbox(x,y,575,948,852,1034))return false;for(const [bx,by] of BEDS)if(inbox(x,y,bx-60,by-22,bx+60,by+6))return false;if(fest()&&fest().id!=='rink'&&inbox(x,y,BOOTH.x-62,BOOTH.y-30,BOOTH.x+62,BOOTH.y+4))return false;
   if(grew('cart')&&inbox(x,y,CART.x-48,CART.y-24,CART.x+48,CART.y+4))return false;if(grew('maple')&&Math.hypot(x-MAPLE.x,(y-MAPLE.y)*2)<24)return false;return true}
  if(x<96||x>864||y<372||y>852)return false;
  if(sc===CAFE){if(inbox(x,y,296,440,664,548))return false;for(const [tx,ty] of TABLES)if(inbox(x,y,tx-46,ty-28,tx+46,ty+8))return false;if(inbox(x,y,96,356,282,430))return false;return true}
  if(sc===STAGE){if(y<450)return false;for(const [a,b,sy] of SEATS)if(inbox(x,y,a,sy-24,b,sy+6))return false;if(inbox(x,y,744,600,866,800)||inbox(x,y,96,440,226,528))return false;return true}
  if(sc===FLATS){if(inbox(x,y,130,420,352,508)||inbox(x,y,502,662,700,724)||inbox(x,y,770,470,866,566)||inbox(x,y,96,372,130,430))return false;return true}
  if(inbox(x,y,376,556,584,620)||inbox(x,y,676,420,866,500)||inbox(x,y,96,420,252,486)||inbox(x,y,104,630,262,724)||inbox(x,y,690,690,800,724))return false;return true}
 const bounds=sc=>sc===CITY?{minx:50,maxx:1600,miny:440,maxy:1050}:{minx:90,maxx:870,miny:366,maxy:858};
 // where you stand to talk to somebody
 const standAt=(sc,id,p)=>sc===CITY?{ax:p.x+(p.x<660?48:-48),ay:p.y+16}:sc===CAFE?(id==='iris'?{ax:480,ay:584}:{ax:p.x+60,ay:p.y+40})
  :sc===STAGE?(id==='felix'?{ax:Math.max(300,p.x),ay:470}:{ax:480,ay:Math.min(830,p.y+70)}):sc===FLATS?(p.act==='desk'?{ax:240,ay:540}:{ax:p.x+(p.x<480?60:-60),ay:Math.min(830,p.y+46)}):{ax:770,ay:530};
 const personAt=(sc,x,y)=>{for(const id of PERSON_IDS){const p=spot(id);if(p&&p.sc===sc&&Math.abs(x-p.x)<30&&y>p.y-95&&y<p.y+10)return {kind:'person',id,...standAt(sc,id,p)}}return null};
 function hit(sc,x,y){
  if(sc===CITY){const who=personAt(sc,x,y);if(who)return who;
   if(inbox(x,y,560,895,850,1045))return {kind:'plane',ax:700,ay:905};
   if(fest()&&fest().id!=='rink'&&inbox(x,y,BOOTH.x-72,BOOTH.y-150,BOOTH.x+72,BOOTH.y+8))return {kind:'booth',ax:BOOTH.x+90,ay:BOOTH.y+10};
   if(fest()?.id==='rink'&&Math.hypot(x-FOUNT.x,(y-FOUNT.y)*1.7)<130)return {kind:'booth',ax:FOUNT.x,ay:FOUNT.y+90};
   if(grew('cart')&&inbox(x,y,CART.x-54,CART.y-96,CART.x+54,CART.y+6))return {kind:'cart',ax:CART.x,ay:CART.y+34};
   if(grew('maple')&&inbox(x,y,MAPLE.x-42,MAPLE.y-120,MAPLE.x+42,MAPLE.y+8))return {kind:'maple',ax:MAPLE.x+52,ay:MAPLE.y+20};
   if(inbox(x,y,SQUIRREL.x-24,SQUIRREL.y-30,SQUIRREL.x+24,SQUIRREL.y+6))return {kind:'squirrel',ax:SQUIRREL.x+40,ay:SQUIRREL.y+24};
   if(inbox(x,y,70,150,410,445))return {kind:'cafe',ax:240,ay:470};
   if(inbox(x,y,500,90,820,445))return {kind:'theatre',ax:660,ay:470};
   if(inbox(x,y,830,-200,970,445))return {kind:'tower',ax:900,ay:470};
   if(inbox(x,y,980,150,1252,445))return {kind:'books',ax:1110,ay:470};
   if(inbox(x,y,1288,40,1602,452))return {kind:'flats',ax:1445,ay:470};
   for(const [bx,by] of BEDS)if(inbox(x,y,bx-66,by-66,bx+66,by+8))return {kind:'garden',ax:bx,ay:by+32};
   if(Math.hypot(x-FOUNT.x,(y-FOUNT.y)*1.4)<100)return {kind:'fountain',ax:FOUNT.x,ay:FOUNT.y+70};
   if(inbox(x,y,64,600,236,746))return {kind:'subway',ax:SUB.x,ay:SUB.y+64};
   if(inbox(x,y,1090,580,1256,746))return {kind:'kiosk',ax:KIOSK.x,ay:KIOSK.y+64};
   if(inbox(x,y,POST.x-24,POST.y-90,POST.x+40,POST.y+6))return {kind:'signpost',ax:POST.x,ay:POST.y+30};
   return null}
  if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};const who=personAt(sc,x,y);if(who)return who;
  if(sc===CAFE){if(inbox(x,y,290,330,670,550))return {kind:'counter',ax:480,ay:584};if(inbox(x,y,84,60,290,430))return {kind:'mugs',ax:190,ay:462};if(inbox(x,y,700,60,890,330))return {kind:'notices',ax:780,ay:420};
   if(inbox(x,y,410,60,550,150))return {kind:'kettle',ax:480,ay:584};if(inbox(x,y,560,80,680,300)||inbox(x,y,300,80,400,300))return {kind:'window',ax:620,ay:430};if(TABLES.some(([tx,ty])=>inbox(x,y,tx-50,ty-60,tx+50,ty+10)))return {kind:'window',ax:480,ay:700};return null}
  if(sc===FLATS){if(inbox(x,y,130,380,352,508))return {kind:'bell',ax:240,ay:540};if(inbox(x,y,84,96,330,330))return {kind:'mail',ax:210,ay:400};if(inbox(x,y,396,40,564,336))return {kind:'lift',ax:480,ay:400};
   if(inbox(x,y,500,630,700,724))return {kind:'chess',ax:600,ay:764};if(inbox(x,y,600,100,760,290))return {kind:'cork',ax:680,ay:400};if(inbox(x,y,140,680,300,780))return {kind:'dogbed',ax:220,ay:800};
   if(inbox(x,y,770,60,900,330))return {kind:'window',ax:800,ay:420};if(inbox(x,y,760,460,880,570))return {kind:'armchair',ax:720,ay:600};return null}
  if(sc===STAGE){if(inbox(x,y,150,60,810,450))return {kind:'stage',ax:480,ay:470};if(inbox(x,y,740,590,870,800))return {kind:'box',ax:800,ay:830};if(inbox(x,y,820,60,900,330)||inbox(x,y,60,60,140,330))return {kind:'posters',ax:x>480?800:160,ay:x>480?520:560};
   if(inbox(x,y,96,420,230,530))return {kind:'trunk',ax:250,ay:540};if(SEATS.some(([a,b,sy])=>inbox(x,y,a,sy-44,b,sy+6)))return {kind:'seats',ax:480,ay:700};return null}
  if(inbox(x,y,370,500,590,622))return {kind:'table',ax:480,ay:650};if(inbox(x,y,96,560,270,726))return {kind:'nook',ax:290,ay:700};if(inbox(x,y,90,360,260,490))return {kind:'records',ax:180,ay:520};
  if(inbox(x,y,680,660,810,726))return {kind:'dog',ax:740,ay:760};if(inbox(x,y,670,330,870,500))return {kind:'table',ax:770,ay:530};if(inbox(x,y,60,40,900,330))return {kind:'shelves',ax:480,ay:420};return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(sc){const s=M(),k=T();
  if(ROOMS.includes(sc)){if(!seen.has(sc)){seen.add(sc);api.notify(ROOM_HELLO[sc])}return}
  if(fromRoom)return;if(s.visitDay!==day()){s.visitDay=day();s.visits++}
  const g=grownTo(),news=g>s.grown?GROW[g-1][2]:'';if(g>s.grown)s.grown=g;
  if(!k.stamps.includes('meridian')){k.stamps.push('meridian');api.save();
   return api.notify('🏙️ Welcome to Meridian! A second passport stamp for your Travel Album. Juniper Square is just up the steps from Pier 9, and Skye will wait by the Skylark.')}
  api.save();return api.notify(news?`✨ Something’s new in Meridian: ${news}`:todayLine())}
 const say=t=>()=>api.notify(t);
 function act(sc,s){if(s.kind==='exit')return leaveRoom(sc);if(s.kind==='person')return talk(s.id);
  ({plane:flyHome,cafe:()=>enterRoom(CAFE),theatre:()=>enterRoom(STAGE),books:()=>enterRoom(BOOKS),tower,fountain:()=>fest()?.id==='rink'?booth():wish(),subway:ride,kiosk,squirrel,cart,maple,booth,signpost,flats:()=>enterRoom(FLATS),garden,bell,mail,lift,chess,cork,dogbed,armchair,
   counter,mugs:mugWall,notices,kettle,window:()=>sc===FLATS?lobbyWindow():cafeWindow(),stage:stageClick,box,posters:posterWall,trunk,seats,table:bookTable,nook,records,dog:biscuit,shelves})[s.kind]?.()}
 const navSig=sc=>sc===CITY?`${fest()?.id||''}|${grownTo()}`:'';
 function handle(action,id){return ({'sp-mr-coffee':coffee,'sp-mr-pastry':eatPastry,'sp-mr-latte':()=>{pickArt='';latteTalk()},'sp-mr-art':()=>art(id),'sp-mr-mug':()=>mug(id),'sp-mr-notices':notices,
  'sp-mr-watch':watch,'sp-mr-rehearse':rehearse,'sp-mr-poster':()=>poster(id),'sp-mr-show':showTalk,'sp-mr-books':booksTalk,'sp-mr-buy':()=>buy(id),'sp-mr-send':()=>send(id),'sp-mr-fest-do':festDo,
  'sp-mr-room':()=>enterRoom({cafe:CAFE,theatre:STAGE,books:BOOKS,flats:FLATS}[id]),'sp-mr-walt':lendHand,'sp-mr-song':song,'sp-mr-paper':paper,'sp-mr-dogs':walkDogs,'sp-mr-chess':playChess,'sp-mr-booth':booth,'sp-mr-ride':ride,'sp-mr-tower':tower,'sp-mr-kiosk':kiosk,'sp-mr-wish':wish})[action]?.()}
 // ---------------------------------------------------------------- art
 const BR=['#5e2e2a','#7e3d33','#a3533f','#c4704f','#e09a74'];// red brick, dark to light
 const ST=['#5f5a66','#7f7a88','#a39eab','#c8c3cc','#e6e2e8'];// theatre stone
 const BS=['#4e3328','#6e4634','#8f5d44','#ad7856','#cf9c78'];// brownstone
 const GN=['#1f3a2e','#2f5a44','#3f7a5a','#5f9a74'];// city green: lamp posts, railings, the subway
 const HP0=()=>root.HearthPixel,P0=()=>root.HearthPixel?.P;
 const look=id=>{const p=kit.PEOPLE[id];return {name:p.first,skin:p.skin,hair:p.hair,outfit:p.outfit,kind:p.kind,style:p.style}};
 const GUS={name:'Gus',skin:'#e0b090',hair:'#8a8a8a',outfit:'#c0392b',kind:'apron',style:4},MABEL={name:'Mabel',skin:'#d8a888',hair:'#e8e2dc',outfit:'#7a4a8a',kind:'sweater',style:3},DANNY={name:'Danny',skin:'#f0c8a4',hair:'#3a2a24',outfit:'#4a8fd0',kind:'apron',style:2};
 function skyBands(){const m=minute(),w=weather();if(w==='rain'&&m>=600&&m<1000)return ['#5a6474','#6a7484','#7c8694','#8e98a4','#a6aeb6'];if(w==='snow'&&m>=420&&m<1050)return ['#a4b4c4','#b8c4d0','#cad4dc','#dce2e8','#eceef0'];
  if(m>=420&&m<1050)return ['#6aaee0','#86bfe6','#a6d0ea','#c6e0ec','#e2eef0'];if((m>=1050&&m<1170)||(m>=330&&m<420))return ['#3a3f78','#6a4f88','#b8607a','#e88a6a','#f4b882'];return ['#0e1430','#141b3a','#1b2244','#232a50','#2c3058']}
 // the skyline behind the square: two rows of towers, lit up at night
 const FAR=Array.from({length:26},(_,i)=>{const w=60+Math.round(hash(i*3.1)*70);return [-300+i*76+Math.round(hash(i*7.7)*30),w,60+Math.round(hash(i*5.3)*150)]});
 const NEAR=Array.from({length:18},(_,i)=>{const w=80+Math.round(hash(i*9.1+2)*80);return [-280+i*112+Math.round(hash(i*4.4)*24),w,140+Math.round(hash(i*2.9)*120)]});
 function skyline(g,P,tick){const m=minute(),dark=m>=1170||m<330,dusk=!dark&&(m>=1050||m<420),wet=weather()==='rain'&&m>=600&&m<1000;
  const far=dark?'#262a4a':dusk?'#6a5a8a':wet?'#8a929e':'#9fb6cc',near=dark?'#1c2038':dusk?'#4e4268':wet?'#6c7480':'#7f97b0',win=dark?'#f6d890':dusk?'#f0c878':'#c4dcec';
  for(const [x,w,t] of FAR){RR(g,far,x,t,w,320-t);if(season()===3)RR(g,'#eef2f6',x,t,w,6)}
  for(const [i,[x,w,t]] of NEAR.entries()){RR(g,P.out,x-3,t-3,w+6,323-t);RR(g,near,x,t,w,320-t);RR(g,'rgba(255,255,255,.08)',x,t,9,320-t);if(season()===3)RR(g,'#eef2f6',x,t,w,6);
   if(i%4===1){RR(g,P.out,x+w/2-3|0,t-36,6,36);if(dark&&Math.sin(tick*2+i)>0)RR(g,'#ff6a5a',x+w/2-3|0,t-42,6,6)}// a little mast
   for(let wy=t+15;wy<300;wy+=24)for(let wx=x+9;wx<x+w-12;wx+=18){const h=hash(wx*.7+wy*1.3+i);if(dark?h>.42:h>.2)RR(g,dark?(h>.9?'#fff1c0':win):win,wx,wy,6,9)}}}
 // Meridian Tower, behind the theatre: ninety floors and a spire with a blinking light
 function towerArt(g,P,tick){const m=minute(),dark=m>=1170||m<330,a=A(g,846,20);
  a(P.out,0,10,38,100);a(dark?'#2c3a5a':'#6a8aaa',1,11,36,99);a(dark?'#3a4a6a':'#8aaac6',1,11,8,99);a(dark?'#243050':'#56769a',29,11,8,99);
  for(let r=14;r<108;r+=4){a(P.out,1,r,36,1);if(dark)for(let k=0;k<6;k++)if(hash(r*3+k*7)>.45)a('#f6d890',3+k*6,r+1,3,2)}
  a(P.out,-3,6,44,6);a(ST[3],-2,7,42,4);a(dark?'#f6d890':'#cfe6f2',0,8,38,1);// the observation deck
  a(P.out,6,-4,26,11);a(ST[2],7,-3,24,10);a(P.out,12,-14,14,11);a(ST[3],13,-13,12,10);a(P.out,17,-34,4,21);a(ST[3],18,-33,2,20);
  a(dark&&Math.sin(tick*3)>0?'#ff5a4a':'#a83a3a',17,-37,4,4);if(season()===3){a('#f4f6fb',6,-4,26,2);a('#f4f6fb',12,-14,14,2);a('#f4f6fb',-3,6,44,1)}}
 function cityGround(g,P,tick){const R=RR,m=minute(),dark=m>=1170||m<330,dusk=!dark&&(m>=1050||m<420);
  const b=skyBands();for(let i=0;i<5;i++){R(g,b[i],-300,-300+i*120,CW+600,120);if(i<4)for(let x=-300;x<CW+300;x+=12)R(g,b[i+1],x+((x/12|0)%2?6:0),-300+i*120+114,6,6)}
  if(dark){for(let i=0;i<70;i++){const x=((i*263)%(CW+500))-250,y=-260+((i*97)%300);if(Math.sin(tick*1.3+i*2.1)>-.3)R(g,'#f0ecd8',x,y,3,3)}
   for(let y=-6;y<6;y++){const w=Math.round(Math.sqrt(36-(y+.5)**2));R(g,'#f3ecd2',1050-w*3,-120+y*3,w*6,3)}}// a full moon over the river
  else if(!(weather()==='rain'&&m>=600&&m<1000)&&weather()!=='snow'){const sx=dusk?(m>=1050?1180:120):260,sy=dusk?120:-180;for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(144-(r-6)**2)*3.4);R(g,dusk?'#ffcf7a':'#fff4c8',sx-w,sy+r*6-36,w*2,6)}}
  if(afterRain()&&!dark){g.globalAlpha=.45;['#e8574a','#f0a03a','#f0d24a','#6abf5a','#4a8fd0','#7b5fb0'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=9;g.beginPath();g.arc(660,360,560-i*9,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.globalAlpha=1}
  skyline(g,P,tick);towerArt(g,P,tick);
  // the pavement in front of the buildings
  R(g,'#9a948e',-300,300,CW+600,140);for(let y=430;y<524;y+=48)for(let x=-300;x<CW+300;x+=48){R(g,'#b4aca4',x,y,48,48);R(g,((x/48+y/48)|0)%3?'#cfc8c0':'#c8c0b8',x+3,y+3,42,42);R(g,'#ddd6ce',x+3,y+3,42,3)}
  R(g,'#8a847e',-300,522,CW+600,12);R(g,'#b8b2aa',-300,522,CW+600,3);
  // a cobbled street, with a zebra crossing up to the square
  for(let y=534;y<586;y+=12)for(let x=-300;x<CW+300;x+=18){const o=((y/12)|0)%2?9:0;R(g,'#6a6560',x+o,y,18,12);R(g,((x*7+y*3)/18|0)%3?'#8a857e':'#7e7a74',x+o+3,y+3,12,6)}
  for(let x=606;x<720;x+=24)R(g,'#ece8e0',x,538,15,44);
  R(g,'#8a847e',-300,584,CW+600,9);R(g,'#b8b2aa',-300,584,CW+600,3);
  // Juniper Square: warm stone paving, and lawns round the trees
  R(g,'#b8a888',-300,593,CW+600,280);for(let y=596;y<872;y+=24)for(let x=-300;x<CW+300;x+=48){const o=((y/24)|0)%2?24:0;R(g,((x+o+y)/24|0)%3?'#dccfb4':'#d2c4a8',x+o+3,y+3,42,18)}
  const snowy=season()===3&&weather()==='snow',lawn=snowy?['#e6edf3','#f6f9fc']:season()===3?['#73845a','#8c9c70']:season()===2?['#8a9a4a','#a4b05a']:['#5f9a4a','#74b05a'];
  for(const lx of [258,908]){R(g,'#8a7a5a',lx-3,606,162,256);R(g,lawn[0],lx,609,156,250);
   if(snowy)snowLawn(g,lx,tick);// v6.1: a proper blanket of snow, not a white block
   else{for(let i=0;i<40;i++)R(g,lawn[1],lx+((i*37)%150),612+((i*53)%240),6,3);if(season()===3)for(let i=0;i<30;i++)R(g,i%3?'#e4ecf0':'#ffffff',lx+((i*41)%150),612+((i*29)%242),3,3);// frost on a cold, clear day
    if(season()===2)for(let i=0;i<14;i++)R(g,['#d8822f','#c8642a','#e8a83a'][i%3],lx+((i*67)%146),616+((i*41)%236),6,6)}}
  if(fest()?.id==='block')for(let i=0;i<16;i++){const x=470+((i*97)%380),y=610+((i*61)%240);if(Math.hypot(x-FOUNT.x,(y-FOUNT.y)*1.7)<120)continue;const c=['#f4a7c0','#8fd0e8','#f6e08a','#a8e0a0','#d8b0f0'][i%5];
   for(let k=0;k<5;k++)R(g,c,x+k*9,y+Math.round(Math.sin(k+i)*6),9,3);if(i%3===0){R(g,c,x,y-12,24,3);R(g,c,x,y-12,3,18);R(g,c,x+21,y-12,3,18);R(g,c,x,y+3,24,3)}}// chalk drawings
  if(raining()||afterRain()){const sky=skyBands();for(const [x,y,w] of [[470,640,60],[560,800,84],[800,630,54],[760,820,66],[150,500,72],[1050,490,48],[640,550,60],[380,840,48]]){R(g,'#7a7466',x-3,y-3,w+6,15);R(g,sky[1],x,y,w,9);R(g,sky[3],x+6,y+3,w/3|0,3)}}
  if(season()===3&&weather()==='snow')for(let i=0;i<110;i++)R(g,i%3?'#f4f6fb':'#e2e8ee',((i*211)%(CW+400))-200,440+((i*97)%430),i%4?12:21,6);
  if(fest()?.id==='cherry'||(season()===0&&weather()==='wind'))for(let i=0;i<60;i++)R(g,i%2?'#f4b8cc':'#fbe0e8',((i*173)%(CW+200))-100,600+((i*89)%270),6,3);
  // the river, and Pier 9
  R(g,'#6a645e',-300,866,CW+600,14);R(g,'#8a847e',-300,866,CW+600,4);
  const wa=dark?['#1a2a4a','#243a5e','#3a5a80']:season()===3?['#5a7a98','#6e8eaa','#a8c0d4']:['#2f6a9a','#3f80b0','#7ab0d4'];R(g,wa[0],-300,880,CW+600,CH+300);
  for(let i=0;i<70;i++){const x=((i*157+Math.floor(tick*8)*(i%3?3:-3))%(CW+600))-300,y=890+((i*41)%190);if(x>176&&x<1144)continue;R(g,i%3?wa[1]:wa[2],x,y,i%4?18:30,3)}
  if(dark)for(let i=0;i<10;i++)R(g,'#f6d890',60+((i*37)%110)+(i%2?1050:0),900+i*16,i%2?12:24,3);// lights on the water
  R(g,P.out,177,877,966,174);for(let y=880;y<1050;y+=15){R(g,'#9a6e48',180,y,960,15);R(g,'#b8885a',180,y,960,3);for(let x=180+((y/15|0)%3)*60;x<1140;x+=180)R(g,'#6e4a30',x,y,3,15)}
  for(const px of [180,1134])for(let y=880;y<1050;y+=48){R(g,P.out,px-3,y,12,18);R(g,'#6e4a30',px,y+3,6,12)}
  return true}
 // v6.1: snow on the lawns: soft drifts with blue shadows, grass poking through at the edges, footprints, a snow angel, and a sparkle here and there
 function snowLawn(g,lx,tick){const R=RR,right=lx>600;R(g,'#eef3f8',lx-3,606,162,4);R(g,'#d6e1ec',lx-3,606,3,256);R(g,'#d6e1ec',lx+156,606,3,256);// snow on the kerb too
  for(let k=0;k<6;k++){const cy=630+k*40+((k*13)%17),cx=lx+20+((k*53)%100),w=40+((k*29)%50);for(let r=-3;r<=3;r++){const ww=Math.round(w*Math.sqrt(1-(r/3.5)**2));R(g,'#d6e1ec',cx-ww/2|0,cy+r*3,ww,3)}R(g,'#ffffff',cx-(w/3|0),cy-9,w/2|0,3)}// drifts
  for(let x=lx;x<lx+156;x+=6){if(hash(x*1.7+lx)>.55)R(g,'#cbd8e4',x,855,6,3);if(hash(x*2.3)>.7){R(g,'#5f7f4a',x,856-((x/6|0)%2)*3,3,3)}}// a bluish edge, and tufts of grass
  for(let k=0;k<10;k++){const y=612+((k*37)%240);if(hash(k*5.1+lx)>.5)R(g,'#5f7f4a',lx+3+((k*71)%150),y,3,6)}
  if(!right)for(let k=0;k<9;k++){const fx=lx+150-k*15,fy=840-k*24+(k%2)*6;R(g,'#a9bccf',fx,fy,6,6);R(g,'#c4d2df',fx,fy+6,6,3)}// footprints across the left lawn
  else{const ax=lx+60,ay=690;for(let r=0;r<10;r++){const w=[6,9,12,12,24,30,18,12,15,18][r];R(g,'#cfdae6',ax+18-w/2|0,ay+r*3,w,3)}R(g,'#cfdae6',ax+3,ay+30,9,6);R(g,'#cfdae6',ax+24,ay+30,9,6)}// a snow angel
  for(let k=0;k<5;k++)if(Math.sin(tick*2.2+k*1.9+lx)>.6)R(g,'#ffffff',lx+((k*61+7)%146),616+((k*47)%230),3,3)}
 function snowman(g,P,tick){const a=A(g,348,700),t=Math.floor(tick)%4===0?1:0;a(P.out,2,10,15,12);a('#f6f9fc',3,11,13,10);a('#d6e1ec',3,18,13,3);a(P.out,4,2,11,9);a('#f6f9fc',5,3,9,7);a('#d6e1ec',5,8,9,2);
  a(P.out,7,5,1,1);a(P.out,11,5,1,1);a('#e8742a',9,6,3,1);a('#c0392b',4,9,11,2);a('#c0392b',12,10,2,4);a(P.out,5,0,9,3);a('#3a3a44',6,0,7,2);a(P.out,3,2,13,1);// coal eyes, a carrot, a red scarf and a little top hat
  a('#6e4a30',-1,12-t,5,1);a('#6e4a30',15,11+t,5,1);a(P.out,9,13,1,1);a(P.out,9,16,1,1)}// twig arms, one waving
 const bricks=(a,col,x,y,w,h)=>{for(let r=0;r<h;r+=3)for(let c=((r/3)%2?2:0);c<w;c+=6)a(col,x+c,y+r,1,1)};
 function sashWin(a,P,x,y,w,h,lit,box){a(P.out,x,y,w,h);a(lit?'#f6d890':'#a8c8dc',x+1,y+1,w-2,h-2);if(!lit){a('#c8e0ec',x+1,y+1,w-2,2);a('rgba(255,255,255,.4)',x+2,y+3,2,h-6)}a(P.out,x+(w>>1),y+1,1,h-2);a(P.out,x+1,y+(h>>1),w-2,1);a(P.out,x-1,y+h,w+2,2);a(ST[4],x,y+h,w,1);
  if(box){const s=season(),fl=s===3?null:[[ '#f4a7c0','#f6e08a'],['#e8574a','#f6e08a'],['#e8a03a','#c8642a']][s];a(P.out,x,y+h+2,w,3);a('#6e4a30',x+1,y+h+2,w-2,2);if(fl)for(let k=0;k<w-2;k+=3){a('#5f9a4a',x+1+k,y+h+1,2,1);a(fl[(k/3)%2],x+1+k,y+h,2,1)}else a('#f4f6fb',x,y+h+1,w,1)}}
 function cafeFront(g,P,tick){const a=A(g,80,180),n=night(),open=roomOpen(CAFE),snow=season()===3;
  a(P.out,0,4,107,83);a(BR[2],1,5,105,82);bricks(a,BR[1],1,6,105,34);a(BR[3],1,5,105,1);a(P.out,-1,0,109,6);a(ST[4],0,1,107,4);a(ST[2],0,4,107,1);if(snow)a('#f4f6fb',-1,0,109,2);
  for(const wx of [8,32,60,84])sashWin(a,P,wx,12,15,20,n&&hash(wx)>.3,true);
  if(grew('billboard')){a(P.out,18,-24,70,22);a('#7fb8e0',19,-23,68,20);a('#c6e0ec',19,-12,68,9);a('#5f9a4a',19,-6,68,3);for(const lx of [26,78]){a(P.out,lx,-2,2,6)}
   a(P.out,55,-20,22,6);a('#d8453f',56,-19,20,4);a(P.out,63,-22,8,2);a('#f07a62',64,-21,6,1);a(P.out,76,-19,2,4);g.fillStyle='#fbf2df';g.font='bold 15px monospace';g.textAlign='left';g.fillText('FLY TO',80+22*3,180-16*3);g.fillText('MAPLEWOOD',80+22*3,180-10*3)}
  // the shop front: two big windows, a blue door, and a striped awning
  a(P.out,0,44,107,43);a('#2f4a7a',1,45,105,42);a('#3f5a8a',1,45,105,2);
  for(const [wx,ww] of [[5,40],[67,35]]){a(P.out,wx,52,ww,28);a(open||n?'#f6d890':'#9ec0d6',wx+1,53,ww-2,26);if(!open&&!n)a('#c6dcea',wx+1,53,ww-2,3);
   for(let k=0;k<3;k++){a(P.out,wx+4+k*11,72,7,7);a(['#f2e6cf','#7fb4e0','#d8505a'][k],wx+5+k*11,73,5,5);a('#f0e0c8',wx+5+k*11,73,5,1)}// mugs in the window
   a(P.out,wx,80,ww,3);a(ST[4],wx+1,80,ww-2,1)}
  g.fillStyle='#e9b84f';g.font='bold 12px monospace';g.textAlign='left';g.fillText('COFFEE',80+11*3,180+62*3);g.fillText('& CAKE',80+72*3,180+62*3);
  a(P.out,48,52,16,35);a('#3f80b0',49,53,14,34);a(open||n?'#f6d890':'#a8c8dc',51,56,10,12);a(P.out,55,56,1,12);a(P.gold,61,70,1,2);a(P.out,47,86,18,1);
  for(let i=0;i<14;i++){a(P.out,1+i*8-1,38,9,7);a(i%2?'#fbf2df':'#4a8fd0',1+i*8,39,7,5);a(P.out,1+i*8,44,7,1);a(i%2?'#fbf2df':'#4a8fd0',2+i*8,44,5,1)}a(P.out,0,37,107,1);if(snow)a('#f4f6fb',0,37,107,2);
  a(P.out,92,73,12,14);a('#3b3b44',93,74,10,11);g.fillStyle='#f4f1ea';g.font='bold 9px monospace';g.fillText(pastry()[0].slice(0,6).toUpperCase(),80+93*3+1,180+80*3);a(P.out,93,86,2,1);a(P.out,101,86,2,1);// a chalkboard sign
  sign(g,'THE CORNER CUP',240,288,{edge:P.out,bg:'#2f4a7a',fg:'#f6e8cc'})}
 function theatreFront(g,P,tick){const a=A(g,500,90),n=night(),sh=show(),snow=season()===3,open=roomOpen(STAGE);
  a(P.out,0,14,107,103);a(ST[3],1,15,105,102);a(ST[4],1,15,105,2);for(let r=24;r<70;r+=8)a(ST[2],1,r,105,1);
  for(let k=0;k<12;k++){const w=Math.round(53-k*4.3);a(P.out,53-w,14-k,w*2+1,1);a(ST[4],54-w,14-k,Math.max(0,w*2-1),1)}a(P.out,48,1,11,3);a(P.gold,50,-1,7,3);a(P.gold2,52,-3,3,2);// pediment and a gilt star
  for(const px of [4,24,79,99]){a(P.out,px,18,5,52);a(ST[4],px+1,19,3,50);a(ST[2],px+3,19,1,50);a(P.out,px-1,17,7,2);a(P.out,px-1,69,7,2)}
  a(P.out,36,22,35,38);a(P.out,40,18,27,5);a(P.out,45,16,17,3);a(n||open?'#f6d890':'#8ab0c8',37,23,33,36);a(n||open?'#f6d890':'#8ab0c8',41,19,25,4);a(n||open?'#f6d890':'#8ab0c8',46,17,15,2);a(P.out,53,17,1,42);a(P.out,37,40,33,1);// the great arched window
  for(const cx of [14,92]){a(P.out,cx-5,30,11,11);a(n?'#f6d890':'#8ab0c8',cx-4,31,9,9);a(P.out,cx,31,1,9);a(P.out,cx-4,35,9,1)}
  for(let k=0;k<6;k++){a(P.gold,10+k*18,64,2,2)}if(snow){a('#f4f6fb',0,14,107,2);for(let k=0;k<12;k++){const w=Math.round(53-k*4.3);a('#f4f6fb',53-w,14-k,w*2+1,1)}}
  // the marquee, with chasing bulbs
  a(P.out,-2,72,111,16);a('#7a2633',-1,73,109,14);a('#9a3643',-1,73,109,2);a(P.out,-2,87,111,2);
  for(let k=0;k<36;k++){const on=(n||open)&&((k+Math.floor(tick*6))%3!==0);a(on?'#fff1b8':'#c8a050',k*3,73,1,1);a(on?'#fff1b8':'#c8a050',k*3+1,86,1,1)}
  g.fillStyle='#fff1b8';g.textAlign='center';{let t=('TONIGHT · '+sh[2]).toUpperCase(),z=11;const fit=()=>{g.font=`bold ${z}px monospace`;return (g.measureText?.(t)?.width||t.length*z*.6)<=290};while(!fit()&&z>8)z--;if(!fit()){t=sh[2].toUpperCase();z=11;while(!fit()&&z>7)z--}g.fillText(t,660,90+83*3)}g.textAlign='left';
  sign(g,'STARLIGHT',660,90+62*3,{edge:P.out,bg:'#7a2633',fg:'#f7dd8e'});
  // the doors and the poster cases
  a(P.out,0,89,107,28);a(ST[2],1,90,105,27);for(const [px,c,c2] of [[6,sh[4],sh[5]],[83,SHOWS[(day()+season()+1)%SHOWS.length][4],SHOWS[(day()+season()+1)%SHOWS.length][5]]]){a(P.out,px,92,18,24);a(P.gold,px+1,93,16,22);a(c,px+2,94,14,20);a(c2,px+4,97,10,3);a(c2,px+6,103,6,6);a(c2,px+4,111,10,1)}
  for(let k=0;k<3;k++){a(P.out,32+k*15,92,14,25);a(open?'#f6d890':'#3a2a30',33+k*15,93,12,24);a(P.gold,33+k*15,93,12,1);a(P.gold,38+k*15,104,2,2);a(P.out,39+k*15,93,1,24)}
  a(P.out,28,116,51,2);a('#7a2633',30,116,47,1)}// a red carpet on the step
 function towerLobby(g,P,tick){const a=A(g,836,300),n=night();
  a(P.out,0,0,46,47);a('#4a5a72',1,1,44,46);for(let x=1;x<45;x+=7){a(n?'#f6d890':'#a8c4dc',x+1,2,5,30);a(n?'#fff1c0':'#c8dcec',x+1,2,5,2)}a(P.out,1,32,44,1);
  a(P.out,13,24,20,23);a('#2a3448',14,25,18,22);const t=Math.floor(tick*2)%3;a(n?'#f6d890':'#a8c4dc',15+t*5,26,4,21);a(P.gold,14,25,18,1);a(P.out,22,25,1,22);// a revolving door
  a(P.out,-2,20,50,4);a(ST[4],-1,21,48,2);if(season()===3)a('#f4f6fb',-2,20,50,1);
  sign(g,'MERIDIAN TOWER',905,284,{edge:P.out,bg:'#2a3448',fg:'#e6e2e8'})}
 function booksFront(g,P,tick){const a=A(g,980,160),n=night(),open=roomOpen(BOOKS),snow=season()===3;
  a(P.out,0,6,90,87);a(BS[2],1,7,88,86);bricks(a,BS[1],1,8,88,40);a(BS[3],1,7,88,1);a(P.out,-1,1,92,6);a(BS[4],0,2,90,4);for(let k=0;k<9;k++)a(BS[1],2+k*10,6,6,1);if(snow)a('#f4f6fb',-1,1,92,2);
  // the bay window upstairs, full of books and a cat-sized gap
  a(P.out,24,12,42,26);a(BS[3],25,13,40,24);a(P.out,27,15,36,18);a(n?'#f6d890':'#a8c8dc',28,16,34,16);a(P.out,39,16,1,16);a(P.out,51,16,1,16);
  for(let k=0;k<10;k++)a(['#c8643a','#3f7f6a','#e0b04a','#4a3a7a','#d8775a'][k%5],29+k*3,26,2,6);a('#5f9a4a',56,24,4,8);a(P.out,23,37,44,3);a(BS[4],24,37,42,1);
  for(const wx of [6,72])sashWin(a,P,wx,14,12,18,n&&hash(wx+3)>.4,true);
  // the shop: a green awning over a window of stacked books, and a stoop
  for(let i=0;i<12;i++){a(P.out,1+i*7.4|0,50,9,7);a(i%2?'#fbf2df':'#3f7a5a',2+i*7.4|0,51,7,5)}a(P.out,0,49,90,1);if(snow)a('#f4f6fb',0,49,90,2);
  a(P.out,4,58,52,28);a(open||n?'#f6d890':'#9ec0d6',5,59,50,26);if(!open&&!n)a('#c6dcea',5,59,50,3);
  for(let s=0;s<3;s++)for(let k=0;k<14;k++){const c=['#c8643a','#3f7f6a','#e0b04a','#4a3a7a','#d8775a','#4a8fb0','#7aa85a'][(k*3+s)%7];a(c,6+k*3+s,84-s*5-(k%3),2,5+(k%3))}// stacks of books
  if(here('nadia',BOOKS)&&open){a(P.out,40,74,12,9);a('#c8a070',41,75,10,8);a('#e8c898',42,75,4,2);a(P.out,42,77,1,1);a(P.out,47,77,1,1);a('#3b2b3a',44,79,2,1);a(P.out,40,73,3,3);a(P.out,49,73,3,3)}// Biscuit in the window
  a(P.out,4,86,52,3);a(BS[4],5,86,50,1);
  a(P.out,62,58,20,31);a('#2f5a44',63,59,18,30);a(open||n?'#f6d890':'#a8c8dc',65,61,14,10);a(P.out,71,61,1,10);a(P.gold,78,75,1,2);
  a(P.out,58,89,28,2);a(BS[3],59,89,26,1);a(P.out,56,91,32,2);a(BS[3],57,91,30,1);// the stoop
  sign(g,'SECOND CHAPTER BOOKS',1115,300,{edge:P.out,bg:'#2f5a44',fg:'#f6e8cc'})}
 // v6.2: the Larkspur, a five-storey apartment block in dusty violet brick, with a water tower on the roof and a fire escape down the front
 const LK=['#2e2a48','#45406a','#5e5888','#7a74a4','#9a94c0'],TRIM='#efe6d0',TRIM2='#c8bca0';
 function larkspurFront(g,P,tick){const a=A(g,1290,62),n=night(),snow=season()===3,open=roomOpen(FLATS),m=minute();
  // the water tower on the roof
  for(const lx of [74,88])a(P.out,lx,-16,2,22);a(P.out,73,-8,18,1);a(P.out,70,-32,22,17);a('#8a6040',71,-31,20,15);for(let k=0;k<5;k++)a('#6e4a30',73+k*4,-31,1,15);a(P.out,70,-26,22,1);a(P.out,70,-20,22,1);
  a(P.out,68,-36,26,5);a('#5a5a64',69,-35,24,3);a(P.out,78,-40,6,4);a('#5a5a64',79,-39,4,2);if(snow){a('#f4f6fb',69,-36,24,2);a('#f4f6fb',79,-40,4,1)}
  // the walls and the cornice
  a(P.out,0,6,104,124);a(LK[2],1,7,102,123);bricks(a,LK[1],1,8,102,80);a(LK[3],1,7,1,123);a(LK[1],102,7,1,123);
  a(P.out,-2,2,108,6);a(TRIM,-1,3,106,3);a(TRIM2,-1,6,106,1);for(let k=0;k<26;k++)a(P.out,1+k*4,8,2,2);if(snow)a('#f4f6fb',-2,1,108,2);
  // four floors of windows: Priya up on the fourth, Marco on the third, Ruby on the second, and a cat who belongs to nobody in particular
  const rows=[11,30,49,68],cols=[6,26,58,80];
  for(const [r,wy] of rows.entries())for(const wx of cols){const lit=n&&hash(wx*7+wy*3+day())>.35;sashWin(a,P,wx,wy,15,15,lit,wx<40);
   if(snow)a('#f4f6fb',wx-1,wy+15,17,1);
   if(r===0&&wx===80&&(lit||there('priya','play')&&spot('priya').sc===FLATS)){a(P.out,85,wy+5,1,9);a(P.out,83,wy+5,5,1);a(P.out,84,wy+13,3,1)}// Priya’s music stand
   if(r===1&&wx===6){a(P.out,9,wy+10,5,4);a('#e8a050',10,wy+11,3,3);a(P.out,10,wy+9,1,1);a(P.out,13,wy+9,1,1);a(P.out,14,wy+12,2,1)}// the cat on the sill
   if(r===2&&wx===26&&!away('ruby')){a(P.out,30,wy+10,7,5);a('#c8c3cc',31,wy+11,5,3);a(P.out,32,wy+12,1,1);a(P.out,34,wy+12,1,1);a(P.out,33,wy+14,1,1)}// Captain, keeping watch
   if(r===1&&wx===58&&!away('marco')){a('#e8574a',59,wy+1,2,13);a('#e8574a',70,wy+1,2,13)}}// Marco’s red curtains
  // the fire escape down the right-hand windows
  const IR='#2a2a32';for(const wy of rows){const py=wy+16;a(P.out,54,py,46,2);a(IR,55,py,44,1);a(P.out,54,py-7,46,1);for(let k=0;k<12;k++)a(P.out,54+k*4,py-7,1,7);
   if(wy<68)for(let k=0;k<18;k++)a(IR,58+k,py+2+Math.round(k*1.1),2,1)}// railings, platforms and the ladders between
  // the name band
  a(P.out,0,86,104,11);a(TRIM,0,87,104,9);a(TRIM2,0,95,104,1);if(snow)a('#f4f6fb',0,86,104,1);
  g.fillStyle=LK[0];g.font='bold 15px monospace';g.textAlign='center';g.fillText('THE LARKSPUR',1445,62+94*3+1);g.textAlign='left';
  // the ground floor: lobby windows, a green awning, and double doors with brass handles
  a(LK[1],1,97,102,29);bricks(a,LK[0],1,98,102,26);a(P.out,0,125,104,5);a(ST[2],1,126,102,3);a(ST[3],1,126,102,1);
  for(const wx of [6,76]){const glow=open||n;a(P.out,wx,103,22,18);a(glow?'#f6d890':'#a8c8dc',wx+1,104,20,16);if(!glow)a('#c8e0ec',wx+1,104,20,2);a(P.out,wx+10,104,1,16);
   a(P.out,wx-1,121,24,2);a(TRIM,wx,121,22,1);a(P.out,wx+3,114,6,6);a('#c8783a',wx+4,116,4,4);a('#4f9a4a',wx+4,113,4,3)}// lobby windows, each with a potted fern
  a(P.out,39,99,26,27);a(TRIM,40,100,24,26);a(P.out,42,105,20,21);for(const dx of [43,53]){a('#2f5a44',dx,106,9,20);a('#3f7a5a',dx,106,9,1);a(open||n?'#f6d890':'#9ec0d6',dx+2,108,5,10);a(P.out,dx+4,108,1,10)}
  a(P.gold,50,115,1,3);a(P.gold,54,115,1,3);
  for(let i=0;i<9;i++){a(P.out,34+i*4,97,5,7);a(i%2?TRIM:'#2f5a44',35+i*4,98,3,5);a(i%2?TRIM:'#2f5a44',36+i*4,103,1,1)}a(P.out,34,97,36,1);if(snow)a('#f4f6fb',34,96,36,2);// the awning
  for(const sx of [33,69]){a(P.out,sx,106,3,6);a(n||m>=1080?'#fff1b8':'#d8c890',sx,107,3,3);a(P.out,sx,112,3,1)}// brass lamps by the door
  for(let k=0;k<3;k++){a(P.out,36-k*2,126+k*2,32+k*4,2);a(ST[3-(k%2)],37-k*2,126+k*2,30+k*4,1)}// the stone steps
  a(P.out,28,118,6,8);a('#3f5a8a',29,119,4,7);a(P.out,28,117,6,1)}// a blue post box by the steps
 // the alley between the bookshop and the Larkspur, and the next building along
 function alleyArt(g,P,tick){const R=RR;R(g,P.out,1252,170,38,274);R(g,'#3a3440',1255,173,32,271);for(let y=176;y<440;y+=9)R(g,'#433c4a',1255+((y/9|0)%2?8:0),y,24,3);
  const a=A(g,1258,402);a(P.out,0,0,10,14);a('#5a6a5a',1,1,8,13);a(P.out,-1,0,12,2);a('#6e7e6e',0,0,10,1);a(P.out,2,3,6,1);// a dustbin
  const t=Math.floor(tick)%5===0;a(P.out,2,-6,7,6);a('#8a8a8a',3,-5,5,4);a(P.out,3,-8,1,2);a(P.out,7,-8,1,2);a(P.out,8,t?-9:-4,1,4);a('#f6e08a',4,-4,1,1);a('#f6e08a',6,-4,1,1);// a grey cat on the lid
  R(g,P.out,1602,120,140,326);R(g,BR[1],1605,123,134,320);const b=A(g,1605,123);bricks(b,BR[0],0,0,45,106);for(let r=0;r<4;r++)for(const wx of [6,26])sashWin(b,P,wx,8+r*22,13,15,night()&&hash(wx+r*11)>.5,false)}
 // the Larkspur’s community garden: two raised beds, with what is growing depending on the season
 function gardenArt(g,P,bx,by,tick,k){const a=A(g,bx-60,by-60),s=season(),snowy=s===3;
  a(P.out,0,10,40,11);a('#8a6040',1,11,38,9);a('#a87850',1,11,38,2);for(let x=0;x<40;x+=13)a(P.out,x,11,1,9);a(P.out,0,8,40,3);a('#5a3a26',1,9,38,1);
  if(snowy){a('#f4f6fb',0,6,40,4);a('#d6e1ec',2,8,36,1);for(let x=4;x<38;x+=8){a(P.out,x,2,4,5);a('#4f8a4a',x+1,3,2,3);a('#f4f6fb',x,1,4,1)}return}// winter cabbages under snow
  for(let x=3;x<38;x+=5){const h=[3,10,8,4][s]+((x*7+k)%3);
   if(s===0){a('#5f9a4a',x,8-h,1,h);a('#9fd27a',x-1,7-h,3,1)}
   else if(s===1){a('#3f7a3a',x,8-h,2,h);a(P.out,x-1,6-h,4,3);a(k?'#f0c23a':'#d8453f',x,7-h,2,1);if(k===0&&x%10===3){a(P.out,x+1,4-h,3,3);a('#d8453f',x+2,5-h,1,1)}}// sunflowers in one bed, tomatoes in the other
   else{a('#6a7a3a',x,8-h,1,h);if(x%10===3){a(P.out,x-2,4,6,5);a('#e8742a',x-1,5,4,3);a('#5f8a3a',x,3,1,2)}}}// pumpkins
  if(k===0){a(P.out,49,-4,2,14);a(P.out,38,-15,24,12);a(TRIM,39,-14,22,10);g.fillStyle='#3f5a4a';g.font='bold 8px monospace';g.textAlign='center';g.fillText('LARKSPUR',bx-60+50*3,by-60-9*3);g.fillText('GARDEN',bx-60+50*3,by-60-5*3);g.textAlign='left'}}
 function lampPost(g,P,x,y){const a=A(g,x-9,y-102);a(P.out,2,8,3,25);a(GN[2],3,9,1,23);a(P.out,0,32,7,3);a(GN[1],1,32,5,2);a(P.out,-1,6,9,3);a(GN[2],0,7,7,1);
  a(P.out,0,0,7,7);a(night()||raining()?'#fff1b8':'#e8eef0',1,1,5,5);a('#ffffff',2,2,1,2);a(P.out,1,-2,5,2);a(GN[2],2,-1,3,1);if(season()===3)a('#f4f6fb',1,-2,5,1);
  if(fest()?.id==='block'||fest()?.id==='parade'){a(P.out,4,12,6,8);a(fest().id==='block'?'#f4a7c0':'#f6e08a',5,13,4,6)}}// a little banner
 function cityTree(g,P,x,y,tick){const a=A(g,x-30,y-114),s=season(),f=fest()?.id;
  a(P.out,13,20,5,18);a('#6e4a30',14,20,3,18);a('#8a6040',14,20,1,18);a(P.out,7,14,8,3);a(P.out,16,10,10,3);
  const lf=f==='cherry'?['#f4a7c0','#fbe0e8','#e87aa0']:[['#7fbf6a','#a8dc8a','#5f9a4a'],['#3f8a4a','#5fa85a','#2f6a3a'],['#d8822f','#f0b04a','#a85a2a'],null][s];
  if(lf){for(const [cx,cy,cw,ch] of [[2,4,16,10],[10,0,20,12],[22,5,16,10],[4,12,14,9],[18,12,16,10],[11,8,14,9]]){a(P.out,cx,cy,cw,ch);a(lf[0],cx+1,cy+1,cw-2,ch-2);a(lf[1],cx+2,cy+1,4,2);a(lf[2],cx+1,cy+ch-3,cw-2,2)}}
  else{for(const [bx,by,bw] of [[4,8,10],[16,4,10],[22,10,8],[8,2,6]]){a(P.out,bx,by,bw,2);a('#6e4a30',bx,by,bw,1);a('#f4f6fb',bx,by-1,bw,1)}}
  if(grew('lights')&&lf!==null)for(let k=0;k<9;k++){const lx=4+((k*7)%30),ly=4+((k*5)%16);a(night()?['#fff1b8','#f6d890','#f4a7c0'][k%3]:'#e6e0c8',lx,ly,1,1)}}
 function benchArt(g,P,x,y){const a=A(g,x-42,y-27);a(P.out,0,0,28,3);a('#8a6040',1,1,26,1);a(P.out,0,4,28,3);a('#9a7050',1,5,26,1);a(P.out,0,8,28,3);a('#a87a52',1,9,26,1);for(const lx of [1,24]){a(P.out,lx,0,3,13);a(GN[1],lx+1,1,1,11)}}
 function fountainArt(g,P,tick){const x=FOUNT.x,y=FOUNT.y,R=RR,f=fest()?.id,frozen=season()===3;
  if(f==='rink'){g.fillStyle=P.out;g.beginPath();g.ellipse(x,y,126,76,0,0,Math.PI*2);g.fill();g.fillStyle='#c8dcec';g.beginPath();g.ellipse(x,y,120,70,0,0,Math.PI*2);g.fill();g.fillStyle='#e6f0f8';g.beginPath();g.ellipse(x-30,y-16,70,30,0,0,Math.PI*2);g.fill();
   g.strokeStyle='rgba(120,150,180,.5)';g.lineWidth=2;for(let k=0;k<5;k++){g.beginPath();g.ellipse(x,y,50+k*14,26+k*9,0,k,k+2.4);g.stroke()}return}
  g.fillStyle=P.out;g.beginPath();g.ellipse(x,y,100,58,0,0,Math.PI*2);g.fill();g.fillStyle=ST[3];g.beginPath();g.ellipse(x,y,96,54,0,0,Math.PI*2);g.fill();
  g.fillStyle=frozen?'#c8dcec':'#4a8fc0';g.beginPath();g.ellipse(x,y-3,84,44,0,0,Math.PI*2);g.fill();if(!frozen){g.fillStyle='#7ab8e0';for(let k=0;k<8;k++){const t=(tick*.8+k/8)%1;g.globalAlpha=.6*(1-t);g.beginPath();g.ellipse(x,y-3,12+t*70,6+t*36,0,0,Math.PI*2);g.lineWidth=3;g.strokeStyle='#a8d4f0';g.stroke()}g.globalAlpha=1}
  else{g.fillStyle='#e6f0f8';g.beginPath();g.ellipse(x-24,y-12,40,16,0,0,Math.PI*2);g.fill()}
  for(let k=0;k<8;k++){const t=(tick*.4+k*.37)%1;R(g,'#f6d890',x-60+((k*37)%120),y-16+((k*13)%28),3,3)}}// coins glinting
 function fountainTop(g,P,tick){const x=FOUNT.x,y=FOUNT.y,a=A(g,x-27,y-96),frozen=season()===3;if(fest()?.id==='rink')return rinkTree(g,P,tick);
  a(P.out,7,24,22,8);a(ST[3],8,25,20,6);a(ST[4],8,25,20,1);a(P.out,14,12,8,13);a(ST[3],15,13,6,12);a(P.out,9,8,18,5);a(ST[4],10,9,16,3);a(P.out,15,2,6,7);a(ST[3],16,3,4,5);
  if(!frozen){g.fillStyle='rgba(200,230,250,.8)';for(let k=0;k<14;k++){const t=(tick*1.6+k/14)%1,side=k%2?1:-1,px=x+side*(4+t*36),py=y-90+t*t*70-Math.sin(t*Math.PI)*18;g.fillRect(Math.round(px/3)*3,Math.round(py/3)*3,3,6)}}
  else{a('#e6f0f8',10,8,16,1);a('#c8dcec',11,13,1,4);a('#c8dcec',24,13,1,5)}}// little icicles
 function rinkTree(g,P,tick){const a=A(g,FOUNT.x-36,FOUNT.y-198);for(let r=0;r<10;r++){const w=4+r*3;a(P.out,24-w-1,6+r*6,w*2+2,7);a(r%2?'#2f6a3a':'#3f8a4a',24-w,7+r*6,w*2,5);a('#f4f6fb',24-w,7+r*6,w*2,1)}
  a(P.out,21,66,6,6);a('#6e4a30',22,66,4,6);a(P.gold2,21,0,6,6);a('#fff1b8',23,1,2,2);
  for(let k=0;k<22;k++){const r=1+(k%9),side=(k*7)%((4+r*3)*2);a(['#ff5a5a','#fff1b8','#5ab0ff','#f6d890'][(k+Math.floor(tick*3))%4],24-4-r*3+side,8+r*6,1,1)}
  for(let k=0;k<6;k++){a(P.out,6+k*7,70,6,5);a(['#d8453f','#4a8fd0','#e8b84f','#5f9a4a','#7a4a8a','#f4a7c0'][k],7+k*7,71,4,3);a(P.gold,9+k*7,70,1,5)}}// presents
 function subwayArt(g,P){const a=A(g,SUB.x-81,SUB.y-96);a(P.out,0,16,54,34);a('#2a2a30',1,17,52,32);for(let k=0;k<6;k++){a('#5a5a64',3,20+k*5,48,2);a('#7a7a84',3,20+k*5,48,1)}// steps down
  for(const rx of [0,51]){a(P.out,rx,8,3,42);a(GN[2],rx+1,9,1,40)}a(P.out,0,8,54,3);a(GN[2],1,9,52,1);for(let k=0;k<9;k++)a(P.out,3+k*6,11,1,6);
  a(P.out,24,-6,3,15);a(GN[2],25,-5,1,13);a(P.out,20,-14,11,9);a('#3f7a5a',21,-13,9,7);a('#f4f1ea',24,-12,3,5);a('#f4f1ea',23,-8,3,1);// the J sign on a post
  if(season()===3)a('#f4f6fb',0,8,54,1);sign(g,'JUNIPER LINE',SUB.x,SUB.y-140,{edge:P.out,bg:'#3f7a5a',fg:'#f4f1ea'})}
 function kioskArt(g,P,tick){const a=A(g,KIOSK.x-75,KIOSK.y-108);a(P.out,4,14,44,38);a(GN[1],5,15,42,37);a(GN[2],5,15,42,2);
  for(let i=0;i<13;i++){a(P.out,-1+i*4,6,5,9);a(i%2?'#fbf2df':'#3f7a5a',i*4,7,3,7)}a(P.out,0,5,52,1);if(season()===3)a('#f4f6fb',0,5,52,2);
  a(P.out,8,20,36,20);a('#e6d8b8',9,21,34,18);for(let k=0;k<6;k++){a(P.out,10+k*5,22,5,7);a(['#e8574a','#4a8fd0','#f6e08a','#5f9a4a','#f4a7c0','#7a4a8a'][k],11+k*5,23,3,5)}
  for(let k=0;k<4;k++){a(P.out,12+k*7,31,6,7);a('#fbf2df',13+k*7,32,4,5);a('#7fb8e0',13+k*7,32,4,2)}// postcards
  a(P.out,8,40,36,3);a('#8a6040',9,40,34,2);a(P.out,48,26,6,20);a('#e6d8b8',49,27,4,18);for(let k=0;k<4;k++)a(['#d8453f','#4a8fd0','#f6e08a','#5f9a4a'][k],49,28+k*4,4,2);
  sign(g,'NEWS',KIOSK.x,KIOSK.y-140,{edge:P.out,bg:'#3f7a5a',fg:'#f4f1ea'})}
 function squirrelArt(g,P,tick){const a=A(g,SQUIRREL.x-12,SQUIRREL.y-21),hop=Math.floor(tick*2)%6===0?-1:0;a(P.out,0,hop,6,6);a('#8a8a94',1,1+hop,4,4);a('#b8b8c0',1,1+hop,2,2);a(P.out,4,-3+hop,5,5);a('#8a8a94',5,-2+hop,3,3);a(P.out,7,-2+hop,1,1);a(P.out,5,-4+hop,1,1);
  a(P.out,-3,-4+hop,4,7);a('#9a9aa4',-2,-3+hop,2,5);a('#b8b8c0',-2,-3+hop,1,2)}
 function boothArt(g,P,tick){const f=fest();if(!f||f.id==='rink')return;const a=A(g,BOOTH.x-60,BOOTH.y-144),c={cherry:['#f4a7c0','#fbf2df','#e87aa0'],block:['#f6e08a','#4a8fd0','#e8574a'],parade:['#e8574a','#f6e08a','#4a8fd0']}[f.id];
  a(P.out,1,8,2,40);a(P.out,37,8,2,40);a('#8a6040',1,9,1,38);a('#8a6040',37,9,1,38);
  for(let i=0;i<11;i++){a(P.out,-1+i*4,0,5,9);a(i%2?c[1]:c[0],i*4,1,3,7)}for(let i=0;i<10;i++){a(P.out,i*4,8,4,3);a(i%2?c[0]:c[1],i*4,8,3,2)}
  a(P.out,0,34,40,14);a('#a87a52',1,35,38,12);a('#c8986a',1,35,38,2);a(c[0],1,39,38,2);
  if(f.id==='cherry')for(let k=0;k<5;k++){const x=3+k*7;a(P.out,x,28,6,7);a('#fbf2df',x+1,29,4,6);a('#a8d8a0',x+1,29,4,1)}// paper cups of tea
  if(f.id==='block')for(let k=0;k<4;k++){const x=4+k*9;a(P.out,x,30,7,5);a(['#f4a7c0','#8fd0e8','#f6e08a','#a8e0a0'][k],x+1,31,5,3)}// boxes of chalk
  if(f.id==='parade')for(let k=0;k<4;k++){const x=5+k*9;a(P.out,x+2,20,1,14);a(P.out,x,14,6,7);a(c[k%3],x+1,15,4,5);a('#ffffff',x+2,16,1,1)}// balloons on strings
  a(P.out,15,13,10,8);a(P.c3,16,14,8,6);a(c[2],18,15,4,4)}
 function cartArt(g,P,tick){const a=A(g,CART.x-45,CART.y-90),open=minute()>=480&&minute()<1200;
  a(P.out,2,16,2,14);a(P.out,26,16,2,14);for(let i=0;i<8;i++){a(P.out,-1+i*4,10,5,7);a(i%2?'#fbf2df':'#c0392b',i*4,11,3,5)}a(P.out,0,10,30,1);
  a(P.out,0,24,30,10);a('#c0392b',1,25,28,8);a('#e8574a',1,25,28,2);g.fillStyle='#f6e8cc';g.font='bold 9px monospace';g.textAlign='center';g.fillText('PRETZELS',CART.x,CART.y-90+31*3);g.textAlign='left';
  if(open)for(let k=0;k<3;k++){a(P.out,4+k*8,18,7,6);a('#b8783a',5+k*8,19,5,4);a('#f4f1ea',6+k*8,20,1,1);a('#f4f1ea',8+k*8,21,1,1)}else{a(P.out,1,18,28,6);a('#8a8a7a',2,19,26,4)}
  a(P.out,3,32,7,7);a(ST[2],4,33,5,5);a(P.out,21,32,7,7);a(ST[2],22,33,5,5);a(P.out,29,26,6,2)}
 function mapleArt(g,P,tick){const a=A(g,MAPLE.x-30,MAPLE.y-120),s=season(),leaf=[['#9fd27a','#c8e8a0'],['#4f9a4a','#7cc06a'],['#d8452f','#f0a03a'],null][s];
  for(let k=0;k<7;k++){a(P.out,3+k*4,34,1,6);a(P.out,3,35,25,1)}a(P.out,13,16,4,22);a('#6e4a30',14,16,2,22);a(P.out,9,12,5,2);a(P.out,16,9,6,2);
  if(leaf){for(const [cx,cy,cw] of [[2,4,12],[10,0,12],[17,4,11],[5,10,10],[15,11,10]]){a(P.out,cx,cy,cw,7);a(leaf[0],cx+1,cy+1,cw-2,5);a(leaf[1],cx+2,cy+1,3,2)}}
  else{a(P.out,6,8,10,1);a(P.out,15,4,9,1);a('#f4f6fb',6,7,10,1);a('#f4f6fb',15,3,9,1);a('#c0392b',13,15,4,2);a('#c0392b',12,17,2,3)}
  a(P.out,9,28,12,5);a(P.gold,10,29,10,3)}
 function balloons(g,P,tick){if(fest()?.id!=='parade')return;const t=tick*.03;
  const one=(x,y,kind)=>{const a=A(g,Math.round(x/3)*3,Math.round(y/3)*3);for(const dx of [6,30])a('#3b2b3a',dx,22,1,40);
   if(kind==='whale'){a(P.out,0,4,36,18);a('#4a8fd0',1,5,34,16);a('#7ab8e0',3,5,20,4);a('#e6f0f8',4,16,26,4);a(P.out,34,0,6,10);a('#4a8fd0',35,1,4,8);a(P.out,6,9,3,3);a('#fbf2df',14,0,1,4);a('#fbf2df',12,-2,5,1)}
   else if(kind==='teapot'){a(P.out,4,4,26,20);a('#f4a7c0',5,5,24,18);a('#fbe0e8',7,6,10,4);a(P.out,12,0,10,5);a('#e87aa0',13,1,8,3);a(P.out,29,8,8,4);a('#f4a7c0',29,9,7,2);a(P.out,0,8,5,10);a('#f4a7c0',1,9,3,8);a('#fbf2df',10,14,14,2)}
   else{a(P.out,0,8,40,10);a('#d8453f',1,9,38,8);a('#f07a62',1,9,38,2);a(P.out,10,2,22,4);a('#e8b84f',11,3,20,2);a(P.out,10,16,22,4);a('#e8b84f',11,17,20,2);a(P.out,38,6,4,14);a('#b8b8c0',39,7,2,12)}};
  one(((t*80)%(CW+400))-200,330+Math.sin(tick*.7)*8,'whale');one(((t*80+520)%(CW+400))-200,300+Math.sin(tick*.6+1)*8,'teapot');one(((t*80+1040)%(CW+400))-200,346+Math.sin(tick*.8+2)*8,'plane')}
 function bunting(g,P){const f=fest()?.id,flags=f==='block'?['#f4a7c0','#8fd0e8','#f6e08a','#a8e0a0','#d8b0f0','#e8574a']:f==='cherry'?['#f4a7c0','#fbf2df','#e87aa0','#fbf2df','#f4a7c0','#fbe0e8']:['#e8574a','#f6e08a','#4a8fd0','#f6e08a','#e8574a','#4a8fd0'];
  for(const [x0,y0,x1,y1] of [[440,500,660,520],[660,520,880,500]]){g.strokeStyle=P.out;g.lineWidth=3;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,Math.max(y0,y1)+40,x1,y1);g.stroke();
   for(let k=1;k<10;k++){const t=k/10,x=(1-t)*(1-t)*x0+2*(1-t)*t*(x0+x1)/2+t*t*x1,y=(1-t)*(1-t)*y0+2*(1-t)*t*(Math.max(y0,y1)+40)+t*t*y1,a=A(g,Math.round(x/3)*3-6,Math.round(y/3)*3);a(P.out,0,0,5,5);a(flags[k%6],1,0,3,4);a(flags[k%6],2,4,1,1)}}}
 // v6.2: no faceless crowd. The people you see in Meridian are people you can talk to, plus Gus, Mabel, Danny and Skye at their posts
 // a figure drawn at x without telling the pixel drawer it moved, so it faces whichever way we say
 function figure(g,HP,o,x,y,dir,moving,tick,left){const sx=Math.round(x/3)*3;g.save();g.translate(sx,0);if(left)g.scale(-1,1);HP.drawCharacter(g,o,0,y,dir,moving,'happy',tick);g.restore()}
 function sitting(g,HP,o,x,seatY,tick,left){g.save();g.beginPath();g.rect(x-60,seatY-140,120,140);g.clip();figure(g,HP,o,x,seatY+30,'side',false,tick,left);g.restore()}
 // the pigeons on the square, who are not people but think they are
 function pigeons(g,P,tick){const out=[],m=minute();if(raining()||m<420||m>=1200)return out;const fed=there('walt','pigeons'),n=fed?6:4;
  for(let k=0;k<n;k++){const px=(fed?796:772)+k*(fed?18:30)+((k*13)%9),py=842+(k%2)*12-(fed&&k>3?30:0),peck=Math.sin(tick*3+k*2)>.4;
   out.push({y:py,d:()=>{const a=A(g,px,py-12);a(P.out,1,1,6,4);a('#8a8a96',2,1,4,3);a('#6a6a78',1,peck?3:0,3,3);a(peck?'#6a6a78':'#4a7a6a',2,peck?4:1,1,1);a('#e8a050',0,peck?5:1,1,1);a('#d88050',3,5,1,1);a('#d88050',5,5,1,1)}})}
  return out}
 // Ruby's three: Pickle the dachshund, Duchess the poodle and little Captain
 function dog(g,P,x,y,kind,tick,flip){const a0=A(g,Math.round(x/3)*3,y-21),wag=Math.floor(tick*4+kind)%2,a=(c,xx,yy,w,h)=>a0(c,flip?14-xx-w:xx,yy,w,h);
  if(kind===0){a(P.out,1,2,12,5);a('#8a4a2a',2,3,10,3);a('#a8603a',2,3,10,1);a(P.out,11,0,4,5);a('#8a4a2a',12,1,2,3);a(P.out,14,3,1,1);a(P.out,13,1,1,1);a('#5a2a1a',11,1,1,3);a(P.out,0,wag?1:2,2,1);for(const lx of [2,4,9,11])a(P.out,lx,7,1,1)}// Pickle, long and low
  else if(kind===1){a(P.out,2,1,10,6);a('#f6f1e8',3,2,8,4);a(P.out,10,-2,5,5);a('#f6f1e8',11,-1,3,3);a(P.out,13,0,1,1);a('#e8a0b0',12,2,1,1);a(P.out,0,wag?0:1,3,3);a('#f6f1e8',1,wag?1:2,1,1);for(const lx of [3,5,8,10])a(P.out,lx,7,1,2);a('#e8a0b0',9,1,1,1)}// Duchess, fluffy, with a pink bow
  else{a(P.out,3,3,7,4);a('#c8c3cc',4,4,5,2);a('#f4f1ea',4,4,2,1);a(P.out,8,1,4,4);a('#c8c3cc',9,2,2,2);a(P.out,11,3,1,1);a(P.out,9,0,1,1);a(P.out,2,wag?2:3,2,1);for(const lx of [4,8])a(P.out,lx,7,1,1)}}// Captain, small and in charge
 function dogsBy(g,P,x,y,tick){dog(g,P,x-66,y+6,0,tick,false);dog(g,P,x+30,y+4,1,tick,true);dog(g,P,x+60,y+14,2,tick,true)}
 // a resident and whatever they have in hand
 function drawWho(g,P,id,p,tick){const HP=HP0();if(p.seat){HP.drawCharacter(g,look(id),p.x,p.y,'back',false,'happy',tick);return}
  if(p.act==='chess')return sitting(g,HP,look(id),p.x,p.y-6,tick,id==='marco');
  if(p.act==='busk'){const a=A(g,Math.round(p.x/3)*3-66,p.y-12);a(P.out,0,0,15,5);a('#5a2a3a',1,1,13,3);a('#c8a0d0',2,1,11,2);for(let k=0;k<3;k++)a(P.gold,3+k*3,2,2,1)}// her open case, with a few coins in
  HP.drawCharacter(g,look(id),p.x,p.y,'front',false,'happy',tick);const a=A(g,Math.round(p.x/3)*3,p.y);
  if(p.act==='busk'||p.act==='play'){const b=Math.floor(tick*5)%2;a(P.out,3,-20,9,5);a('#8a4a2a',4,-19,7,3);a('#b8683a',4,-19,3,1);a(P.out,-1,-20,5,1);a(P.out,8+b*2,-24,1,10);a('#e8e2d4',8+b*2,-24,1,1);// a violin, and a bow that moves
   if(Math.sin(tick*3)>.3){a(P.out,14,-30,2,2);a(P.out,15,-34,1,4)}}// a note in the air
  else if(p.act==='fish'){for(let k=0;k<36;k++)a(P.out,6+k,-15-Math.round(k*.6),1,1);a(P.out,41,-36,1,32);a('#e8574a',40,-5,3,2);a('#f4f1ea',40,-4,3,1)}// a rod, the line and a red float on the river
  else if(p.act==='tools'){a(P.out,8,-6,12,6);a('#c0392b',9,-5,10,4);a('#e8574a',9,-5,10,1);a(P.out,12,-8,4,2);a('#b8b8c0',10,-3,2,1)}// his toolbox
  else if(p.act==='water'){a(P.out,6,-16,8,6);a('#3f7a5a',7,-15,6,4);a(P.out,13,-17,4,1);a(P.out,16,-18,2,2);if(Math.floor(tick*3)%2)a('#8ac8e8',18,-15,1,3)}// a watering can
  else if(p.act==='pigeons'){a(P.out,6,-15,6,7);a('#c8a878',7,-14,4,5);if(Math.floor(tick*2)%2){a('#e0c890',14,-6,1,1);a('#e0c890',17,-3,1,1)}}// a paper bag of seed
  else if(p.act==='kiosk'){a(P.out,7,-17,8,10);a('#f4f1ea',8,-16,6,8);for(let r=0;r<3;r++)a('#9a9aa4',9,-14+r*2,4,1)}// today's Gazette
  if(p.act==='dogs'&&p.sc!==FLATS)dogsBy(g,P,p.x,p.y,tick)}
 // the residents who go to the show on their night out: Walt, Marco and Ruby, every other evening
 const nightOut=()=>day()%2===0,rubyOut=()=>day()%2===1;// Walt and Marco one night, Ruby the next
 // taxis and a little red bus along the cobbled street
 function cars(g,P,tick){const out=[],m=minute(),dark=night(),list=m<330?[[0,'#f0c23a',90,1]]:[[0,'#f0c23a',110,1],[1,'#d8453f',70,-1],[2,'#f0c23a',95,-1]];
  for(const [i,col,sp,dir] of list){const span=CW+1400,t=(tick*sp+i*700)%span,x=dir>0?t-500:CW+500-t,y=dir>0?582:560,bus=col==='#d8453f';
   out.push({y,d:()=>{const w=bus?44:30,a=A(g,Math.round(x/3)*3-w*3/2,y-(bus?54:36)),R=(c,xx,yy,ww,hh)=>a(c,dir>0?xx:w-xx-ww,yy,ww,hh);
    if(bus){R(P.out,0,1,44,15);R(col,1,2,42,12);R('#f07a62',1,2,42,2);for(let k=0;k<6;k++){R(P.out,4+k*6,4,5,5);R(dark?'#f6d890':'#bcd8ea',5+k*6,5,3,3)}R('#f4f1ea',1,11,42,1);R(P.out,40,4,3,8);R('#bcd8ea',41,5,1,6)}
    else{R(P.out,4,0,20,6);R(col,5,1,18,5);R(dark?'#f6d890':'#bcd8ea',8,1,5,4);R(dark?'#f6d890':'#bcd8ea',15,1,6,4);R(P.out,12,-2,6,3);R('#f4f1ea',13,-1,4,1);R(P.out,0,5,30,7);R(col,1,6,28,5);R(P.out,1,8,28,1);for(let k=0;k<4;k++)R(k%2?P.out:'#f4f1ea',9+k*3,9,3,1)}
    R(P.out,(bus?6:4),(bus?14:10),7,5);R('#3b3b44',(bus?7:5),(bus?15:11),5,3);R(P.out,(bus?32:20),(bus?14:10),7,5);R('#3b3b44',(bus?33:21),(bus?15:11),5,3);
    R(dark?'#fff1b8':'#f6e08a',w-2,(bus?10:7),2,2);R('#d8453f',0,(bus?10:7),1,2)}})}
  return out}
 // the cast, in costume for the show. At rehearsal Felix runs the lines on his own
 const CAST={ferry:[{skin:'#e0b090',hair:'#2a1d18',outfit:'#2f3f6a',kind:'sweater',style:2},{skin:'#f0c8a4',hair:'#c8643a',outfit:'#f0c26e',kind:'dress',style:1}],
  baker:[{skin:'#c8ccd4',hair:'#8a8a90',outfit:'#b8b8c0',kind:'overalls',style:0},{skin:'#d8a888',hair:'#54382d',outfit:'#f4ead6',kind:'apron',style:4}],
  umbrella:[{skin:'#f0c8a4',hair:'#e0b050',outfit:'#f6e08a',kind:'dress',style:3},{skin:'#a8704a',hair:'#1b1416',outfit:'#f6e08a',kind:'overalls',style:1},{skin:'#e0b090',hair:'#8a5a30',outfit:'#f6e08a',kind:'dress',style:0}],
  snow:[{skin:'#f6e6e0',hair:'#f4f6fb',outfit:'#bcd8ea',kind:'dress',style:2},{skin:'#c8906a',hair:'#2a1d18',outfit:'#7a4a8a',kind:'sweater',style:3}],
  pirates:[{skin:'#e0b090',hair:'#1b1416',outfit:'#c0392b',kind:'overalls',style:2},{skin:'#8a5636',hair:'#2a1d18',outfit:'#2e6c5a',kind:'sweater',style:4}],
  starlight:[{skin:'#f0c8a4',hair:'#8a5a30',outfit:'#e9b84f',kind:'dress',style:1},{skin:'#a8704a',hair:'#1b1416',outfit:'#7a2633',kind:'sweater',style:2},{skin:'#e0b090',hair:'#e8e2dc',outfit:'#f7dd8e',kind:'dress',style:4}]};
 const felixSpot=()=>{const m=minute();return showNow()&&show()[0]!=='snow'?{x:282,y:420}:{x:480,y:420}};// in the wings for the show, unless he is the snowman
 function cast(g,P,tick){const HP=HP0(),out=[],m=minute(),sh=show();if(!here('felix',STAGE))return out;
  if(!showNow())return out;
  const c=CAST[sh[0]]||[],xs=c.length===3?[396,480,564]:sh[0]==='snow'?[396,580]:[420,540],dance=sh[0]==='umbrella'||sh[0]==='starlight';
  c.forEach((o,k)=>{const x=xs[k],y=k===1&&c.length===3?404:414;out.push({y,d:()=>{HP.drawCharacter(g,{name:'Starlight cast '+sh[0]+k,...o},x,y,'front',dance,'happy',tick);props(g,P,sh[0],x,y,k,tick)}})});
  if(sh[0]==='umbrella')for(let i=0;i<40;i++){const x=190+((i*71)%580),y=70+((i*53+tick*300)%350);RR(g,'rgba(200,220,240,.6)',Math.round(x/3)*3,Math.round(y/3)*3,3,12)}// real rain, on stage
  if(sh[0]==='pirates'){const t=tick*1.5,gx=480+Math.cos(t)*140,gy=150+Math.sin(t*2)*20,f=Math.floor(tick*6)%2,a=A(g,Math.round(gx/3)*3,Math.round(gy/3)*3);a(P.out,0,f?0:2,5,2);a(P.out,9,f?0:2,5,2);a(P.out,4,2,6,4);a('#f4f1ea',5,3,4,2);a('#e8a050',10,3,2,1)}// a seagull on a string
  return out}
 function props(g,P,id,x,y,k,tick){const a=A(g,Math.round(x/3)*3-24,y-120);
  if(id==='umbrella'){const c=['#d8453f','#4a8fd0','#7aa85a'][k];a(P.out,2,3,15,2);a(P.out,0,5,19,2);a(c,3,4,13,1);a(c,1,5,17,1);a(P.out,4,1,11,3);a(c,5,2,9,2);a(P.out,9,0,1,1);a(P.out,9,7,1,6)}
  else if(id==='pirates'){a(P.out,1,3,15,3);a('#2a2a30',2,4,13,1);a(P.out,4,0,9,4);a('#2a2a30',5,1,7,2);a('#f4f1ea',8,1,1,1)}// tricorn hats
  else if(id==='baker'&&k===1){a(P.out,4,-1,9,6);a('#ffffff',5,0,7,4);a(P.out,5,4,7,2);a('#f4f1ea',6,4,5,1)}// a baker's hat
  else if(id==='baker'&&k===0){a(P.out,8,-2,1,4);a(Math.floor(tick*3)%2?'#e8574a':'#7a2a2a',7,-3,3,2)}// the robot's blinking aerial
  else if(id==='snow'&&k===0){for(let i=0;i<5;i++){a(P.out,3+i*3,1-(i%2)*2,3,4);a('#bcd8ea',4+i*3,2-(i%2)*2,1,2)}}// an ice crown
  else if(id==='ferry'&&k===0){a(P.out,3,2,12,3);a('#2f3f6a',4,3,10,1);a(P.out,5,0,8,3);a('#f4f1ea',6,1,6,1)}// a captain's cap
  else if(id==='starlight'){if(Math.sin(tick*3+k)>0){a('#fff1b8',18,-4,2,2);a('#fff1b8',20,-7,1,1)}}}// a note, sung to the ceiling
 function snowmanFelix(g,P,x,y,tick){const HP=HP0();HP.drawCharacter(g,{name:'Felix the snowman',skin:'#e9bf9c',hair:'#d0a24c',outfit:'#f4f6fb',kind:'sweater',style:1},x,y,'front',false,'neutral',tick);
  const a=A(g,Math.round(x/3)*3-24,y-120);a(P.out,4,-3,10,6);a('#2a2a30',5,-2,8,5);a('#c0392b',5,1,8,1);a(P.out,2,3,14,2);a('#2a2a30',3,3,12,1);// his top hat
  const b=A(g,Math.round(x/3)*3-24,y-72);b(P.out,3,0,12,3);b('#c0392b',4,0,10,2);b('#c0392b',11,2,2,4);for(const yy of [6,10])b(P.out,8,yy,2,2)}// a red scarf and coal buttons
 function cityLayer(g,P,tick,front,py){const items=[],HP=HP0();
  items.push({y:440,d:()=>cafeFront(g,P,tick)},{y:441,d:()=>theatreFront(g,P,tick)},{y:442,d:()=>towerLobby(g,P,tick)},{y:440,d:()=>booksFront(g,P,tick)},{y:439,d:()=>alleyArt(g,P,tick)},{y:440,d:()=>larkspurFront(g,P,tick)});
  BEDS.forEach(([bx,by],k)=>items.push({y:by,d:()=>gardenArt(g,P,bx,by,tick,k)}));
  if(fest()&&fest().id!=='rink')items.push({y:520,d:()=>bunting(g,P)});
  for(const [lx,ly] of LAMPS)items.push({y:ly,d:()=>lampPost(g,P,lx,ly)});
  for(const [tx,ty] of TREES)items.push({y:ty,d:()=>cityTree(g,P,tx,ty,tick)});
  for(const [bx,by] of BENCH)items.push({y:by,d:()=>benchArt(g,P,bx,by)});
  items.push({y:FOUNT.y-60,d:()=>fountainArt(g,P,tick)},{y:FOUNT.y+8,d:()=>fountainTop(g,P,tick)});
  items.push({y:SUB.y+42,d:()=>subwayArt(g,P)},{y:KIOSK.y+44,d:()=>kioskArt(g,P,tick)},{y:SQUIRREL.y,d:()=>squirrelArt(g,P,tick)});
  if(fest())items.push({y:BOOTH.y,d:()=>boothArt(g,P,tick)});
  if(grew('cart')){items.push({y:CART.y,d:()=>cartArt(g,P,tick)});const m=minute();if(m>=480&&m<1200)items.push({y:CART.y-2,d:()=>HP.drawCharacter(g,GUS,CART.x+66,CART.y-2,'front',false,'happy',tick)})}
  if(grew('maple'))items.push({y:MAPLE.y,d:()=>mapleArt(g,P,tick)});
  if(season()===3&&weather()==='snow')items.push({y:766,d:()=>snowman(g,P,tick)});
  items.push(...pigeons(g,P,tick),...cars(g,P,tick));
  for(const id of PERSON_IDS){const p=spot(id);if(!p||p.sc!==CITY)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push({y:1033,d:()=>drawPlane(g,P,580,908,tick,{big:true})});
  items.push({y:1012,d:()=>HP.drawCharacter(g,{name:'Skye',...SKYE},894,1012,'front',false,'happy',tick)});
  items.push({y:POST.y,d:()=>{const a=A(g,POST.x-9,POST.y-90);a(P.out,7,10,3,20);a(GN[2],8,10,1,20);sign(g,['PIER 9','MERIDIAN'],POST.x+12,POST.y-114,{edge:P.out,bg:GN[2],fg:'#f4f1ea'})}});
  for(const bx of [240,1080])items.push({y:960,d:()=>{const a=A(g,bx-9,930);a(P.out,0,2,7,9);a('#3b3b44',1,3,5,8);a(P.out,-1,0,9,3);a('#5a5a64',0,1,7,1)}});// bollards on the pier
  items.push({y:930,d:()=>{const a=A(g,1104,880);a(P.out,0,0,10,10);a('#f4f1ea',1,1,8,8);a('#d8453f',1,1,3,3);a('#d8453f',6,6,3,3);a(P.out,3,3,4,4);a('#8a6040',4,4,2,2)}});// a lifebuoy
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();if(front){balloons(g,P,tick);weatherFx(g,P,tick)}}
 function weatherFx(g,P,tick){const w=weather(),R=RR;
  if(raining()){g.fillStyle='rgba(40,50,70,.22)';g.fillRect(-300,-300,CW+600,CH+600);g.fillStyle='rgba(200,215,235,.55)';
   for(let i=0;i<190;i++){const x=((i*97+tick*40*(1+i%3))%(CW+200))-100,y=((i*61+tick*620*(1+(i%4)*.2))%(CH+100))-50;g.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,15)}
   for(let i=0;i<24;i++){const x=440+((i*113)%440),y=600+((i*71)%260),t=(tick*2+i*.37)%1;g.globalAlpha=.4*(1-t);g.strokeStyle='#c8dcf0';g.lineWidth=2;g.strokeRect(x-t*10,y-t*3,t*20,t*6);g.globalAlpha=1}return}
  if(w==='snow'){for(let i=0;i<120;i++){const x=((i*131+Math.sin(tick*.7+i)*30)%(CW+100)+CW+100)%(CW+100)-50,y=((i*53+tick*40*(1+(i%3)*.3))%(CH+60))-30;R(g,'#f4f6fb',Math.round(x/3)*3,Math.round(y/3)*3,i%4?3:6,i%4?3:6)}return}
  if(w==='wind'||fest()?.id==='cherry'){const cols=fest()?.id==='cherry'?['#f4b8cc','#fbe0e8','#e87aa0']:['#d8822f','#c8642a','#e8b04a'];for(let i=0;i<26;i++){const t=((tick*.12+i*.11)%1),x=-80+t*(CW+160)+((i*53)%200),y=380+((i*79)%560)+Math.sin(t*20+i)*18;R(g,cols[i%3],Math.round(x/3)*3,Math.round(y/3)*3,6,3+(i%2)*3)}}}
 // ---------------------------------------------------------------- the rooms
 function shell(g,P,wall,band,floor){const R=RR;R(g,P.out,-300,-300,RW+600,RH+600);R(g,wall[0],60,0,RW-120,336);
  if(band){R(g,band[0],60,246,RW-120,90);R(g,band[1],60,246,RW-120,6);for(let x=60;x<RW-60;x+=48)R(g,band[2],x,258,3,72);R(g,P.out,60,330,RW-120,6)}
  for(let y=336;y<RH-36;y+=24){const o=((y/24)|0)%3*40;R(g,floor[0],60,y,RW-120,24);for(let x=60-o;x<RW-60;x+=120){R(g,floor[1],Math.max(60,x+3),y+3,Math.min(114,RW-63-x),18);R(g,floor[2],Math.max(60,x+3),y+3,Math.min(114,RW-63-x),3)}}
  R(g,wall[1],36,0,27,RH);R(g,wall[1],RW-63,0,27,RH);R(g,wall[2],60,0,6,RH-36);R(g,wall[2],RW-66,0,6,RH-36);R(g,wall[1],36,RH-36,RW-72,36);
  R(g,P.out,414,RH-42,132,42);R(g,'#7a2633',420,RH-39,120,39);R(g,P.gold,432,RH-30,96,6)}// a doormat
 // a window onto the street, showing the weather and the time of day
 function streetWin(g,P,x,y,w,h){const a=A(g,x,y),b=skyBands(),dark=night();a(P.out,0,0,w,h);a(b[1],1,1,w-2,h-2);a(b[3],1,h-9,w-2,8);
  for(let k=0;k<4;k++){const bx=2+k*(w/4|0),bh=8+((k*7)%10);a(dark?'#1c2038':'#7f97b0',bx,h-bh-2,(w/4|0)-1,bh);if(dark)for(let j=0;j<3;j++)a('#f6d890',bx+1+j*2,h-bh,1,1)}
  if(raining())for(let i=0;i<w/3;i++)a('#c8dcf0',2+i*3,3+((i*7)%(h-10)),1,3);if(weather()==='snow')for(let i=0;i<w/4;i++)a('#f4f6fb',2+i*4,3+((i*5)%(h-8)),1,1);
  a(P.out,(w>>1),1,1,h-2);a(P.out,1,(h*.45)|0,w-2,1);a(P.out,-2,h,w+4,3);a('#f4f1ea',-1,h,w+2,1)}
 function pendant(g,P,x,len){const a=A(g,x-9,0);a(P.out,4,0,1,len);a(P.out,0,len,10,3);a('#2f4a3a',1,len,8,2);a(night()||raining()?'#fff1b8':'#f4ead0',2,len+3,6,2)}
 function chairArt(a,P,x,y,c,flip){a(P.out,x,y-16,3,24);a(P.out,x+9,y-16,3,24);a(P.out,x,y-17,12,4);a(c,x+1,y-16,10,2);a(P.out,x,y-9,12,2);// a bentwood back
  a(P.out,x-1,y,14,4);a(c,x,y+1,12,2);a(P.out,x,y+4,2,7);a(P.out,x+10,y+4,2,7)}
 function cafeTable(g,P,x,y,i){const a=A(g,x-51,y-63);chairArt(a,P,0,14,'#3f80b0');chairArt(a,P,22,14,'#3f80b0');
  a(P.out,4,10,26,6);a('#f4f1ea',5,10,24,3);a('#d8cbb4',5,13,24,2);a('#e8574a',5,12,24,1);// a little round café table with a cloth
  a(P.out,16,16,3,12);a(P.out,11,27,13,2);a('#3b3b44',12,27,11,1);
  a(P.out,8,6,6,5);a(['#d8505a','#7fb4e0'][i],9,7,4,3);a('#fbf2df',10,7,2,1);a(P.out,14,8,1,2);// a cup
  a(P.out,20,7,8,4);a('#fbf2df',21,8,6,2);a('#e0a050',22,7,4,2);// and a pastry on a plate
  a(P.out,17,2,2,9);a('#5f9a4a',16,1,4,2)}// a bud vase
 function cafeGround(g,P){shell(g,P,[BR[2],BR[0],BR[1]],['#3b2a24','#5a3a2e','#2a1c18'],['#5a3a26','#8a5e3a','#a87a52']);const R=RR;
  for(let y=6;y<240;y+=9)for(let x=63+((y/9|0)%2?18:0);x<RW-63;x+=36)R(g,BR[1],x,y,3,3);for(let y=0;y<240;y+=9)R(g,BR[3],60,y,RW-120,1);
  R(g,P.out,327,639,306,138);R(g,'#2f5f7a',330,642,300,132);R(g,'#3f80b0',342,654,276,108);R(g,'#f4f1ea',354,666,252,84);R(g,'#3f80b0',366,678,228,60);for(let k=0;k<6;k++)R(g,'#e8b84f',384+k*36,702,18,12);// a blue rug by the door
  return true}
 function mugShelves(g,P){const a=A(g,84,60),s=M();for(let r=0;r<4;r++){a(P.out,0,24+r*24,68,3);a('#8a5e3a',1,24+r*24,66,1);
   for(let k=0;k<8;k++){const i=r*8+k,art=MUG_ART[i%4],col=MUG_COLS[(i>>2)%4],mine=i<16&&s.mugs.includes(art[0]+'-'+col[0]),c=mine?col[2]:['#f4f1ea','#e8e0d4','#d8d0c4'][i%3];
    a(P.out,2+k*8,16+r*24,7,8);a(c,3+k*8,17+r*24,5,6);a('rgba(255,255,255,.35)',3+k*8,17+r*24,1,5);a(P.out,9+k*8,18+r*24,2,4);if(mine)a('#fbf2df',4+k*8,18+r*24,3,1)}}
  a(P.out,0,100,66,24);a('#5a3a26',1,101,64,23);a('#8a5e3a',1,101,64,2);for(const dx of [8,40])a(P.gold,dx+12,110,3,2)}// a cupboard underneath
 function counterArt(g,P,tick){const a=A(g,296,330),s=M(),iris=here('iris',CAFE);
  a(P.out,0,40,123,40);a('#5a3a26',1,41,121,39);for(let k=0;k<6;k++){a('#3b2a1c',4+k*20,46,16,30);a('#8a5e3a',5+k*20,47,14,28);a('#a87a52',5+k*20,47,14,2)}// panelled front
  a(P.out,-2,36,127,6);a('#e6e2e8',-1,37,125,3);a('#c8c3cc',-1,40,125,1);// a marble top
  a(P.out,8,14,30,23);a('#b8b8c0',9,15,28,22);a('#e6e6ec',9,15,28,3);a('#d8453f',12,20,22,6);a(P.out,14,28,4,6);a(P.out,28,28,4,6);a('#3b2b3a',15,33,2,2);a('#3b2b3a',29,33,2,2);// the espresso machine
  if(iris||s.latteDay===day()){g.globalAlpha=.45;for(let k=0;k<3;k++){const t=(tick*.7+k/3)%1;g.fillStyle='#f4f1ea';g.fillRect(296+(14+k*7)*3,330+(12-t*14)*3,6,6)}g.globalAlpha=1}
  a(P.out,72,14,46,23);a('#cfe6ef',73,15,44,22);a('#e6f4f8',73,15,44,2);for(let r=0;r<2;r++)for(let k=0;k<5;k++){const pk=PASTRIES[(r*5+k+day())%PASTRIES.length][0];const c={bagel:'#c8904a',croissant:'#e0a050',swirl:'#d8a070',pie:'#c8783a',cookie:'#3b2b2a',muffin:'#5a4a8a'}[pk];
   a(P.out,75+k*8,20+r*8,7,5);a(c,76+k*8,21+r*8,5,3);a(pk==='cookie'?'#f4f1ea':'#f6d890',76+k*8,21+r*8,2,1)}a(P.out,72,26,46,1);// the pastry case
  a(P.out,40,26,14,11);a('#3b3b44',41,27,12,9);a('#e8b84f',42,28,10,2);a(P.out,42,23,10,4);a('#5a5a64',43,24,8,2);// the register
  for(let k=0;k<3;k++){a(P.out,108-k*4,33,3,4);a(['#f2e6cf','#7fb4e0','#8ed1b0'][k],108-k*4,34,2,3)}}
 function cafeLayer(g,P,tick,front,py){const items=[],HP=HP0(),R=RR;
  items.push({y:300,d:()=>{streetWin(g,P,300,84,34,72);streetWin(g,P,560,84,40,72);mugShelves(g,P);
   const a=A(g,410,40);a(P.out,0,30,48,3);a('#8a5e3a',1,30,46,1);a(P.out,8,18,18,13);a('#c8783a',9,19,16,11);a('#e8a060',10,19,6,3);a(P.out,25,22,6,3);a(P.out,14,14,6,5);a('#a85a2a',15,15,4,3);// halmeoni's copper kettle
   if(away('iris'))a(BR[1],8,18,18,13);a(P.out,34,22,10,9);a('#5f9a4a',35,23,8,7);a(P.out,36,30,6,1);// a plant
   const b=A(g,708,96);a===a;b(P.out,0,0,58,66);b('#8a5e3a',1,1,56,64);b('#c89a62',3,3,52,60);// the notice board
   for(const [x,y,w,h,c] of [[5,6,16,12,'#fbf2df'],[24,5,12,14,'#f6e08a'],[39,8,13,10,'#f4a7c0'],[6,22,14,14,'#d8f0e8'],[23,23,16,12,'#fbf2df'],[42,22,10,14,'#fbf2df'],[8,40,18,12,'#f6e08a'],[30,40,18,16,'#fbf2df']]){b(P.out,x-1,y-1,w+2,h+2);b(c,x,y,w,h);for(let r=2;r<h-1;r+=2)b('#9a8a7a',x+2,y+r,w-4,1);b('#c0392b',x+w/2|0,y-1,1,1)}
   const f=nextFest().f;b(P.out,24,38,0,0);b({cherry:'#f4a7c0',block:'#f6e08a',parade:'#e8574a',rink:'#a8d4f0'}[f.id],32,44,14,8);
   for(const px of [200,480,760])pendant(g,P,px,22)}});
  if(spot('iris')?.sc===CAFE)items.push({y:452,d:()=>HP.drawCharacter(g,look('iris'),480,452,'front',false,'happy',tick)});
  else if(!away('iris')||true){const m=minute();if(m>=420&&m<1140&&!here('iris',CAFE))items.push({y:452,d:()=>HP.drawCharacter(g,DANNY,480,452,'front',false,'happy',tick)})}
  items.push({y:548,d:()=>counterArt(g,P,tick)});
  for(const [i,[tx,ty]] of TABLES.entries())items.push({y:ty+8,d:()=>cafeTable(g,P,tx,ty,i)});
  for(const id of PERSON_IDS){if(id==='iris')continue;const p=spot(id);if(p?.sc===CAFE)items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push({y:820,d:()=>{for(const px of [360,600]){const a=A(g,px-12,770);a(P.out,4,20,16,10);a('#c8783a',5,21,14,8);a(P.out,6,4,12,17);a('#4f9a4a',7,5,10,15);a('#7cc06a',8,5,3,6)}}});
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 // the Starlight inside: velvet, gilt, and a painted sky of stars
 function stageGround(g,P,tick){shell(g,P,['#5a1f2a','#2a0f16','#3a141c'],null,['#3a141c','#6a2633','#7a3040']);const R=RR,sh=show();
  for(let k=0;k<40;k++)R(g,'#e9b84f',70+((k*97)%820),6+((k*53)%30),3,3);// the starry ceiling
  R(g,P.out,147,30,666,426);R(g,'#c89a3a',150,33,660,420);R(g,'#e9b84f',150,33,660,6);// the gilt proscenium
  for(let y=336;y<RH-36;y+=36)for(let x=60;x<RW-60;x+=36){const o=((y/36)|0)%2*18;R(g,'#4a1822',x,y,36,36);R(g,'#5a1e2a',x+o+12,y+12,12,12);R(g,'#7a3040',x+o+16,y+16,4,4)}// a patterned theatre carpet
  R(g,P.out,174,60,612,372);const lit=here('felix',STAGE)||showNow();R(g,sh[4],177,63,606,366);
  {R(g,sh[5],177,63,606,6);for(let k=0;k<22;k++)R(g,sh[5],190+((k*131)%580),80+((k*71)%150),3,3);// painted stars
   for(let r=-8;r<=8;r++){const w=Math.round(Math.sqrt(64-r*r));R(g,sh[5],624-w*3,130+r*3,w*6,3);const w2=Math.round(Math.sqrt(Math.max(0,49-(r+1)*(r+1))));if(w2)R(g,sh[4],633-w2*3,130+r*3,w2*6,3)}// a painted crescent moon
   for(let k=0;k<12;k++){const hx=177+k*51,hh=60+((k*29)%50);R(g,'rgba(0,0,0,.22)',hx,330-hh+40,51,hh+60)}// cut-out hills, in layers
   for(let k=0;k<7;k++){const bx=200+k*86,bh=50+((k*37)%60);R(g,'rgba(0,0,0,.35)',bx,370-bh,40,bh+60);for(let j=0;j<3;j++)R(g,sh[5],bx+8+j*10,380-bh+10,4,6)}// and cardboard houses with lit windows
   if(lit){g.fillStyle='rgba(255,246,210,.16)';g.beginPath();g.moveTo(450,63);g.lineTo(510,63);g.lineTo(560,429);g.lineTo(400,429);g.closePath();g.fill()}// the spotlight
   else{R(g,'rgba(12,4,10,.7)',177,63,606,366);R(g,P.out,474,330,6,90);R(g,'#8a8a90',475,331,4,88);R(g,P.out,456,414,42,9);R(g,'#5a5a60',459,415,36,6);// the ghost light on its stand, left on for the empty stage
    R(g,P.out,469,312,16,20);R(g,'#fff6d0',471,314,12,16);R(g,'#ffffff',473,316,4,6)}}
  for(const cx of [177,693]){for(let k=0;k<6;k++){R(g,k%2?'#9a2633':'#7a1f2a',cx+k*15,63,15,366)}R(g,P.out,cx+(cx<300?90:-3),63,3,366)}// the curtains, drawn back
  R(g,P.out,174,60,612,30);for(let k=0;k<17;k++){R(g,'#9a2633',177+k*36,63,36,24);R(g,'#7a1f2a',177+k*36,81,36,6)}
  R(g,P.out,150,420,660,36);R(g,'#5a3a26',153,423,654,30);R(g,'#8a5e3a',153,423,654,6);// the stage edge
  for(let k=0;k<12;k++){R(g,P.out,180+k*52,444,15,9);R(g,lit?'#fff1b8':'#8a7a5a',183+k*52,444,9,6)}// footlights
  R(g,'#7a1f2a',438,456,84,414);R(g,'#9a2633',444,456,72,414);R(g,'#c89a3a',444,456,3,414);R(g,'#c89a3a',513,456,3,414);for(let y=480;y<860;y+=48)R(g,'#c89a3a',474,y,12,12);// a red carpet down the aisle
  return true}
 function seatRow(g,P,a0,b0,y){const a=A(g,a0,y-42),n=Math.floor((b0-a0)/30);for(let k=0;k<n;k++){a(P.out,k*10,2,10,12);a('#9a2633',1+k*10,3,8,7);a('#b83a48',1+k*10,3,8,2);a('#7a1f2a',1+k*10,10,8,3);a(P.out,k*10,13,10,1);a('#c89a3a',k*10,13,1,1)}}
 function stageLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=M();
  items.push({y:300,d:()=>{for(const [px,py0] of [[72,80],[72,200],[828,80],[828,200]]){const i=(px>500?2:0)+(py0>100?1:0),sh=SHOWS[i+((i>1)?2:0)]||SHOWS[i];const a=A(g,px,py0);a(P.out,0,0,22,34);a(P.gold,1,1,20,32);a(sh[4],2,2,18,30);a(sh[5],4,5,14,4);a(sh[5],7,13,8,8);a(sh[5],4,26,14,1);if(s.posters.includes(sh[0]))a('#fff1b8',17,2,3,3)}}});// posters on the walls
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==STAGE)continue;if(id==='felix'&&showNow()&&show()[0]==='snow')items.push({y:p.y,d:()=>snowmanFelix(g,P,p.x,p.y,tick)});else items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push(...cast(g,P,tick));
  for(const [a0,b0,y] of SEATS)items.push({y:y+6,d:()=>seatRow(g,P,a0,b0,y)});
  items.push({y:528,d:()=>{const a=A(g,104,458);a(P.out,0,4,40,20);a('#6e4a30',1,5,38,19);a('#8a6040',1,5,38,2);for(const bx of [4,34])a('#3b2a1c',bx,5,2,19);a(P.gold,18,12,4,4);a(P.out,0,0,40,5);a('#5a3a26',1,1,38,3);
   a('#d8453f',4,-2,8,3);a('#f6e08a',14,-4,5,5);a(P.out,15,-3,3,1);a('#7a4a8a',24,-2,12,3);a(P.out,26,-9,8,7);a('#2a2a30',27,-8,6,5);a(P.out,25,-3,10,1);a('#f4f1ea',6,-6,2,4)}});// the costume trunk, spilling over with a top hat and a feather boa
  items.push({y:600,d:()=>{const a=A(g,744,600);a(P.out,0,0,40,34);a('#3a141c',1,1,38,33);a(P.gold,1,1,38,2);a(P.out,8,8,26,20);a('#f6d890',9,9,24,18);a('#e9c878',9,22,24,5);
   a(P.out,4,-9,32,10);a('#7a1f2a',5,-8,30,8);a(P.gold,5,-8,30,1);g.fillStyle='#e9b84f';g.font='bold 12px monospace';g.textAlign='center';g.fillText('BOX OFFICE',744+20*3,600-3*3);g.textAlign='left'}});
  items.push({y:800,d:()=>{const a=A(g,744,600);a(P.out,0,30,40,37);a('#6e4a30',1,31,38,36);a('#8a6040',1,31,38,2);a(P.out,-1,28,42,4);a('#c89a3a',0,29,40,2);for(let k=0;k<3;k++){a('#5a3a26',4+k*12,36,9,26);a('#7a5236',5+k*12,37,7,24)}
   a(P.out,16,24,10,5);a('#f4f1ea',17,25,8,3);a('#d8453f',18,26,6,1)}});// the counter, with a roll of tickets
  const m=minute();if(m>=720&&m<1380)items.push({y:700,d:()=>HP.drawCharacter(g,MABEL,804,700,'front',false,'happy',tick)});
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 // Second Chapter Books inside
 const SPINES=['#c8643a','#3f7f6a','#e0b04a','#4a3a7a','#d8775a','#4a8fb0','#7aa85a','#8a3a4a','#e8d8b0','#2f3f6a'];
 function booksGround(g,P){shell(g,P,['#e8dcc0','#5a3a26','#6e4a30'],null,['#4e3424','#7a5236','#946848']);const R=RR;
  R(g,'#7a3a3a',300,640,360,150);R(g,'#9a4a4a',306,646,348,138);for(let k=0;k<8;k++)R(g,'#e0b04a',312+k*44,652,24,3);R(g,'#e0b04a',306,646,348,3);R(g,'#e0b04a',306,781,348,3);// a rug
  return true}
 function bookcases(g,P){const a=A(g,63,6);for(let col=0;col<9;col++){if(col===0)continue;const x=col*31;a(P.out,x,0,31,105);a('#5a3a26',x+1,1,29,104);
   for(let r=0;r<6;r++){const y=4+r*17;a('#3b2a1c',x+2,y,27,15);let bx=x+3;for(let k=0;k<9&&bx<x+28;k++){const w=2+((k*7+r+col)%3),h=10+((k*5+col)%5),c=SPINES[(k*3+r*7+col*5)%SPINES.length];a(c,bx,y+15-h,w,h);a('rgba(255,255,255,.2)',bx,y+15-h,1,h);bx+=w+((k+r)%4===0?1:0)}a('#8a5e3a',x+2,y+15,27,2)}}
  a(P.out,200,6,4,100);a('#8a6040',201,6,2,100);for(let y=10;y<100;y+=8)a(P.out,196,y,12,2);a(P.out,190,2,24,3);a('#8a6040',191,3,22,1)}// a rolling ladder
 function booksLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=M(),nadia=here('nadia',BOOKS);
  items.push({y:300,d:()=>{bookcases(g,P);streetWin(g,P,99,60,40,64)}});
  items.push({y:486,d:()=>{const a=A(g,96,420);a(P.out,0,4,52,18);a('#6e4a30',1,5,50,17);a('#8a6040',1,5,50,2);a(P.gold,14,12,3,2);a(P.gold,36,12,3,2);// the record cabinet
   a(P.out,8,-6,26,11);a('#3b2a1c',9,-5,24,9);a(P.out,12,-5,14,8);a('#1b1416',13,-4,12,6);const t=Math.floor(tick*4)%2;a(s.recordDay===day()?'#d8453f':'#8a3a3a',18,-2,2,2);a(t&&s.recordDay===day()?'#e9b84f':'#8a8a8a',28,-6,2,7);
   a(P.out,38,-14,10,19);a('#c8783a',39,-13,8,17);a(P.out,40,-18,6,5);a('#e9b84f',41,-17,4,3)}});// and a brass gramophone horn
  items.push({y:500,d:()=>{const a=A(g,676,420);a(P.out,0,10,64,17);a('#5a3a26',1,11,62,16);a('#8a5e3a',1,11,62,2);a(P.out,-2,8,68,3);a('#a87a52',-1,9,66,1);
   a(P.out,40,0,16,9);a('#3b3b44',41,1,14,8);a('#e9b84f',42,2,12,2);for(let k=0;k<3;k++){a(P.out,6+k*9,1,7,8);a(SPINES[k+2],7+k*9,2,5,7)}}});// the counter
  if(nadia)items.push({y:468,d:()=>HP.drawCharacter(g,look('nadia'),770,468,'front',false,'happy',tick)});
  items.push({y:620,d:()=>{const a=A(g,376,560);a(P.out,0,6,70,15);a('#6e4a30',1,7,68,14);a('#8a6040',1,7,68,2);a(P.out,4,20,4,2);a(P.out,62,20,4,2);
   for(let st=0;st<5;st++){const n=2+((st*3+day())%3);for(let k=0;k<n;k++){const own=s.books.includes(BOOKS_LIST[(st*2+k)%BOOKS_LIST.length][0]);a(P.out,4+st*13,4-k*3,11,3);a(BOOKS_LIST[(st*2+k)%BOOKS_LIST.length][2],5+st*13,4-k*3,9,2);if(own)a('#fff1b8',12+st*13,4-k*3,1,1)}}}});
  items.push({y:724,d:()=>{const a=A(g,104,630);a(P.out,4,6,44,26);a('#3f7a5a',5,7,42,24);a('#5f9a74',5,7,42,3);a(P.out,0,12,10,20);a('#3f7a5a',1,13,8,18);a(P.out,42,12,10,20);a('#3f7a5a',43,13,8,18);a(P.out,10,20,32,8);a('#5f9a74',11,21,30,6);
   a('#e0b04a',16,22,10,4);a(P.out,4,32,4,2);a(P.out,44,32,4,2);a(P.out,52,-20,2,52);a('#8a6040',52,-20,1,52);a(P.out,46,-26,14,8);a(night()||raining()?'#fff1b8':'#f4ead0',47,-25,12,6)}});// the green armchair and a reading lamp
  if(nadia)items.push({y:724,d:()=>{const a=A(g,692,690),z=Math.floor(tick)%2;a(P.out,0,4,36,8);a('#7a3a3a',1,5,34,7);a(P.out,8,0,20,9);a('#c8a070',9,1,18,8);a('#e8c898',10,1,6,3);a(P.out,24,-2,9,8);a('#c8a070',25,-1,7,6);a(P.out,27,1,1,1);a(P.out,30,1,1,1);a('#3b2b3a',28,4,3,1);a(P.out,24,-3,3,3);a(P.out,30,-3,3,3);
   if(z){a('#f4f1ea',34,-8,2,2);a('#f4f1ea',37,-12,1,1)}}});// Biscuit, asleep
  for(const id of PERSON_IDS){if(id==='nadia')continue;const p=spot(id);if(p?.sc===BOOKS)items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 // the Larkspur lobby: green tiles, a chequered floor, brass mailboxes and a cage lift that has opinions
 function flatsGround(g,P){shell(g,P,['#a8b89a','#3f4a3a','#5a6a50'],['#2f4a3a','#4a6a54','#24382c'],['#3b3b44','#e8e2d4','#f4f1ea']);const R=RR;
  for(let y=6;y<240;y+=12)for(let x=63+((y/12|0)%2?12:0);x<RW-63;x+=24)R(g,'#98a88a',x,y,21,9);// glazed wall tiles
  R(g,P.out,60,240,RW-120,6);R(g,'#c8b878',60,241,RW-120,3);
  for(let y=336;y<RH-36;y+=24)for(let x=60;x<RW-60;x+=24){const d=((x/24+y/24)|0)%2;R(g,d?'#e4dccb':'#6a6472',x,y,24,24);R(g,d?'#efe8da':'#76707e',x,y,24,3)}// a chequered floor
  R(g,P.out,531,666,138,96);R(g,'#2f5a44',534,669,132,90);R(g,'#3f7a5a',546,681,108,66);R(g,'#c8b878',558,693,84,42);R(g,'#3f7a5a',570,705,60,18);// a round-ish rug under the chess table
  R(g,P.out,435,336,90,RH-372);R(g,'#7a2633',438,336,84,RH-372);R(g,'#9a3643',444,336,72,RH-372);R(g,P.gold,444,336,3,RH-372);R(g,P.gold,513,336,3,RH-372);// a red runner from the door to the lift
  return true}
 function mailboxes(g,P){const a=A(g,90,96);a(P.out,0,0,72,72);a('#8a6040',1,1,70,70);for(let r=0;r<7;r++)for(let k=0;k<7;k++){const x=3+k*10,y=3+r*10;a(P.out,x,y,9,9);a('#c89a3a',x+1,y+1,7,7);a('#e9b84f',x+1,y+1,7,1);a(P.out,x+3,y+5,3,1)}
  for(const [r,k,c] of [[0,0,'#4a6a8a'],[1,2,'#e8a03a'],[2,1,'#2e6c5a'],[3,3,'#7a4a8a']]){a(c,4+k*10,4+r*10,2,2)}}// four boxes with a coloured sticker
 function liftArt(g,P,tick){const a=A(g,402,30),m=minute(),floor=Math.floor((Math.sin(tick*.15)+1)*2.4);
  a(P.out,0,10,54,92);a('#c89a3a',1,11,52,91);a(P.out,5,16,44,86);a('#f6d890',6,17,42,85);a('#e9c878',6,70,42,32);for(let k=0;k<3;k++)a('#d8b868',8+k*14,22,10,40);// the little lit car
  for(let k=0;k<9;k++){a(P.out,6+k*5,17,1,85)}for(let r=0;r<9;r++)for(let k=0;k<8;k++)a(P.out,7+k*5+((r%2)*2),19+r*9,2,1);// the folding brass cage
  a(P.out,12,-4,30,15);a('#c89a3a',13,-3,28,13);a('#f4f1ea',15,-1,24,9);for(let k=0;k<5;k++)a(P.out,17+k*5,6-(k===0||k===4?0:2),1,1);// the floor dial
  const ang=Math.PI*(1-floor/4);a(P.out,27,7,1,1);for(let r=1;r<6;r++)a('#c0392b',27+Math.round(Math.cos(ang)*r),7-Math.round(Math.sin(ang)*r),1,1)}
 function corkBoard(g,P){const b=A(g,606,100);b(P.out,0,0,52,62);b('#8a6040',1,1,50,60);b('#c89a62',3,3,46,56);
  for(const [x,y,w,h,c] of [[5,6,15,12,'#fbf2df'],[24,5,13,14,'#f6e08a'],[39,7,9,11,'#e8a0b0'],[6,24,18,13,'#d8f0e8'],[27,24,18,15,'#fbf2df'],[8,42,14,12,'#e8a03a'],[28,43,16,11,'#fbf2df']]){b(P.out,x-1,y-1,w+2,h+2);b(c,x,y,w,h);for(let r=2;r<h-1;r+=2)b('#9a8a7a',x+2,y+r,w-4,1);b('#c0392b',x+(w>>1),y-1,1,1)}}
 function keyBoard(g,P){const a=A(g,316,140);a(P.out,0,0,24,30);a('#6e4a30',1,1,22,28);for(let r=0;r<4;r++)for(let k=0;k<4;k++){a(P.gold,3+k*5,3+r*7,1,1);if((r+k)%3)a('#c89a3a',3+k*5,4+r*7,2,3)}}
 function deskArt(g,P,tick){const a=A(g,130,420),walt=there('walt','desk');a(P.out,0,10,74,18);a('#5a3a26',1,11,72,17);for(let k=0;k<4;k++){a('#3b2a1c',3+k*18,14,15,12);a('#7a5236',4+k*18,15,13,10)}
  a(P.out,-2,7,78,4);a('#8a5e3a',-1,8,76,2);a('#a87a52',-1,8,76,1);// the desk
  a(P.out,8,1,18,7);a('#f4f1ea',9,2,16,5);a(P.out,16,2,1,5);a('#9a9aa4',10,3,5,1);a('#9a9aa4',18,3,5,1);// the visitors’ book
  a(P.out,34,3,7,5);a(P.gold,35,4,5,3);a(P.gold2,36,3,3,1);a(P.out,37,2,1,1);// the brass bell
  a(P.out,60,-12,2,20);a(P.out,55,-16,12,5);a('#3f7a5a',56,-15,10,3);a(P.out,56,6,10,2);if(walt){a('#fff1b8',57,-11,8,1)}// a green banker’s lamp
  a(P.out,46,2,8,6);a('#f4f1ea',47,3,6,4);a('#8a5a30',47,3,6,2)}// a mug of tea
 function chessTable(g,P){const a=A(g,560,650);a(P.out,0,6,28,5);a('#5a3a26',1,7,26,3);for(let r=0;r<2;r++)for(let k=0;k<6;k++)a((r+k)%2?'#f4f1ea':'#3b3b44',2+k*4,4+r*1,4,1);a(P.out,1,3,26,1);
  for(const [x,c] of [[4,'#f4f1ea'],[9,'#f4f1ea'],[17,'#3b3b44'],[22,'#3b3b44'],[13,'#f4f1ea']]){a(P.out,x,0,3,4);a(c,x+1,1,1,2)}a(P.out,12,11,4,10);a(P.out,8,20,12,2);
  for(const cx of [-12,32]){a(P.out,cx,4,8,3);a('#8a5e3a',cx+1,5,6,1);a(P.out,cx,7,2,12);a(P.out,cx+6,7,2,12);a(P.out,cx+(cx<0?0:6),-6,2,12)}}// a little table, a game half-played, and two chairs
 function dogBed(g,P,tick){const a=A(g,160,700),home=spot('ruby')?.sc===FLATS;a(P.out,0,4,40,12);a('#8a2a2a',1,5,38,10);for(let k=0;k<6;k++){a('#c0392b',2+k*6,5,3,10);a('#2f4a3a',1,8+(k%2)*3,38,1)}a('#d8c8b0',4,7,32,6);
  if(home){dog(g,P,178,736,0,tick*.2,false);dog(g,P,214,734,1,tick*.2,true);dog(g,P,196,742,2,tick*.2,false)}}
 function armchairArt(g,P,tick){const a=A(g,770,470);a(P.out,2,8,28,18);a('#3f7a5a',3,9,26,16);a('#5f9a74',3,9,26,3);a(P.out,0,13,8,16);a('#3f7a5a',1,14,6,14);a(P.out,24,13,8,16);a('#3f7a5a',25,14,6,14);a(P.out,7,19,18,7);a('#5f9a74',8,20,16,5);
  a('#e8a03a',9,10,10,6);a('#f4f1ea',10,11,2,2);a('#f4f1ea',15,13,2,2);a(P.out,3,29,3,2);a(P.out,26,29,3,2);// with a crocheted blanket
  a(P.out,34,-22,2,52);a(P.out,29,-28,12,7);a('#c89a3a',30,-27,10,5);a(night()?'#fff1b8':'#f4ead0',31,-23,8,1)}
 function radiator(g,P){const a=A(g,786,282);a(P.out,0,0,34,18);for(let k=0;k<8;k++){a('#c8c3cc',1+k*4,1,3,16);a('#e6e2e8',1+k*4,1,1,16)}a(P.out,0,18,2,2);a(P.out,32,18,2,2)}
 function fern(g,P,x,y){const a=A(g,x-27,y-63);a(P.out,5,15,9,7);a('#c8783a',6,16,7,5);a('#e8a060',6,16,7,1);// a terracotta pot
  for(const [dx,dy,dir] of [[9,1,0],[4,4,-1],[14,4,1],[1,9,-1],[17,9,1],[6,8,-1],[12,8,1]]){for(let k=0;k<6;k++){const px=dx+dir*k,py=dy+Math.round(k*k*.12);a(P.out,px,py-1,2,3);a(k%2?'#4f9a4a':'#6fb85a',px,py,2,1)}}}// arching fronds
 function musicStand(g,P,x,y){const a=A(g,x,y-72);a(P.out,5,8,1,16);a(P.out,2,23,7,1);a(P.out,0,0,12,9);a('#f4f1ea',1,1,10,7);for(let r=0;r<3;r++)a('#5a5a64',2,2+r*2,8,1)}
 function flatsLayer(g,P,tick,front,py){const items=[],HP=HP0();
  items.push({y:300,d:()=>{mailboxes(g,P);liftArt(g,P,tick);corkBoard(g,P);keyBoard(g,P);streetWin(g,P,786,90,34,62);radiator(g,P);for(const px of [200,760])pendant(g,P,px,26)}});
  items.push({y:372,d:()=>{fern(g,P,372,372);fern(g,P,592,372)}});
  if(there('walt','desk'))items.push({y:456,d:()=>drawWho(g,P,'walt',spot('walt'),tick)});
  items.push({y:504,d:()=>deskArt(g,P,tick)},{y:560,d:()=>armchairArt(g,P,tick)},{y:740,d:()=>dogBed(g,P,tick)},{y:716,d:()=>chessTable(g,P)});
  if(spot('priya')?.sc===FLATS)items.push({y:474,d:()=>musicStand(g,P,744,474)});
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==FLATS||p.act==='desk')continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push({y:836,d:()=>{fern(g,P,150,836);fern(g,P,810,836)}});
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function drawGround(g,sc,tick){const HP=HP0();if(!HP?.ready)return false;return sc===CITY?cityGround(g,HP.P,tick):sc===CAFE?cafeGround(g,HP.P,tick):sc===STAGE?stageGround(g,HP.P,tick):sc===FLATS?flatsGround(g,HP.P,tick):booksGround(g,HP.P,tick)}
 function drawLayer(g,sc,tick,front,py){const HP=HP0();if(!HP?.ready)return;return sc===CITY?cityLayer(g,HP.P,tick,front,py):sc===CAFE?cafeLayer(g,HP.P,tick,front,py):sc===STAGE?stageLayer(g,HP.P,tick,front,py):sc===FLATS?flatsLayer(g,HP.P,tick,front,py):booksLayer(g,HP.P,tick,front,py)}
 function lamps(sc){
  if(sc===CAFE)return [...[200,480,760].map(x=>({type:'glow',x,y:80,r:9,c:'255,215,150',a:.38,core:true})),{type:'glow',x:340,y:120,r:12,c:'255,220,170',a:night()?.05:.2}];
  if(sc===STAGE){const lit=here('felix',STAGE)||showNow();return lit?[{type:'glow',x:480,y:330,r:28,c:'255,225,170',a:.32},...[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>({type:'glow',x:186+k*52,y:448,r:5,c:'255,220,150',a:.45}))]:[{type:'glow',x:477,y:322,r:9,c:'255,240,200',a:.3}]}
  if(sc===BOOKS)return [{type:'glow',x:262,y:560,r:14,c:'255,210,140',a:.4,core:true},{type:'glow',x:830,y:440,r:9,c:'255,210,140',a:.3}];
  if(sc===FLATS)return [{type:'glow',x:483,y:170,r:26,c:'255,220,150',a:.3},{type:'glow',x:302,y:380,r:12,c:'255,230,170',a:.35,core:true},...[200,760].map(x=>({type:'glow',x,y:86,r:9,c:'255,215,150',a:.38,core:true})),{type:'glow',x:885,y:400,r:10,c:'255,215,150',a:.25}];
  const out=LAMPS.map(([x,y])=>({type:'glow',x,y:y-90,r:14,c:'255,220,150',a:.45,core:true}));
  out.push({type:'glow',x:240,y:390,r:24,c:'255,210,140',a:roomOpen(CAFE)?.35:.1},{type:'glow',x:660,y:330,r:24,c:'255,220,150',a:roomOpen(STAGE)?.4:.12},{type:'glow',x:1070,y:390,r:20,c:'255,210,140',a:roomOpen(BOOKS)?.35:.1},{type:'glow',x:1445,y:400,r:22,c:'255,215,150',a:roomOpen(FLATS)||night()?.35:.1},{type:'glow',x:1394,y:390,r:6,c:'255,235,170',a:night()?.5:.15},{type:'glow',x:1502,y:390,r:6,c:'255,235,170',a:night()?.5:.15},
   {type:'glow',x:905,y:350,r:16,c:'255,220,160',a:.3},{type:'glow',x:903,y:-80,r:6,c:'255,90,80',a:.55});
  if(grew('lights')||fest()?.id==='rink')for(const [tx,ty] of TREES)for(let k=0;k<3;k++)out.push({type:'glow',x:tx-30+k*30,y:ty-84+k*6,r:5,c:'255,225,170',a:.4});
  if(fest()?.id==='rink')out.push({type:'glow',x:FOUNT.x,y:FOUNT.y-130,r:30,c:'255,230,170',a:.45,core:true});
  return out}
 // ---------------------------------------------------------------- opening the way
 const unlocked=()=>M().told||T().visits>=AFTER;
 function tick(){const s=M();if(!s.told&&T().visits>=AFTER&&T().st==='open'){s.told=true;api.save();
  api.notify('🗺️ Skye has mapped the way to Meridian, a big city on a river! Meridian is on the departures board at the Skyport now.')}}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,navSig,handle,spot,fest,weather,albumHtml,keepsakes,todayLine,unlocked,tick,CITY,M,schedule:id=>SCHED.find(r=>r[1]===id)?.[3]||''}}
// ---------------------------------------------------------------- keepsakes in the cottage
function drawKeepsake(g,kind,x,y){const HP=root.HearthPixel,P=HP?.P;if(!P||typeof kind!=='string'||!kind.startsWith('sp-mr-'))return false;
 const a=(c,ax,ay,w,h)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(x+ax*3,y+ay*3,w*3,h*3)};
 const sh=r=>{g.fillStyle='rgba(53,94,75,.2)';g.beginPath();g.ellipse(x,y+2,r,r*.28,0,0,Math.PI*2);g.fill()};
 const stand=()=>{a(P.out,-9,-6,18,6);a('#6e4a30',-8,-5,16,5);a('#8a6040',-8,-5,16,1)};
 const [,,group,...rest]=kind.split('-'),id=rest.join('-');
 if(group==='mug'){const [art,col]=id.split('-'),ar=MUG_ART.find(m=>m[0]===art),co=MUG_COLS.find(c=>c[0]===col);if(!ar||!co)return false;sh(26);stand();
  a(P.out,-6,-18,12,13);a(co[2],-5,-17,10,11);a('rgba(255,255,255,.3)',-5,-17,2,10);a(P.out,6,-15,4,7);a(co[2],6,-14,2,5);a(P.out,-6,-19,12,2);a('#c08a5a',-5,-19,10,1);// a mug of coffee
  const f='#fbf2df';if(art==='heart'){a(f,-3,-19,2,1);a(f,1,-19,2,1)}if(art==='leaf'){a(f,-3,-19,6,1)}if(art==='swan'){a(f,-2,-19,4,1)}if(art==='star'){a(f,-1,-19,2,1)}
  if(art==='heart'){a('#d8505a',-2,-13,2,2);a('#d8505a',1,-13,2,2);a('#d8505a',-1,-11,3,2)}else if(art==='leaf'){a('#4f8a4a',-1,-14,2,6);a('#4f8a4a',-3,-12,6,2)}else if(art==='swan'){a('#fbf2df',-2,-13,5,3);a('#fbf2df',1,-15,1,2)}else{a('#e9b84f',-1,-14,2,6);a('#e9b84f',-3,-12,6,2)}
  g.globalAlpha=.4;a('#f4f1ea',-2,-23,1,3);a('#f4f1ea',1,-25,1,3);g.globalAlpha=1;return true}
 if(group==='poster'){const s=SHOWS.find(v=>v[0]===id);if(!s)return false;sh(30);
  a(P.out,-12,-44,24,36);a('#c89a3a',-11,-43,22,34);a(P.out,-9,-41,18,30);a(s[4],-8,-40,16,28);a(s[5],-6,-37,12,3);a(s[5],-4,-30,8,8);a(s[4],-2,-28,4,4);a(s[5],-6,-17,12,1);a(s[5],-5,-15,10,1);
  a(P.out,-1,-8,2,8);a(P.out,-7,-1,14,2);return true}// a framed theatre poster on a little easel
 if(group==='book'){const b=BOOKS_LIST.find(v=>v[0]===id);if(!b)return false;sh(24);stand();
  a(P.out,-8,-14,16,9);a(b[2],-7,-13,7,7);a(b[2],0,-13,7,7);a('#fbf2df',-6,-12,5,5);a('#fbf2df',1,-12,5,5);a(P.out,-1,-14,2,9);for(let k=0;k<3;k++){a('#9a8a7a',-5,-11+k*2,3,1);a('#9a8a7a',2,-11+k*2,3,1)}
  a('#d8453f',0,-6,1,4);return true}// an open book with a ribbon
 if(group==='fest'){sh(26);
  if(id==='cherry'){a(P.out,-11,-30,22,24);a('#8a6040',-10,-29,20,22);a('#fbf2df',-8,-27,16,18);a('#6e4a30',-1,-20,2,11);a('#6e4a30',-5,-21,5,1);a('#6e4a30',1,-22,4,1);for(const [px,py] of [[-6,-24],[-3,-25],[2,-25],[5,-23],[-5,-21],[4,-20],[0,-23]]){a('#f4a7c0',px,py,3,2);a('#fbd4e0',px,py,1,1)}stand();return true}
  if(id==='block'){stand();a(P.out,-8,-14,16,9);a('#c8c3cc',-7,-13,14,7);for(const [k,c] of [[0,'#e8574a'],[1,'#f6e08a'],[2,'#7fb4e0'],[3,'#8ed1b0'],[4,'#f4a7c0']]){a(P.out,-6+k*3,-12,2,5);a(c,-6+k*3,-12,2,4)}return true}// a tin of street chalk
  if(id==='parade'){a(P.out,0,-12,1,12);a(P.out,-7,-30,14,18);a('#e8574a',-6,-29,12,16);a('#f6a090',-5,-28,3,6);a('#fbf2df',-2,-24,4,4);a(P.out,-2,-12,4,2);stand();return true}// a parade balloon on a string
  if(id==='rink'){stand();a(P.out,-8,-24,16,18);a('#cfe6ef',-7,-23,14,15);a('rgba(255,255,255,.6)',-6,-22,3,6);a('#3f7a5a',-2,-16,4,6);a('#3f7a5a',-3,-12,6,3);a('#e9b84f',-1,-18,2,2);for(const [px,py] of [[-5,-20],[3,-21],[4,-14],[-4,-12]])a('#fbf2df',px,py,1,1);a('#c8c3cc',-7,-9,14,3);return true}// a snow globe
 }
 return false}
// a brick townhouse for a Meridian friend who moves to Maplewood
function drawHome(g,P,o,tick,{A,night}){const a=A(g,o.x-99,o.y-189),id=o.id,p=PEOPLE[id];if(!p)return false;const B=['#7a3a2e','#9a4a38','#b85e44','#d07a5a'];
 a(P.p3,6,56,54,6);for(let i=0;i<8;i++)a(P.p2,8+i*7,58,3,2);
 if(!o.built){a(P.out,8,42,50,16);a(B[1],9,43,48,15);for(let r=0;r<5;r++)for(let k=0;k<6;k++)a(B[0],9+k*8+(r%2?4:0),44+r*3,1,2);for(const px of [8,32,57])a(P.out,px,20,1,38);a(P.out,8,24,50,1);a(P.out,8,34,50,1);
  for(let i=0;i<3;i++){a(P.out,44,50-i*3,12,3);a(B[2],45,51-i*3,10,1)}return true}// a half-built brick wall in scaffolding
 a(P.out,10,14,46,44);a(B[1],11,15,44,43);for(let r=0;r<14;r++)for(let k=0;k<6;k++)a(B[0],11+k*8+(r%2?4:0),16+r*3,1,2);for(let r=0;r<14;r++)a(B[0],11,17+r*3,44,1);
 a(P.out,8,11,50,4);a('#5a3a2e',9,12,48,2);a(P.out,10,9,46,2);for(let k=0;k<6;k++)a(P.out,12+k*8,7,2,3);// a cornice
 for(const wx of [15,41])for(const wy of [20,34]){a(P.out,wx,wy,10,10);a('#e8dcc0',wx+1,wy+1,8,8);a(night()?P.gold2:'#3b4a5e',wx+2,wy+2,6,6);a(P.out,wx+5,wy+1,1,8);a(P.out,wx+1,wy+5,8,1);a('#e8dcc0',wx-1,wy+10,12,2)}
 a(P.out,28,40,10,18);a('#2f4a3a',29,41,8,17);a('#3f5f4a',30,42,6,6);a(P.gold,35,50,1,2);a(P.out,27,38,12,3);a('#e8dcc0',28,39,10,1);// a green front door
 a(P.out,24,56,18,3);a('#9a9aa4',25,56,16,2);a(P.out,22,58,22,2);// stoop
 if(id==='iris'){a(P.out,13,29,14,4);for(let k=0;k<7;k++)a(k%2?'#fbf2df':'#4a8fd0',14+k*2,30,2,3);a(P.out,47,48,8,10);a('#6e4a30',48,49,6,9);a('#c8783a',49,44,4,5);a(P.out,49,43,4,1)}
 if(id==='felix'){a(P.out,42,47,14,11);a('#2a2a30',43,48,12,10);for(let k=0;k<4;k++)a('#f6d890',44+k*3,49,1,1);a('#e9b84f',47,44,4,4);a(P.out,48,45,2,2)}// a little marquee sign
 if(id==='nadia'){a(P.out,12,47,14,11);a('#5a3a26',13,48,12,10);for(let k=0;k<5;k++)a(['#c8643a','#3f7f6a','#e0b04a','#4a3a7a','#d8775a'][k],14+k*2,49,2,6);a(P.out,47,52,9,6);a('#c8a070',48,53,7,5);a(P.out,53,50,4,4);a('#c8a070',54,51,2,2)}// books in the window, and Biscuit on the step
 return true}
root.HearthMeridian={PEOPLE,KEEPSAKES,FESTS,GROW,SHOWS,MUG_ART,MUG_COLS,BOOKS:BOOKS_LIST,STATIONS,LIGHTS,PASTRIES,AFTER,clean,setup,drawKeepsake,drawHome};
})(typeof window!=='undefined'?window:globalThis);
