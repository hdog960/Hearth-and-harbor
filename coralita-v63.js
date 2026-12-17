/* Hearth & Harbor v6.3 — Coralita: the third city the Skylark flies to.
 *   A little island town with a boardwalk along a white beach. The Skylark lands by the old fishing pier.
 *   Four doors to walk through: Reef & Fin, Kai Navarro's dive shop (snorkel the reef and keep a log of what you see);
 *   the Conch & Cone, Lulu Baptiste's shave-ice parlour; the lighthouse, where Maud Harrow has kept the light for
 *   forty-one years (climb to the lamp and watch the sea); and the Driftwood Inn, June Tamura's guesthouse, where
 *   Pearl the sand sculptor and Remy the lifeguard live upstairs. Oscar Penhallow fishes off the pier at dawn.
 *   Seven residents, every one a friend you can make: no crowds, nobody who is only scenery. Shells to find at low
 *   tide, a bonfire every night, four festivals a year, keepsakes for your cottage, and an island that changes the
 *   more often you come. Skye maps the way here after a few visits to Meridian.
 * The Skyport module (skyport-v59.js) owns the people, hearts and moving to Maplewood; this file adds Coralita's
 * people to it and draws and runs the island. Saved inside state.skyport as .cor. */
(function(root){
'use strict';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
const ids=(a,ok)=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&(!ok||ok(x))))].slice(0,60):[];
// ---------------------------------------------------------------- content
const ID='coralita',PREFIX='sp-co-',KEY='cor',AFTER=3;// Skye maps the way to Coralita after this many days in Meridian
const PEOPLE={
 maud:{city:'coralita',name:'Maud Harrow',first:'Maud',role:'lighthouse keeper',icon:'🔭',extra:['sp-co-lamp','🔭 Climb to the lamp with Maud'],skin:'#e8c0a0',hair:'#e8e4e0',outfit:'#2f4a6a',kind:'sweater',style:3,
  likes:'honey',likeName:'a jar of Maplewood honey',
  lines:['“Forty-one years I’ve kept this light. The lamp has never once gone out, and neither have I.”','“Honey in my tea, a ship on the horizon, and a gull who thinks he lives here. That’s a good morning.”',
   '“I write every ship in the log. Every one. Even the little ones. Especially the little ones.”','“That gull on the rail is Barnaby. He has no manners and I am very fond of him.”','“When the fog comes in, I ring the bell. Somebody out there is always glad of it.”'],
  chapters:['Maud runs a finger down the first page of an old logbook. “My father kept this light before me. I used to sit on the stairs and listen to him read the ships out loud like a bedtime story. ‘The Mary Rose, inbound, a fine evening.’” She smiles. “I still read them out loud. Barnaby listens.”',
   'Maud looks out at the water for a long time. “There was a storm when I was twenty-five. The lamp’s motor jammed, so I turned it by hand. All night.” She flexes her fingers. “In the morning a fishing boat came in safe, and the skipper climbed all these stairs to say thank you. That was Oscar’s father.”',
   'Maud closes the logbook gently. “The island wants to put in an automatic light. It’ll never need a keeper.” She laughs, but softly. “I’ve spent my whole life watching boats come home. I think I’d like to be the one coming home, just once. Somewhere with a garden.”'],
  invite:'“Leave the light?” Maud looks at the lamp for a long while, then at you. “It doesn’t need me any more. The new one turns itself.” She takes her logbook down from the shelf. “I’ll bring this, and Barnaby if he’ll come. Find me a spot where I can see the lake, would you? Old habits.”',
  home:['“I still get up at five to check the weather. The weather in Maplewood is mostly lovely, so it’s a short job.”','“I keep a log of the ducks on the lake now. Very busy traffic.”','“Barnaby came with me. He has taken over your mailbox. I’m sorry.”','“I sleep right through the night now. No lamp to mind. It took a while to learn how.”'],
  gift:['A little brass bell from the old lighthouse','A page from her logbook: “Visitor from Maplewood, a fine day”','A tin of her strongest tea'],
  house:'A white cottage with a round window like a porthole, and a tiny lamp in the attic that she lights every night out of habit.'},
 kai:{city:'coralita',name:'Kai Navarro',first:'Kai',role:'dive guide',icon:'🤿',extra:['sp-co-snorkel','🤿 Go snorkelling with Kai'],skin:'#b07a52',hair:'#1b1416',outfit:'#2a9a9a',kind:'overalls',style:0,
  likes:'apple',likeName:'a crisp Maplewood apple',
  lines:['“The reef is like a city. Everybody has a job, a home, and a favourite rock to sit on.”','“Rule one of snorkelling: look, don’t touch. Rule two: if a turtle looks at you, you’ve made a friend.”',
   '“I’ve spent more hours underwater than asleep. Well, nearly.”','“Apples are the perfect boat snack. Crunchy, and they float if you drop them.”','“There’s an octopus by the big rock who steals my sunglasses. I know it’s him. He’s wearing them.”'],
  chapters:['Kai polishes a scratched old diving mask. “My mum taught me to swim before I could walk. She studied the reef, and I spent my whole childhood with my face in rock pools.” He grins. “I wanted to be a fish when I grew up. This is the closest job there is.”',
   'Kai points to a faded photo of the reef. “Ten years ago a hot summer turned half the coral white. I cried into my snorkel.” He taps the photo. “So we started planting new coral, a little piece at a time. It’s coming back. Slowly, but it’s coming back.”',
   'Kai sits on the counter and swings his feet. “I’ve shown thousands of people the reef. Everybody comes for a week and then goes home.” He looks a bit wistful. “I wonder what it’s like to be the one who stays somewhere new. A lake, maybe. I’ve never even seen a frog in real life.”'],
  invite:'“Maplewood? With a lake?” Kai is already counting on his fingers. “Frogs, newts, little fish, dragonflies…” He laughs. “I’ll take the kids pond-dipping. And I’ll fly back here for the reef every summer. Find me somewhere near the water. Please.”',
  home:['“I found a newt! An actual newt! I named him Captain Fin.”','“The lake is so calm. No waves at all. My surfboard is very confused.”','“I take the kids pond-dipping on Saturdays. One of them caught a frog and screamed with joy.”','“I miss the reef, but the dragonflies here are like little flying jewels.”'],
  gift:['A spare diving mask, polished up like new','A photo of the turtle who follows him around','A shell from the deepest part of the reef'],
  house:'A blue cottage with a surfboard on the porch rail, and a jar on the windowsill for whatever he finds in the lake today.'},
 lulu:{city:'coralita',name:'Lulu Baptiste',first:'Lulu',role:'shave-ice maker',icon:'🍧',extra:['sp-co-ice','🍧 Make a shave ice with Lulu'],skin:'#7a4a30',hair:'#2a1a14',outfit:'#f07aa0',kind:'apron',style:2,
  likes:'berry',likeName:'a basket of Maplewood berries',
  lines:['“A good shave ice should be fluffy like snow. Not crunchy like a car park in January.”','“Berries from a real bush? Oh, the syrup I could make.”',
   '“I give the first scoop of every new flavour to the seagulls. They are very honest critics.”','“Kai has the same shave ice every day. Mango, with a snowcap. I keep trying to change him. I never will.”','“The secret is the ice. I freeze it in big blocks overnight and shave it by hand.”'],
  chapters:['Lulu rests her elbows on the counter. “My granddad had an ice cart on this very boardwalk. One flavour: coconut. He pushed it up and down all day, singing.” She pats the old cart in the corner. “I painted it pink. He would have hated it. Then he would have loved it.”',
   'Lulu laughs. “My first summer, I made a lime and chilli shave ice. I was so proud. Nobody bought a single one.” She shrugs. “Then the hottest day of the year came, and I sold out by noon. People queued all down the boardwalk. Sometimes you just have to wait for your weather.”',
   'Lulu wipes the counter slowly. “I’ve made every flavour of summer there is. What I’d love is to taste a real autumn. Apples, pears, cinnamon.” She grins. “Can you imagine a shave ice with apple pie on top? I can. I do. Every night.”'],
  invite:'“A shop in Maplewood?” Lulu’s eyes go round. “With apple trees? And berries? And snow in winter?” She whips off her apron. “I’m bringing the cart. Every child in the village gets a shave ice on the first warm day. Find me a sunny corner and I’ll paint it pink.”',
  home:['“I made apple pie shave ice. It was everything I dreamed of.”','“Snow! Real snow! I put syrup on it and ate it off the windowsill.”','“The children here are very honest critics. Even more honest than the seagulls.”','“I painted the shed pink. Your neighbours are being very polite about it.”'],
  gift:['A little bottle of her secret mango syrup','A pink paper cone, signed by Lulu','An ice-cream scoop shaped like a shell'],
  house:'A sugar-pink cottage with a striped awning, a hatch window for serving, and Granddad’s ice cart parked by the door.'},
 oscar:{city:'coralita',name:'Oscar Penhallow',first:'Oscar',role:'fisherman',icon:'🎣',extra:['sp-co-fish','🎣 Fish off the pier with Oscar'],skin:'#d8a07a',hair:'#a8a8a8',outfit:'#d8b040',kind:'overalls',style:4,
  likes:'potato',likeName:'a sack of Maplewood potatoes',
  lines:['“Fish are like people. Some come when you call. Most don’t. You learn to wait.”','“Potatoes, onions, a bit of fish and a lot of time. That’s a chowder. Anything else is showing off.”',
   '“I’ve lost three hats, two boots and a very good sandwich off this pier.”','“Maud’s light has guided me home every night of my life. I wave to it. She waves back. Don’t tell anybody.”','“The gulls know my boat. They follow me out in the morning and complain all the way home.”'],
  chapters:['Oscar baits his hook slowly. “My father fished these waters, and his father before him. Same pier, same spot. There’s a dip in the planks right here where three Penhallows have stood.” He taps it with his boot. “Fits me perfect.”',
   'Oscar is quiet for a while, watching his float. “A storm came up once when my dad was out. Black as ink. We all thought he was gone.” He nods at the lighthouse. “Young Maud turned that lamp by hand all night. He came home at dawn, soaked and grinning. I’ve brought her a fish every Friday since. Fifty years.”',
   'Oscar reels in slowly. “My knees don’t like the boat much these days. The sea’s getting bigger, or I’m getting smaller.” He chuckles. “I’ve always fancied a lake. Calm water, a little rowing boat, and a pike that’s been outsmarting everybody for twenty years. I’d like to meet that pike.”'],
  invite:'“A lake with a pike in it?” Oscar stops reeling. “A big one?” He looks at the sea, then back at you, and slowly nods. “I’ll bring the rowing boat. And my best rod. And I’ll still send Maud a fish on Fridays, by post if I must. Find me a spot near the water.”',
  home:['“I’ve met the pike. He took my best lure and laughed at me. We are going to be great friends.”','“A lake doesn’t rock the boat. My knees thank you.”','“Chowder on Thursday, at mine. Bring a spoon and a lot of time.”','“I posted Maud a fish. The postman was not happy.”'],
  gift:['A fishing float he carved and painted red','A tin of his famous chowder spices','A keyring tied in a proper sailor’s knot'],
  house:'A weathered fisherman’s cottage with nets drying along the fence, a rowing boat on the grass, and a weather vane shaped like a fish.'},
 pearl:{city:'coralita',name:'Pearl Adeyemi',first:'Pearl',role:'sand sculptor',icon:'🏰',extra:['sp-co-castle','🏰 Build a sandcastle with Pearl'],skin:'#5a3a2a',hair:'#2a1a1a',outfit:'#f0c850',kind:'dress',style:1,
  likes:'flour',likeName:'a bag of Maplewood flour',
  lines:['“The sea takes every castle I make. That’s fine. It means I get to make another one tomorrow.”','“Wet sand for towers, dry sand for dust. Mix them up and your tower just sighs and sits down.”',
   '“I collect shells, but only broken ones. Everybody wants the perfect ones. The broken ones need a friend.”','“Remy says my castles are getting too tall. He means they block his view of the swimmers.”','“Flour and sand are nearly the same thing. You build with both. Only one of them makes biscuits.”'],
  chapters:['Pearl smooths a wall of sand with a butter knife. “I was a very serious art student. Oil paints, big gallery, white walls.” She laughs. “Then I came here on holiday, built one sandcastle, and watched a whole family stop to look at it. Nobody ever stopped like that in the gallery.”',
   'Pearl sits back on her heels. “The first big castle I built here, the tide took it in an hour. I cried, a bit. Then a little boy came over and asked if he could help with the next one.” She smiles. “He’s fourteen now. He still helps. He’s better than me at towers.”',
   'Pearl draws a little picture in the sand with her finger: a house, some trees, a field. “I’ve been making castles out of sand for six years. I’d like to make something that stays.” She looks up at you. “A mural on a wall. A garden. Something people walk past every day and still see.”'],
  invite:'“Something that stays,” Pearl says slowly. “In Maplewood.” She brushes the sand off her knees and stands up. “I’m going to paint every fence in the village, if they let me. And I’ll build a sandcastle by the lake every summer, for old times’ sake. Find me somewhere with a big blank wall.”',
  home:['“I painted a mural on the general store! Well, half of one. The other half is a secret.”','“The lake has a tiny beach. Very tiny. I built a castle on it anyway.”','“Things stay where you put them here. It’s wonderful and slightly unsettling.”','“I’m teaching three children to paint. One only paints frogs. I respect that.”'],
  gift:['A tiny painting of the beach at sunset','A jar of Coralita sand, in layers like a rainbow','A broken shell she painted gold'],
  house:'A yellow cottage covered in painted flowers, with a big blank wall on one side that she is very excited about.'},
 remy:{city:'coralita',name:'Remy Duval',first:'Remy',role:'lifeguard',icon:'🛟',extra:['sp-co-swim','🏊 Swim to the raft with Remy'],skin:'#e8b890',hair:'#e8c050',outfit:'#e0483a',kind:'sweater',style:0,
  likes:'egg',likeName:'a box of Maplewood eggs',
  lines:['“Swim between the flags, wear your sun cream, and never trust a seagull near your sandwich.”','“I swim to the raft and back every morning before work. The fish are used to me now.”',
   '“Six eggs for breakfast. A lifeguard needs fuel. And a nap, but don’t tell anyone.”','“Nobody’s needed rescuing this week. My best rescue was Oscar’s hat. Twice.”','“In winter we do a polar plunge. It’s terrible. Everybody comes back next year.”'],
  chapters:['Remy twirls his whistle. “I wasn’t a good swimmer as a kid. I was scared of the deep water.” He points at the raft. “My grandma took me out there one stroke at a time, every day for a whole summer. When I touched the raft she cheered so loud the gulls flew off.”',
   'Remy goes a bit quiet. “Two summers ago a boy got pulled out by the current. I got there in time. He was fine.” He breathes out. “His mum still sends me a card every year. I keep them all in a shoebox. That shoebox is the best thing I own.”',
   'Remy squints out at the swimmers. “Everyone thinks I just sit in a chair all day. I sort of do.” He smiles. “I’ve always wanted to teach. Little kids, first lessons, that big moment when they let go of the side. I’d love that, somewhere with a nice calm lake.”'],
  invite:'“Swimming lessons in the lake?” Remy blows his whistle by accident and the whole beach jumps. “Sorry! Sorry. Yes. Yes!” He grins. “Calm water, a little jetty, and every kid in Maplewood swimming by the end of summer. Find me somewhere close to the shore.”',
  home:['“Seven kids swam to the jetty today! Seven! I may have cried a bit.”','“The lake is warmer than you’d think in summer, and colder than you’d think in spring.”','“I still do my morning swim. The ducks are very judgemental about my technique.”','“Swimming lessons every Saturday. Bring your neighbours.”'],
  gift:['A red lifeguard whistle on a string','A towel with a lighthouse on it','A swimming medal he won when he was nine'],
  house:'A breezy cottage with a hammock on the porch, a red lifebuoy on the door, and a pair of flippers drying on the step.'},
 june:{city:'coralita',name:'June Tamura',first:'June',role:'innkeeper',icon:'🌺',extra:['sp-co-uke','🎶 Ask June for a song'],skin:'#f0c8a4',hair:'#3a2a24',outfit:'#6a9a5a',kind:'dress',style:3,
  likes:'noodle',likeName:'a bundle of Maplewood noodles',
  lines:['“Breakfast is at seven, the bonfire’s at eight, and in between you can do anything you like. Those are the rules of the inn.”','“Every guest writes in the guestbook. Some write a poem. One man drew his dog. It was a very good dog.”',
   '“Noodle soup on a rainy day. That’s the whole recipe for happiness.”','“A sailor stayed one night and taught me three chords on the ukulele. They’re still the only three I know.”','“The inn has twelve rooms. Pearl and Remy have lived in two of them so long they’ve painted them.”'],
  chapters:['June straightens the guestbook. “My parents ran this inn. I grew up behind this desk, doing my homework between guests.” She laughs. “I swore I’d never run a hotel. I went to the city and worked in an office for three years. Then Dad got sick, and I came home to help, and I never left.”',
   'June plucks a soft chord. “The first winter I ran the inn on my own, there were no guests at all. Not one. I sat by the fire every night and taught myself to play.” She smiles. “Then Pearl turned up with a suitcase and a bucket and spade. Then Remy. Now it’s never quiet.”',
   'June looks round the lobby. “I’ve made a home for hundreds of people, one night at a time.” She closes the book softly. “Sometimes I wonder what it’d be like to have a home that’s just mine. A little kitchen, a garden, and the same neighbours every morning.”'],
  invite:'“A home that’s just mine,” June says, as if she’s trying out the words. She looks at the guestbook, then sets it down. “The inn will be all right. Pearl could run it with her eyes shut.” She picks up her ukulele. “I’ll bring this, and my three chords. Find me somewhere with a porch for the evenings.”',
  home:['“I sat on my own porch last night and nobody needed a towel. It was wonderful.”','“I still make breakfast for twelve out of habit. Your neighbours are very well fed.”','“I learned a fourth chord! Maplewood is a good influence.”','“Bonfire at mine on Saturday. I’ll play all four chords.”'],
  gift:['A ukulele pick shaped like a flower','A jar of her breakfast plum jam','A postcard of the Driftwood Inn, signed by all the guests'],
  house:'A green cottage with a wide porch, a swing seat for the evenings, and a little sign by the door that says “Vacancy” as a joke.'}};
const PERSON_IDS=Object.keys(PEOPLE);
// each Coralita friend's usual day, for the notice board and the People panel at home
const SCHED=[['🔭','maud','Maud','a walk under the lighthouse at dawn, then the lighthouse 8am to 10pm, with lunch under the blue beach umbrella at noon, and a lookout stall on the beach on festival days'],
 ['🤿','kai','Kai','rinsing gear on the pier at 7, Reef & Fin 8am to 5pm with a shave ice at noon, surfing until 7, then the bonfire. On festival days he runs reef trips from a stall on the beach'],
 ['🍧','lulu','Lulu','sweeping the boardwalk 8am to 10am, the Conch & Cone 10am to 9pm (Granddad’s cart on the beach on festival days), then the bonfire'],
 ['🎣','oscar','Oscar','fishing off the pier at dawn and again 3pm to 6pm, mending nets on the sand by the pier at 11, a nap at 1, cards at the Driftwood Inn, then the bonfire. He judges the festival contests'],
 ['🏰','pearl','Pearl','sandcastles on the beach 9am to 4pm (painting at the inn when it rains), shells along the tide line 4pm to 6pm, the inn jigsaw, then the bonfire'],
 ['🛟','remy','Remy','a warm-up run on the sand at 7, the lifeguard chair 8am to 7pm with lunch at the Conch & Cone at noon, cards at the inn, then the bonfire'],
 ['🌺','june','June','the Driftwood Inn’s desk from 6am, the boardwalk flower tubs 11am to 1pm, a book under the striped umbrella 2pm to 4pm, back at the desk, then the bonfire with her ukulele at 8']];
// Reef & Fin: one new creature each time you snorkel
const SNORKEL_FEE=6;
const REEF=[['turtle','🐢','a green sea turtle','munching sea grass, not the least bit bothered by you'],['clown','🐠','a pair of clownfish','peeping out of their anemone like two tiny shopkeepers'],
 ['puffer','🐡','a pufferfish','who sees you, panics, and puffs up into a spiky balloon. Kai says he does that to everybody'],['octopus','🐙','an octopus','flowing over the rocks like spilled ink. He is wearing Kai’s sunglasses'],
 ['cuttle','🦑','a cuttlefish','flashing stripes of colour at you, which Kai says means hello'],['lobster','🦞','a spiny lobster','waving its long feelers out of a crack in the rock'],
 ['shrimp','🦐','a cleaner shrimp','giving a big grouper a very careful clean, like a tiny dentist'],['conch','🐚','a queen conch','ploughing slowly across the sand, leaving a little trail'],
 ['shark','🦈','a nurse shark','fast asleep under a ledge, snoring, as far as anyone can tell'],['dolphin','🐬','a pod of dolphins','swooping past you so close you can hear them clicking']];
// the Conch & Cone: a scoop of the day, and a shave ice you build with Lulu
const SCOOP_FEE=5,SHAVE_FEE=7;
const SCOOPS=[['coconut','🥥','Toasted coconut','with flakes that crunch'],['passion','💛','Passionfruit swirl','sharp and sunny'],['caramel','🍮','Salted caramel','Lulu’s granddad’s recipe'],
 ['pineapple','🍍','Pineapple sorbet','so cold it squeaks'],['ube','💜','Ube','bright purple, sweet and nutty'],['mint','🌿','Sea-salt mint chip','with a pinch of real sea salt']];
const SYRUPS=[['mango','🥭','Mango','#f0a83a'],['berry','🍓','Strawberry','#e8574a'],['coco','🥥','Blue coconut','#4aa8e0'],['lemon','🍋','Lemon','#f2dc5a']];
const TOPS=[['snow','❄️','Snowcap','a drizzle of sweet milk'],['mochi','🍡','Mochi','little chewy mochi balls'],['fruit','🍍','Fruit','chunks of fresh pineapple'],['sprinkle','🌈','Sprinkles','rainbow sprinkles']];
// the beach: shells at low tide, one a day, to keep in your cottage
const SHELLS=[['scallop','A pink scallop','#f4a7a0'],['cowrie','A spotted cowrie','#c8905a'],['conch','A little conch','#f0b890'],['sanddollar','A sand dollar','#efe4c8'],
 ['starfish','A dried starfish','#e8a04a'],['moon','A moon snail shell','#d8c8b8'],['auger','An auger shell','#b89a7a'],['cockle','A striped cockle','#e8c070'],
 ['turban','A turban shell','#9ab8a0'],['urchin','A sea-urchin shell','#b088c0'],['glass','A piece of blue sea glass','#7ac0d8'],['nautilus','A nautilus shell','#f0e0d0']];
// Pearl's sandcastles: build a different one each day
const CASTLES=[['tower','🏰','The Tall Tower','four storeys, with a scallop shell for a flag'],['moat','🌊','The Moat Castle','with a moat the tide fills in, exactly on time'],
 ['turtle','🐢','The Giant Turtle','big enough for a child to sit on, which one immediately does'],['skylark','✈️','The Skylark','in sand, propeller and all. Skye comes over to see and goes very quiet'],
 ['lighthouse','🔦','The Lighthouse','with a real shell lamp on top. Maud says it’s more accurate than the postcards'],['cottage','🏡','Your Cottage','your own home in Maplewood, made of sand, right down to the chimney']];
// fishing off the pier with Oscar: whatever bites
const CATCH=[['mackerel','🐟','a stripy mackerel',true],['snapper','🐠','a red snapper',true],['flounder','🐟','a flat little flounder',true],
 ['crab','🦀','a crab, who lets go and walks off sideways',false],['squid','🦑','a squid, who inks Oscar’s jumper',false],['boot','👢','an old boot. Oscar says it’s his. He lost it in 1987',false]];
// from the top of the lighthouse
const SIGHTS=[['dolphins','🐬','a pod of dolphins racing the morning ferry'],['ferry','⛴️','the little island ferry chugging in from the mainland'],
 ['regatta','⛵','a regatta of white sails rounding the point'],['whales','🐋','whales! A mother and her calf, blowing spouts like kettles'],
 ['flash','🌅','the green flash, a blink of green as the sun slips under the sea'],['glow','✨','the whole bay glowing blue wherever a wave breaks'],
 ['star','🌠','a shooting star, right over the Skylark'],['storm','🌩️','a storm far out at sea, all lightning and no sound']];
const VIEWS=['The sea is every blue there is, and the reef is a dark shape under the water like a sleeping animal.','Sailing boats, swimmers, and a sea so bright you have to squint.',
 'The sea has gone grey-green and restless, and the gulls are riding the wind without flapping once.','A cold, clear sea all the way to the edge of the world, and a ship far out with a long white wake.'];
// breakfast at the Driftwood Inn
const BREAKFAST_FEE=6,BREAKFASTS=['banana pancakes with coconut syrup','a bowl of rice with a fried egg and pickles','papaya with lime, and toast with June’s plum jam','a stack of crumpets and a pot of tea','noodle soup with greens and a soft egg'];
// the island jigsaw in the inn lobby: a few pieces a day until it's done
const JIG_DAYS=6;
// Four festivals, one each season, on days 2 and 3 of the season. Each has a keepsake to take home once.
const FESTS=[
 {id:'kite',icon:'🪁',name:'Kite Day',when:'Spring',about:'Kites of every shape fill the sky over the beach: fish, dragons, and one shaped like Maud’s lighthouse.',btn:'🪁 Fly a kite',
  did:'Remy runs your kite down the beach until it catches the wind and climbs higher than the lighthouse. Pearl ties a ribbon to its tail.',keep:'A little fish kite'},
 {id:'castle',icon:'🏖️',name:'the Sandcastle Festival',when:'Summer',about:'The whole beach turns into a sandcastle contest, judged by Maud with a very serious clipboard.',btn:'🏰 Enter the sandcastle contest',
  did:'You and Pearl build a castle with four towers and a moat. Maud gives it a rosette for “most moat”.',keep:'A sand bucket with a gold rosette'},
 {id:'boats',icon:'🏮',name:'Lantern Boat Night',when:'Autumn',about:'At dusk everybody floats a little paper boat with a candle inside, and the bay fills with tiny lights.',btn:'⛵ Float a lantern boat',
  did:'You fold a paper boat with June, set a candle in it and push it out on the tide. It bobs away to join all the others, and Oscar takes his cap off.',keep:'A paper lantern boat'},
 {id:'whales',icon:'🐋',name:'Whale Week',when:'Winter',about:'The whales pass Coralita on their way south, and Maud strings the lighthouse with lights to welcome them.',btn:'🐋 Watch for whales',
  did:'You stand on the boardwalk with a mug of cocoa, and a whale leaps clean out of the water in front of the lighthouse. Everybody shouts at once.',keep:'A driftwood whale'}];
// Coralita changes the more often you come
const GROW=[[3,'hammock','Two striped hammocks hang between the palms now. Oscar has already claimed one for his afternoon nap.'],
 [6,'mural','Pearl has painted a mural on the Conch & Cone: the Skylark flying over a sea turtle.'],
 [10,'lights','Strings of little lights hang along the boardwalk now, and they come on every evening.'],
 [15,'boat','Oscar has painted a new name on his little fishing boat: the MAPLEWOOD.']];
// things from Coralita you can place in your cottage
const KEEPSAKES=[...SHELLS.map(s=>({id:'sp-co-shell-'+s[0],name:s[1],emoji:s[0]==='glass'?'💎':s[0]==='starfish'?'⭐':'🐚',cost:0,keepsake:true})),
 ...FESTS.map(f=>({id:'sp-co-fest-'+f.id,name:f.keep,emoji:f.icon,cost:0,keepsake:true})),{id:'sp-co-jigsaw',name:'The finished island jigsaw, framed',emoji:'🧩',cost:0,keepsake:true}];
// ---------------------------------------------------------------- saving
function clean(raw){const r=obj(raw)?raw:{};
 return {visits:num(r.visits,0,99999),visitDay:num(r.visitDay,0,99999),grown:num(r.grown,0,GROW.length),told:r.told===true,
  reef:ids(r.reef,x=>REEF.some(p=>p[0]===x)),snorkelDay:num(r.snorkelDay,0,99999),
  scoops:ids(r.scoops,x=>SCOOPS.some(p=>p[0]===x)),scoopDay:num(r.scoopDay,0,99999),
  shaves:ids(r.shaves,x=>{const [a,b,...z]=x.split('-');return !z.length&&SYRUPS.some(p=>p[0]===a)&&TOPS.some(p=>p[0]===b)}),shaveDay:num(r.shaveDay,0,99999),
  shells:ids(r.shells,x=>SHELLS.some(p=>p[0]===x)),combDay:num(r.combDay,0,99999),bottles:num(r.bottles,0,999),
  castles:ids(r.castles,x=>CASTLES.some(p=>p[0]===x)),castleDay:num(r.castleDay,0,99999),castleToday:typeof r.castleToday==='string'&&CASTLES.some(p=>p[0]===r.castleToday)?r.castleToday:'',
  catches:ids(r.catches,x=>CATCH.some(p=>p[0]===x)),fishDay:num(r.fishDay,0,99999),
  sights:ids(r.sights,x=>SIGHTS.some(p=>p[0]===x)),lampDay:num(r.lampDay,0,99999),teaDay:num(r.teaDay,0,99999),
  swimDay:num(r.swimDay,0,99999),fireDay:num(r.fireDay,0,99999),ukeDay:num(r.ukeDay,0,99999),breakfastDay:num(r.breakfastDay,0,99999),cardsDay:num(r.cardsDay,0,99999),
  jig:num(r.jig,0,JIG_DAYS),jigDay:num(r.jigDay,0,99999),signed:r.signed===true,festDay:num(r.festDay,0,99999),
  keeps:ids(r.keeps,x=>FESTS.some(f=>f.id===x))}}
// ---------------------------------------------------------------- the island
// kit comes from the Skyport: {T, PEOPLE, heartsUp, away, talk, flyHome, drawPlane, SKYE, esc, A, sign, SH, RR}
function setup(api,kit){
 const {T,heartsUp,away,talk,flyHome,drawPlane,SKYE,esc,A,sign,SH,RR}=kit;
 const C=()=>{const s=T();if(!obj(s[KEY]))s[KEY]=clean(s[KEY]);return s[KEY]};
 const st=()=>api.getState(),day=()=>st().day,season=()=>((st().season%4)+4)%4,minute=()=>((st().minute%1440)+1440)%1440,hour=()=>Math.floor(minute()/60);
 const coinsNow=()=>Math.floor(st().coins),night=()=>{const m=minute();return m>=1140||m<330};
 const CITY='city-coralita',DIVE='city-coralita-dive',CONE='city-coralita-cone',LAMP='city-coralita-lighthouse',INN='city-coralita-inn',ROOMS=[DIVE,CONE,LAMP,INN],SEA='city-coralita-reef',TOP='city-coralita-lamproom',DEEP=[SEA,TOP];
 const has=sc=>sc===CITY||ROOMS.includes(sc)||DEEP.includes(sc);
 const ROOM={[DIVE]:{name:'Reef & Fin',open:480,close:1020,door:{x:240,y:470},shut:'🤿 Reef & Fin is shut. Kai opens at 8am and rinses the last mask at 5pm.'},
  [CONE]:{name:'The Conch & Cone',open:600,close:1260,door:{x:645,y:470},shut:'🍧 The Conch & Cone is closed. Lulu opens at 10am and scoops the last cone at 9pm.'},
  [LAMP]:{name:'The Lighthouse',open:480,close:1320,door:{x:1450,y:470},shut:'🔦 The lighthouse door is bolted. Maud lets visitors up from 8am until 10pm.'},
  [INN]:{name:'The Driftwood Inn',open:360,close:1380,door:{x:1040,y:470},shut:'🌺 The Driftwood Inn is locked for the night. June opens the door at 6am, with the kettle already on.'}};
 // on festival days Kai, Lulu and Maud take their work down to the beach, so their doors are shut while the fair is on
 const fair=()=>!!fest()&&minute()>=600&&minute()<1080,fairShut=sc=>(sc===DIVE||sc===CONE||sc===LAMP)&&fair();
 const FAIR_SHUT={[DIVE]:'🎪 Reef & Fin is shut for the festival. Kai is taking snorkellers out from his stall on the beach.',[CONE]:'🎪 The Conch & Cone is shut for the festival. Lulu has wheeled Granddad’s pink cart down to the beach.',[LAMP]:'🎪 The lighthouse door is shut for the festival. Maud is at her lookout on the beach, and she’ll take you up from there.'};
 const roomOpen=sc=>{const m=minute(),r=ROOM[sc];if(fairShut(sc))return false;return !!r&&m>=r.open&&m<r.close},shutMsg=sc=>fairShut(sc)?FAIR_SHUT[sc]:ROOM[sc].shut;
 // the reef and the lamp room: you only get there with Kai or Maud, and they stay with you
 let diving=false,reefToday='',spotted=false,reefFrom='shop',upTop=false,topFrom='stairs',looked=false,downStairs=false;
 let backAt=null,fromRoom=false,pickSyrup='';const seen=new Set();
 // ---------------------------------------------------------------- through the year
 const dayOfSeason=()=>((day()-1)%7+7)%7;
 const fest=()=>{const k=dayOfSeason();return k===1||k===2?FESTS[season()]:null};
 const nextFest=()=>{const k=dayOfSeason();return k<1?{f:FESTS[season()],n:1-k}:k<3?{f:FESTS[season()],n:0}:{f:FESTS[(season()+1)%4],n:8-k}};
 const hash=n=>{const h=Math.sin(n*12.9898)*43758.5453;return h-Math.floor(h)};
 // island weather: warm rain showers in the afternoon, sea fog on autumn mornings, a stiff breeze in winter
 function weather(){const k=season(),r=hash(day()*13+7);if(fest())return 'clear';return k===3?(r<.4?'wind':'clear'):k===2?(r<.3?'fog':r<.5?'rain':'clear'):r<[.3,.25][k]?'rain':'clear'}
 const raining=()=>weather()==='rain'&&minute()>=660&&minute()<960,afterRain=()=>weather()==='rain'&&minute()>=960&&minute()<1200,foggy=()=>weather()==='fog'&&minute()>=300&&minute()<630;
 // the tide: low at 8am and 8pm, high at 2am and 2pm. The sea's edge moves up and down the sand.
 const tideY=()=>Math.round(910+22*Math.cos((minute()-480)/720*Math.PI*2)),lowTide=()=>tideY()>=916;
 const grownTo=()=>GROW.filter(x=>C().visits>=x[0]).length,grew=id=>{const x=GROW.find(g=>g[1]===id);return !!x&&C().visits>=x[0]};
 const fireNow=()=>{const m=minute();return m>=1200&&m<1350};// June lights the bonfire at 8pm
 const scoop=()=>SCOOPS[(day()*5+2)%SCOOPS.length];
 function todayLine(){const f=fest(),w=weather(),m=minute();
  if(f)return `${f.icon} It’s ${f.name} in Coralita${dayOfSeason()===1?' today and tomorrow':', and today is the last day'}! ${f.about}`;
  if(w==='rain')return m<660?'🌦️ Big soft clouds are building over the sea. Maud says a warm shower by eleven, gone by four.':m<960?'🌧️ A warm tropical rain is hissing on the sea. Everybody has ducked indoors to wait it out.':'🌈 The rain has blown away, the sand is steaming, and the whole island smells of wet palms.';
  if(w==='fog'&&m<630)return '🌫️ A sea fog is lying over Coralita. Maud is ringing the fog bell, slow and steady, every minute.';
  if(w==='wind')return '🌬️ A brisk winter wind is whipping up white horses on the sea. Remy says it’s perfect kite weather.';
  const x=nextFest(),name=x.f.name[0].toUpperCase()+x.f.name.slice(1);return `🏝️ The sand is warm, the sea is blue, and somebody is playing a radio on the boardwalk. ${name} is ${x.n===1?'tomorrow':`in ${x.n} days`}.`}
 // ---------------------------------------------------------------- where everybody is
 // FIRE is the bonfire on the beach; everybody gathers round it from 8pm
 function spot(id){if(away(id))return null;const m=minute(),wet=raining(),f=fest(),fair=!!f&&m>=600&&m<1080,fire=fireNow();
  if(id==='maud'){if(upTop)return {sc:TOP,x:300,y:660,act:'keeper'};if(fair)return {sc:CITY,x:1296,y:736,act:'lookout'};if(m>=360&&m<480&&!wet)return {sc:CITY,x:1340,y:760,act:'walk'};if(m>=720&&m<780&&!wet)return {sc:CITY,x:762,y:866,act:'picnic'};
   if(m>=480&&m<1320)return {sc:LAMP,x:750,y:440,act:'desk'};return null}
  if(id==='kai'){if(diving)return {sc:SEA,x:640,y:560,act:'swim'};if(fair)return {sc:CITY,x:418,y:700,act:'stall'};if(m>=420&&m<480)return {sc:CITY,x:250,y:700,act:'gear'};if(m>=720&&m<780)return {sc:CONE,x:230,y:690};
   if(m>=480&&m<1020)return {sc:DIVE,x:480,y:452};if(m>=1020&&m<1140)return wet?{sc:INN,x:760,y:560}:{sc:CITY,x:1240,y:860,act:'board'};if(fire)return {sc:CITY,x:410,y:790,act:'fire'};return null}
  if(id==='lulu'){if(m>=480&&m<600)return {sc:CITY,x:770,y:520,act:'sweep'};if(fair)return {sc:CITY,x:690,y:664,act:'cart'};if(m>=600&&m<1260)return {sc:CONE,x:480,y:452};if(m>=1260&&m<1350)return {sc:CITY,x:590,y:800,act:'fire'};return null}
  if(id==='oscar'){const mend={sc:CITY,x:384,y:712,act:'nets'},cardsIn={sc:INN,x:690,y:700,act:'cards'};if(fair)return {sc:CITY,x:1010,y:692,act:'judge'};if(m>=300&&m<660)return {sc:CITY,x:150,y:1036,act:'fish'};if(m>=660&&m<780)return wet?cardsIn:mend;
   if(m>=780&&m<900)return wet?cardsIn:grew('hammock')?{sc:CITY,x:1300,y:650,act:'nap'}:mend;
   if(m>=900&&m<1080)return wet?cardsIn:{sc:CITY,x:150,y:1036,act:'fish'};if(m>=1080&&m<1260)return cardsIn;if(fire)return {sc:CITY,x:368,y:846,act:'fire'};return null}
  if(id==='pearl'){if(fair)return {sc:CITY,x:840,y:770,act:'castle'};if(m>=540&&m<960)return wet?{sc:INN,x:190,y:720,act:'paint'}:{sc:CITY,x:840,y:770,act:'castle'};
   if(m>=960&&m<1080)return {sc:CITY,x:1060,y:Math.min(870,tideY()-36),act:'comb'};if(m>=1080&&m<1200)return {sc:INN,x:420,y:700,act:'jigsaw'};if(fire)return {sc:CITY,x:440,y:850,act:'fire'};return null}
  if(id==='remy'){if(fair)return {sc:CITY,x:1120,y:652,act:'guard'};if(m>=720&&m<780)return {sc:CONE,x:730,y:690};if(m>=420&&m<480&&!wet)return {sc:CITY,x:906,y:716,act:'stretch'};if(m>=420&&m<1140)return wet?{sc:DIVE,x:730,y:690}:{sc:CITY,x:1120,y:652,act:'guard'};
   if(m>=1140&&m<1200)return {sc:INN,x:830,y:700,act:'cards'};if(fire)return {sc:CITY,x:560,y:850,act:'fire'};return null}
  if(id==='june'){if(fair)return {sc:CITY,x:960,y:720};if(m>=360&&m<660)return {sc:INN,x:240,y:456,act:'desk'};if(m>=660&&m<780)return wet?{sc:INN,x:240,y:456,act:'desk'}:{sc:CITY,x:1206,y:520,act:'water'};
   if(m>=840&&m<960&&!wet)return {sc:CITY,x:1036,y:838,act:'read'};
   if(m>=780&&m<1140)return {sc:INN,x:240,y:456,act:'desk'};if(m>=1140&&m<1200)return {sc:CITY,x:560,y:780,act:'kindle'};if(fire)return {sc:CITY,x:500,y:752,act:'uke'};return null}
  return null}
 const here=(id,sc)=>spot(id)?.sc===sc,there=(id,act)=>{const p=spot(id);return !!p&&(!act||p.act===act)};
 const done=(k,t)=>{api.save();api.updateUI();api.closeModal();api.notify(t)};
 const kaiTrips=()=>here('kai',DIVE)||there('kai','stall'),luluServes=()=>here('lulu',CONE)||there('lulu','cart');
 // ---------------------------------------------------------------- Reef & Fin
 function diveCounter(){const s=C(),kai=kaiTrips(),stall=there('kai','stall'),went=s.snorkelDay===day();if(!stall&&!roomOpen(DIVE))return api.notify(shutMsg(DIVE));
  const where=stall?'Kai’s festival stall: a trestle table of masks and fins, and a sign that says REEF TRIPS':kai?'Kai behind the counter, in a wetsuit as usual':spot('kai')?.sc===CONE?'Kai has popped out for a shave ice, back at one':'Kai is out, back soon';
  api.showModal('sp-co-dive',`<div class="hh-panel"><header><span class="hh-ico">🤿</span><div><h2>${stall?'Reef trips with Kai':'Reef & Fin'}</h2><p>${where} · ${stall?'all through the festival':'open 8am to 5pm'} · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list"><div class="hh-row${went?' dim':''}"><span class="hh-emo">🤿</span><div><b>Snorkel the reef with Kai</b><small>${went?'You’ve been out on the reef today.':raining()?'Kai won’t take anyone out in the rain. It clears by four.':kai?'Mask, snorkel and fins, and an hour on the reef with Kai':'Kai takes everybody out himself, so wait for him to get back'}</small></div>${went?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-co-snorkel" ${kai&&!raining()&&coinsNow()>=SNORKEL_FEE?'':'disabled'}>🪙 ${SNORKEL_FEE}</button>`}</div></div>
   <p class="hh-section">Your reef log · ${s.reef.length}/${REEF.length}</p><div class="hh-chips">${REEF.map(x=>`<span title="${s.reef.includes(x[0])?esc(x[2]):'Not yet'}">${s.reef.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
   <p class="hh-note">🐢 Look, don’t touch. Every trip out, Kai shows you something new.</p></div>`)}
 function reefPick(){const s=C(),m=minute(),ok=x=>x[0]==='dolphin'?m<660:x[0]==='shark'?season()!==3:true,left=REEF.filter(x=>!s.reef.includes(x[0])&&ok(x)),all=REEF.filter(ok);return (left.length?left[day()%left.length]:all[day()%all.length])[0]}
 function snorkel(){const s=C();api.closeModal();if(away('kai'))return api.notify('🤿 Kai has moved to Maplewood. He left the shop to his cousin, who only rents out pedal boats.');
  if(!kaiTrips())return api.notify(spot('kai')?.sc===CITY||spot('kai')?.sc===CONE?'🤿 “Meet me at the shop,” says Kai. “I’ll find you a mask that doesn’t leak.”':'🤿 Kai takes snorkellers out from Reef & Fin, 8am to 5pm.');
  if(s.snorkelDay===day())return api.notify('🤿 Your fins are drying on the rail. Kai says the reef will still be there tomorrow.');
  if(raining())return api.notify('🌧️ “Not in the rain,” says Kai. “You can’t see a thing under the water. Come back after four.”');
  if(st().coins<SNORKEL_FEE)return api.notify(`Snorkel gear is 🪙 ${SNORKEL_FEE} for the day.`);
  api.coins(-SNORKEL_FEE);s.snorkelDay=day();heartsUp('kai',3);api.changeNeed('fun',16);api.changeNeed('energy',-8);
  reefToday=reefPick();spotted=false;reefFrom=there('kai','stall')?'beach':'shop';diving=true;api.save();api.updateUI();api.go(SEA);
  api.notify('🤿 You pull on the mask and flop backwards off Kai’s little boat. Under the water everything goes quiet and blue. Kai points down at the reef: there’s something new to find today.')}
 function spotIt(quiet){const s=C(),x=REEF.find(r=>r[0]===reefToday);if(!x)return '';if(spotted){if(!quiet)api.notify(`🤿 ${x[2][0].toUpperCase()+x[2].slice(1)}, ${x[3]}. Kai gives you a thumbs-up through his mask.`);return ''}
  spotted=true;const fresh=!s.reef.includes(x[0]);if(fresh)s.reef.push(x[0]);heartsUp('kai',1);let msg=`🤿 There it is: ${x[2]}, ${x[3]}.${fresh?` (${s.reef.length}/${REEF.length} in your reef log)`:''}`;
  if(fresh&&s.reef.length===REEF.length){api.coins(60);msg+=' That’s the whole reef! Kai gives you his old mask, the one with the scratch, and 🪙 60.'}
  if(quiet)return msg;done(s,msg);return msg}
 function surface(){const s=C(),late=spotted?'':spotIt(true);diving=false;st().minute+=60;api.save();api.updateUI();
  if(reefFrom==='shop'&&roomOpen(DIVE)){fromRoom=true;api.go(DIVE);fromRoom=false}else{backAt=reefFrom==='beach'?{x:470,y:720}:ROOM[DIVE].door;fromRoom=true;api.go(CITY);backAt=null;fromRoom=false}
  api.notify(late?`🤿 On the way back up, Kai taps your arm and points. ${late.replace(/^🤿 /,'')}`:'🤿 You climb back into the boat, salty and blinking. Kai wrings out his hair and says that was a good one.')}
 function coral(){api.notify(['🪸 Brain coral, pink and orange, with tiny fish darting in and out of the grooves.','🪸 A purple sea fan, swaying in the current like a slow wave goodbye.','🪸 Staghorn coral. A little fish has claimed one branch and is guarding it very fiercely.'][(day()+(spotted?1:0))%3])}
 function clam(){api.notify(['🐚 A giant clam, as big as a laundry basket. As your shadow passes over it, it closes, very slowly and very politely.','🐚 The giant clam’s lips are blue and green, with little spots like stars. Kai mimes: don’t put your hand in.'][day()%2])}
 function shadowFish(){api.notify(['🐟 A whole school of silver fish turns at once, like one big shining animal.','🐠 A parrotfish crunches on the coral. That crunching is how the sand is made, Kai told you.','🐟 Some tiny blue fish hide in the coral as you float over, then peep out again.'][(day()+minute())%3])}
 function tank(){api.notify(['🐠 A big tank of little reef fish. One stripy fellow follows your finger up and down the glass.','🐠 Kai’s tank has a tiny sunken ship in it, and a very proud hermit crab living in the funnel.','🐠 A sign on the tank: “PLEASE DON’T TAP. THEY KNOW.”'][day()%3])}
 function chart(){const s=C();api.showModal('sp-co-chart',`<div class="hh-panel"><header><span class="hh-ico">🗺️</span><div><h2>The reef chart</h2><p>Kai’s hand-drawn map of the reef, with a pin for every creature</p></div></header>
   <div class="hh-list">${REEF.map(x=>`<div class="hh-row${s.reef.includes(x[0])?'':' dim'}"><span class="hh-emo">${s.reef.includes(x[0])?x[1]:'❔'}</span><div><b>${s.reef.includes(x[0])?esc(x[2][0].toUpperCase()+x[2].slice(1)):'Not seen yet'}</b><small>${s.reef.includes(x[0])?esc(x[3]):x[0]==='dolphin'?'Kai says the dolphins come by in the mornings':x[0]==='shark'?'Somewhere under a ledge, except in winter':'Somewhere on the reef'}</small></div></div>`).join('')}</div></div>`)}
 function suits(){api.notify('🩱 A rack of wetsuits in every size, from Kai’s own to one so tiny it must be for a toddler. Or an octopus.')}
 function boards(){api.notify(here('kai',DIVE)?'🏄 “That long one’s mine,” says Kai. “The short one’s Remy’s. The one with the bite out of it is a long story.”':'🏄 Surfboards on the wall, one with a bite out of the corner. There is a long story there.')}
 // ---------------------------------------------------------------- the Conch & Cone
 const shaveHave=(a,b)=>C().shaves.includes(a+'-'+b);
 function coneCounter(){const s=C(),sc=scoop(),ate=s.scoopDay===day(),made=s.shaveDay===day(),lulu=luluServes(),cart=there('lulu','cart');if(!cart&&!roomOpen(CONE))return api.notify(shutMsg(CONE));
  api.showModal('sp-co-cone',`<div class="hh-panel"><header><span class="hh-ico">🍧</span><div><h2>${cart?'Granddad’s ice cart':'The Conch & Cone'}</h2><p>${cart?'Lulu at the pink cart on the beach, ringing the little bell · all through the festival':lulu?'Lulu behind the counter, humming · open 10am to 9pm':'Lulu is out for a minute · open 10am to 9pm'} · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list"><div class="hh-row${ate?' dim':''}"><span class="hh-emo">${sc[1]}</span><div><b>Scoop of the day: ${esc(sc[2])}</b><small>${esc(sc[3])}, in a waffle cone</small></div>${ate?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-co-scoop" ${lulu&&coinsNow()>=SCOOP_FEE?'':'disabled'}>🪙 ${SCOOP_FEE}</button>`}</div>
    <div class="hh-row${made?' dim':''}"><span class="hh-emo">🍧</span><div><b>Build a shave ice with Lulu</b><small>${made?'You made one today.':'Pick a syrup and a topping, and she shaves the ice by hand'}</small></div>${made?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-co-ice" ${lulu?'':'disabled'}>🪙 ${SHAVE_FEE}</button>`}</div></div>
   <p class="hh-section">Scoops you’ve tried · ${s.scoops.length}/${SCOOPS.length}</p><div class="hh-chips">${SCOOPS.map(x=>`<span title="${s.scoops.includes(x[0])?esc(x[2]):'Not yet'}">${s.scoops.includes(x[0])?x[1]:'❔'}</span>`).join('')}</div>
   <p class="hh-section">Shave ices · ${s.shaves.length}/16</p><div class="hh-chips">${SYRUPS.flatMap(a=>TOPS.map(b=>`<span title="${a[2]} · ${b[2]}">${shaveHave(a[0],b[0])?a[1]:'❔'}</span>`)).join('')}</div></div>`)}
 function eatScoop(){const s=C(),x=scoop();if(s.scoopDay===day()||!luluServes())return;if(st().coins<SCOOP_FEE)return api.notify(`A scoop is 🪙 ${SCOOP_FEE}.`);
  api.coins(-SCOOP_FEE);s.scoopDay=day();const fresh=!s.scoops.includes(x[0]);if(fresh)s.scoops.push(x[0]);api.changeNeed('hunger',14);api.changeNeed('fun',8);
  const who=PERSON_IDS.filter(id=>here(id,CONE));for(const id of who)heartsUp(id,1);
  done(s,`🍨 ${x[2]}, ${x[3]}. It starts melting down your wrist straight away, which Lulu says is how you know it’s good.${fresh?` (${s.scoops.length}/${SCOOPS.length} of Lulu’s scoops tried)`:''}`)}
 function shave(){const s=C();api.closeModal();if(away('lulu'))return api.notify('🍧 Lulu took Granddad’s cart to Maplewood. The Conch & Cone sells lollies from a freezer now.');
  if(!luluServes())return api.notify(roomOpen(CONE)?'🍧 Lulu is out. She’s back behind the counter soon.':'🍧 “Come and see me at the Conch & Cone,” says Lulu. “Ten in the morning till nine at night.”');
  if(s.shaveDay===day())return api.notify('🍧 “One masterpiece a day,” says Lulu. “Any more and you’ll get brain freeze.”');
  api.showModal('sp-co-ice',`<div class="hh-panel"><header><span class="hh-ico">🍧</span><div><h2>Shave ice with Lulu</h2><p>🪙 ${SHAVE_FEE} · ${s.shaves.length}/16 made</p></div></header>
   <p class="hh-section">${pickSyrup?'And on top?':'Which syrup?'}</p>
   <div class="hh-seg hh-wrap">${pickSyrup?TOPS.map(b=>`<button data-act="sp-co-top" data-id="${b[0]}">${b[1]} ${b[2]}</button>`).join(''):SYRUPS.map(a=>`<button data-act="sp-co-syrup" data-id="${a[0]}" ${coinsNow()<SHAVE_FEE?'disabled':''}><span style="color:${a[3]}">●</span> ${a[2]}</button>`).join('')}</div>
   <div class="hh-chips">${SYRUPS.flatMap(a=>TOPS.map(b=>`<span title="${a[2]} · ${b[2]}">${shaveHave(a[0],b[0])?a[1]:'❔'}</span>`)).join('')}</div></div>`)}
 function syrup(id){if(!SYRUPS.some(x=>x[0]===id))return;pickSyrup=id;shave()}
 function topping(id){const s=C(),a=SYRUPS.find(x=>x[0]===pickSyrup),b=TOPS.find(x=>x[0]===id);if(!a||!b||s.shaveDay===day()||!luluServes())return;
  if(st().coins<SHAVE_FEE)return api.notify(`A shave ice is 🪙 ${SHAVE_FEE}.`);api.coins(-SHAVE_FEE);s.shaveDay=day();pickSyrup='';heartsUp('lulu',2);api.changeNeed('hunger',12);api.changeNeed('fun',12);
  const key=a[0]+'-'+b[0],fresh=!s.shaves.includes(key);if(fresh)s.shaves.push(key);
  let msg=`🍧 Lulu shaves a snowy mountain of ice into a paper cone, and you pour on the ${a[2].toLowerCase()} syrup yourself, then ${b[3]}. ${fresh?`A new one! (${s.shaves.length}/16)`:'An old favourite.'}`;
  if(fresh&&s.shaves.length===16){api.coins(80);msg+=' That’s every shave ice on the board! Lulu writes your name on the wall in pink chalk and gives you 🪙 80.'}
  done(s,msg)}
 function jukebox(){api.notify(['🎵 The jukebox plays a crackly old song about a girl on a surfboard. Lulu sings along, mostly in tune.','🎵 You put on a slow ukulele tune. Somebody’s dog starts wagging in time.','🎵 The jukebox only has eleven records, and Lulu knows all the words to all of them.'][day()%3])}
 function cart(){api.notify(away('lulu')?'🛒 The space where Granddad’s pink ice cart used to stand is still swept clean.':'🛒 Granddad’s old ice cart, painted bright pink. One wheel squeaks. Lulu says it’s singing.')}
 function shellWall(){api.notify(grew('mural')?'🐢 Through the window you can see the edge of Pearl’s mural: the Skylark’s wing, and a turtle’s flipper.':'🐚 A window full of shells on strings. They tinkle when the door opens.')}
 function stool(){api.notify(['🪑 You spin round once on a stool. It’s impossible not to.','🪑 You sit at the little table and watch people walk by with dripping cones.','🪑 There’s sand under every table. Lulu says it’s part of the décor.'][day()%3])}
 // ---------------------------------------------------------------- the lighthouse
 function climb(){const s=C();api.closeModal();const tour=there('maud','lookout');if(!tour&&!roomOpen(LAMP))return api.notify(shutMsg(LAMP));
  if(!tour&&spot('maud')?.sc===CITY&&!away('maud'))return api.notify('🔦 “I’ll take you up after lunch,” says Maud. “The stairs are tricky, and I like to count them with people.”');
  if(s.lampDay===day())return api.notify('🔦 Your legs remember the hundred and twelve steps from earlier. Once a day is plenty.');
  s.lampDay=day();api.changeNeed('fun',14);api.changeNeed('energy',-6);if(!away('maud'))heartsUp('maud',2);
  upTop=true;topFrom=tour?'beach':'stairs';looked=false;api.save();api.updateUI();api.go(TOP);
  api.notify(`🔦 A hundred and twelve steps, round and round${tour?', with Maud counting every one out loud':''}, and then a little iron door. You’re in the lamp room at the very top. ${away('maud')?'The new keeper':'Maud'} says the brass telescope is the best seat on the island.`)}
 function lookOut(){const s=C();if(looked)return api.notify('🔭 You’ve had your look for today. Maud says the sea is like a book: you read a page at a time.');looked=true;
  const m=minute(),w=weather(),k=season(),dk=m>=1170||m<330,dsk=m>=1050&&m<1170;
  const can={dolphins:m<660,ferry:m>=480&&m<1080&&w!=='fog',regatta:m>=720&&m<1020&&k<2&&w!=='rain',whales:k===3,flash:dsk&&w==='clear',glow:dk&&(k===1||k===2),star:dk&&w!=='rain',storm:w==='rain'||(k===1&&m>=840&&m<1080)};
  const left=SIGHTS.filter(x=>can[x[0]]&&!s.sights.includes(x[0]));
  if(left.length){const x=left[0];s.sights.push(x[0]);let msg=`🔭 You put your eye to the brass telescope, and there is ${x[2]}. (${s.sights.length}/${SIGHTS.length} sightings)`;
   if(s.sights.length===SIGHTS.length){api.coins(60);msg+=' That’s everything the lighthouse can show you. Maud writes your name in the log as an honorary keeper, and gives you 🪙 60.'}return done(s,msg)}
  done(s,`🔭 ${foggy()?'The fog is so thick you can’t see the beach. Somewhere below, a gull complains.':VIEWS[k]} ${s.sights.length<SIGHTS.length?'Maud says different hours show different things.':''}`)}
 function lens(){api.notify(dark()||foggy()?'💡 The great glass lens turns slowly round the lamp, throwing its beam out over the sea. Up close it hums, very quietly, like a cat.':['💡 The lens is taller than you: rings and rings of glass, like a beehive made of ice. Maud polishes it every morning with a soft cloth.','💡 In the daytime the lens is still. Sunlight goes through it and makes tiny rainbows all over the walls.'][day()%2])}
 function galleryDoor(){api.notify('🌬️ You step out onto the gallery for a second. The wind takes your breath away and very nearly your hat. Barnaby the gull doesn’t even blink.')}
 function descend(){upTop=false;if(topFrom==='beach'||!roomOpen(LAMP)){backAt=ROOM[LAMP].door;fromRoom=true;api.go(CITY);backAt=null;fromRoom=false}else{downStairs=true;fromRoom=true;api.go(LAMP);fromRoom=false;downStairs=false}
  api.notify('🔦 A hundred and twelve steps back down. Your knees count every one.')}
 function logbook(){const m=minute(),k=season();
  api.showModal('sp-co-log',`<div class="hh-panel hh-letter"><header><span class="hh-ico">📓</span><div><h2>The lighthouse log</h2><p>${away('maud')?'The last pages are in Maud’s handwriting':'Maud writes in it every hour, in pencil'}</p></div></header>
   <p class="hh-body">${['“6am. Wind light, sea calm. Oscar out at the pier, as ever. Barnaby on the rail, as ever.”','“10am. The ferry, inbound, on time. A small boy waving from the top deck. I waved back.”','“2pm. Pearl’s castle has four towers today. The tide will have it by six. She knows.”','“7pm. A fine evening. Lit the lamp. Remy is pretending not to be cold.”'][(day()+hour())%4]}</p>
   <p class="hh-body">“${k===3?'The whales are due. Strung the lights.':k===1?'Hot. The beach is full. Lulu has run out of mango twice.':k===2?'Fog most mornings. Rang the bell four hundred times. Barnaby rang it once.':'The terns are back. So is the visitor from Maplewood.'}”</p>
   <p class="hh-note">${m>=1080?'🔦 The lamp is lit. It turns once every ten seconds, all night.':'🔦 Maud lights the lamp at dusk.'}</p></div>`)}
 function kettle(){const s=C(),maud=here('maud',LAMP);if(!maud)return api.notify('🫖 A whistling kettle on a little stove, and a tin labelled STRONGEST TEA. Don’t touch.');
  if(s.teaDay===day())return api.notify('🫖 “Another cup and you’ll be climbing the walls instead of the stairs,” says Maud.');
  s.teaDay=day();heartsUp('maud',2);api.changeNeed('energy',10);api.changeNeed('social',8);
  done(s,['🫖 Maud makes tea in a brown pot, strong enough to stand a spoon in, with a spoonful of honey. You drink it looking out at the sea.','🫖 Tea, and a ginger biscuit each. Barnaby the gull gets the crumbs on the windowsill.','🫖 Maud pours two cups and tells you the name of every boat that goes past while you drink.'][day()%3])}
 function ships(){api.notify('⛵ A shelf of little model ships, each with a name and a date painted on: every boat Maud’s light has brought home through a storm. The newest is Oscar’s father’s.')}
 function lampWindow(){api.notify(foggy()?'🌫️ Nothing but white fog. The fog bell rings below you, slow and steady.':night()?'🌙 The lamp’s beam sweeps out over the dark sea, round and round. Far out, a little boat flashes its light back.':'🪟 The sea is right there, filling the whole window. Barnaby the gull is on the sill, looking in at you as if you owe him money.')}
 function scope(){api.notify(['🔭 Through the brass telescope you can see Oscar’s float bobbing at the end of the pier.','🔭 You find the Skylark by the pier. Skye is asleep on the wing with her hat over her face.','🔭 You can just make out the Conch & Cone’s queue, and someone dropping a cone. Poor thing.','🔭 Maud says on a clear day you can see the mainland. Today you can see a cloud shaped like a teapot.'][(day()+hour())%4])}
 // ---------------------------------------------------------------- the Driftwood Inn
 function desk(){const s=C(),m=minute(),june=there('june','desk'),bf=m>=360&&m<660,ate=s.breakfastDay===day(),dish=BREAKFASTS[day()%BREAKFASTS.length];
  api.showModal('sp-co-desk',`<div class="hh-panel"><header><span class="hh-ico">🌺</span><div><h2>The Driftwood Inn</h2><p>${june?'June at the front desk, with a pencil behind her ear':'A little brass bell on the desk, and a note: “Back soon. Help yourself to the biscuits.”'} · You have 🪙 ${coinsNow()}</p></div></header>
   <div class="hh-list"><div class="hh-row${ate||!bf?' dim':''}"><span class="hh-emo">🍳</span><div><b>Breakfast at the inn</b><small>${ate?'You had breakfast here today.':bf?'Today: '+esc(dish):'Breakfast is 6am to 11am'}</small></div>${ate?'<span class="hh-tag">✓ Today</span>':`<button data-act="sp-co-breakfast" ${bf&&june&&coinsNow()>=BREAKFAST_FEE?'':'disabled'}>🪙 ${BREAKFAST_FEE}</button>`}</div>
    <div class="hh-row${s.signed?' dim':''}"><span class="hh-emo">📖</span><div><b>The guestbook</b><small>${s.signed?'Your page: “From Maplewood, by biplane.”':'Hundreds of guests have written in it. Will you?'}</small></div>${s.signed?'<span class="hh-tag">✓ Signed</span>':'<button data-act="sp-co-sign">✍️ Sign</button>'}</div></div>
   <button class="hh-link" data-act="sp-co-board">📌 The inn notice board</button></div>`)}
 function breakfast(){const s=C(),m=minute(),dish=BREAKFASTS[day()%BREAKFASTS.length];if(s.breakfastDay===day()||m<360||m>=660||!there('june','desk'))return;if(st().coins<BREAKFAST_FEE)return api.notify(`Breakfast is 🪙 ${BREAKFAST_FEE}.`);
  api.coins(-BREAKFAST_FEE);s.breakfastDay=day();api.changeNeed('hunger',35);api.changeNeed('energy',8);heartsUp('june',1);
  done(s,`🍳 June brings you ${dish}, on a plate with a little hibiscus flower on the side. You eat on the porch and watch the sea wake up.`)}
 function signBook(){const s=C();if(s.signed)return;s.signed=true;heartsUp('june',2);
  done(s,'✍️ You write: “From Maplewood, by biplane. The best shave ice in the world, and the kindest people.” June reads it upside down and pretends not to be pleased.')}
 function board(){const s=C(),x=nextFest(),g=grownTo(),nxt=GROW[g];
  api.showModal('sp-co-board',`<div class="hh-panel"><header><span class="hh-ico">📌</span><div><h2>The inn notice board</h2><p>Ferry times, tide times, and a lost flip-flop</p></div></header>
   <p class="hh-body">${esc(todayLine())}</p>
   <p class="hh-section">Tides · low at 8am and 8pm</p><div class="hh-list"><div class="hh-row"><span class="hh-emo">🌊</span><div><b>${lowTide()?'Low tide now':'The tide is in'}</b><small>Shells wash up at low tide, from about 5am to 11am and 5pm to 11pm</small></div></div></div>
   <p class="hh-section">Festivals · days 2 and 3 of every season</p><div class="hh-list">${FESTS.map(f=>`<div class="hh-row"><span class="hh-emo">${f.icon}</span><div><b>${esc(f.name[0].toUpperCase()+f.name.slice(1))} · ${f.when}</b><small>${x.f.id===f.id?(x.n===0?'On now!':x.n===1?'Tomorrow':`In ${x.n} days`):esc(f.about.split(',')[0])}${s.keeps.includes(f.id)?' · ✓ keepsake':''}</small></div></div>`).join('')}</div>
   <p class="hh-section">Who’s where</p><div class="hh-list">${SCHED.filter(r=>!away(r[1])).map(r=>`<div class="hh-row"><span class="hh-emo">${r[0]}</span><div><b>${r[2]}</b><small>${r[3]}</small></div></div>`).join('')}</div>
   <p class="hh-section">Coralita lately · ${s.visits} visit${s.visits===1?'':'s'}</p><div class="hh-list">${GROW.slice(0,g).map(r=>`<div class="hh-row"><span class="hh-emo">✨</span><div><small>${esc(r[2])}</small></div></div>`).join('')}
    ${nxt?`<div class="hh-row dim"><span class="hh-emo">🔨</span><div><small>Something is being planned for your ${nxt[0]}th visit.</small></div></div>`:''}</div></div>`)}
 function jigsaw(){const s=C();if(s.jig>=JIG_DAYS)return api.notify('🧩 The finished island jigsaw hangs in a frame over the fireplace. One piece is upside down. Nobody will say who did it.');
  if(s.jigDay===day())return api.notify(`🧩 You’ve found your pieces for today. The jigsaw is ${Math.round(s.jig/JIG_DAYS*100)}% done. Pearl has hidden the box lid so nobody cheats.`);
  s.jigDay=day();s.jig++;api.changeNeed('fun',8);const pearl=here('pearl',INN);if(pearl)heartsUp('pearl',2);
  if(s.jig>=JIG_DAYS){api.coins(40);return done(s,'🧩 The last piece! A thousand pieces of Coralita: the lighthouse, the boardwalk and the beach. June frames it, and Pearl insists you take it home. It can go in your cottage now, and there’s 🪙 40 from the inn’s jigsaw jar.')}
  done(s,`🧩 ${pearl?'You and Pearl':'You'} sit at the big table and fit in ${['the lighthouse’s red stripes','a whole corner of sky','half the boardwalk','the tricky bit of sea that all looks the same','three palm trees and a gull'][(s.jig-1)%5]}. The jigsaw is ${Math.round(s.jig/JIG_DAYS*100)}% done.`)}
 function cards(){const s=C(),who=PERSON_IDS.filter(id=>there(id,'cards'));
  if(!who.length)return api.notify('🃏 A pack of cards and a cribbage board on the little table. Oscar and Remy play here in the evenings.');
  if(s.cardsDay===day())return api.notify('🃏 “You’ve taken enough of our matchsticks for one day,” says Oscar.');
  s.cardsDay=day();for(const id of who)heartsUp(id,2);api.changeNeed('social',12);api.changeNeed('fun',8);
  done(s,`🃏 You play a game of cards with ${who.map(id=>PEOPLE[id].first).join(' and ')}, for matchsticks. ${who.includes('oscar')?'Oscar wins, then tells you exactly how, very slowly.':'Remy wins, and does a little dance.'}`)}
 function hammock(){api.changeNeed('energy',6);api.notify('🛋️ You climb into the hanging chair by the window. It rocks gently. You may have closed your eyes for a minute.')}
 function ukeWall(){api.notify(away('june')?'🎶 A pale ukulele-shaped mark on the wall, where June’s used to hang.':there('june','desk')?'🎶 June’s ukulele hangs on the wall with three chords written on a sticky note underneath.':'🎶 June’s ukulele has gone from its hook. She must be at the bonfire.')}
 function innWindow(){api.notify(['🪟 You can see the whole beach from here, and Pearl kneeling by a castle with a butter knife.','🪟 A gull walks past the window on the porch rail, very slowly, like an inspector.','🪟 The sea, the raft, and a tiny Remy up in his lifeguard chair.'][day()%3])}
 // ---------------------------------------------------------------- the beach
 function comb(){const s=C();if(!lowTide())return api.notify('🌊 The tide is in, and the waves are washing right up the sand. Shells come in at low tide, in the morning and the evening.');
  if(s.combDay===day())return api.notify('🐚 You’ve walked the tide line today. The sea will bring more tomorrow.');
  s.combDay=day();api.changeNeed('fun',8);if(there('pearl','comb'))heartsUp('pearl',2);
  if(day()%5===3&&s.bottles<8){s.bottles++;return done(s,['🍾 A bottle rolls in on a wave with a note inside! It says: “Hello from the ship Marigold. If you find this, wave at the sea.” So you do.','🍾 A note in a bottle: “To whoever finds this: I hope today is a good one. Love, a girl on a ferry.”','🍾 A bottle with a drawing inside: a lighthouse, a turtle, and a very wobbly biplane.','🍾 The note in this bottle just says “PEARL, IT WAS ME WHO ATE YOUR SANDWICH. SORRY. REMY.”'][s.bottles%4])}
  const left=SHELLS.filter(x=>!s.shells.includes(x[0])&&(x[0]!=='nautilus'||s.shells.length>=8));
  if(!left.length){api.coins(3);return done(s,'🐚 Just broken shells and a bit of driftwood today. Pearl would like the broken ones. You find 🪙 3 in the sand, though.')}
  const x=left[(day()*3)%left.length];s.shells.push(x[0]);let msg=`🐚 Walking along the wet sand at low tide, you find ${x[1].toLowerCase()}! (${s.shells.length}/${SHELLS.length}) It can go in your cottage.`;
  if(s.shells.length===SHELLS.length){api.coins(60);msg+=' That’s every shell on the island! Pearl makes you a little driftwood shelf to keep them on, and gives you 🪙 60.'}
  done(s,msg)}
 function pools(){api.notify(lowTide()?['🦀 In the tide pools: three crabs, a purple sea urchin, and a little fish who thinks he’s very well hidden.','⭐ An orange starfish is stuck to the rock in a pool as clear as glass. A tiny shrimp waves at you.','🐚 A hermit crab is trying on a new shell. It’s too big. He keeps it anyway.'][day()%3]:'🌊 The tide is in and the rock pools are under the waves. They’ll be back at low tide.')}
 function castleTalk(){api.closeModal();if(away('pearl'))return api.notify('🏰 Pearl has moved to Maplewood. Somebody has written “WE MISS YOU” in the sand, in very big letters.');
  if(!there('pearl','castle'))return api.notify('🏰 “Come and find me on the beach,” says Pearl. “Nine till four, unless it rains. Bring your bucket.”');castle()}
 function castle(){const s=C();if(!there('pearl','castle'))return api.notify(s.castleDay===day()?'🏰 Your castle is still standing, just about. The tide is creeping closer.':'🏰 A little pile of buckets and spades, and the ghost of yesterday’s castle. Pearl builds here from 9am to 4pm.');
  if(s.castleDay===day())return api.notify(`🏰 Your ${CASTLES.find(c=>c[0]===s.castleToday)?.[2]||'castle'} is finished, and Barnaby the gull is inspecting it very seriously. Pearl says one a day, so the sea doesn’t get jealous.`);
  api.showModal('sp-co-castle',`<div class="hh-panel"><header><span class="hh-ico">🏰</span><div><h2>Sandcastles with Pearl</h2><p>${s.castles.length}/${CASTLES.length} built · wet sand, a bucket, and a butter knife</p></div></header>
   <p class="hh-body">“What shall we build today?” Pearl asks, already digging.</p>
   <div class="hh-list">${CASTLES.map(c=>`<div class="hh-row${s.castles.includes(c[0])?' dim':''}"><span class="hh-emo">${c[1]}</span><div><b>${esc(c[2])}</b><small>${s.castles.includes(c[0])?'✓ Built':esc(c[3][0].toUpperCase()+c[3].slice(1))}</small></div><button data-act="sp-co-build" data-id="${c[0]}">Build</button></div>`).join('')}</div></div>`)}
 function build(id){const s=C(),c=CASTLES.find(x=>x[0]===id);if(!c||s.castleDay===day()||!there('pearl','castle'))return;s.castleDay=day();s.castleToday=id;heartsUp('pearl',3);api.changeNeed('fun',14);
  const fresh=!s.castles.includes(id);if(fresh)s.castles.push(id);let msg=`🏰 You and Pearl build ${c[2].replace(/^The /,'the ').replace(/^Your/,'your')}, ${c[3]}.${fresh?` (${s.castles.length}/${CASTLES.length} castles)`:''}`;
  if(fresh&&s.castles.length===CASTLES.length){api.coins(50);msg+=' That’s every castle in Pearl’s sketchbook! She gives you her lucky butter knife and 🪙 50.'}
  done(s,msg)}
 function fishTalk(){api.closeModal();if(away('oscar'))return api.notify('🎣 Oscar has gone to Maplewood to meet the pike. There’s a dip in the pier planks where he used to stand.');
  if(!there('oscar','fish'))return api.notify(spot('oscar')?'🎣 “Pier, dawn, or after three,” says Oscar. “Bring patience. I’ll bring the bait.”':'🎣 Oscar is home in bed. He fishes from 5am.');fish()}
 function fish(){const s=C();if(!there('oscar','fish'))return api.notify('🎣 The end of the pier. There’s a dip in the planks where three Penhallows have stood.');
  if(s.fishDay===day())return api.notify('🎣 “That’s your fish for the day,” says Oscar. “Leave some for tomorrow.”');
  s.fishDay=day();st().minute+=40;heartsUp('oscar',3);api.changeNeed('fun',10);
  const left=CATCH.filter(x=>!s.catches.includes(x[0])),x=left.length?left[(day()*7)%left.length]:CATCH[day()%CATCH.length],fresh=!s.catches.includes(x[0]);if(fresh)s.catches.push(x[0]);landed=x[0];
  if(x[3])api.addIngredient?.('fish',1);
  moment(s,'fish',`🎣 You and Oscar sit with your legs over the end of the pier and wait. And wait. Then the float dips, and you reel in ${x[2]}!${x[3]?' Oscar wraps it in newspaper for your pantry.':''}${fresh?` (${s.catches.length}/${CATCH.length} in Oscar’s catch book)`:''}`)}
 let landed='';
 // a short moving picture of the moment, shown with the result
 function moment(s,kind,msg){api.save();api.updateUI();
  api.showModal('sp-co-moment',`<div class="hh-panel"><canvas id="sp-co-vig" width="480" height="240" style="width:100%;height:auto;image-rendering:pixelated;border-radius:12px;display:block;margin:0 0 10px;background:#8ed0e8"></canvas><p class="hh-body">${msg}</p><div class="hh-actions"><button class="hh-primary" data-act="sp-co-ok">${kind==='fish'?'🎣 What a catch':'🏊 Lovely'}</button></div></div>`);
  if(typeof document==='undefined'||typeof requestAnimationFrame!=='function')return;const cv=document.getElementById('sp-co-vig'),HP=HP0();if(!cv||!HP?.ready)return;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;const t0=performance.now();
  const frame=now=>{if(!cv.isConnected)return;const t=(now-t0)/1000;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,480,240);g.setTransform(.5,0,0,.5,0,0);(kind==='fish'?vigFish:vigSwim)(g,HP.P,HP,t);requestAnimationFrame(frame)};requestAnimationFrame(frame)}
 function vigSky(g,P,t,horizon){const R=RR,b=skyBands(),wa=sea();for(let i=0;i<5;i++)R(g,b[i],0,i*(horizon/5),960,horizon/5+1);
  if(!dark()&&!raining())for(const [cx,cy,sp] of [[120,40,1],[620,80,1.4]]){const x=Math.round((cx+t*14*sp)%1100)-80;for(const [dx,dy,w] of [[0,12,96],[18,0,54],[48,6,42]])R(g,'#ffffff',x+dx,cy+dy,w,18)}
  R(g,wa[0],0,horizon,960,480-horizon);R(g,wa[2],0,horizon,960,9);for(let i=0;i<40;i++){const x=((i*157+Math.floor(t*8)*(i%3?3:-3))%1060)-60,y=horizon+20+((i*41)%(470-horizon));R(g,i%3?wa[1]:wa[3],x,y,i%4?18:30,3)}}
 function vigSwim(g,P,HP,t){const R=RR,wa=sea(),hz=150;vigSky(g,P,t,hz);
  const bob=Math.round(Math.sin(t*1.6)*2)*3,ra=A(g,420,250+bob);ra(P.out,0,0,70,10);ra(BW[2],1,1,68,7);for(let k=0;k<7;k++)ra(BW[0],1+k*10,1,1,7);ra(BW[4],1,1,68,1);ra(P.out,60,-16,2,17);ra(P.out,66,-16,2,17);for(let k=0;k<4;k++)ra(P.out,60,-14+k*4,8,1);// the raft and its little ladder
  g.save();g.beginPath();g.rect(0,0,960,256+bob);g.clip();sitting(g,HP,look('remy'),520,258+bob,t,false);g.restore();
  R(g,wa[1],410,280+bob,230,12);for(let x=410;x<640;x+=12)R(g,'#f4fbf6',x,278+bob+Math.round(Math.sin(x/20+t*3))*3,6,3);// water lapping at the raft
  const sx=300+Math.round(Math.sin(t*.7)*24),sy=318,b2=A(g,sx,sy),st=Math.floor(t*4)%2;// you, swimming over
  for(let r=0;r<3;r++){const w=12+r*8+Math.round((t*6)%8);b2('#f4fbf6',-w,6+r*2,2*w,1)}
  b2(P.out,-5,-6,10,10);b2('#f0c8a4',-4,-5,8,8);b2('#6a4a3a',-4,-6,8,3);b2(P.out,-2,-2,1,1);b2(P.out,2,-2,1,1);// a head above the water
  b2(P.out,st?-16:8,st?-4:2,8,3);b2('#f0c8a4',st?-15:9,st?-3:3,6,1);for(let k=0;k<4;k++)b2('#f4fbf6',(st?-20:14)+k*3,(st?-8:-2)-(k%2)*2,2,2);// splashing
  if(season()===3){for(let i=0;i<20;i++)R(g,'#ffffff',((i*97+t*30)%960),((i*61+t*60)%240),3,3)}
  const gl=A(g,Math.round((t*50)%1100)-60,60);gl(P.out,0,2,4,1);gl(P.out,4,0,3,2);gl(P.out,7,2,4,1)}// a gull overhead
 function vigFish(g,P,HP,t){const R=RR,hz=170;vigSky(g,P,t,hz);
  R(g,P.out,0,330,560,150);for(let y=333;y<480;y+=15){R(g,BW[1],0,y,557,15);R(g,y%30?BW[2]:BW[3],0,y+2,557,11)}for(const px of [120,420]){R(g,P.out,px-3,470,12,20)}// the end of the pier
  sitting(g,HP,look('oscar'),380,342,t,false);const o=A(g,380,342);o(P.out,8,-3,10,6);o('#6e8a9a',9,-2,8,4);// Oscar on the edge, and his tackle box
  const ph=t%6,hooked=ph>3.4,fy=hooked?0:Math.round(Math.sin(t*2.4)*1.2);// the float bobs, dips, and then up comes the fish
  const tipX=680,tipY=240;g.strokeStyle=P.out;g.lineWidth=3;g.beginPath();g.moveTo(140,480);g.quadraticCurveTo(420,250,tipX,tipY);g.stroke();// your rod, over the end of the pier
  g.strokeStyle='#3b3b44';g.lineWidth=2;g.beginPath();g.moveTo(330,282);g.quadraticCurveTo(470,220,600,232);g.stroke();// Oscar's rod
  const fx=760,fl=hooked?300-Math.min(90,(ph-3.4)*120):372+fy*3;g.beginPath();g.moveTo(tipX,tipY);g.lineTo(fx,fl);g.stroke();
  if(!hooked){const f=A(g,fx-6,fl);f(P.out,0,0,5,5);f('#e8574a',1,1,3,2);f('#f4f1ea',1,3,3,1);for(let k=0;k<3;k++)f('#f4fbf6',-4-k*3+((Math.floor(t*4)+k)%3),5,2,1)}
  else{const col={mackerel:['#4a8fd0','#a8c8e8'],snapper:['#e8574a','#f4a7a0'],flounder:['#c8a46e','#e8cf9c'],boot:['#5a3a26','#8a5a3a'],crab:['#e8574a','#f0a03a'],bottle:['#5aa86a','#c8ecd8']}[landed]||['#9ab8c8','#d8e8f0'];
   const f=A(g,fx-12,fl),w=Math.round(Math.sin(t*14))*1;f(P.out,0,0+w,16,8);f(col[0],1,1+w,14,6);f(col[1],2,4+w,10,2);f(P.out,16,1-w,5,7);f(col[0],17,2-w,3,5);f(P.out,3,2+w,2,2);
   for(let k=0;k<8;k++)R(g,'#f4fbf6',fx-40+k*12,fl+60+((k*7)%3)*6+Math.round((ph-3.4)*30),6,6)}}// splash
 function bench(){api.changeNeed('energy',3);api.notify('🥽 You sit on the bench and try on masks until you find one that doesn’t squash your nose. The fins are all made for giants.')}
 function rinse(){api.changeNeed('hygiene',6);api.notify(here('kai',DIVE)?'🚿 You pull the chain on the outdoor shower. It’s freezing! Kai laughs from the counter. “Wakes you up better than coffee.”':'🚿 A tub of fresh water for rinsing masks, and a shower with a pull chain. You pull it. It’s freezing.')}
 function seat(){api.changeNeed('energy',3);api.notify(['🪑 You sit on the striped bench and watch the boardwalk go by through the window.','🪑 You sit on the striped bench. A little boy at the next table is wearing most of his ice cream.'][day()%2])}
 function gumball(){if(st().coins<1)return api.notify('🍬 The gumball machine takes one coin.');api.coins(-1);api.changeNeed('fun',3);const c=['pink','blue','yellow','green','white'][(day()+minute())%5];api.updateUI();
  api.notify(`🍬 You turn the handle and a ${c} gumball rolls out. ${here('lulu',CONE)?`“The ${c} ones are the best,” says Lulu, who says that whatever colour comes out.`:'It tastes faintly of ice cream.'}`)}
 function armchair(){api.changeNeed('energy',6);api.notify(here('maud',LAMP)?'🛋️ You sit in Maud’s old armchair by the window. “That chair has heard every story I know,” she says, and starts telling you another.':'🛋️ You sit in the old armchair by the window. It smells of tea and sea air.')}
 function bell(){api.notify(foggy()?'🔔 You ring the fog bell, slow and steady. Maud nods. “That’s the way. Once a minute, until it lifts.”':'🔔 You give the fog bell a little tap. BONNNG, all the way up the tower. Maud says it’s for fog, not for fun, but she’s smiling.')}
 function sofa(){api.changeNeed('energy',6);api.notify('🛋️ You sink into the big squashy sofa. The inn cat moves over by exactly one inch.')}
 function books(){api.notify(`📚 The book swap: take one, leave one. Today you find ${['a book of sea shanties','a mystery set on a cruise ship','a guide to knots, with every page folded','a book of birds, with Barnaby’s picture circled','a recipe book with sand between the pages'][day()%5]}, with a postcard inside as a bookmark.`)}
 function swimTalk(){api.closeModal();if(away('remy'))return api.notify('🏊 Remy is teaching swimming in Maplewood now. The new lifeguard waves you in.');swim()}
 function swim(){const s=C();if(raining())return api.notify('🚩 The red flag is up. Remy won’t let anybody swim in the rain. It clears by four.');const m=minute();
  if(!there('remy','guard'))return api.notify(m>=1140||m<420?'🌙 No swimming after dark. Remy’s rule, and Maud agrees.':'🛟 “Swim when I’m in my chair,” Remy calls. “Eight till seven.”');
  if(s.swimDay===day())return api.notify('🏊 Your towel is still damp from your swim. Remy says that’s enough sea for one day.');
  s.swimDay=day();heartsUp('remy',3);api.changeNeed('fun',16);api.changeNeed('energy',-10);api.changeNeed('hygiene',10);
  moment(s,'swim',season()===3?'🥶 The winter polar plunge! You run in screaming, swim to the raft, and run out screaming. Remy wraps you in a towel and says you’re a legend.':['🏊 You swim out to the raft with Remy, climb up the little ladder and lie in the sun until you’re warm and salty.','🏊 Remy races you to the raft. He lets you win, and then pretends he didn’t.','🏊 You float on your back beside the raft and look up at the sky. A gull looks down at you. Fair enough.'][day()%3])}
 function fire(){const s=C();if(!fireNow())return api.notify(minute()>=1140&&minute()<1200?'🔥 June is stacking driftwood for tonight’s bonfire. It’s lit at eight.':'🔥 A ring of stones and a heap of driftwood, ready for tonight. June lights the bonfire at 8pm.');
  if(s.fireDay===day())return api.notify('🔥 You’re already by the fire, toes in the warm sand. June starts another song.');
  s.fireDay=day();const who=PERSON_IDS.filter(id=>there(id,'fire')||there(id,'uke'));for(const id of who)heartsUp(id,2);api.changeNeed('social',14);api.changeNeed('fun',12);api.changeNeed('hunger',6);
  done(s,`🔥 You sit on a driftwood log by the bonfire and toast a marshmallow until it’s golden. ${there('june','uke')?'June plays her three chords, and everyone sings the words they know.':'The fire crackles, and the waves come in the dark.'}${who.length>1?` ${who.filter(id=>id!=='june').map(id=>PEOPLE[id].first).join(', ')} ${who.filter(id=>id!=='june').length>1?'are':'is'} there too.`:''}`)}
 function song(){const s=C();api.closeModal();if(away('june'))return;if(s.ukeDay===day())return api.notify('🎶 “I only know three chords,” says June. “I’ve played them all for you today.”');
  s.ukeDay=day();heartsUp('june',2);api.changeNeed('fun',8);api.save();
  api.notify(there('june','uke')?'🎶 June plays a slow song about a lighthouse keeper’s cat. Everybody round the fire joins in the chorus, which is mostly “meow”.':'🎶 June hums a little tune while she works, three chords on an imaginary ukulele, and then laughs at herself.')}
 function lampTalk(){api.closeModal();if(there('maud','lookout')||here('maud',LAMP))return climb();if(roomOpen(LAMP))return api.notify('🔦 “Up we go, then,” says Maud. “Come to the lighthouse and we’ll climb the stairs together.”');api.notify(shutMsg(LAMP))}
 function hammockOut(){api.changeNeed('energy',8);api.notify(there('oscar','nap')?'🌴 You climb into the other hammock. Oscar is snoring gently in his. The palms rustle. Time goes very slowly.':'🌴 You climb into a striped hammock between the palms, and the breeze rocks you gently.')}
 function umbrella(){api.changeNeed('energy',4);api.notify(['⛱️ You lie on a towel in the shade of a striped umbrella and listen to the waves.','⛱️ You dig your toes into the cool sand under the umbrella. Bliss.','⛱️ A crab walks across your towel, looks at you, and walks off again.'][day()%3])}
 function raft(){swim()}
 function pierEnd(){api.notify(there('oscar','fish')?'🎣 Oscar is fishing. Tap him to sit with him.':'🌊 The end of the pier, salty and sun-warm. A lone gull is waiting for Oscar.')}
 function signpost(){api.notify('🪧 A driftwood signpost: THE BEACH ↓ · THE LIGHTHOUSE → · THE PIER ← · MAINLAND FERRY ↗ (Tuesdays). Somebody has painted a little arrow: MAPLEWOOD ↑, by biplane.')}
 function boat(){api.notify(grew('boat')?'⛵ Oscar’s little fishing boat, freshly painted. On the side, in careful blue letters: MAPLEWOOD.':'⛵ Oscar’s little fishing boat, bobbing by the pier. The name on the side has peeled off long ago.')}
 // festivals
 function booth(){const s=C(),f=fest();if(!f)return;const m=minute(),did=s.festDay===day();
  if(m<540||m>=1380)return api.notify(`${f.icon} The festival starts at 9 in the morning.`);
  api.showModal('sp-co-fest',`<div class="hh-panel hh-wedding"><header><span class="hh-ico">${f.icon}</span><div><h2>${esc(f.name[0].toUpperCase()+f.name.slice(1))}</h2><p>Coralita’s ${f.when.toLowerCase()} festival · ${dayOfSeason()===1?'today and tomorrow':'last day today'}</p></div></header>
   <p class="hh-body">${esc(f.about)}</p>
   <div class="hh-actions">${did?'<span class="hh-tag">✓ You joined in today</span>':`<button class="hh-primary" data-act="sp-co-fest-do">${esc(f.btn)}</button>`}</div>
   <p class="hh-note">${s.keeps.includes(f.id)?`✓ You have ${esc(f.keep.toLowerCase())} at home.`:`🎁 Join in and take home ${esc(f.keep.toLowerCase())} for your cottage.`}</p></div>`)}
 function festDo(){const s=C(),f=fest();if(!f||s.festDay===day())return;s.festDay=day();api.changeNeed('fun',15);api.changeNeed('social',10);
  for(const id of PERSON_IDS)if(spot(id))heartsUp(id,2);const fresh=!s.keeps.includes(f.id);if(fresh)s.keeps.push(f.id);
  done(s,`${f.icon} ${f.did}${fresh?` You take home ${f.keep.toLowerCase()}: tap 🪑 Arrange the cottage at home to put it out.`:''}`)}
 // ---------------------------------------------------------------- the Travel Album, Coralita's pages
 function albumHtml(){const s=C(),chips=(list,have,ti,em)=>list.map(x=>`<span title="${have(x)?esc(ti(x)):'Not yet'}">${have(x)?em(x):'❔'}</span>`).join('');
  if(!T().stamps.includes(ID))return '';
  return `<p class="hh-section">Coralita · ${s.visits} day${s.visits===1?'':'s'} on the island</p>
   <p class="hh-section">Shells · ${s.shells.length}/${SHELLS.length}</p><div class="hh-chips">${chips(SHELLS,x=>s.shells.includes(x[0]),x=>x[1],x=>x[0]==='glass'?'💎':x[0]==='starfish'?'⭐':'🐚')}</div>
   <p class="hh-section">The reef log · ${s.reef.length}/${REEF.length}</p><div class="hh-chips">${chips(REEF,x=>s.reef.includes(x[0]),x=>x[2],x=>x[1])}</div>
   <p class="hh-section">From the lighthouse · ${s.sights.length}/${SIGHTS.length}</p><div class="hh-chips">${chips(SIGHTS,x=>s.sights.includes(x[0]),x=>x[2],x=>x[1])}</div>
   <div class="hh-list"><div class="hh-row"><span class="hh-emo">🍧</span><div><b>Shave ices and scoops</b><small>${s.shaves.length}/16 shave ices · ${s.scoops.length}/${SCOOPS.length} scoops</small></div></div>
    <div class="hh-row"><span class="hh-emo">🏰</span><div><b>Sandcastles with Pearl</b><small>${s.castles.length}/${CASTLES.length}${s.castles.length?': '+CASTLES.filter(c=>s.castles.includes(c[0])).map(c=>esc(c[2])).join(' · '):''}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🎣</span><div><b>Oscar’s catch book</b><small>${s.catches.length}/${CATCH.length}${s.catches.length?': '+CATCH.filter(c=>s.catches.includes(c[0])).map(c=>c[1]).join(' '):''}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🧩</span><div><b>The inn jigsaw</b><small>${s.jig>=JIG_DAYS?'Finished and framed':`${Math.round(s.jig/JIG_DAYS*100)}% done`}${s.bottles?` · 🍾 ${s.bottles} message${s.bottles===1?'':'s'} in bottles`:''}</small></div></div>
    <div class="hh-row"><span class="hh-emo">🎉</span><div><b>Coralita festival keepsakes</b><small>${s.keeps.length}/${FESTS.length}${s.keeps.length?': '+FESTS.filter(f=>s.keeps.includes(f.id)).map(f=>esc(f.keep)).join(' · '):' · one festival each season, days 2 and 3'}</small></div></div></div>`}
 const keepsakes=()=>{const s=C();return [...s.shells.map(k=>'sp-co-shell-'+k),...s.keeps.map(k=>'sp-co-fest-'+k),...(s.jig>=JIG_DAYS?['sp-co-jigsaw']:[])]};
 // ---------------------------------------------------------------- moving about
 function enterRoom(sc){if(!ROOMS.includes(sc))return;if(!roomOpen(sc))return api.notify(shutMsg(sc));api.closeModal();api.go(sc)}
 function leaveRoom(sc){backAt=ROOM[sc]?.door||null;fromRoom=true;api.go(CITY);backAt=null;fromRoom=false}
 const ROOM_HELLO={[DIVE]:'🤿 Reef & Fin: wet footprints on the floor, a tank of little fish, and a wall of surfboards. Smells of sun cream and seaweed.',
  [CONE]:'🍧 The Conch & Cone: pink and mint stripes, a humming freezer, an old jukebox, and the sound of ice being shaved by hand.',
  [LAMP]:'🔦 The lighthouse: whitewashed walls, a spiral stair going up and up, and a kettle that is always nearly boiling.',
  [INN]:'🌺 The Driftwood Inn: cool tiled floors, fans turning slowly, a jigsaw on the big table and a ukulele on the wall.'};
 const CW=1640,CH=1080,RW=960,RH=900;
 const PALMS=[[490,650],[1250,612],[1372,650]],LANTERNS=[[420,572],[820,572],[1230,572]],FIRE={x:500,y:806},CASTLE={x:760,y:792},CHAIR={x:1164,y:636},BOOTH={x:915,y:634},POST={x:340,y:612},
  UMBRELLAS=[[995,830],[664,884]],RAFT={x:1010,y:990},POOLS={x:1500,y:760},TUBS=[[1180,500],[1236,500]];
 const ROOM_PROMPT={[DIVE]:'THE COUNTER · THE FISH TANK · THE REEF CHART · THE SURFBOARDS · THE BENCH · THE SHOWER · ↓ OUT',[CONE]:'THE COUNTER · THE JUKEBOX · GRANDDAD’S CART · THE SHELL WINDOW · THE GUMBALLS · ↓ OUT',
  [LAMP]:'THE STAIRS · THE LOGBOOK · THE KETTLE · THE TELESCOPE · THE ARMCHAIR · THE FOG BELL · ↓ OUT',[INN]:'THE FRONT DESK · THE JIGSAW · THE CARD TABLE · THE SOFA · THE BOOK SWAP · ↓ OUT'};
 const S=sc=>sc===CITY?{name:'Coralita',title:'✦ CORALITA ✦',prompt:'REEF & FIN · THE CONCH & CONE · THE DRIFTWOOD INN · THE LIGHTHOUSE · THE BEACH · THE PIER · THE SKYLARK HOME',W:CW,H:CH,spawn:backAt||{x:210,y:900}}
  :sc===SEA?{name:'The Reef',title:'✦ THE REEF ✦',prompt:'KAI · THE CORAL · THE GIANT CLAM · THE FISH · ↑ BACK TO THE BOAT',W:RW,H:RH,spawn:{x:480,y:380}}
  :sc===TOP?{name:'The Lamp Room',title:'✦ THE LAMP ROOM ✦',prompt:'THE LENS · THE TELESCOPE · THE GALLERY DOOR · ↓ THE STAIRS',W:RW,H:RH,spawn:{x:480,y:800}}
  :{name:ROOM[sc].name,title:`✦ ${ROOM[sc].name.toUpperCase()} ✦`,prompt:ROOM_PROMPT[sc],W:RW,H:RH,spawn:sc===LAMP&&downStairs?{x:480,y:500}:{x:480,y:806}};
 const inbox=(x,y,a,b,c,d)=>x>a&&x<c&&y>b&&y<d;
 const onPier=(x,y)=>x>126&&x<294&&y>560&&y<1052;
 function walkable(sc,x,y){
  if(sc===CITY){if(x<50||x>1600||y<450||y>1052)return false;if(onPier(x,y))return true;if(y>tideY()-8)return false;
   if(x>1420&&y>622)return false;// the rocks under the lighthouse
   if(Math.hypot(x-FIRE.x,(y-FIRE.y)*1.8)<54)return false;for(const [px,py] of PALMS)if(Math.hypot(x-px,(y-py)*2)<20)return false;
   if(inbox(x,y,CHAIR.x-30,CHAIR.y-20,CHAIR.x+30,CHAIR.y+4))return false;if(inbox(x,y,POST.x-12,POST.y-12,POST.x+12,POST.y+4))return false;
   for(const [ux,uy] of UMBRELLAS)if(Math.hypot(x-ux,(y-uy)*2)<14)return false;
   if(fest()&&inbox(x,y,BOOTH.x-62,BOOTH.y-30,BOOTH.x+62,BOOTH.y+4))return false;
   if((there('pearl','castle')||C().castleDay===day())&&Math.hypot(x-CASTLE.x,(y-CASTLE.y)*1.7)<44)return false;return true}
  if(sc===SEA){if(x<90||x>870||y<330||y>860)return false;for(const [cx,cy,rx] of REEF_ROCKS)if(Math.hypot(x-cx,(y-cy)*2)<rx)return false;return true}
  if(sc===TOP){if(x<100||x>860||y<350||y>852)return false;if(Math.hypot(x-480,(y-520)*1.4)<150||inbox(x,y,730,540,830,620)||inbox(x,y,96,350,170,560))return false;return true}
  if(x<96||x>864||y<372||y>852)return false;if((FURN[sc]||[]).some(b=>inbox(x,y,b[0],b[1],b[2],b[3])))return false;
  if(sc===DIVE||sc===CONE){if(inbox(x,y,296,420,664,548))return false;if(sc===DIVE&&(inbox(x,y,96,420,240,560)||inbox(x,y,770,372,866,620)))return false;
   if(sc===CONE&&(inbox(x,y,760,400,866,548)||inbox(x,y,96,420,236,540)))return false;for(const tx of [230,730])if(sc===CONE&&inbox(x,y,tx-52,672,tx+52,712))return false;return true}
  if(sc===LAMP){if(inbox(x,y,372,372,588,450)||inbox(x,y,650,420,866,510)||inbox(x,y,96,372,276,470)||Math.hypot(x-220,(y-660)*1.6)<34)return false;return true}
  if(inbox(x,y,130,420,352,508)||inbox(x,y,430,660,570,716)||inbox(x,y,700,660,820,716)||inbox(x,y,790,400,866,560))return false;return true}
 const bounds=sc=>sc===CITY?{minx:50,maxx:1600,miny:450,maxy:1052}:sc===SEA?{minx:90,maxx:870,miny:330,maxy:860}:sc===TOP?{minx:100,maxx:860,miny:350,maxy:856}:{minx:90,maxx:870,miny:366,maxy:858};
 const FURN={[DIVE]:[[120,690,340,745],[690,690,850,752]],[CONE]:[[180,760,380,806],[700,770,762,812]],[LAMP]:[[670,646,800,722],[100,722,192,802]],[INN]:[[100,752,340,814],[100,640,222,694]]};
 const REEF_ROCKS=[[180,792,70],[372,782,46],[612,760,56],[808,790,62],[830,846,50]];
 const CRITTER={turtle:[700,470],clown:[492,806],puffer:[560,500],octopus:[812,708],cuttle:[420,520],lobster:[196,770],shrimp:[600,744],conch:[520,830],shark:[460,420],dolphin:[560,380]};
 const standAt=(sc,id,p)=>{if(sc===CITY){if(p.act==='fish')return {ax:p.x+60,ay:p.y-30};if(p.act==='guard')return {ax:p.x-50,ay:p.y+26};return {ax:p.x+(p.x<800?52:-52),ay:Math.min(tideY()-12,p.y+16)}}
  if(p.act==='desk'||((sc===DIVE||sc===CONE)&&p.y<470))return {ax:sc===INN?240:sc===LAMP?760:480,ay:sc===INN?540:sc===LAMP?540:584};
  return {ax:p.x+(p.x<480?60:-60),ay:Math.min(840,p.y+46)}};
 const personAt=(sc,x,y)=>{for(const id of PERSON_IDS){const p=spot(id);if(p&&p.sc===sc&&Math.abs(x-p.x)<30&&y>p.y-(p.act==='nap'?60:100)&&y<p.y+10)return {kind:'person',id,...standAt(sc,id,p)}}return null};
 function hit(sc,x,y){
  if(sc===CITY){const who=personAt(sc,x,y);if(who)return who;
   if(inbox(x,y,320,880,640,1050))return {kind:'plane',ax:284,ay:960};
   if(fest()&&inbox(x,y,BOOTH.x-72,BOOTH.y-150,BOOTH.x+72,BOOTH.y+8))return {kind:'booth',ax:BOOTH.x,ay:BOOTH.y+40};
   if(there('kai','stall')&&inbox(x,y,440,600,560,700))return {kind:'kaiStall',ax:500,ay:720};
   if(there('lulu','cart')&&inbox(x,y,712,560,820,680))return {kind:'luluCart',ax:760,ay:700};
   if(there('maud','lookout')&&inbox(x,y,1320,640,1400,746))return {kind:'maudScope',ax:1330,ay:770};
   if(inbox(x,y,60,120,410,445))return {kind:'dive',ax:240,ay:470};
   if(inbox(x,y,470,130,822,445))return {kind:'cone',ax:645,ay:470};
   if(inbox(x,y,860,60,1214,445))return {kind:'inn',ax:1040,ay:470};
   if(inbox(x,y,1370,-260,1530,445))return {kind:'lamp',ax:1450,ay:470};
   if(Math.hypot(x-FIRE.x,(y-FIRE.y)*1.6)<70)return {kind:'fire',ax:FIRE.x,ay:FIRE.y-50};
   if(inbox(x,y,CASTLE.x-60,CASTLE.y-70,CASTLE.x+60,CASTLE.y+10))return {kind:'castle',ax:CASTLE.x+80,ay:CASTLE.y};
   if(inbox(x,y,CHAIR.x-36,CHAIR.y-130,CHAIR.x+36,CHAIR.y+6))return {kind:'chair',ax:CHAIR.x-50,ay:CHAIR.y+30};
   if(grew('hammock')&&inbox(x,y,1260,600,1362,670))return {kind:'hammock',ax:1310,ay:690};
   for(const [ux,uy] of UMBRELLAS)if(inbox(x,y,ux-54,uy-96,ux+54,uy+10))return {kind:'umbrella',ax:ux,ay:Math.min(uy+24,tideY()-12)};
   if(inbox(x,y,POST.x-30,POST.y-110,POST.x+50,POST.y+6))return {kind:'signpost',ax:POST.x+30,ay:POST.y+30};
   if(inbox(x,y,1400,640,1610,920))return {kind:'pools',ax:1396,ay:Math.min(740,tideY()-14)};
   if(inbox(x,y,30,950,126,1060))return {kind:'boat',ax:150,ay:1000};
   if(inbox(x,y,126,1000,294,1060))return {kind:'pierEnd',ax:210,ay:1000};
   if(inbox(x,y,RAFT.x-80,RAFT.y-40,RAFT.x+80,RAFT.y+40)||(x>660&&x<1400&&y>tideY()+20))return {kind:'swim',ax:Math.max(660,Math.min(1380,x)),ay:tideY()-14};
   if(x>300&&x<1400&&Math.abs(y-tideY())<26)return {kind:'comb',ax:Math.max(320,Math.min(1380,x)),ay:tideY()-14};
   return null}
  if(sc===SEA){if(inbox(x,y,400,0,560,350))return {kind:'surface',ax:480,ay:344};const who=personAt(sc,x,y);if(who)return who;const c=CRITTER[reefToday];
   if(c&&inbox(x,y,c[0]-(reefToday==='shark'||reefToday==='dolphin'?140:56),c[1]-60,c[0]+(reefToday==='shark'||reefToday==='dolphin'?140:56),c[1]+30))return {kind:'creature',ax:Math.max(100,Math.min(860,c[0])),ay:Math.max(340,Math.min(850,c[1]+50))};
   if(inbox(x,y,770,800,900,880))return {kind:'clam',ax:760,ay:850};for(const [cx,cy,rx] of REEF_ROCKS)if(Math.hypot(x-cx,(y-cy)*1.4)<rx+20)return {kind:'coral',ax:Math.max(100,Math.min(860,cx+(cx<480?rx+10:-rx-10))),ay:Math.min(850,cy+10)};
   if(inbox(x,y,110,380,360,540))return {kind:'school',ax:240,ay:560};return null}
  if(sc===TOP){if(Math.abs(x-480)<80&&y>820)return {kind:'down',ax:480,ay:840};const who=personAt(sc,x,y);if(who)return who;
   if(inbox(x,y,720,470,850,630))return {kind:'lookout',ax:760,ay:650};if(inbox(x,y,330,150,630,600))return {kind:'lens',ax:480,ay:640};if(inbox(x,y,80,300,180,570))return {kind:'gallery',ax:200,ay:600};return null}
  if(Math.abs(x-480)<80&&y>820)return {kind:'exit',ax:480,ay:840};const who=personAt(sc,x,y);if(who)return who;const fu=(FURN[sc]||[]).findIndex(b=>inbox(x,y,b[0]-10,b[1]-50,b[2]+10,b[3]+6));
  if(fu>=0){const b=FURN[sc][fu];return {kind:{[DIVE]:['bench','rinse'],[CONE]:['seat','gumball'],[LAMP]:['armchair','bell'],[INN]:['sofa','books']}[sc][fu],ax:Math.round((b[0]+b[2])/2),ay:Math.min(850,b[3]+24)}}
  if(sc===DIVE){if(inbox(x,y,290,330,670,550))return {kind:'diveCounter',ax:480,ay:584};if(inbox(x,y,84,90,290,340))return {kind:'tank',ax:190,ay:600};if(inbox(x,y,680,70,890,330))return {kind:'chart',ax:780,ay:660};
   if(inbox(x,y,90,410,246,566))return {kind:'suits',ax:260,ay:600};if(inbox(x,y,766,340,880,624))return {kind:'boards',ax:740,ay:660};return null}
  if(sc===CONE){if(inbox(x,y,290,330,670,550))return {kind:'coneCounter',ax:480,ay:584};if(inbox(x,y,754,380,880,550))return {kind:'jukebox',ax:720,ay:590};if(inbox(x,y,90,410,240,545))return {kind:'cart',ax:270,ay:580};
   if(inbox(x,y,84,60,300,330))return {kind:'shellWall',ax:200,ay:600};if(inbox(x,y,170,620,790,720))return {kind:'stool',ax:x<480?230:730,ay:750};return null}
  if(sc===LAMP){if(inbox(x,y,370,0,590,452))return {kind:'stairs',ax:480,ay:480};if(inbox(x,y,640,400,870,512))return {kind:'logbook',ax:760,ay:540};if(inbox(x,y,90,360,280,474))return {kind:'kettle',ax:190,ay:510};
   if(inbox(x,y,660,80,890,230))return {kind:'ships',ax:760,ay:540};if(inbox(x,y,90,40,300,300))return {kind:'lampWindow',ax:190,ay:510};if(inbox(x,y,170,580,270,690))return {kind:'scope',ax:290,ay:700};return null}
  if(inbox(x,y,130,380,352,510))return {kind:'desk',ax:240,ay:540};if(inbox(x,y,410,600,590,720))return {kind:'jigsaw',ax:500,ay:760};if(inbox(x,y,640,600,880,720))return {kind:'cards',ax:760,ay:760};
  if(inbox(x,y,400,80,570,260))return {kind:'board',ax:480,ay:420};if(inbox(x,y,690,80,880,260))return {kind:'ukeWall',ax:760,ay:400};if(inbox(x,y,780,390,880,566))return {kind:'hammockIn',ax:740,ay:560};
  if(inbox(x,y,570,60,690,280))return {kind:'innWindow',ax:620,ay:420};return null}
 const approach=(sc,s)=>({x:s.ax,y:s.ay});
 function enter(sc){const s=C(),k=T();if(sc!==SEA)diving=false;if(sc!==TOP)upTop=false;
  if(sc===SEA){if(!diving){diving=true;reefToday=reefPick();spotted=false;reefFrom='shop'}return}
  if(sc===TOP){if(!upTop){upTop=true;topFrom='stairs';looked=false}return}
  if(ROOMS.includes(sc)){if(!seen.has(sc)){seen.add(sc);api.notify(ROOM_HELLO[sc])}return}
  if(fromRoom)return;if(s.visitDay!==day()){s.visitDay=day();s.visits++}
  const g=grownTo(),news=g>s.grown?GROW[g-1][2]:'';if(g>s.grown)s.grown=g;
  if(!k.stamps.includes(ID)){k.stamps.push(ID);api.save();
   return api.notify('🏝️ Welcome to Coralita! A third passport stamp for your Travel Album. The boardwalk runs along the beach, the lighthouse is at the far end, and Skye will wait by the Skylark at the pier.')}
  api.save();return api.notify(news?`✨ Something’s new in Coralita: ${news}`:todayLine())}
 function act(sc,s){if(s.kind==='exit')return leaveRoom(sc);if(s.kind==='person')return talk(s.id);
  ({plane:flyHome,dive:()=>enterRoom(DIVE),cone:()=>enterRoom(CONE),inn:()=>enterRoom(INN),lamp:()=>enterRoom(LAMP),booth,fire,castle,chair:swim,swim,hammock:hammockOut,umbrella,signpost,pools,boat,pierEnd,comb,
   surface,coral,clam,school:shadowFish,creature:()=>spotIt(false),lookout:lookOut,lens,gallery:galleryDoor,down:descend,kaiStall:diveCounter,luluCart:coneCounter,maudScope:climb,bench,rinse,seat,gumball,armchair,bell,sofa,books,
   diveCounter,tank,chart,suits,boards,coneCounter,jukebox,cart,shellWall,stool,stairs:climb,logbook,kettle,ships,lampWindow,scope,desk,jigsaw,cards,board,ukeWall,hammockIn:hammock,innWindow})[s.kind]?.()}
 const navSig=sc=>sc===CITY?`${fest()?.id||''}|${grownTo()}|${Math.round(tideY()/6)}|${there('pearl','castle')||C().castleDay===day()?1:0}`:'';
 function handle(action,id){return ({'sp-co-snorkel':snorkel,'sp-co-ice':()=>{pickSyrup='';shave()},'sp-co-syrup':()=>syrup(id),'sp-co-top':()=>topping(id),'sp-co-scoop':eatScoop,
  'sp-co-lamp':lampTalk,'sp-co-fish':fishTalk,'sp-co-castle':castleTalk,'sp-co-build':()=>build(id),'sp-co-swim':swimTalk,'sp-co-uke':song,
  'sp-co-breakfast':breakfast,'sp-co-sign':signBook,'sp-co-board':board,'sp-co-fest-do':festDo,'sp-co-booth':booth,'sp-co-chart':chart,'sp-co-log':logbook,
  'sp-co-ok':()=>api.closeModal(),'sp-co-room':()=>enterRoom({dive:DIVE,cone:CONE,inn:INN,lamp:LAMP}[id])})[action]?.()}
 // ---------------------------------------------------------------- art
 const HP0=()=>root.HearthPixel;
 const look=id=>{const p=PEOPLE[id];return {name:p.first,skin:p.skin,hair:p.hair,outfit:p.outfit,kind:p.kind,style:p.style}};
 const BW=['#7a5236','#a07448','#b88a5a','#cfa070','#e2bc8a'];// sun-bleached boardwalk
 const SAND=['#c8a46e','#dcc08a','#e8cf9c','#f0dcae','#f8ead0'];
 const dark=()=>{const m=minute();return m>=1170||m<330},dusk=()=>{const m=minute();return !dark()&&(m>=1050||m<420)};
 function skyBands(){const m=minute();if(raining())return ['#6a7888','#7a8898','#8a98a6','#9aa8b4','#b0bcc4'];if(foggy())return ['#b8c2c8','#c4ccd0','#d0d6da','#dce0e2','#e6eaea'];
  if(m>=420&&m<1050)return ['#3aa4e4','#58b6ea','#7ec8ee','#a6daf2','#ceeef4'];if(dusk())return ['#3a3f78','#7a4f8a','#d0607a','#f08a6a','#f8c080'];return ['#0c1630','#121e3c','#182646','#1e2e52','#26365c']}
 const sea=()=>dark()?['#10304a','#184060','#24587a','#3a7090']:raining()||foggy()?['#3a7488','#4a8698','#6aa2ae','#9cc4c8']:season()===3?['#2a7a9a','#3a8eaa','#62aec0','#a6d6dc']:['#1f8aa8','#2aa4bc','#4ec4cc','#9ae4dc'];
 function cityGround(g,P,tick){const R=RR,m=minute(),dk=dark(),ds=dusk(),ty=tideY();
  const b=skyBands();for(let i=0;i<5;i++){R(g,b[i],-300,-300+i*120,CW+600,120);if(i<4)for(let x=-300;x<CW+300;x+=12)R(g,b[i+1],x+((x/12|0)%2?6:0),-300+i*120+114,6,6)}
  if(dk){for(let i=0;i<90;i++){const x=((i*263)%(CW+500))-250,y=-260+((i*97)%420);if(Math.sin(tick*1.3+i*2.1)>-.3)R(g,i%7?'#f0ecd8':'#bcd8f0',x,y,3,3)}
   for(let y=-6;y<6;y++){const w=Math.round(Math.sqrt(36-(y+.5)**2));R(g,'#f3ecd2',420-w*3,-150+y*3,w*6,3)}R(g,'#d8d0b4',408,-156,6,6);R(g,'#d8d0b4',426,-144,9,6)}// a full moon over the bay
  else if(!raining()&&!foggy()){const sx=ds?(m>=1050?1260:200):700,sy=ds?150:-170;for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(144-(r-6)**2)*3.4);R(g,ds?'#ffcf7a':'#fff4c8',sx-w,sy+r*6-36,w*2,6)}}
  if(!dk&&!raining())for(const [cx,cy,s] of [[160,-120,1],[980,-200,1.3],[1500,-90,.9]]){const x=Math.round((cx+tick*4*s)%(CW+400))-200;for(const [dx,dy,w] of [[0,12,96],[18,0,54],[48,6,42]])R(g,ds?'#f8d8c0':'#ffffff',x+dx*s,cy+dy,w*s,18)}// soft white clouds drifting
  if(afterRain()&&!dk){g.globalAlpha=.45;['#e8574a','#f0a03a','#f0d24a','#6abf5a','#4a8fd0','#7b5fb0'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=9;g.beginPath();g.arc(820,380,620-i*9,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.globalAlpha=1}
  // the green hills of the island behind the town, with a few palms on the skyline
  const hill=dk?['#1c3830','#24463a']:foggy()?['#8aa298','#9ab0a6']:season()===2?['#5a8a4a','#6e9a56']:['#3f8a52','#58a45e'];
  for(let x=-300;x<CW+300;x+=12){const h=Math.round((150+46*Math.sin(x/190)+24*Math.sin(x/71+1))/6)*6;R(g,hill[0],x,440-h,12,h);R(g,hill[1],x,440-h,12,6)}
  for(const hx of [40,560,1010,1290]){const hy=440-Math.round((150+46*Math.sin(hx/190)+24*Math.sin(hx/71+1))/6)*6;R(g,hill[0],hx,hy-60,6,60);for(const [dx,dy] of [[-24,-66],[-12,-72],[6,-72],[18,-66],[-30,-60],[24,-60]])R(g,hill[0],hx+dx,hy+dy,12,6)}
  // the boardwalk, with its planks running across
  R(g,BW[0],-300,440,CW+600,147);R(g,'rgba(40,24,16,.25)',-300,440,CW+600,9);// the shade under the shop fronts
  for(let y=446,r=0;y<566;y+=15,r++){R(g,r%3===1?BW[2]:r%3?BW[3]:BW[2],-300,y,CW+600,12);R(g,BW[4],-300,y,CW+600,3);for(let x=-300+((r*137)%240);x<CW+300;x+=240){R(g,BW[0],x,y,3,12);R(g,BW[1],x+9,y+5,3,3);R(g,BW[1],x-9,y+5,3,3)}}
  R(g,BW[1],-300,566,CW+600,9);R(g,BW[3],-300,566,CW+600,2);R(g,BW[0],-300,575,CW+600,9);R(g,P.out,-300,584,CW+600,3);for(let x=-280;x<CW+300;x+=90)R(g,BW[0],x,587,9,9);// the front edge, and posts down into the sand
  for(const sx of [690,1040]){R(g,P.out,sx-3,575,78,33);R(g,BW[2],sx,578,72,12);R(g,BW[4],sx,578,72,3);R(g,BW[1],sx+6,590,60,15);R(g,BW[3],sx+6,590,60,3)}// two little steps down to the sand
  // the sand
  R(g,SAND[3],-300,587,CW+600,CH+400);for(let i=0;i<260;i++)R(g,i%3?SAND[2]:SAND[4],((i*211)%(CW+500))-250,600+((i*67)%440),i%4?6:3,3);
  for(let i=0;i<14;i++){const x=640+((i*97)%560),y=640+((i*53)%180);R(g,SAND[1],x,y,6,3);R(g,SAND[1],x+12,y+9,6,3)}// footprints
  if(raining()||afterRain())for(let i=0;i<60;i++)R(g,SAND[1],((i*151)%(CW+300))-150,600+((i*89)%280),3,3);// raindrop pocks in the sand
  R(g,SAND[1],-300,ty-36,CW+600,40);for(let x=-300;x<CW+300;x+=24)R(g,SAND[0],x+((x/24|0)%2?9:0),ty-30+((x/24|0)%3)*6,12,3);// wet sand at the water's edge
  if(lowTide())for(let i=0;i<10;i++){const x=340+((i*131)%1040);R(g,['#f4a7a0','#efe4c8','#c8905a','#f0b890'][i%4],x,ty-24+((i*7)%12),6,3)}// shells left by the tide
  // the sea, and the foam
  const wa=sea();R(g,wa[0],-300,ty,CW+600,CH+400-ty+300);R(g,wa[2],-300,ty,CW+600,30);R(g,wa[1],-300,ty+30,CW+600,24);
  for(let i=0;i<80;i++){const x=((i*157+Math.floor(tick*6)*(i%3?3:-3))%(CW+600))-300,y=ty+40+((i*41)%200);R(g,i%3?wa[1]:wa[3],x,y,i%4?18:30,3)}
  for(let x=-300;x<CW+300;x+=12){const fy=ty+Math.round(4*Math.sin(x/46+tick*1.6)/3)*3;R(g,'#f4fbf6',x,fy-3,12,6);if(((x/12)|0)%5===0)R(g,'#f4fbf6',x,fy+6,6,3)}
  if(dk)for(let i=0;i<9;i++)R(g,'#f3ecd2',360+((i*29)%140),ty+60+i*18,i%2?12:24,3);// moonlight on the water
  if(season()===3&&fest()?.id!=='whales'){}
  // the rocks under the lighthouse, and the tide pools
  const RK=dk?['#2a2830','#3a3842','#4a4854']:['#5a5660','#7a7680','#9a96a0'];
  for(const [x,y,w,h] of [[1400,300,240,170],[1380,420,120,90],[1430,620,210,120],[1416,700,90,90],[1520,690,130,180],[1440,820,120,110],[1560,860,90,140],[1460,930,110,110]]){R(g,P.out,x-3,y-3,w+6,h+6);R(g,RK[1],x,y,w,h);R(g,RK[2],x,y,w,9);R(g,RK[0],x,y+h-12,w,12);R(g,RK[2],x+12,y+18,w/3|0,6);if(y<500){R(g,dk?'#2a4a3a':'#5aa86a',x,y,w,6);for(let k=6;k<w-6;k+=30)R(g,dk?'#2a4a3a':'#4a9a5a',x+k,y+6,12,6);R(g,RK[0],x+w*.55|0,y+30,3,30);R(g,RK[0],x+w*.55|0,y+57,18,3)}}
  for(const [x,y,w] of [[1450,760,60],[1530,800,48],[1474,876,42]]){R(g,P.out,x-3,y-3,w+6,24);R(g,lowTide()?'#3aa6be':'#2a7a9a',x,y,w,18);R(g,'#8ad8e0',x+6,y+3,w/3|0,3);if(lowTide()){R(g,'#e8574a',x+w-15,y+9,6,3);R(g,'#f0a03a',x+9,y+12,3,3)}}// a crab and a starfish in the pools
  for(let x=1380;x<CW+300;x+=12)R(g,'#f4fbf6',x,Math.max(ty,1000)+Math.round(Math.sin(x/30+tick*2)*2)*3,6,3);
  // the pier, the deck the Skylark sits on, and the posts going down into the water
  R(g,P.out,123,557,174,500);R(g,P.out,294,947,362,110);
  for(let y=560;y<1054;y+=15){R(g,BW[1],126,y,168,15);R(g,y%30?BW[2]:BW[3],126,y+2,168,11);for(const x of [138,210,282])R(g,BW[0],x,y+5,3,3)}
  for(let y=950;y<1054;y+=15){R(g,BW[1],297,y,356,15);R(g,BW[2],297,y+2,356,11)}
  for(const px of [123,288])for(let y=ty-18;y<1060;y+=54){R(g,P.out,px-3,y,12,30);R(g,BW[0],px,y+3,6,24)}
  return true}
 // ---------------------------------------------------------------- the buildings along the boardwalk
 function clap(a,x,y,w,h,c0,c1,c2){a(c0,x,y,w,h);for(let r=0;r<h;r+=4){a(c1,x,y+r,w,1);a(c2,x,y+r+1,w,1)}}// clapboard siding
 function winBox(a,P,x,y,w,h,lit,shutter){a(P.out,x,y,w,h);a(lit?'#f6d890':'#8ed0e0',x+1,y+1,w-2,h-2);if(!lit){a('#c4ecf0',x+1,y+1,w-2,2);a('rgba(255,255,255,.45)',x+2,y+3,1,h-5)}a(P.out,x+(w>>1),y+1,1,h-2);a(P.out,x+1,y+(h>>1),w-2,1);
  if(shutter){a(P.out,x-4,y,4,h);a(shutter,x-3,y+1,2,h-2);a(P.out,x+w,y,4,h);a(shutter,x+w+1,y+1,2,h-2)}a(P.out,x-1,y+h,w+2,2);a('#f4f1ea',x,y+h,w,1)}
 function doorBox(a,P,x,y,open,col){a(P.out,x,y,14,24);a(open?'#f6d890':col,x+1,y+1,12,23);if(!open){a('rgba(255,255,255,.18)',x+2,y+2,4,20);a(P.gold,x+10,y+13,2,2)}else{a(col,x+1,y+1,3,23)}}
 function diveFront(g,P,tick){const a=A(g,80,150),n=night(),open=roomOpen(DIVE);
  a(P.out,0,24,106,73);clap(a,1,25,104,72,'#3a9aa0','#2a7a80','#5ab8b8');
  for(let k=0;k<18;k++){a(P.out,-3+k*6,14+(k%2),7,12);a(k%2?'#c8c8cc':'#a8a8b0',-2+k*6,15+(k%2),5,10)}a(P.out,-4,24,114,3);a('#8a8a94',-3,24,112,1);// a corrugated tin roof
  winBox(a,P,10,44,22,18,n&&open,'#f0b048');winBox(a,P,74,44,22,18,n&&open,'#f0b048');doorBox(a,P,47,73,open,'#f0b048');
  a(P.out,40,63,28,10);a('#f0b048',41,64,26,8);a('#e8574a',41,64,26,2);for(let k=0;k<6;k++)a(k%2?'#f4f1ea':'#e8574a',41+k*4+2,66,2,2);// a little awning over the door
  for(const [x,c] of [[6,'#e8574a'],[12,'#f0b048'],[90,'#4a8fd0'],[96,'#f4f1ea']]){a(P.out,x,58,5,39);a(c,x+1,59,3,37);a('rgba(255,255,255,.4)',x+1,59,1,30)}// surfboards leaning on the wall
  a(P.out,36,4,34,20);a('#f4f1ea',37,5,32,18);a('#e8574a',37,5,32,3);a('#3a9aa0',45,10,16,8);a('#f4f1ea',50,12,6,4);// a dive flag
  sign(g,'REEF & FIN',240,232,{edge:P.out,bg:'#1f5a68',fg:'#f6e8cc'})}
 function coneFront(g,P,tick){const a=A(g,470,138),n=night(),open=roomOpen(CONE),mural=grew('mural');
  a(P.out,0,30,117,72);for(let k=0;k<39;k++)a(k%2?'#f4a7b8':'#a8e0c8',1+k*3,31,3,71);// candy stripes
  if(mural){a(P.out,4,34,40,34);a('#8ed0e8',5,35,38,32);a('#3aa4c0',5,56,38,11);a('#5aa86a',12,52,16,8);a('#3f8a52',14,50,12,4);a('#e9b84f',13,52,3,2);a('#f4f1ea',30,40,10,3);a('#e8574a',33,38,3,7);a('#f4f1ea',29,44,12,1)}// Pearl's mural: a sea turtle and the Skylark
  for(let k=0;k<20;k++){a(P.out,-2+k*6,18,6,13);a(k%2?'#f4f1ea':'#e87a9a',-1+k*6,19,4,12);a(P.out,-2+k*6,30,6,2)}a(P.out,-3,16,123,3);// a scalloped awning
  winBox(a,P,mural?50:12,44,26,20,n&&open,null);winBox(a,P,80,44,26,20,n&&open,null);doorBox(a,P,53+12,76,open,'#3aa48a');
  a(P.out,44,0,30,18);a('#f4f1ea',45,1,28,16);a('#e87a9a',47,3,10,10);a('#f6e8cc',48,4,8,8);a('#c89060',49,9,6,4);for(let k=0;k<3;k++)a('#c89060',50+k*2,10,1,3);a('#3aa4c0',60,3,10,10);a('#f4f1ea',61,4,8,4);a('#a8e0c8',61,8,8,4);// a giant cone and a shave ice on the roof
  sign(g,'THE CONCH & CONE',645,214,{edge:P.out,bg:'#c0507a',fg:'#fbf2df'})}
 function innFront(g,P,tick){const a=A(g,866,66),n=night(),open=roomOpen(INN);
  a(P.out,0,30,116,96);clap(a,1,31,114,95,'#f2a888','#e08a6a','#f8c4a8');
  for(let r=0;r<10;r++){a(P.out,-4+r*3,30-r*3,124-r*6,3);a(r%2?'#c8583a':'#d8684a',-3+r*3,31-r*3,122-r*6,2)}// a red tiled roof
  winBox(a,P,52,4,12,12,n,null);for(const wx of [10,40,72,96])winBox(a,P,wx,40,12,16,n,'#3aa48a');
  a(P.out,0,72,116,3);a('#f4f1ea',1,72,114,1);for(let k=0;k<20;k++){a(P.out,k*6,75,2,51);a('#f4f1ea',k*6,76,1,49)}// the veranda posts and rail
  for(let k=0;k<19;k++){a(P.out,1+k*6,98,6,3);a('#f4f1ea',2+k*6,99,4,1)}
  winBox(a,P,14,82,20,16,n||open,'#3aa48a');winBox(a,P,82,82,20,16,n||open,'#3aa48a');doorBox(a,P,51,102,open,'#3aa48a');
  for(const px of [6,108]){a(P.out,px-2,112,8,9);a('#c8783a',px-1,113,6,8);a('#5aa86a',px-3,106,10,7);for(const fx of [-2,2,6])a(['#e8574a','#f4a7c0','#f0d24a'][(fx+6)%3],px+fx,107,2,2)}// hibiscus pots on the steps
  a(P.out,40,58,36,10);a('#2e8a7a',41,59,34,8);
  sign(g,'THE DRIFTWOOD INN',1040,232,{edge:P.out,bg:'#2e8a7a',fg:'#fbf2df'})}
 function lighthouseArt(g,P,tick){const a=A(g,1380,-250),n=night(),open=roomOpen(LAMP),f=fest()?.id,lit=n||foggy()||f==='whales';
  // a tapering white tower with red bands, a gallery, and the lamp room on top
  for(let r=0;r<100;r++){const w=Math.round(34+r*.1),x=23-Math.round(w/2)+1,y=130+r;if(r%3)continue;const band=((r/24)|0)%2===1;a(P.out,x-1,y,w+2,3);a(band?'#d8453f':'#f4f1ea',x,y,w,3);a(band?'#b8352f':'#dcd8d0',x+w-4,y,4,3);a(band?'#f0766a':'#ffffff',x+2,y,2,3)}
  a(P.out,3,124,42,6);a('#3b3b44',4,125,40,4);for(let k=0;k<11;k++)a(P.out,4+k*4,118,1,6);a(P.out,3,117,42,2);// the gallery rail
  a(P.out,11,103,26,16);a('#2a3a4a',12,104,24,14);a(lit?'#fff4c8':'#bcd8ea',14,106,20,10);if(lit){a('#ffffff',19,108,10,6);const sw=Math.floor(tick*3)%4;a('#fffbe8',14+sw*5,106,3,10)}else a('#e4f2f8',15,107,4,8);// the lamp room
  a(P.out,9,100,30,4);a('#d8453f',10,101,28,2);a(P.out,19,95,10,6);a('#d8453f',20,96,8,4);a(P.out,23,91,2,5);
  for(const wy of [150,182])winBox(a,P,20,wy,8,10,n,null);
  a(P.out,15,212,18,18);a('#2f4a6a',16,213,16,17);a(open?'#f6d890':'#3f5a7a',17,214,14,15);a(P.out,23,214,1,15);a(P.out,13,210,22,3);a('#f4f1ea',14,211,20,1);// the door
  a(P.out,4,226,40,4);a('#9a96a0',5,227,38,2);// stone steps
  if(f==='whales')for(let k=0;k<11;k++){const y=136+k*8,w=Math.round(34+(y-130)*.1),x=k%2?23-Math.round(w/2):23+Math.round(w/2)-1;a(['#f6d890','#e8574a','#8fd0e8','#a8e0a0'][k%4],x,y,2,2)}// strings of lights for Whale Week
  a(P.out,39,126,6,5);a('#f4f1ea',40,127,4,3);a('#9a9aa4',40,129,4,1);a('#e8a050',44,128,2,1);a(P.out,41,127,1,1);// Barnaby on the gallery rail
  sign(g,'LIGHTHOUSE',1452,334,{edge:P.out,bg:'#2f4a6a',fg:'#f4f1ea'})}
 // ---------------------------------------------------------------- the beach
 function palmArt(g,P,x,y,tick,k){const a=A(g,Math.round(x/3)*3,y),sway=Math.round(Math.sin(tick*.9+k)*1.4),lean=k%2?1:-1;
  for(let s=0;s<44;s++){const tx=Math.round(lean*(s*s)/220)+(s>30?Math.round(sway*(s-30)/14):0);a(P.out,tx-3,-s-1,7,1);a(s%4<2?'#a07448':'#8a6038',tx-2,-s-1,5,1);if(s%4===0)a('#6e4a30',tx-2,-s-1,5,1)}
  const tx=Math.round(lean*44*44/220)+sway,ty=-45;
  for(const [dx,dy,len,dir] of [[0,0,18,-1],[0,0,18,1],[0,-2,14,-.4],[0,-2,14,.4],[0,1,16,-1.6],[0,1,16,1.6]]){for(let i=0;i<len;i++){const px=tx+dx+Math.round(dir*i*(1-i/len*.2)*(Math.abs(dir)>1?.6:1)),py=ty+dy+Math.round((i*i)/(Math.abs(dir)<.5?-40:30))+(Math.abs(dir)>1?Math.round(i*.4):0);
   a(P.out,px-1,py-1,3,3);a(i%3?'#4f9a4a':'#3f8a3a',px,py,2,2);if(i%2)a('#7cc06a',px,py-1,1,1)}}
  for(const [dx,dy] of [[-2,2],[1,3],[-1,4]]){a(P.out,tx+dx-1,ty+dy-1,4,4);a('#8a5a2a',tx+dx,ty+dy,2,2)}// coconuts
  g.fillStyle='rgba(60,90,70,.18)';g.beginPath();g.ellipse(x+lean*16,y+2,42,9,0,0,Math.PI*2);g.fill()}
 function hammockArt(g,P,tick,front){const [x1,y1]=[1262,552],[x2,y2]=[1360,580];const R=RR,sag=(t)=>Math.round((1-(2*t-1)**2)*30);
  if(!front){g.strokeStyle=P.out;g.lineWidth=3;g.beginPath();g.moveTo(x1,y1);g.lineTo(x1+18,y1+24);g.moveTo(x2,y2);g.lineTo(x2-18,y2+20);g.stroke();return}
  for(let i=0;i<=24;i++){const t=i/24,x=Math.round((x1+18+(x2-x1-36)*t)/3)*3,y=Math.round((y1+24+(y2-y1-4)*t+sag(t)+60)/3)*3-60+30;R(g,P.out,x,y-3,6,15);R(g,i%4<2?'#e8574a':'#f6e08a',x,y,6,9);R(g,i%4<2?'#f4f1ea':'#4a8fd0',x,y+3,6,3)}}
 function chairArt(g,P,tick){const a=A(g,CHAIR.x-27,CHAIR.y-120);
  for(const [lx,dir] of [[3,1],[15,-1]])for(let s=0;s<40;s++){const x=lx+Math.round(dir*s*.1);a(P.out,x-1,s,3,1);a('#f4f1ea',x,s,1,1)}
  for(const ry of [14,26])a(P.out,3,ry,16,2);a(P.out,0,10,22,4);a('#e8574a',1,11,20,2);a(P.out,3,0,16,10);a('#f4f1ea',4,1,14,8);a('#e8574a',4,1,14,3);// a tall white chair, red seat
  a(P.out,10,-16,1,16);a(P.out,11,-16,9,7);a(raining()?'#e8574a':'#e8574a',12,-15,7,2);a(raining()?'#e8574a':'#f0d24a',12,-13,7,3);// a flag: yellow and red for swimming, all red in the rain
  a(P.out,20,30,8,8);a('#f4f1ea',21,31,6,6);a('#e8574a',21,31,2,2);a('#e8574a',25,35,2,2);a(P.out,23,33,2,2);// a lifebuoy on the leg
  g.fillStyle='rgba(60,90,70,.18)';g.beginPath();g.ellipse(CHAIR.x,CHAIR.y+2,30,7,0,0,Math.PI*2);g.fill()}
 function umbrellaArt(g,P,x,y,k,tick){const a=A(g,Math.round(x/3)*3-27,y-84),c=[['#e8574a','#f4f1ea'],['#3aa4c0','#f6e08a']][k];
  a(c[1],-6,24,22,10);a(c[0],-6,24,22,2);a(c[0],-6,30,22,2);// a beach towel
  a(P.out,8,4,2,24);for(let r=0;r<7;r++){const w=8+r*2;a(P.out,9-w,r,w*2+1,1);for(let i=0;i<w*2;i++)a(((i/4)|0)%2?c[0]:c[1],9-w+i,r+(r?0:1),1,1)}a(P.out,-5,7,29,1);
  g.fillStyle='rgba(60,90,70,.16)';g.beginPath();g.ellipse(x+12,y+4,48,10,0,0,Math.PI*2);g.fill()}
 function postArt(g,P){const a=A(g,POST.x-9,POST.y-96);a(P.out,7,6,4,26);a('#a07448',8,6,2,26);
  for(const [y,dir,c] of [[6,1,'#cfa070'],[12,-1,'#b88a5a'],[18,1,'#e2bc8a']]){const x=dir>0?11:-8;a(P.out,x,y,12,5);a(c,x+1,y+1,10,3);a(P.out,dir>0?x+12:x-1,y+1,1,3)}
  sign(g,['CORALITA','POP. 7'],POST.x+12,POST.y-140,{edge:P.out,bg:'#2e8a7a',fg:'#fbf2df'})}
 function fireArt(g,P,tick){const x=FIRE.x,y=FIRE.y,a=A(g,x-36,y-48),m=minute(),lit=fireNow(),stack=m>=1140&&m<1200;
  for(const [lx,ly,w] of [[-12,-2,16],[22,-2,16],[-4,16,20],[6,-12,14]]){a(P.out,lx-1,ly+12,w+2,5);a('#9a7050',lx,ly+13,w,3);a('#c8a070',lx,ly+13,w,1);a('#6e4a30',lx,ly+13,2,3);a('#6e4a30',lx+w-2,ly+13,2,3)}// driftwood logs to sit on
  for(let k=0;k<10;k++){const t=k/10*Math.PI*2,sx=12+Math.round(Math.cos(t)*10),sy=10+Math.round(Math.sin(t)*4);a(P.out,sx,sy,4,3);a('#8a8690',sx+1,sy,2,2)}// a ring of stones
  if(lit||stack){a(P.out,6,6,13,4);a('#8a6040',7,7,11,2);a(P.out,9,3,8,4);a('#a07448',10,4,6,2)}
  if(lit){for(let k=0;k<7;k++){const fl=Math.floor(tick*8+k*3)%3,h=6+((k*5)%5)+fl*2;a(k%2?'#f0a03a':'#e8574a',7+k,6-h,2,h);a('#f6e08a',8+k,7-Math.max(2,h-4),1,Math.max(1,h-5))}
   for(let k=0;k<5;k++){const t=(tick*.6+k*.21)%1;a('#f6d890',12+Math.round(Math.sin(k*3+tick)*5),-4-Math.round(t*28),1,1)}}// sparks going up
  else if(!stack){a('#5a5660',8,8,10,3);a('#3b3b44',10,7,6,2)}}// last night's ashes
 function castleArt(g,P,id,x,y,tick,small){const a=A(g,Math.round(x/3)*3-36,y-60),S=['#c8a46e','#dcc08a','#ecd6a4','#f4e4bc'];
  const blk=(bx,by,w,h)=>{a(P.out,bx-1,by-1,w+2,h+1);a(S[1],bx,by,w,h);a(S[2],bx,by,w,2);a(S[0],bx+w-2,by,2,h)};const top=(bx,by,w)=>{for(let k=0;k<w;k+=3)a(P.out,bx+k,by-2,2,2),a(S[2],bx+k,by-2,1,1)};
  g.fillStyle='rgba(60,90,70,.14)';g.beginPath();g.ellipse(x,y+2,small?40:60,small?9:12,0,0,Math.PI*2);g.fill();
  if(id==='wip'){a(P.out,12,10,24,10);a(S[1],13,11,22,9);a(S[2],13,11,22,2);a(P.out,8,4,8,7);a(S[1],9,5,6,6);top(9,5,6);a(P.out,30,14,7,7);a('#e8574a',31,15,5,5);a(P.out,36,10,1,6);a('#3aa4c0',35,8,3,3);return}// half a castle, a bucket and a spade
  if(id==='tower'){blk(16,0,10,20);top(16,0,10);blk(10,10,22,10);top(10,10,22);a(P.out,20,-8,1,8);a('#f4a7a0',21,-8,4,3);a(P.out,19,12,4,8);a('#a07448',20,13,2,7);return}
  if(id==='moat'){a(P.out,2,16,40,8);a('#3aa4c0',3,17,38,6);a('#8ad8e0',5,18,10,1);blk(10,6,22,12);top(10,6,22);blk(8,0,6,18);top(8,0,6);blk(28,0,6,18);top(28,0,6);return}
  if(id==='turtle'){a(P.out,8,8,26,12);a(S[1],9,9,24,10);for(let k=0;k<4;k++)a(S[0],11+k*6,11,4,4);a(P.out,32,10,7,6);a(S[1],33,11,5,4);a(P.out,36,12,1,1);for(const [fx,fy] of [[6,8],[6,16],[30,18],[30,6]]){a(P.out,fx,fy,4,3);a(S[1],fx+1,fy+1,2,1)}a('#efe4c8',14,10,2,2);return}
  if(id==='skylark'){a(P.out,4,8,34,5);a(S[1],5,9,32,3);a(P.out,4,1,34,4);a(S[2],5,2,32,2);a(P.out,14,4,14,12);a(S[1],15,5,12,10);a(P.out,36,4,4,10);a(S[1],37,5,2,8);a(P.out,10,4,1,6);a(P.out,30,4,1,6);a('#e8574a',16,6,4,2);return}
  if(id==='lighthouse'){blk(16,-10,8,30);for(let k=0;k<3;k++)a('#f4a7a0',16,-4+k*9,8,2);a(P.out,15,-14,10,5);a('#f6e08a',16,-13,8,3);blk(8,14,24,6);return}
  if(id==='cottage'){blk(8,6,26,14);for(let r=0;r<6;r++)a(r%2?S[0]:S[2],8+r*2,6-r,26-r*4,1);a(P.out,18,12,6,8);a(S[0],19,13,4,7);a(P.out,11,10,4,4);a('#3aa4c0',12,11,2,2);a(P.out,27,10,4,4);a('#3aa4c0',28,11,2,2);a('#efe4c8',9,19,3,1);return}}
 function boothArt(g,P,tick){const f=fest();if(!f)return;const a=A(g,BOOTH.x-60,BOOTH.y-144),c={kite:['#f4a7c0','#8fd0e8','#f6e08a'],castle:['#f0d24a','#e8574a','#3aa4c0'],boats:['#f0a03a','#c8583a','#f6d890'],whales:['#4a8fd0','#f4f1ea','#8fd0e8']}[f.id];
  a(P.out,2,22,38,26);a('#f4f1ea',3,23,36,25);for(let k=0;k<6;k++)a(c[k%2],3+k*6,23,6,25);a(P.out,0,40,42,8);a('#a07448',1,41,40,6);a('#cfa070',1,41,40,1);
  for(let r=0;r<10;r++){a(P.out,20-r*2-1,12+r,r*4+3,1);for(let i=0;i<r*4+1;i++)a(((i/4)|0)%2?c[0]:c[2],20-r*2+i,12+r,1,1)}a(P.out,20,4,1,8);a(c[1],21,4,6,4);
  sign(g,f.name.replace(/^the /,'').toUpperCase(),BOOTH.x,BOOTH.y-170,{edge:P.out,bg:'#2e8a7a',fg:'#fbf2df'})}
 function raftArt(g,P,tick){const bob=Math.round(Math.sin(tick*1.4)*1.5)*3,a=A(g,RAFT.x-42,RAFT.y-20+bob);a(P.out,0,4,28,8);a(BW[2],1,5,26,6);for(let k=0;k<6;k++)a(BW[1],1+k*5,5,1,6);a(BW[3],1,5,26,1);a(P.out,22,-6,1,10);a(P.out,25,-6,1,10);for(const ly of [-4,-1,2])a(P.out,22,ly,4,1);
  a('#2a7a9a',0,12,28,2);a('#f4fbf6',-2,12,4,1);a('#f4fbf6',27,12,4,1)}
 function rowboat(g,P,tick){const bob=Math.round(Math.sin(tick*1.1+1)*1)*3,a=A(g,36,982+bob),named=grew('boat');a(P.out,0,4,28,9);a('#f4f1ea',1,5,26,4);a(named?'#4a8fd0':'#c8583a',1,8,26,2);a('#a07448',3,5,22,2);a(P.out,0,4,2,2);a(P.out,26,4,2,2);
  if(named)for(let k=0;k<7;k++)a('#f4f1ea',6+k*2,9,1,1);a(P.out,4,1,1,4);a(P.out,22,1,1,4);a('#2a7a9a',0,13,28,1);a(P.out,28,6,10,1)}// with a mooring rope to the pier
 function lanternPost(g,P,x,y,tick){const a=A(g,x-6,y-78),lit=night()||foggy();a(P.out,1,4,3,22);a(BW[1],2,4,1,22);a(P.out,0,2,11,2);a(P.out,8,4,1,3);a(P.out,6,7,5,6);a(lit?'#f6d890':'#c8b8a0',7,8,3,4);a(P.out,6,13,5,1)}
 function stringLights(g,P,tick){if(!grew('lights')&&fest()?.id!=='boats')return;const R=RR,lit=night()||dusk(),pts=LANTERNS.map(([x,y])=>[x+12,y-72]);for(let i=0;i+1<pts.length;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1];
  for(let k=0;k<=24;k++){const t=k/24,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t+Math.sin(t*Math.PI)*28;R(g,P.out,Math.round(x/3)*3,Math.round(y/3)*3,3,3);if(k%3===0){R(g,lit?['#f6d890','#f4a7c0','#8fd0e8','#a8e0a0'][(k/3+i)%4]:'#d8d0c0',Math.round(x/3)*3-3,Math.round(y/3)*3+3,6,6)}}}}
 function crab(g,P,tick){if(!lowTide()||raining())return [];const t=(tick*.05)%1,x=700+Math.round(Math.sin(t*Math.PI*2)*120),y=tideY()-48,a=A(g,Math.round(x/3)*3,y),leg=Math.floor(tick*6)%2;
  return [{y,d:()=>{a(P.out,0,0,7,4);a('#e8574a',1,1,5,2);a(P.out,1,-2,1,2);a(P.out,5,-2,1,2);a(P.out,-2,leg,2,1);a(P.out,7,1-leg,2,1);a(P.out,-1,-2,2,2);a('#e8574a',-1,-2,1,1);a(P.out,6,-2,2,2);a('#e8574a',7,-2,1,1)}}]}
 function gull(g,P,x,y,tick){const a=A(g,x,y),hop=Math.floor(tick*1.5)%5===0?-1:0;a(P.out,0,1+hop,7,4);a('#f4f1ea',1,2+hop,5,2);a('#9a9aa4',1,2+hop,3,1);a(P.out,5,-1+hop,4,4);a('#f4f1ea',6,hop,2,2);a(P.out,7,hop,1,1);a('#e8a050',9,1+hop,2,1);a('#e8a050',2,5,1,2);a('#e8a050',4,5,1,2)}
 function kites(g,P,tick){if(fest()?.id!=='kite')return;const R=RR;for(const [k,bx,by,c] of [[0,560,120,'#e8574a'],[1,920,60,'#3aa4c0'],[2,1180,150,'#f0d24a'],[3,760,200,'#a878d0']]){const x=bx+Math.round(Math.sin(tick*.7+k)*30),y=by+Math.round(Math.cos(tick*.9+k)*14);
  g.strokeStyle='rgba(59,43,58,.5)';g.lineWidth=2;g.beginPath();g.moveTo(x+12,y+30);g.quadraticCurveTo(x+40,y+200,bx-80+k*90,640);g.stroke();
  const a=A(g,Math.round(x/3)*3,Math.round(y/3)*3);if(k===0){a(P.out,0,2,14,7);a(c,1,3,12,5);a('#f4f1ea',2,4,2,2);a(P.out,14,1,4,9);a(c,15,2,2,7)}// a fish kite
  else{for(let r=0;r<10;r++){const w=r<5?r:9-r;a(P.out,5-w-1,r,w*2+3,1);a(c,5-w,r,w*2+1,1)}a('#f4f1ea',5,0,1,10)}
  for(let i=0;i<5;i++)a(['#f4f1ea',c][i%2],5+Math.round(Math.sin(tick*3+i)*1),10+i*2,1,1)}}
 function lanternBoats(g,P,tick){if(fest()?.id!=='boats'||minute()<1000)return;const R=RR,ty=tideY();for(let k=0;k<14;k++){const x=Math.round((680+((k*97)%760)+tick*6*((k%3)+1))%(CW-260)/3)*3+200,y=ty+60+((k*53)%150);if(x<300)continue;
  R(g,P.out,x-3,y,18,6);R(g,'#f4f1ea',x,y+3,12,3);R(g,'#e8d8b4',x+3,y-6,6,9);R(g,'#f6d890',x+3,y-3,6,3)}}
 function whale(g,P,tick){if(fest()?.id!=='whales'&&!(season()===3&&weather()!=='wind'))return;const t=(tick*.05)%1;if(t>.35)return;const a=A(g,1120,tideY()+80),u=Math.round(Math.sin(t/.35*Math.PI)*10);
  a(P.out,0,-u,16,u+2);a('#3a5a7a',1,-u+1,14,u+1);a(P.out,-4,-u-4,8,5);a('#3a5a7a',-3,-u-3,6,3);a(P.out,12,-u-4,8,5);a('#3a5a7a',13,-u-3,6,3);if(u>6)for(let k=0;k<4;k++)a('#f4fbf6',2+k*4,-u-8+((k*3)%4),1,2)}// a whale's tail, and the spray
 function fogFx(g){if(!foggy())return;g.fillStyle='rgba(230,236,238,.42)';g.fillRect(-300,-300,CW+600,CH+600)}
 function beam(g,tick){if(!(dark()||foggy()))return;const t=(tick*.25)%1,ang=Math.PI*(1+t*2),x=1452,y=86;if(Math.cos(ang)>0.2)return;
  g.save();g.globalAlpha=foggy()?.36:.3;g.fillStyle='#fff4c8';g.beginPath();g.moveTo(x,y);const L=1800;g.lineTo(x+Math.cos(ang-.06)*L,y+Math.sin(ang-.06)*L*.25);g.lineTo(x+Math.cos(ang+.06)*L,y+Math.sin(ang+.06)*L*.25);g.closePath();g.fill();g.restore()}
 // ---------------------------------------------------------------- the residents, and what they have in hand
 function figure(g,HP,o,x,y,dir,moving,tick,left){const sx=Math.round(x/3)*3;g.save();g.translate(sx,0);if(left)g.scale(-1,1);HP.drawCharacter(g,o,0,y,dir,moving,'happy',tick);g.restore()}
 function sitting(g,HP,o,x,seatY,tick,left){g.save();g.beginPath();g.rect(x-60,seatY-140,120,140);g.clip();figure(g,HP,o,x,seatY+30,'side',false,tick,left);g.restore()}
 function drawWho(g,P,id,p,tick){const HP=HP0(),o=look(id);
  if(p.act==='cards'||p.act==='jigsaw')return sitting(g,HP,o,p.x,p.y-6,tick,p.x>760||(p.act==='jigsaw'&&false));
  if(p.act==='nap'){sitting(g,HP,o,p.x,p.y-18,tick,false);const a=A(g,Math.round(p.x/3)*3,p.y-96);if(Math.floor(tick*1.2)%3){a(P.out,8,0,4,1);a(P.out,11,1,1,1);a(P.out,8,2,4,1)}return}
  if(p.act==='fire'||p.act==='uke'){const left=p.x>FIRE.x;sitting(g,HP,o,p.x,p.y-6,tick,left);
   if(p.act==='uke'){const a=A(g,Math.round(p.x/3)*3,p.y-6),s=Math.floor(tick*4)%2;a(P.out,-8,-14,9,6);a('#c8783a',-7,-13,7,4);a('#3b2b3a',-4,-12,2,2);a(P.out,0,-16,8,2);a('#8a5a2a',1,-16,6,1);if(Math.sin(tick*2)>.3){a(P.out,-12,-24+s,2,2);a(P.out,-11,-28+s,1,4)}}
   else if(Math.floor(tick*.5+PERSON_IDS.indexOf(id))%3===0){const a=A(g,Math.round(p.x/3)*3,p.y-6),d=left?-1:1;for(let k=0;k<8;k++)a(P.out,d*(4+k),-16-Math.round(k*.5),1,1);a('#fbf2df',d*12-1,-21,3,3)}return}// toasting a marshmallow
  if(p.act==='picnic'||p.act==='read'){sitting(g,HP,o,p.x,p.y-6,tick,p.act==='read');const a=A(g,Math.round(p.x/3)*3,p.y-6);
   a(P.out,-20,-1,40,4);a(p.act==='read'?'#3aa4c0':'#e8574a',-19,0,38,2);for(let k=0;k<5;k++)a('#f4f1ea',-19+k*8,0,4,2);// a towel on the sand
   if(p.act==='picnic'){a(P.out,9,-9,12,8);a('#c89a6a',10,-8,10,6);a('#a07448',10,-6,10,1);a(P.out,11,-12,8,2);a(P.out,-1,-15,8,4);a('#f4f1ea',0,-14,6,2);a('#e9b84f',0,-13,6,1)}// her basket, and a sandwich
   else{a(P.out,-9,-17,11,8);a('#e8574a',-8,-16,4,6);a('#f4f1ea',-4,-16,5,6);a(P.out,-4,-16,1,6);if(Math.floor(tick*.4)%5===0){a('#f4f1ea',-3,-16,4,6)}}return}// a paperback, and now and then a page turns
  if(p.act==='swim'){const bob=Math.round(Math.sin(tick*1.5)*2)*3;HP.drawCharacter(g,o,p.x,p.y+bob,'front',false,'happy',tick);const a=A(g,Math.round(p.x/3)*3,p.y+bob);
   a(P.out,-6,-29,12,5);a('#8ed0e8',-5,-28,4,3);a('#8ed0e8',1,-28,4,3);a(P.out,-1,-28,2,3);a(P.out,5,-38,3,10);a('#f0d24a',6,-38,1,4);return}// mask and snorkel
  HP.drawCharacter(g,o,p.x,p.y,'front',false,'happy',tick);const a=A(g,Math.round(p.x/3)*3,p.y);
  if(p.act==='fish'){for(let k=0;k<30;k++)a(P.out,-6-k,-15+Math.round(k*.35),1,1);a(P.out,-37,-5,1,Math.max(1,Math.round((tideY()+30-p.y)/3)));a('#e8574a',-38,Math.round((tideY()+30-p.y)/3)-4,3,2);a(P.out,8,-3,10,6);a('#6e8a9a',9,-2,8,4);a('#9ab8c8',9,-2,8,1)}// a rod over the end of the pier, a float, and his tackle box
  else if(p.act==='gear'){a(P.out,8,-8,14,8);a('#2a9a9a',9,-7,12,6);a(P.out,10,-14,8,6);a('#f0d24a',11,-13,6,4);a('#8ed0e0',12,-12,4,2);a(P.out,-14,-6,5,6);a('#3b3b44',-13,-5,3,5)}// a dive bag, masks and a pair of fins
  else if(p.act==='board'){a(P.out,9,-34,6,34);a('#f4f1ea',10,-33,4,32);a('#e8574a',10,-24,4,3);a('rgba(255,255,255,.6)',10,-33,1,28)}// his surfboard
  else if(p.act==='sweep'){const s=Math.floor(tick*3)%2;a(P.out,8+s,-24,1,22);a(P.out,5+s*2,-3,8,3);a('#d8b870',6+s*2,-2,6,2);if(s)a(SAND[1],1,0,3,1)}// sweeping sand off the boardwalk
  else if(p.act==='nets'){a(P.out,-18,-6,16,7);a('#c8b890',-17,-5,14,5);for(let k=0;k<5;k++)a('#8a7a5a',-16+k*3,-5,1,5);a('#e8574a',-6,-5,3,3);a(P.out,7,-16,8,1)}// a heap of net, and a float
  else if(p.act==='castle'){a(P.out,10,-6,6,6);a('#3aa4c0',11,-5,4,5);a(P.out,-12,-12,1,10);a(P.out,-14,-4,5,3);a('#9a9aa4',-13,-3,3,2)}// a bucket and a butter knife
  else if(p.act==='comb'){a(P.out,8,-14,8,8);a('#f0a03a',9,-13,6,6);a('#f4a7a0',10,-14,2,2);a('#efe4c8',13,-14,2,2);a(P.out,15,-16,1,4)}// a bucket of shells
  else if(p.act==='paint'){a(P.out,-22,-38,16,22);a('#f4f1ea',-21,-37,14,20);a('#8ed0e8',-21,-37,14,10);a('#3aa4c0',-21,-29,14,4);a('#f0d24a',-12,-34,4,4);a('#5aa86a',-18,-31,6,3);a(P.out,-18,-16,1,16);a(P.out,-10,-16,1,16);a(P.out,8,-14,4,1);a('#e8574a',11,-15,2,2)}// an easel and a brush
  else if(p.act==='guard'){a(P.out,8,-14,10,8);a('#e8574a',9,-13,8,6);a('#f4f1ea',9,-11,8,2);a(P.out,-2,-28,2,4);a('#f0d24a',-2,-27,1,2)}// a rescue tube, and his whistle
  else if(p.act==='water'){a(P.out,6,-16,8,6);a('#3aa48a',7,-15,6,4);a(P.out,13,-17,4,1);a(P.out,16,-18,2,2);if(Math.floor(tick*3)%2)a('#8ac8e8',18,-15,1,3)}// a watering can for the hibiscus
  else if(p.act==='kindle'){a(P.out,-16,-8,14,8);for(let k=0;k<4;k++)a(k%2?'#a07448':'#8a6038',-15,-7+k*2,12,1)}// an armful of driftwood
  else if(p.act==='walk'){a(P.out,8,-20,6,8);a('#2f4a6a',9,-19,4,6);a('#f6d890',10,-18,2,2)}// a storm lantern
  else if(p.act==='judge'){a(P.out,8,-20,9,12);a('#c89a6a',9,-19,7,10);a('#f4f1ea',10,-17,5,7);a('#9a8a7a',11,-15,3,1);a('#9a8a7a',11,-13,3,1);a(P.out,12,-21,2,2);a(P.out,-13,-22,6,6);a('#3a6ad0',-12,-21,4,4);a('#f0d24a',-11,-20,2,2);a('#3a6ad0',-12,-17,1,4);a('#3a6ad0',-9,-17,1,4)}// a clipboard, and a blue rosette for the winner
  else if(p.act==='stretch'){const s2=Math.floor(tick*2)%2;a(P.out,-8,-27+s2,16,3);a('#e8574a',-7,-26+s2,14,1);a(P.out,9,-8,5,8);a('#8ed0e8',10,-7,3,6)}// a towel round his neck, and a water bottle
  else if(p.act==='keeper'){a(P.out,8,-14,8,6);a('#f4f1ea',9,-13,6,4);a('#dcd8d0',9,-11,6,1)}// a soft cloth for polishing the lens
  else if(p.act==='lookout'){a(P.out,8,-18,6,8);a('#2f4a6a',9,-17,4,6);a('#f6d890',10,-16,2,2)}
 }
 const skyeSpot={x:628,y:1004};
 function cityLayer(g,P,tick,front,py){const items=[],HP=HP0();
  items.push({y:440,d:()=>diveFront(g,P,tick)},{y:440,d:()=>coneFront(g,P,tick)},{y:440,d:()=>innFront(g,P,tick)},{y:441,d:()=>lighthouseArt(g,P,tick)});
  for(const [x,y] of TUBS)items.push({y,d:()=>{const a=A(g,x-12,y-27);a(P.out,0,4,9,6);a('#c8783a',1,5,7,5);a('#5aa86a',-1,0,11,5);for(const fx of [0,4,8])a(['#e8574a','#f4a7c0','#f0d24a'][fx/4],fx,1,2,2)}});
  for(const [lx,ly] of LANTERNS)items.push({y:ly,d:()=>lanternPost(g,P,lx,ly,tick)});
  items.push({y:574,d:()=>stringLights(g,P,tick)});
  for(const [bx] of [[560],[1300]])items.push({y:500,d:()=>{const a=A(g,bx-36,470);a(P.out,0,0,24,3);a(BW[3],1,1,22,1);a(P.out,0,4,24,3);a(BW[2],1,5,22,1);for(const lx of [1,20]){a(P.out,lx,0,3,10);a(BW[1],lx+1,1,1,8)}}});// benches facing the sea
  PALMS.forEach(([x,y],k)=>items.push({y,d:()=>palmArt(g,P,x,y,tick,k)}));
  if(grew('hammock'))items.push({y:600,d:()=>hammockArt(g,P,tick,false)},{y:654,d:()=>hammockArt(g,P,tick,true)});
  items.push({y:CHAIR.y,d:()=>chairArt(g,P,tick)},{y:POST.y,d:()=>postArt(g,P)},{y:FIRE.y,d:()=>fireArt(g,P,tick)});
  UMBRELLAS.forEach(([x,y],k)=>items.push({y,d:()=>umbrellaArt(g,P,x,y,k,tick)}));
  const s=C();if(s.castleDay===day()&&s.castleToday)items.push({y:CASTLE.y,d:()=>castleArt(g,P,s.castleToday,CASTLE.x,CASTLE.y,tick)});else if(there('pearl','castle'))items.push({y:CASTLE.y,d:()=>castleArt(g,P,'wip',CASTLE.x,CASTLE.y,tick)});
  if(fest()?.id==='castle')for(const [cx,cy,id] of [[620,700,'tower'],[1060,760,'turtle'],[1260,760,'cottage']])items.push({y:cy,d:()=>castleArt(g,P,id,cx,cy,tick,true)});
  if(fest())items.push({y:BOOTH.y,d:()=>boothArt(g,P,tick)});
  if(there('kai','stall'))items.push({y:676,d:()=>{const a=A(g,444,636);a(P.out,0,4,38,4);a('#2a9a9a',1,5,36,2);a(P.out,3,8,2,6);a(P.out,33,8,2,6);for(let k=0;k<3;k++){a(P.out,3+k*10,-1,8,5);a(['#f0d24a','#e8574a','#2a9a9a'][k],4+k*10,0,6,4);a('#8ed0e0',5+k*10,1,4,2)}
    a(P.out,30,-4,4,8);a('#f0d24a',31,-3,2,6);a(P.out,26,-26,2,30);sign(g,'REEF TRIPS',524,560,{edge:P.out,bg:'#2a7a80',fg:'#f4f1ea'})}});// Kai's stall: masks and fins on a trestle table, and his sign
  if(there('lulu','cart'))items.push({y:676,d:()=>{const a=A(g,716,566),bell=Math.floor(tick*2)%4===0;a(P.out,2,8,42,26);a('#f4a7c0',3,9,40,24);a('#f4f1ea',3,9,40,4);for(let k=0;k<4;k++)a(k%2?'#e87a9a':'#f4f1ea',3+k*10,14,10,2);a(P.out,0,4,46,5);a('#c0507a',1,5,44,3);
    for(let k=0;k<4;k++){a(P.out,6+k*9,0,7,5);a(SYRUPS[k][3],7+k*9,1,5,4)}for(const wx of [6,36]){a(P.out,wx,32,8,8);a('#3b3b44',wx+1,33,6,6);a('#9a9aa4',wx+3,35,2,2)}
    a(P.out,22,-16,1,20);for(let k=0;k<9;k++)a(k%2?'#f4f1ea':'#e87a9a',4+k*4,-18+Math.abs(4-k),4,3+(4-Math.abs(4-k)));a(P.out,44,6,3,3);a('#e9b84f',44+(bell?1:0),5,2,2)}});// Granddad's pink cart on the sand, with its stripy umbrella and bell
  if(there('maud','lookout'))items.push({y:744,d:()=>{const a=A(g,1326,660);for(const [x,d] of [[4,-1],[10,0],[16,1]])for(let k=0;k<18;k++)a(P.out,x+Math.round(d*k*.35),12+k,1,1);a(P.out,4,4,22,8);a('#c89a3a',5,5,20,6);a('#f7dd8e',5,5,20,1);a(P.out,25,3,3,10);a('#3b3b44',26,4,1,8);
    a(P.out,-2,-12,1,30);a(P.out,-1,-12,10,6);a('#d8453f',0,-11,8,2);a('#f4f1ea',0,-9,8,2)}});// Maud's lookout: the brass telescope on its tripod, and a little lighthouse flag

  items.push({y:RAFT.y,d:()=>raftArt(g,P,tick)},{y:1010,d:()=>rowboat(g,P,tick)},{y:582,d:()=>gull(g,P,288,560,tick)});
  items.push(...crab(g,P,tick));
  for(const id of PERSON_IDS){const p=spot(id);if(!p||p.sc!==CITY)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push({y:1040,d:()=>drawPlane(g,P,340,906,tick,{big:true})});
  items.push({y:skyeSpot.y,d:()=>HP.drawCharacter(g,{name:'Skye',...SKYE},skyeSpot.x,skyeSpot.y,'front',false,'happy',tick)});
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();
  if(front){lanternBoats(g,P,tick);whale(g,P,tick);kites(g,P,tick);beam(g,tick);weatherFx(g,P,tick)}}
 function weatherFx(g,P,tick){const R=RR;fogFx(g);
  if(raining()){g.fillStyle='rgba(40,50,70,.2)';g.fillRect(-300,-300,CW+600,CH+600);g.fillStyle='rgba(200,215,235,.55)';
   for(let i=0;i<190;i++){const x=((i*97+tick*40*(1+i%3))%(CW+200))-100,y=((i*61+tick*620*(1+(i%4)*.2))%(CH+100))-50;g.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,15)}return}
  if(weather()==='wind'||fest()?.id==='kite')for(let i=0;i<22;i++){const t=((tick*.2+i*.11)%1),x=-80+t*(CW+160)+((i*53)%200),y=600+((i*79)%300);R(g,i%2?SAND[4]:SAND[2],Math.round(x/3)*3,Math.round(y/3)*3,9,3)}}// sand blowing along the beach
 // ---------------------------------------------------------------- the rooms
 function shell(g,P,wall,floor,tile){const R=RR;R(g,P.out,-300,-300,RW+600,RH+600);R(g,wall[0],60,0,RW-120,336);for(let y=6;y<330;y+=12)R(g,wall[2],60,y,RW-120,3);// painted plank walls
  R(g,wall[1],60,318,RW-120,18);R(g,P.out,60,333,RW-120,3);
  for(let y=336;y<RH-36;y+=tile?36:24){const o=tile?0:((y/24)|0)%3*40;R(g,floor[0],60,y,RW-120,tile?36:24);if(tile){for(let x=60+(((y/36)|0)%2?18:0);x<RW-60;x+=36){R(g,floor[1],x+3,y+3,30,30);R(g,floor[2],x+3,y+3,30,3)}}
   else for(let x=60-o;x<RW-60;x+=120){R(g,floor[1],Math.max(60,x+3),y+3,Math.min(114,RW-63-x),18);R(g,floor[2],Math.max(60,x+3),y+3,Math.min(114,RW-63-x),3)}}
  R(g,wall[1],36,0,27,RH);R(g,wall[1],RW-63,0,27,RH);R(g,wall[2],60,0,6,RH-36);R(g,wall[2],RW-66,0,6,RH-36);R(g,wall[1],36,RH-36,RW-72,36);
  R(g,P.out,414,RH-42,132,42);R(g,'#3aa48a',420,RH-39,120,39);for(let k=0;k<5;k++)R(g,'#f6e08a',432+k*21,RH-30,12,6);return true}// a woven mat by the door
 // a window onto the sea, showing the weather and the time of day
 function seaWin(g,P,x,y,w,h,round){const a=A(g,x,y),b=skyBands(),wa=sea();a(P.out,0,0,w,h);a(b[2],1,1,w-2,h-2);a(b[4],1,(h*.4)|0,w-2,3);a(wa[1],1,((h*.55)|0),w-2,h-((h*.55)|0)-1);a(wa[3],2,((h*.55)|0)+2,(w/3)|0,1);
  if(raining())for(let i=0;i<w/3;i++)a('#c8dcf0',2+i*3,3+((i*7)%(h-8)),1,3);if(foggy())a('rgba(230,236,238,.7)',1,1,w-2,h-2);if(dark()){a('#f3ecd2',(w*.7)|0,3,2,2);for(let k=0;k<3;k++)a('#f6d890',3+k*5,((h*.55)|0)+3+k,3,1)}
  a(P.out,(w>>1),1,1,h-2);a(P.out,1,(h*.45)|0,w-2,1);if(round){a(P.out,0,0,2,2);a(P.out,w-2,0,2,2);a(P.out,0,h-2,2,2);a(P.out,w-2,h-2,2,2)}a(P.out,-2,h,w+4,3);a('#f4f1ea',-1,h,w+2,1)}
 function fan(g,P,x,tick){const a=A(g,x-15,0),t=Math.floor(tick*8)%2;a(P.out,9,0,1,14);a(P.out,6,13,7,4);a('#a07448',7,14,5,2);if(t){a(P.out,-4,14,10,2);a(P.out,13,14,10,2)}else{a(P.out,1,11,6,2);a(P.out,12,17,6,2);a(P.out,8,17,3,4);a(P.out,8,8,3,4)}}
 function plant(g,P,x,y){const a=A(g,x-24,y-66);a(P.out,5,14,10,8);a('#c8783a',6,15,8,7);for(const [dx,dir] of [[9,0],[5,-1],[13,1],[2,-1.6],[16,1.6]])for(let k=0;k<7;k++)a(k%2?'#4f9a4a':'#6fb85a',dx+Math.round(dir*k),14-k*2+Math.round(Math.abs(dir)*k*k*.12),2,2)}
 function counter(g,P,top,front,trim){const a=A(g,296,420);a(P.out,0,0,124,43);a(top,1,1,122,6);a('#ffffff',1,1,122,1);a(front,1,7,122,35);for(let k=0;k<12;k++)a(trim,4+k*10,10,6,29);a(P.out,0,42,124,1)}
 function diveGround(g,P){shell(g,P,['#6ec4c0','#2a7a80','#5ab0ac'],['#8a6040','#b88a5a','#cfa070']);const R=RR;
  R(g,P.out,327,639,306,138);R(g,'#2a7a80',330,642,300,132);R(g,'#f0b048',342,654,276,108);R(g,'#2a7a80',354,666,252,84);for(let k=0;k<8;k++)R(g,'#f4f1ea',372+k*30,702,12,12);return true}
 function diveLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=C();
  items.push({y:300,d:()=>{const a=A(g,84,90);a(P.out,0,0,68,50);a('#1f7a9a',1,1,66,48);a('#2aa4bc',1,1,66,8);for(let k=0;k<5;k++){const fx=4+Math.round(((tick*6+k*13)%58)),fy=12+k*6;a(P.out,fx,fy,5,3);a(['#f0a03a','#f0d24a','#e8574a','#8fd0e8','#f4a7c0'][k],fx+1,fy+1,3,1)}
    a('#d8c8a0',1,42,66,6);a('#5aa86a',10,30,2,12);a('#5aa86a',14,34,2,8);a('#e87a9a',48,36,8,6);a('#3b3b44',30,38,10,4);a(P.out,0,50,68,3);a(BW[1],1,50,66,2);// the fish tank, with a little sunken ship
    const c=A(g,690,70);c(P.out,0,0,62,82);c('#f4e8c8',1,1,60,80);c('#8ed0e8',3,3,56,76);c('#5aa86a',10,20,20,18);c('#5aa86a',34,40,16,20);c('#e8574a',20,60,14,8);for(const [cx,cy,cid] of [[14,10,'turtle'],[40,14,'clown'],[28,34,'puffer'],[8,52,'octopus'],[44,62,'cuttle'],[18,70,'lobster'],[50,30,'shrimp'],[36,50,'conch'],[6,30,'shark'],[48,8,'dolphin']]){c(P.out,cx-1,cy-1,4,4);c(s.reef.includes(cid)?'#e8574a':'#f4f1ea',cx,cy,2,2)}// Kai's reef chart, with a pin for each creature you've seen
    seaWin(g,P,396,60,56,44,false);for(const px of [300,660])fan(g,P,px,tick)}});
  items.push({y:470,d:()=>{const a=A(g,96,410);a(P.out,0,0,46,3);a('#8a8a94',1,1,44,1);a(P.out,2,3,1,46);a(P.out,43,3,1,46);for(let k=0;k<5;k++){a(P.out,4+k*8,3,8,34);a(['#2a3a4a','#2a9a9a','#e8574a','#3b3b44','#4a8fd0'][k],5+k*8,4,6,32);a('rgba(255,255,255,.2)',5+k*8,4,1,30)}}});// wetsuits on a rail
  items.push({y:620,d:()=>{const a=A(g,772,350);for(const [k,c] of [[0,'#e8574a'],[1,'#f4f1ea'],[2,'#f0d24a'],[3,'#3aa4c0']]){a(P.out,k*8,0+k*4,7,80-k*6);a(c,1+k*8,1+k*4,5,78-k*6);a('rgba(255,255,255,.4)',1+k*8,2+k*4,1,70-k*6)}a(P.out,0,72,32,2);if(true){a(P.out,24,4,3,3);a(BW[0],24,4,2,2)}}});// the surfboards, one with a bite out of it
  if(here('kai',DIVE))items.push({y:452,d:()=>drawWho(g,P,'kai',spot('kai'),tick)});
  items.push({y:548,d:()=>{counter(g,P,'#f4f1ea','#2a7a80','#3a9aa0');const a=A(g,296,420);for(let k=0;k<3;k++){a(P.out,10+k*14,-6,10,6);a(['#f0d24a','#e8574a','#2a9a9a'][k],11+k*14,-5,8,4);a('#8ed0e0',13+k*14,-4,4,2)}a(P.out,96,-10,16,10);a('#f4f1ea',97,-9,14,8);a('#3aa4c0',98,-8,12,1);a('#3aa4c0',98,-5,8,1)}});// masks on the counter, and the price card
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==DIVE||id==='kai'&&p.y<470)continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push({y:836,d:()=>{plant(g,P,150,836);plant(g,P,810,836)}});furnish(g,P,DIVE,tick,items);
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function coneGround(g,P){shell(g,P,['#f8d4dc','#c0507a','#f4b8c8'],['#f4f1ea','#a8e0c8','#c8ecd8'],true);const R=RR;
  for(let x=66;x<RW-66;x+=48)R(g,'#a8e0c8',x,0,24,318);return true}// pink and mint stripes
 function coneLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=C(),sc=scoop();
  items.push({y:300,d:()=>{const a=A(g,330,60);a(P.out,0,0,100,44);a('#3b2b3a',1,1,98,42);a('#f6e8cc',3,3,94,1);for(let k=0;k<SCOOPS.length;k++){const x=4+(k%3)*31,y=8+((k/3)|0)*16;a(SCOOPS[k][0]===sc[0]?'#f6e08a':'#f4f1ea',x,y,26,1);a('#f4a7b8',x,y+3,6,6);a('#f4f1ea',x+8,y+4,16,1);a('#f4f1ea',x+8,y+7,10,1)}// the chalk menu board, today's scoop starred
    const w=A(g,90,70);w(P.out,0,0,62,72);w('#8ed0e8',1,1,60,70);for(let k=0;k<6;k++){w(P.out,6+k*10,0,1,10+((k*7)%30));w(SHELLS[k*2][2],4+k*10,10+((k*7)%30),5,4)}w(P.out,30,1,1,70);w(P.out,1,36,60,1);// the shell window
    for(const px of [480])fan(g,P,px,tick)}});
  items.push({y:540,d:()=>{const a=A(g,96,430);a(P.out,2,6,42,26);a('#f4a7c0',3,7,40,24);a('#f4f1ea',3,7,40,4);for(let k=0;k<4;k++)a(k%2?'#e87a9a':'#f4f1ea',3+k*10,12,10,2);a(P.out,0,2,46,5);a('#c0507a',1,3,44,3);
    for(const wx of [6,36]){a(P.out,wx,30,8,8);a('#3b3b44',wx+1,31,6,6);a('#9a9aa4',wx+3,33,2,2)}a(P.out,20,-12,1,14);a(P.out,14,-16,14,6);for(let k=0;k<4;k++)a(k%2?'#f4f1ea':'#e87a9a',15+k*3,-15,3,4)}});// Granddad's pink ice cart
  items.push({y:548,d:()=>{const a=A(g,760,400);a(P.out,0,4,34,46);a('#c0507a',1,5,32,44);a('#f6d890',4,8,26,14);for(let k=0;k<5;k++)a(['#e8574a','#f0d24a','#4a8fd0','#5aa86a','#f4a7c0'][(k+Math.floor(tick*2))%5],5+k*5,10,4,10);a(P.out,0,0,34,6);a('#f4a7c0',1,1,32,4);a('#3b2b3a',6,26,22,18);for(let k=0;k<4;k++)a('#9a8a7a',8,28+k*4,18,2)}});// the jukebox, lights chasing
  if(here('lulu',CONE))items.push({y:452,d:()=>drawWho(g,P,'lulu',spot('lulu'),tick)});
  items.push({y:548,d:()=>{counter(g,P,'#f4f1ea','#a8e0c8','#f4a7b8');const a=A(g,296,420);a(P.out,8,-12,40,12);a('#c8ecf4',9,-11,38,10);for(let k=0;k<6;k++){a(P.out,10+k*6,-6,5,5);a(['#f4f1ea','#f0d24a','#c89060','#f0b048','#a878d0','#a8e0c8'][k],11+k*6,-5,3,3)}// the freezer of tubs
    a(P.out,82,-18,20,18);a('#e8e4dc',83,-17,18,16);a('#9a9aa4',86,-14,12,6);a('#f4f1ea',89,-12,6,8);a(P.out,98,-24,2,8);for(let k=0;k<SYRUPS.length;k++){a(P.out,104+k*4,-10,3,10);a(SYRUPS[k][3],104+k*4,-9,2,9)}}});// the ice shaver, and four syrup bottles
  for(const tx of [230,730])items.push({y:712,d:()=>{const a=A(g,tx-30,650);a(P.out,4,6,12,4);a('#f4f1ea',5,6,10,2);a(P.out,9,10,2,10);a(P.out,5,19,10,2);a(P.out,3,2,4,5);a('#f4a7b8',4,3,2,3);for(const sx of [-6,18]){a(P.out,sx,12,8,3);a('#a8e0c8',sx+1,12,6,2);a(P.out,sx+3,15,2,6)}}});// little tables and stools
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==CONE||(id==='lulu'&&p.y<470))continue;items.push({y:p.y,d:()=>p.x===230||p.x===730?sitting(g,HP,look(id),p.x+(p.x<480?-54:54),p.y,tick,p.x>480):drawWho(g,P,id,p,tick)})}
  items.push({y:836,d:()=>{plant(g,P,150,836);plant(g,P,810,836)}});furnish(g,P,CONE,tick,items);
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function lampGround(g,P){shell(g,P,['#f4f1ea','#8a8690','#e0dcd4'],['#8a8690','#a8a4ac','#c0bcc4'],true);const R=RR;
  for(let y=6;y<318;y+=24)for(let x=66+((y/24|0)%2?24:0);x<RW-66;x+=48)R(g,'#e6e2d8',x,y,45,21);// whitewashed brick
  R(g,P.out,327,639,306,138);R(g,'#2f4a6a',330,642,300,132);R(g,'#d8453f',342,654,276,108);R(g,'#2f4a6a',354,666,252,84);for(let k=0;k<6;k++)R(g,'#f4f1ea',384+k*36,702,18,12);return true}
 function lampLayer(g,P,tick,front,py){const items=[],HP=HP0();
  items.push({y:300,d:()=>{seaWin(g,P,110,70,56,52,true);const a=A(g,690,96);a(P.out,0,30,62,3);a(BW[2],1,30,60,2);for(let k=0;k<4;k++){const x=4+k*15;a(P.out,x+2,18,10,12);a('#f4f1ea',x+3,19,4,9);a('#f4f1ea',x+8,22,3,6);a(P.out,x+7,17,1,13);a(P.out,x,28,14,3);a(['#c8583a','#2f4a6a','#5aa86a','#e9b84f'][k],x+1,28,12,2)}// model ships on a shelf
    a(P.out,0,54,62,3);a(BW[2],1,54,60,2);for(let k=0;k<9;k++)a(['#2f4a6a','#c8583a','#5a3a26','#2f4a6a'][k%4],3+k*6,40,5,14)}});// and old logbooks
  items.push({y:440,d:()=>{const a=A(g,372,0);// a spiral stair, winding up and out of sight
    a(P.out,32,0,8,150);a('#9a96a0',33,0,6,150);for(let k=0;k<18;k++){const t=k*.55,x=36+Math.round(Math.cos(t)*30),y=146-k*8;a(P.out,Math.min(36,x)-1,y,Math.abs(x-36)+3,4);a(k%2?'#c0bcc4':'#a8a4ac',Math.min(36,x),y+1,Math.abs(x-36)+1,2)}
    for(let k=0;k<18;k++){const t=k*.55,x=36+Math.round(Math.cos(t)*30),y=146-k*8;a(P.out,x,y-10,1,10)}}});
  items.push({y:470,d:()=>{const a=A(g,104,372);a(P.out,0,4,54,30);a('#3b3b44',1,5,52,28);a('#5a5660',1,5,52,3);a(P.out,8,12,14,12);a('#c8583a',9,13,12,10);if(Math.floor(tick*6)%2)a('#f0a03a',11,17,8,4);// a little iron stove
    a(P.out,30,-4,16,10);a('#e9b84f',31,-3,14,8);a(P.out,45,-2,6,2);a(P.out,36,-6,4,2);if(here('maud',LAMP)){g.globalAlpha=.45;for(let k=0;k<3;k++)a('#f4f1ea',38+k*2,-10-((Math.floor(tick*4)+k*3)%6),1,2);g.globalAlpha=1}}});// and the kettle
  if(here('maud',LAMP))items.push({y:466,d:()=>drawWho(g,P,'maud',spot('maud'),tick)});
  items.push({y:510,d:()=>{const a=A(g,650,420);a(P.out,0,0,72,30);a('#8a5a3a',1,1,70,28);a('#a87a52',1,1,70,4);a(P.out,4,30,4,1);a(P.out,64,30,4,1);a(P.out,20,-8,30,10);a('#f4ead0',21,-7,14,8);a('#f4ead0',36,-7,13,8);a(P.out,35,-7,1,8);for(let k=0;k<3;k++){a('#9a8a7a',23,-5+k*2,10,1);a('#9a8a7a',38,-5+k*2,9,1)}a(P.out,56,-6,8,6);a('#f4f1ea',57,-5,6,4);a('#3b2b3a',58,-5,1,2)}});// her desk and the logbook
  items.push({y:690,d:()=>{const a=A(g,190,600);for(const [x,d] of [[4,-1],[10,0],[16,1]])for(let k=0;k<18;k++)a(P.out,x+Math.round(d*k*.35),12+k,1,1);a(P.out,4,4,22,8);a('#c89a3a',5,5,20,6);a('#f7dd8e',5,5,20,1);a(P.out,25,3,3,10);a('#3b3b44',26,4,1,8)}});// the brass telescope
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==LAMP||p.act==='desk')continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  items.push({y:836,d:()=>{const a=A(g,780,790);a(P.out,0,0,18,14);a('#3b3b44',1,1,16,12);a('#c89a3a',2,2,14,2);a('#f6d890',4,5,10,6);a(P.out,8,-4,2,4)}});// a storm lantern by the door
  furnish(g,P,LAMP,tick,items);
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function innGround(g,P){shell(g,P,['#f8d8b8','#c8784a','#f0c8a4'],['#c8684a','#d8805a','#e89a72'],true);const R=RR;
  for(const bx of [60,330,630,RW-66])R(g,'#8a5a3a',bx,0,9,330);R(g,'#8a5a3a',60,0,RW-120,9);
  R(g,P.out,327,615,306,174);R(g,'#2e8a7a',330,618,300,168);R(g,'#f6e8cc',342,630,276,144);R(g,'#2e8a7a',354,642,252,120);for(let k=0;k<8;k++)R(g,'#e8574a',372+k*30,696,12,12);return true}
 function innLayer(g,P,tick,front,py){const items=[],HP=HP0(),s=C();
  items.push({y:300,d:()=>{const a=A(g,410,96);a(P.out,0,0,48,44);a('#c89a6a',1,1,46,42);for(const [x,y,w,h,c] of [[3,3,12,10,'#f4f1ea'],[18,4,12,14,'#f6e08a'],[33,3,12,10,'#8fd0e8'],[4,17,14,12,'#f4a7c0'],[22,22,10,8,'#f4f1ea'],[34,16,10,14,'#a8e0a0'],[6,32,12,8,'#f4f1ea']]){a(P.out,x,y,w,h);a(c,x+1,y+1,w-2,h-2);a('#9a8a7a',x+2,y+3,w-4,1);a('#e8574a',x+(w>>1),y,1,1)}// the inn notice board
    seaWin(g,P,580,80,30,56,false);
    const u=A(g,700,90);for(const [k,c] of [[0,'#c8783a'],[1,'#e8b04a'],[2,'#8a5a2a']]){if(k===0&&!there('june','desk')&&!away('june'))continue;if(away('june')&&k===0){u('rgba(0,0,0,.08)',4+k*18,4,12,30);continue}u(P.out,4+k*18,14,12,14);u(c,5+k*18,15,10,12);u('#3b2b3a',9+k*18,19,3,3);u(P.out,9+k*18,0,3,15);u('#5a3a26',10+k*18,1,1,13)}// ukuleles on the wall
    for(const px of [300,660])fan(g,P,px,tick)}});
  items.push({y:440,d:()=>{const a=A(g,140,330);a(P.out,0,0,46,30);a('#8a5a3a',1,1,44,28);for(let r=0;r<3;r++)for(let k=0;k<5;k++){a(P.out,4+k*8,4+r*8,4,5);a('#e9b84f',5+k*8,5+r*8,2,2)}}});// a board of room keys
  if(there('june','desk'))items.push({y:456,d:()=>drawWho(g,P,'june',spot('june'),tick)});
  items.push({y:508,d:()=>{const a=A(g,130,420);a(P.out,0,0,74,30);a('#a87a52',1,1,72,28);a('#cfa070',1,1,72,4);for(let k=0;k<7;k++)a('#8a5a3a',5+k*10,8,6,20);a(P.out,8,-6,18,7);a('#f6e8cc',9,-5,8,5);a('#f6e8cc',18,-5,7,5);a('#e8574a',16,-6,2,7);a(P.out,52,-5,8,5);a('#e9b84f',53,-4,6,3);a(P.out,55,-7,2,2);a(P.out,64,-10,6,10);a('#5aa86a',63,-14,8,6);a('#e8574a',65,-13,3,3)}});// the front desk: the guestbook, a little brass bell, and a hibiscus
  items.push({y:560,d:()=>{const a=A(g,790,380);a(P.out,14,0,1,20);a(P.out,0,20,30,30);a('#e8d8b4',1,21,28,28);for(let r=0;r<7;r++)a('#c8a878',1,23+r*4,28,1);a('#2e8a7a',6,30,18,8);if(!there('oscar','cards')){}}});// the hanging chair
  if(s.jig<JIG_DAYS||true)items.push({y:712,d:()=>{const a=A(g,436,664);a(P.out,0,0,44,14);a('#a87a52',1,1,42,12);a(P.out,4,14,3,6);a(P.out,37,14,3,6);const pct=Math.min(1,s.jig/JIG_DAYS),cols=['#8ed0e8','#3aa4c0','#f4f1ea','#d8453f','#5aa86a','#ecd6a4'];for(let k=0;k<30;k++){if(k/30>pct&&pct<1)continue;a(cols[k%6],4+(k%10)*3,2+((k/10)|0)*3,3,3)}// the jigsaw: it fills in a little each day
    for(let k=0;k<6;k++)a(cols[k],8+k*5,11,2,2)}});
  items.push({y:712,d:()=>{const a=A(g,706,664);a(P.out,0,0,40,14);a('#2e6a4a',1,1,38,12);a('#3a8a5a',1,1,38,2);a(P.out,4,14,3,6);a(P.out,33,14,3,6);for(let k=0;k<4;k++){a(P.out,8+k*6,4,5,7);a('#f4f1ea',9+k*6,5,3,5);a(k%2?'#d8453f':P.out,10+k*6,6,1,1)}for(let k=0;k<5;k++)a('#c8a070',4,4+k,2,1)}});// the card table, and a heap of matchsticks
  if(spot('pearl')?.act==='paint'&&spot('pearl')?.sc===INN){}
  for(const id of PERSON_IDS){const p=spot(id);if(p?.sc!==INN||p.act==='desk')continue;items.push({y:p.y,d:()=>drawWho(g,P,id,p,tick)})}
  furnish(g,P,INN,tick,items);
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();SH.exit(g,P,front,true)}
 function furnish(g,P,sc,tick,items){
  if(sc===DIVE){items.push({y:745,d:()=>{const a=A(g,120,690);a(P.out,0,6,73,5);a(BW[2],1,7,71,3);a(BW[4],1,7,71,1);a(P.out,4,11,3,8);a(P.out,66,11,3,8);// a bench
     for(let k=0;k<3;k++){a(P.out,4+k*11,1,9,5);a(['#f0d24a','#2a9a9a','#e8574a'][k],5+k*11,2,7,4);a('#8ed0e0',6+k*11,3,5,2)}for(const fx of [42,54]){a(P.out,fx,0,9,6);a('#f0d24a',fx+1,1,7,4);a('#d8b030',fx+1,4,7,1)}}});// masks to try, and a pair of yellow fins
   items.push({y:752,d:()=>{const a=A(g,690,600),dr=Math.floor(tick*5)%3;a(P.out,0,30,52,20);a('#e8e4dc',1,31,50,18);a('#8ed0e8',2,32,48,4);a('#b8dcea',2,32,20,1);a(P.out,4,50,3,4);a(P.out,45,50,3,4);// a rinse tub
     a(P.out,47,0,3,31);a(P.out,38,-1,12,4);a('#9a9aa4',39,0,10,2);a(P.out,49,4,1,10);a('#e8574a',48,14,3,3);for(let k=0;k<3;k++)a('#8ed0e8',40+k*3,4+dr*5+k*2,1,3)}})}// and an outdoor shower with a pull chain
  if(sc===CONE){items.push({y:806,d:()=>{const a=A(g,180,760);a(P.out,0,0,66,10);for(let k=0;k<11;k++)a(k%2?'#a8e0c8':'#f4a7c0',1+k*6,1,6,8);a('#ffffff',1,1,64,1);a(P.out,3,10,3,5);a(P.out,60,10,3,5)}});// a striped bench under the window
   items.push({y:812,d:()=>{const a=A(g,704,736),t=Math.floor(tick)%5;a(P.out,1,0,16,15);a('#e8f4f8',2,1,14,13);for(let k=0;k<12;k++)a(['#e8574a','#f0d24a','#4a8fd0','#5aa86a','#f4a7c0','#f4f1ea'][(k+t)%6],3+(k%4)*3,4+((k/4)|0)*3,2,2);a('#ffffff',4,2,3,1);
     a(P.out,3,15,12,12);a('#e8574a',4,16,10,10);a(P.out,7,19,4,3);a('#9a9aa4',8,20,2,1);a(P.out,6,24,6,1)}})}// a gumball machine
  if(sc===LAMP){items.push({y:722,d:()=>{const a=A(g,672,630);a(P.out,2,0,30,18);a('#8a3a3a',3,1,28,16);a('#a84a4a',3,1,28,3);a(P.out,0,14,34,12);a('#8a3a3a',1,15,32,10);a('#c86a5a',5,15,24,5);a(P.out,0,10,6,14);a('#7a3030',1,11,4,12);a(P.out,28,10,6,14);a('#7a3030',29,11,4,12);
     a(P.out,3,26,3,4);a(P.out,28,26,3,4);a('#f4f1ea',10,4,14,6);a('#dcd8d0',10,8,14,1);// an old armchair with a crocheted cushion
     a(P.out,36,12,8,2);a(BW[2],37,12,6,1);a(P.out,39,14,2,14);a(P.out,37,8,6,4);a('#2f4a6a',38,9,4,2)}})// and a side table with a book on it
   items.push({y:802,d:()=>{const a=A(g,104,700),sw=Math.round(Math.sin(tick*1.5)*1);a(P.out,0,0,28,3);a('#5a3a26',1,1,26,1);a(P.out,2,3,3,31);a(P.out,23,3,3,31);a('#5a3a26',3,3,1,31);a(P.out,0,32,28,2);
     a(P.out,14,3,1,4);a(P.out,8+sw,7,12,12);a('#c89a3a',9+sw,8,10,10);a('#f7dd8e',10+sw,9,3,8);a(P.out,7+sw,18,14,2);a(P.out,13+sw,20,2,2);a('#c8a878',20,4,1,18)}})}// the old fog bell on its frame, and the bell rope
  if(sc===INN){items.push({y:814,d:()=>{const a=A(g,104,742);a(P.out,0,4,78,12);a('#2e8a7a',1,5,76,10);a('#3aa48a',1,5,76,2);a(P.out,0,0,10,22);a('#2e8a7a',1,1,8,20);a(P.out,68,0,10,22);a('#2e8a7a',69,1,8,20);a(P.out,8,14,62,8);a('#2a7a6a',9,15,60,6);for(let k=0;k<3;k++){a(P.out,12+k*19,-2,16,10);a(['#f6e8cc','#f4a7c0','#f6e08a'][k],13+k*19,-1,14,8)}
     const blink=Math.floor(tick*.6)%6===0;a(P.out,56,6,12,6);a('#e8a050',57,7,10,4);a(P.out,54,4,4,4);a('#e8a050',55,5,2,2);a(P.out,56,3,1,2);a(P.out,58,3,1,2);if(!blink)a(P.out,55,6,1,1);a('#e8a050',67,9,3,2)}});// the big sofa, with the inn cat asleep on it
   items.push({y:692,d:()=>{const a=A(g,104,560);a(P.out,0,0,38,44);a('#8a5a3a',1,1,36,42);for(let r=0;r<3;r++){a(P.out,1,13+r*14,36,2);for(let k=0;k<8;k++){const h=9+((k*3+r)%3);a(['#e8574a','#3aa4c0','#f0d24a','#5aa86a','#f4a7c0','#2f4a6a','#c8783a','#f4f1ea'][(k+r*3)%8],3+k*4,13+r*14-h,3,h)}}
     a(P.out,6,-6,26,7);a('#f6e8cc',7,-5,24,5);a('#9a8a7a',9,-3,20,1)}})}}// the book swap shelf, with a little sign on top
 function reefGround(g,P,tick){const R=RR,deep=['#8ad8e0','#6ac8d8','#4ab4cc','#3a9ebe','#2e88ae','#26749c','#20628a','#1b5478'];
  R(g,P.out,-300,-300,RW+600,RH+600);for(let i=0;i<8;i++){R(g,deep[i],-300,i*112-300*(i===0),RW+600,112+300*(i===0));if(i<7)for(let x=-300;x<RW+300;x+=12)R(g,deep[i+1],x+((x/12|0)%2?6:0),i*112+106,6,6)}R(g,deep[7],-300,896,RW+600,400);
  for(let k=0;k<5;k++){g.save();g.globalAlpha=.06+.03*Math.sin(tick*.8+k);g.fillStyle='#ffffff';g.beginPath();const x=120+k*200+Math.round(Math.sin(tick*.3+k)*20);g.moveTo(x,0);g.lineTo(x+60,0);g.lineTo(x-90,760);g.lineTo(x-180,760);g.closePath();g.fill();g.restore()}// sunbeams through the water
  for(let x=-300;x<RW+300;x+=12){const y=12+Math.round(Math.sin(x/40+tick*1.4)*2)*3;R(g,'#d8f4f4',x,y,12,3);if(((x/12)|0)%4===0)R(g,'#b8eaf0',x,y+9,6,3)}// the shining surface overhead
  R(g,P.out,357,-300,246,354);R(g,'#2f4a6a',360,-300,240,342);R(g,'#e8574a',360,30,240,9);R(g,'#1f3048',390,42,180,9);// the bottom of Kai's boat
  for(const lx of [459,495]){R(g,P.out,lx,51,6,270);R(g,'#c8c4cc',lx+1,51,3,270)}for(let y=78;y<320;y+=30){R(g,P.out,459,y,42,6);R(g,'#c8c4cc',462,y+1,36,3)}// and its ladder
  for(let x=-300;x<RW+300;x+=6){const top=Math.round((770+16*Math.sin(x/90)+8*Math.sin(x/37))/3)*3;R(g,'#c8b88a',x,top,6,RH+300-top);R(g,'#e0d0a0',x,top,6,6)}
  for(let i=0;i<70;i++)R(g,i%3?'#b8a878':'#d8c898',((i*131)%(RW+200))-100,800+((i*53)%90),i%4?9:15,3);// ripples in the sand
  for(let i=0;i<14;i++){const x=40+((i*67)%880);for(let k=0;k<6;k++)R(g,k%2?'#4f9a6a':'#6fb87a',x+Math.round(Math.sin(tick*1.3+i+k*.4)*k*.4)*3,764-k*12+((i*13)%30),6,12)}// sea grass, swaying
  return true}
 function coralArt(g,P,k,cx,cy,tick){const a=A(g,Math.round(cx/3)*3,cy);
  if(k===0){for(let r=0;r<14;r++){const w=Math.round(Math.sqrt(196-(r-14)**2)*1.6);a(P.out,-w-1,-r-1,2*w+2,1);a(r%3?'#e88a7a':'#f4a090',-w,-r,2*w,1)}for(let r=2;r<13;r+=3)a('#c8685a',-18+(r%2)*3,-r,36-(r%2)*6,1)}// brain coral
  else if(k===1){for(const [bx,h,d] of [[-12,26,-1],[-4,34,0],[5,30,1],[12,22,1]])for(let j=0;j<h;j++){const x=bx+Math.round(d*j*.25+Math.sin(j/4+bx)*1);a(P.out,x-1,-j,4,1);a('#a878d0',x,-j,2,1);if(j%7===6){a(P.out,x+d*2-1,-j-2,4,3);a('#c8a0e8',x+d*2,-j-2,2,2)}}}// staghorn coral
  else if(k===2){const sw=Math.sin(tick*.9)*1.5;for(let j=0;j<30;j++){const w=Math.round(Math.sin(Math.PI*j/30)*16)+2;for(let i=-w;i<=w;i+=3)a(j%3?'#e87a9a':'#f4a7c0',i+Math.round(sw*j/30),-j,2,1)}a(P.out,-1,-2,3,4)}// a pink sea fan, swaying
  else{for(const [ty,w] of [[-24,22],[-16,30],[-8,36]]){a(P.out,-w-1,ty-1,2*w+2,5);a('#f0a03a',-w,ty,2*w,3);a('#f6c870',-w,ty,2*w,1)}a(P.out,-3,-8,6,8);a('#c87a2a',-2,-8,4,8)}}// table coral
 function clamArt(g,P,x,y,tick){const a=A(g,Math.round(x/3)*3,y),o=Math.round((Math.sin(tick*.5)+1)*1.5);a(P.out,-20,-12,40,13);a('#9aa6b4',-19,-11,38,11);for(let k=0;k<6;k++)a('#7a8694',-17+k*7,-11,3,11);
  a(P.out,-18,-14-o,36,3+o);a('#3aa4c0',-17,-13-o,34,1+o);for(let k=0;k<8;k++)a('#5ad0a0',-16+k*4,-13-o+((k%2)?0:1),2,1)}// a giant clam, slowly breathing
 function critterArt(g,P,id,x0,y,tick){const R=RR,move=id==='shark'||id==='dolphin'?Math.round(Math.sin(tick*.35)*120):id==='turtle'?Math.round(Math.sin(tick*.25)*40):0,x=Math.round((x0+move)/3)*3,a=A(g,x,y),dir=id==='shark'||id==='dolphin'||id==='turtle'?(Math.cos(tick*(id==='turtle'?.25:.35))>0?1:-1):1,f=Math.floor(tick*3)%2;
  g.save();if(dir<0){g.translate(x*2,0);g.scale(-1,1)}
  if(id==='turtle'){a(P.out,-13,-10,24,12);a('#6a8a3a',-12,-9,22,10);for(const [px,py] of [[-9,-8],[-3,-8],[3,-8],[-6,-4],[0,-4]])a('#8aa85a',px,py,4,3);a(P.out,11,-8,7,6);a('#a8c870',12,-7,5,4);a(P.out,15,-6,1,1);a(P.out,-8,1-f,8,4);a('#a8c870',-7,2-f,6,2);a(P.out,4,1+f,8,4);a('#a8c870',5,2+f,6,2);a(P.out,-16,-6,4,3)}
  else if(id==='clown'){for(let k=0;k<9;k++){const sw=Math.round(Math.sin(tick*1.6+k)*1.5);a(P.out,-12+k*3+sw,-14,2,14);a('#c878d0',-12+k*3+sw,-13,1,12)}a(P.out,-14,-2,28,4);a('#a058b0',-13,-1,26,2);
   for(const [fx,fy] of [[-6,-18],[5,-12]]){const b=A(g,x+fx*3+Math.round(Math.sin(tick*2+fx)*2)*3,y+fy*3);b(P.out,0,0,9,5);b('#f08a2a',1,1,7,3);b('#ffffff',3,1,1,3);b('#ffffff',6,1,1,3);b(P.out,-2,1,2,3);b('#f08a2a',-1,2,1,1)}}
  else if(id==='puffer'){const p=Math.round((Math.sin(tick*.8)+1)*1.5);a(P.out,-8-p,-8-p,16+p*2,14+p*2);a('#e0c060',-7-p,-7-p,14+p*2,12+p*2);a('#f6e8b0',-6,-1,12,4);for(let k=0;k<6;k++)a(P.out,-8-p+k*3,-9-p,1,1);a(P.out,3,-4,2,2);a('#ffffff',3,-4,1,1);a(P.out,9+p,-3,3,4)}
  else if(id==='octopus'){a(P.out,-8,-24,16,14);a('#d8584a',-7,-23,14,12);a('#f08a7a',-5,-22,6,3);a(P.out,-3,-16,2,2);a(P.out,2,-16,2,2);for(let k=0;k<6;k++){const bx=-9+k*3;for(let j=0;j<8;j++)a('#d8584a',bx+Math.round(Math.sin(tick*1.2+k+j*.6)*(j*.3)),-10+j,2,1)}}
  else if(id==='cuttle'){const c=['#e8b0d0','#d0a0e8','#f0c890'][Math.floor(tick*1.5)%3];a(P.out,-12,-8,22,10);a(c,-11,-7,20,8);for(let k=0;k<10;k++)a('#ffffff',-11+k*2,(k+f)%2?-8:1,1,1);a(P.out,10,-6,4,5);for(let k=0;k<4;k++)a(c,13,-6+k,4+k%2,1);a(P.out,5,-5,2,2)}
  else if(id==='lobster'){a(P.out,-12,-8,24,7);a('#3a5a9a',-11,-7,22,5);for(let k=0;k<5;k++)a('#2a4a8a',-9+k*4,-7,1,5);a(P.out,12,-10,6,5);a('#3a5a9a',13,-9,4,3);a(P.out,15,-16-f,1,7);a(P.out,18,-14+f,1,5);a(P.out,-16,-8,4,7);for(let k=0;k<4;k++)a(P.out,-8+k*5,-1,1,3)}
  else if(id==='shrimp'){a(P.out,-6,-6,12,4);for(let k=0;k<5;k++)a(k%2?'#ffffff':'#e8574a',-5+k*2,-5,2,2);a(P.out,6,-9,1,4);a(P.out,8,-10+f,1,5);a(P.out,-8,-5,2,3)}
  else if(id==='conch'){a(P.out,-10,-10,20,10);a('#f4b890',-9,-9,18,8);a('#f8d8c0',-6,-8,10,2);for(let k=0;k<4;k++)a('#d8906a',-8+k*4,-6,2,4);a(P.out,8,-14,4,6);a('#f4b890',9,-13,2,4);a('#f4a7a0',-9,-3,10,2)}
  else if(id==='shark'){a(P.out,-24,-8,44,9);a('#8a96a4',-23,-7,42,7);a('#d8e0e8',-20,-3,34,3);a(P.out,-6,-16,8,9);a('#8a96a4',-5,-15,6,8);a(P.out,-6,-16,3,2);a(P.out,-30,-14+f,7,20);a('#8a96a4',-29,-12+f,5,16);a(P.out,14,-6,2,2);a(P.out,0,0,7,4);a('#8a96a4',1,1,5,2)}
  else if(id==='dolphin'){a(P.out,-24,-9,46,11);a('#6a7a8a',-23,-8,44,9);a('#c8d4dc',-18,-3,34,4);a(P.out,22,-6,6,4);a('#6a7a8a',22,-5,5,2);a(P.out,-2,-15,8,7);a('#6a7a8a',-1,-14,6,6);a(P.out,-30,-12+f,7,16);a('#6a7a8a',-29,-11+f,5,14);a(P.out,15,-6,2,2);a(P.out,-4,1,8,3)}
  g.restore();
  if(!spotted){const tw=Math.floor(tick*3)%3,sx=x0+move,sy=y-(id==='clown'?90:id==='octopus'?100:60);R(g,'#fff8c8',sx-3,sy-9-tw*3,6,18+tw*6);R(g,'#fff8c8',sx-9-tw*3,sy-3,18+tw*6,6);R(g,'#ffffff',sx-3,sy-3,6,6)}}// a twinkle, until you find it
 function reefLayer(g,P,tick,front,py){const items=[],HP=HP0();
  REEF_ROCKS.slice(0,4).forEach(([cx,cy],k)=>items.push({y:cy,d:()=>coralArt(g,P,k,cx,cy,tick)}));
  items.push({y:846,d:()=>clamArt(g,P,830,846,tick)});
  items.push({y:540,d:()=>{for(let k=0;k<14;k++){const t=tick*.6+k*.45,x=235+Math.round(Math.cos(t)*90+Math.sin(k)*20),y=460+Math.round(Math.sin(t*1.3)*36+Math.cos(k*2)*16),a=A(g,Math.round(x/3)*3,Math.round(y/3)*3),d=-Math.sin(t);a(P.out,0,0,5,3);a('#d8e8f0',1,1,3,1);a(P.out,d>0?5:-1,0,1,3)}}});// a school of little silver fish
  items.push({y:600,d:()=>{for(const [k,c] of [[0,'#f0a03a'],[1,'#f0d24a'],[2,'#e87a9a'],[3,'#8fd0e8']]){const x=Math.round(((tick*(30+k*9)+k*260)%1160)-100),y=400+k*90+Math.round(Math.sin(tick+k)*8),a=A(g,Math.round(x/3)*3,Math.round(y/3)*3);a(P.out,0,0,9,5);a(c,1,1,7,3);a('#ffffff',6,1,1,1);a(P.out,-3,0,3,5);a(c,-2,1,2,3)}}});// bigger reef fish going about their day
  const c=CRITTER[reefToday];if(c)items.push({y:c[1],d:()=>critterArt(g,P,reefToday,c[0],c[1],tick)});
  const k=spot('kai');if(k?.sc===SEA){items.push({y:k.y,d:()=>drawWho(g,P,'kai',k,tick)},{y:k.y+1,d:()=>{for(let i=0;i<5;i++){const t=(tick*.8+i*.2)%1;RR(g,'#e8fbff',k.x+15+Math.round(Math.sin(t*9+i)*2)*3,k.y-120-Math.round(t*200),6,6)}}})}// Kai, and his bubbles
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();
  if(front){g.save();g.globalAlpha=.1;g.fillStyle='#1b6a9a';g.fillRect(-300,-300,RW+600,RH+600);g.restore();// a blue hush over everything, you included
   const s2=A(g,375,288);s2(P.out,0,0,70,11);s2('#f6e08a',1,1,68,9);g.fillStyle=P.out;g.font='bold 17px sans-serif';g.textAlign='center';g.fillText('↑ BACK TO THE BOAT',480,311)}}
 function topGround(g,P,tick){const R=RR;R(g,P.out,-300,-300,RW+600,RH+600);
  R(g,'#3b3b44',60,0,RW-120,336);for(const wx of [93,372,651])seaWin(g,P,wx,24,72,92,false);for(const wx of [84,363,642,921])R(g,'#2a2830',wx-3,0,12,336);// tall windows all the way round
  R(g,'#d8453f',60,300,RW-120,30);R(g,'#b8352f',60,324,RW-120,6);R(g,P.out,60,330,RW-120,6);// the red trim
  R(g,'#4a4854',60,336,RW-120,RH-372);for(let y=342;y<RH-36;y+=18)R(g,'#3a3842',60,y,RW-120,3);for(let x=66;x<RW-60;x+=18)R(g,'#3a3842',x,336,3,RH-372);// an iron grating floor
  R(g,'#2a2830',36,0,27,RH);R(g,'#2a2830',RW-63,0,27,RH);R(g,'#2a2830',36,RH-36,RW-72,36);
  for(let r=-14;r<=14;r++){const w=Math.round(Math.sqrt(196-r*r)*11);R(g,r===-14||r===14?P.out:'#5a5660',480-w,552+r*3,2*w,3)}// the round brass-edged plinth the lamp stands on
  R(g,P.out,414,RH-48,132,48);R(g,'#2a2830',420,RH-45,120,45);for(let k=0;k<4;k++)R(g,'#6a6670',426,RH-42+k*11,108,5);// the hatch down to the stairs
  R(g,P.out,81,354,96,210);R(g,'#2f4a6a',87,360,84,204);seaWin(g,P,99,372,20,22,false);R(g,P.out,150,462,9,9);R(g,'#c89a3a',151,463,7,7);// the little door out to the gallery
  return true}
 function lensArt(g,P,tick,lit){const R=RR,N=26;R(g,P.out,417,516,126,60);R(g,'#c89a3a',420,519,120,54);R(g,'#f7dd8e',420,519,120,6);R(g,'#a87a2a',420,561,120,12);// the brass pedestal
  for(let r=0;r<N;r++){const w=Math.round((Math.sin(Math.PI*(r+.5)/N)*.75+.25)*96/3)*3,y=180+r*13;R(g,P.out,480-w-3,y,2*w+6,13);R(g,r%2?'#cdeef6':'#e8fbff',480-w,y+1,2*w,11);R(g,'rgba(255,255,255,.7)',480-w,y+1,2*w,2);
   if(lit){const hx=Math.round(480+Math.sin(tick*1.4+r*.05)*w*.8);R(g,'#fff4c8',hx-6,y+1,12,11)}}// rings and rings of glass, like a beehive made of ice
  R(g,P.out,450,150,60,33);R(g,'#c89a3a',453,153,54,30);R(g,'#f7dd8e',453,153,54,6);R(g,P.out,477,138,6,15);// the brass cap
  R(g,P.out,456,321,48,48);R(g,lit?'#fff4c8':'#f4e8c8',459,324,42,42);if(lit)R(g,'#ffffff',468,333,24,24)}// the lamp in the middle
 function topLayer(g,P,tick,front,py){const items=[],lit=dark()||foggy()||fest()?.id==='whales';
  items.push({y:560,d:()=>lensArt(g,P,tick,lit)});
  items.push({y:620,d:()=>{const a=A(g,730,520);for(const [x,d] of [[10,-1],[18,0],[26,1]])for(let k=0;k<24;k++)a(P.out,x+Math.round(d*k*.4),12+k,1,1);a(P.out,6,2,30,10);a('#c89a3a',7,3,28,8);a('#f7dd8e',7,3,28,2);a(P.out,35,0,4,14);a('#3b3b44',36,1,2,12);a(P.out,2,4,4,6)}});// the big brass telescope, pointing out to sea
  const m=spot('maud');if(m?.sc===TOP)items.push({y:m.y,d:()=>drawWho(g,P,'maud',m,tick)});
  items.sort((p,q)=>p.y-q.y);for(const it of items)if(front?it.y>py:it.y<=py)it.d();
  if(front){RR(g,'#3b3b44',432,858,96,21);g.fillStyle='#f4f1ea';g.font='12px sans-serif';g.textAlign='center';g.fillText('↓ STAIRS',480,873)}}
 function drawGround(g,sc,tick){const HP=HP0();if(!HP?.ready)return false;return sc===SEA?reefGround(g,HP.P,tick):sc===TOP?topGround(g,HP.P,tick):sc===CITY?cityGround(g,HP.P,tick):sc===DIVE?diveGround(g,HP.P,tick):sc===CONE?coneGround(g,HP.P,tick):sc===LAMP?lampGround(g,HP.P,tick):innGround(g,HP.P,tick)}
 function drawLayer(g,sc,tick,front,py){const HP=HP0();if(!HP?.ready)return;return sc===SEA?reefLayer(g,HP.P,tick,front,py):sc===TOP?topLayer(g,HP.P,tick,front,py):sc===CITY?cityLayer(g,HP.P,tick,front,py):sc===DIVE?diveLayer(g,HP.P,tick,front,py):sc===CONE?coneLayer(g,HP.P,tick,front,py):sc===LAMP?lampLayer(g,HP.P,tick,front,py):innLayer(g,HP.P,tick,front,py)}
 function lamps(sc){const n=night();
  if(sc===SEA)return [{type:'glow',x:480,y:20,r:60,c:'220,250,255',a:.25}];
  if(sc===TOP){const lit=dark()||foggy()||fest()?.id==='whales';return [{type:'glow',x:480,y:345,r:lit?70:24,c:'255,244,200',a:lit?.85:.25,core:lit}]}
  if(sc===DIVE)return [{type:'glow',x:190,y:170,r:18,c:'140,220,240',a:.3},{type:'glow',x:480,y:100,r:12,c:'255,230,180',a:n?.1:.25}];
  if(sc===CONE)return [{type:'glow',x:812,y:440,r:16,c:'255,180,210',a:.4,core:true},{type:'glow',x:480,y:120,r:14,c:'255,230,200',a:.2}];
  if(sc===LAMP)return [{type:'glow',x:136,y:420,r:12,c:'255,160,90',a:.45,core:true},{type:'glow',x:807,y:815,r:10,c:'255,220,150',a:.4,core:true},{type:'glow',x:480,y:20,r:20,c:'255,240,200',a:.25}];
  if(sc===INN)return [{type:'glow',x:300,y:60,r:14,c:'255,215,150',a:.3},{type:'glow',x:660,y:60,r:14,c:'255,215,150',a:.3},{type:'glow',x:300,y:380,r:10,c:'255,220,160',a:.3}];
  const out=LANTERNS.map(([x,y])=>({type:'glow',x:x+12,y:y-50,r:12,c:'255,215,150',a:n||foggy()?.5:.12,core:n}));
  out.push({type:'glow',x:240,y:390,r:20,c:'255,210,140',a:roomOpen(DIVE)?.3:.08},{type:'glow',x:645,y:390,r:22,c:'255,200,220',a:roomOpen(CONE)?.35:.08},{type:'glow',x:1040,y:400,r:24,c:'255,215,150',a:n||roomOpen(INN)?.38:.1},
   {type:'glow',x:1452,y:86,r:n||foggy()||fest()?.id==='whales'?56:10,c:'255,240,190',a:n||foggy()||fest()?.id==='whales'?.85:.15,core:true});
  if(n)out.push({type:'glow',x:1452,y:205,r:10,c:'255,215,150',a:.45,core:true},{type:'glow',x:1452,y:301,r:10,c:'255,215,150',a:.45,core:true});
  if(fireNow())out.push({type:'glow',x:FIRE.x,y:FIRE.y-30,r:70,c:'255,150,70',a:.55,core:true});
  if(grew('lights')&&(n||dusk()))for(let i=0;i<LANTERNS.length-1;i++)for(let k=1;k<8;k++){const [x1,y1]=LANTERNS[i],[x2,y2]=LANTERNS[i+1],t=k/8;out.push({type:'glow',x:x1+12+(x2-x1)*t,y:y1-66+(y2-y1)*t+Math.sin(t*Math.PI)*28,r:4,c:'255,225,170',a:.45})}
  if(fest()?.id==='boats'&&minute()>=1000)for(let k=0;k<8;k++)out.push({type:'glow',x:420+k*120,y:tideY()+80+((k*53)%120),r:8,c:'255,210,140',a:.5});
  return out}
 // ---------------------------------------------------------------- opening the way
 const unlocked=()=>C().told||(T().mer?.visits||0)>=AFTER;
 function tick(){const s=C();if(!s.told&&(T().mer?.visits||0)>=AFTER&&T().st==='open'){s.told=true;api.save();
  api.notify('🗺️ Skye has mapped the way to Coralita, a little island with a lighthouse and the bluest sea you’ve ever seen! Coralita is on the departures board at the Skyport now.')}}
 return {has,S,walkable,bounds,hit,approach,act,enter,drawGround,drawLayer,lamps,navSig,handle,spot,fest,weather,albumHtml,keepsakes,todayLine,unlocked,tick,CITY,C,M:C,tideY,schedule:id=>SCHED.find(r=>r[1]===id)?.[3]||''}}
// ---------------------------------------------------------------- keepsakes in the cottage
function drawKeepsake(g,kind,x,y){const HP=root.HearthPixel,P=HP?.P;if(!P||typeof kind!=='string'||!kind.startsWith(PREFIX))return false;
 const a=(c,ax,ay,w,h)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(x+ax*3,y+ay*3,w*3,h*3)};
 const sh=r=>{g.fillStyle='rgba(53,94,75,.2)';g.beginPath();g.ellipse(x,y+2,r,r*.28,0,0,Math.PI*2);g.fill()};
 const stand=()=>{a(P.out,-9,-6,18,6);a('#a07448',-8,-5,16,5);a('#cfa070',-8,-5,16,1)};// a driftwood stand
 const [,,group,...rest]=kind.split('-'),id=rest.join('-');
 if(group==='shell'){const s=SHELLS.find(v=>v[0]===id);if(!s)return false;const c=s[2];sh(22);stand();
  if(id==='scallop'||id==='cockle'){for(let r=0;r<8;r++){const w=2+r;a(P.out,-w-1,-14+r,w*2+2,1);a(c,-w,-14+r,w*2,1)}for(let k=-3;k<=3;k++)a('rgba(0,0,0,.15)',k*2,-12,1,6);a(P.out,-2,-6,4,2);a(c,-1,-6,2,1);return true}
  if(id==='cowrie'||id==='moon'){a(P.out,-6,-13,12,8);a(c,-5,-12,10,6);a('rgba(255,255,255,.4)',-4,-12,4,2);if(id==='cowrie')for(const [px,py] of [[-3,-10],[1,-11],[3,-9],[-1,-8]])a('#6e4a30',px,py,1,1);else{a('#9a8a7a',-1,-10,2,2)}return true}
  if(id==='conch'||id==='turban'||id==='auger'){const tall=id==='auger';for(let r=0;r<(tall?12:9);r++){const w=tall?Math.max(1,6-((r/2)|0)):Math.max(1,5-Math.abs(r-5));a(P.out,-w-1,-6-(tall?12:9)+r,w*2+2,1);a(r%2?c:'#f4f1ea',-w,-6-(tall?12:9)+r,w*2,1)}if(id==='conch'){a('#f4a7a0',2,-10,3,3)}return true}
  if(id==='sanddollar'){a(P.out,-6,-14,12,9);a(c,-5,-13,10,7);for(const [px,py] of [[0,-12],[-2,-10],[2,-10],[-1,-8],[1,-8]])a('#c8b890',px,py,1,1);return true}
  if(id==='starfish'){a(P.out,-1,-16,3,10);a(P.out,-6,-12,13,3);a(P.out,-5,-9,3,4);a(P.out,3,-9,3,4);a('#f0a03a',0,-15,1,8);a('#f0a03a',-5,-11,11,1);a('#f0a03a',-4,-8,1,2);a('#f0a03a',4,-8,1,2);return true}
  if(id==='urchin'){a(P.out,-5,-12,10,7);a(c,-4,-11,8,5);for(let k=0;k<6;k++)a(P.out,-6+k*2+((k%2)?1:0),-14+(k%2),1,2);return true}
  if(id==='glass'){for(const [px,py,cc] of [[-4,-10,'#8ed0c0'],[0,-12,'#a8d8f0'],[2,-9,'#8ed0c0'],[-2,-8,'#f4f1ea']]){a(P.out,px-1,py-1,4,4);a(cc,px,py,2,2)}return true}
  if(id==='nautilus'){a(P.out,-7,-15,14,11);a('#f4f1ea',-6,-14,12,9);for(let k=0;k<5;k++)a(c,-5+k*2,-14,1,9);a(P.out,-2,-12,4,4);a('#e8dcc0',-1,-11,2,2);a('rgba(255,255,255,.5)',-5,-14,2,2);return true}
  return false}
 if(group==='fest'){sh(26);
  if(id==='kite'){a(P.out,-1,-8,2,8);stand();a(P.out,-10,-30,16,10);a('#e8574a',-9,-29,14,8);a('#f4f1ea',-7,-27,2,2);a(P.out,6,-31,5,12);a('#e8574a',7,-30,3,10);for(let k=0;k<3;k++)a('#f4f1ea',-6+k*4,-24,2,2);return true}// a little fish kite
  if(id==='castle'){stand();a(P.out,-7,-18,14,12);a('#3aa4c0',-6,-17,12,11);a('#5ab8d8',-6,-17,12,2);a(P.out,-7,-20,14,2);a('#ecd6a4',-6,-19,12,1);a(P.out,-3,-15,6,6);a('#e9b84f',-2,-14,4,4);a('#e8574a',-1,-10,2,4);return true}// a sand bucket with a gold rosette
  if(id==='boats'){stand();a(P.out,-9,-12,18,5);a('#f4f1ea',-8,-11,16,3);a('#e8d8b4',-8,-9,16,1);a(P.out,-3,-22,6,10);a('#f6d890',-2,-21,4,8);a('#f0a03a',-1,-18,2,3);return true}// a paper lantern boat
  if(id==='whales'){stand();a(P.out,-11,-16,20,9);a('#9a7050',-10,-15,18,7);a('#cfa070',-10,-15,18,1);a(P.out,8,-20,5,5);a('#9a7050',9,-19,3,3);a(P.out,-7,-13,1,1);a('#6e4a30',-4,-10,8,1);return true}// a driftwood whale
 }
 if(group==='jigsaw'){sh(30);a(P.out,-14,-30,28,22);a('#a87a52',-13,-29,26,20);a('#8ed0e8',-11,-27,22,10);a('#2aa4bc',-11,-17,22,6);a('#ecd6a4',-11,-13,22,2);a('#f4f1ea',5,-27,3,12);a('#d8453f',5,-23,3,2);a('#d8453f',5,-18,3,2);a('#4f9a4a',-9,-21,4,4);a(P.out,-1,-8,2,8);a(P.out,-7,-1,14,2);return true}// the island jigsaw, framed, on a little easel
 return false}
// a beach cottage for a Coralita friend who moves to Maplewood
function drawHome(g,P,o,tick,{A,night}){const a=A(g,o.x-99,o.y-189),id=o.id,p=PEOPLE[id];if(!p)return false;
 const C={maud:['#f4f1ea','#dcd8d0','#2f4a6a'],kai:['#6ec4c0','#3a9aa0','#f0b048'],lulu:['#f4b8c8','#e090a8','#a8e0c8'],oscar:['#8ac0e0','#5a98c0','#c8583a'],pearl:['#f6e08a','#e0c05a','#3aa4c0'],remy:['#f4f1ea','#d8453f','#d8453f'],june:['#f2a888','#e08a6a','#2e8a7a']}[id]||['#f4f1ea','#dcd8d0','#3aa48a'];
 a(P.p3,6,56,54,6);for(let i=0;i<8;i++)a(P.p2,8+i*7,58,3,2);
 if(!o.built){a(P.out,8,40,50,18);a(C[0],9,41,48,17);for(let r=0;r<17;r+=4)a(C[1],9,41+r,48,1);for(const px of [8,32,57])a(P.out,px,20,1,38);a(P.out,8,24,50,1);a(P.out,8,34,50,1);return true}// clapboards going up, in scaffolding
 a(P.out,10,22,46,36);a(C[0],11,23,44,35);for(let r=0;r<35;r+=4)a(C[1],11,23+r,44,1);// clapboard walls
 for(let r=0;r<12;r++){a(P.out,8+r*2,21-r,50-r*4,2);a(r%2?C[2]:C[1],9+r*2,22-r,48-r*4,1)}// a pitched roof
 for(const wx of [15,41]){a(P.out,wx,30,10,10);a(night()?P.gold2:'#8ed0e0',wx+1,31,8,8);a(P.out,wx+5,31,1,8);a(P.out,wx+1,35,8,1);a(C[2],wx-2,30,2,10);a(C[2],wx+10,30,2,10)}// shuttered windows
 a(P.out,28,42,10,16);a(C[2],29,43,8,15);a(P.gold,35,51,1,2);a(P.out,24,56,18,3);a('#cfa070',25,56,16,2);// a door and a little deck
 if(id==='maud'){a(P.out,30,11,6,6);a('#2a3a4a',31,12,4,4);a(night()?'#fff4c8':'#bcd8ea',32,13,2,2);a(P.out,46,49,5,4);a('#f4f1ea',47,50,3,2);a('#e8a050',51,51,1,1)}// a little lamp in the attic, and Barnaby
 if(id==='kai'){for(const [x,c] of [[48,'#e8574a'],[52,'#f4f1ea']]){a(P.out,x,36,4,22);a(c,x+1,37,2,20)}}// surfboards by the door
 if(id==='lulu'){a(P.out,44,48,12,10);a('#f4a7c0',45,49,10,8);a('#f4f1ea',45,49,10,2);a(P.out,45,57,3,3);a(P.out,52,57,3,3)}// Granddad's cart
 if(id==='oscar'){a(P.out,44,52,14,6);a('#c8b890',45,53,12,4);for(let k=0;k<4;k++)a('#8a7a5a',46+k*3,53,1,4);a('#e8574a',53,52,2,2)}// nets drying
 if(id==='pearl'){a(P.out,44,50,12,8);a('#ecd6a4',45,51,10,7);a(P.out,47,46,4,5);a('#ecd6a4',48,47,2,4);a('#e8574a',49,44,3,2)}// a sandcastle on the step
 if(id==='remy'){a(P.out,46,44,8,8);a('#f4f1ea',47,45,6,6);a('#d8453f',47,45,2,2);a('#d8453f',51,49,2,2);a(P.out,49,47,2,2)}// a lifebuoy on the wall
 if(id==='june'){a(P.out,12,49,12,9);a('#c8783a',13,50,10,8);a('#5aa86a',11,45,14,5);for(const fx of [12,16,20])a(['#e8574a','#f4a7c0','#f0d24a'][(fx-12)/4],fx,46,2,2);a(P.out,46,40,8,10);a('#c8783a',47,41,6,6);a('#3b2b3a',49,43,2,2)}// hibiscus, and a ukulele in the window
 return true}
root.HearthCoralita={ID,PREFIX,KEY,PEOPLE,KEEPSAKES,FESTS,GROW,REEF,SHELLS,SIGHTS,CASTLES,CATCH,SCOOPS,SYRUPS,TOPS,SCHED,AFTER,JIG_DAYS,clean,setup,drawKeepsake,drawHome};
})(typeof window!=='undefined'?window:globalThis);
