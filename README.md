# Hearth & Harbor v3.0 — Generations: Chosen Growing Years

## v3.0.1 fixes (no new features, same save key)

- **Six of Pip's features respond to taps again.** Buttons for the bedtime ritual, neighbor walks, home help, Little Dreams, independent projects and mentor guides (`pr273`, `pn275`, `ph276`, `pd277`, `pi278`, `pm279`) were never forwarded by `game.js`, so tapping them did nothing. A new test fails if any module button is left unrouted.
- **Poppy's Daybook is styled again.** `household-v23.css` had been accidentally unlinked since v2.4.1, so the activity list showed as plain grey text.
- **Offline play works again.** `sw.js` hadn't been registered since the v0.7 rewrite. It now registers on the live HTTPS site and precaches the exact `?v=` files the page loads, so the first visit no longer downloads everything twice.
- **Pip's morning meadow spot** moved off the Meadow Net stand, so Pip and the sign no longer overlap.

Verified: 1,444/1,444 Node tests, plus headless-Chrome checks of the Daybook, town view, button routing and an offline reload. Not yet checked on a physical iPhone.

**Our agreed creative review milestone is here.** Pip's existing optional childhood growth now has a distinct, *never automatic*, early-teen chapter called **The Next Little Horizon**. After an Independent Child milestone, seven more village days and substantial genuine memories with Wren, the Friendship Corner, Poppy and their real cottage, you can choose whether Pip is ready to grow. The two directions—**Explore with Curiosity** and **Grow Through Kindness**—affect Pip's original character artwork, scale, cottage growth chart, self-directed creative routine, existing dream project themes and truthful Connections Atlas family history. Adult romance, jobs, school, artificial relationship rewards, new family claims, accounts and save resets are not introduced.

**Also fixed:** the game's main input handler now correctly forwards the **old** `pg280-*` growth buttons, which had been disconnected, as well as the new `pg300-*` decision controls. Every previous childhood stage is preserved on the original `hearth-harbor-save-v1` key.

[Read the complete v3.0 QA and player review guide](GENERATIONS_V300_REVIEW_AND_QA.md).

## Previous release — v2.9.9 Stories Brought Home

# Hearth & Harbor v2.9.9 — Stories Brought Home

**A real childhood friendship can now change life inside Poppy and Pip's cottage.** After a genuine Pip–Wren village outing on an earlier day, Poppy and Pip must complete a matching *real, timed shared household activity* to unlock one of three original, personally meaningful family conversations. Your response produces a small permanent, choice-colored pixel painting on the cottage wall and an authentic Connections Atlas memory. Three different earned stories become a little family gallery. No artificial auto-completion, new family ties, fake rewards, account, paywall or save reset.

[Read the v2.9.9 implementation, QA documentation and Generations roadmap](PIPS_STORIES_BROUGHT_HOME_V299_QA_AND_GENERATIONS.md).

## Previous release — v2.9.8 Childhood Reunions

# Hearth & Harbor v2.9.8 — Childhood Reunions

**Wren now independently checks on the actual Friendship Corner** once a genuine chapter has been created. Visit the painted sign with both children on a later day to make one of three individually written follow-up memories; each choice adds its own permanent stitched detail to the world artwork and changes real later dialogue. Physical presence, genuine previous chapter provenance and separate days are mandatory. This also repairs the v2.9.7 club buttons, which previously weren't connected through the main in-game action handler. No new save key, currency, paywall, account, fabricated family ties or instant relationship rewards.

[Read the v2.9.8 implementation, regression safeguards and Generations direction](WREN_CHILDHOOD_REUNIONS_V298_QA_AND_GENERATIONS.md).

## Previous release — v2.9.7 Friendship Corner

# Hearth & Harbor v2.9.7 — The Friendship Corner

**Pip and Wren can build a little permanent handmade place in Maplewood over three genuine days.** Each original story, color and nature chapter requires an earlier actual shared outing, a completed outing that day, physically traveling together to the real village project site, and choosing how to finish. Each chapter changes the original pixel-art friendship pennant in the playable world; the physical sign can be tapped to revisit true saved choices. No free click rewards, fake child memories, economy changes, new account or save reset.

[Read the v2.9.7 Friendship Corner implementation, save safeguards and QA roadmap](WREN_FRIENDSHIP_CORNER_V297_QA_AND_GENERATIONS.md).

## Previous release — v2.9.6 Living Child Friendships

# Hearth & Harbor v2.9.6 — Living Child Friendships

**Pip and Wren now have little spontaneous moments between their actual planned afternoons.** When Pip is genuinely nearby in Maplewood, Wren can independently walk over along safe village paths and briefly share original paper-picture greetings without interrupting the player. Their topic reflects actually earned friendship days and past interests. Real two-stop activities remain the only way to grow the saved friendship; idle encounters grant no coins, relationship points, fake memories or adult/family ties. No additional tab, save key, account, or reset.

[Read the v2.9.6 living-friendship implementation and QA roadmap](WREN_LIVING_FRIENDSHIPS_V296_QA_AND_GENERATIONS.md).

## Previous release — v2.9.5 Wren of Maplewood

# Hearth & Harbor v2.9.5 — Wren of Maplewood

**Maplewood has a second genuine younger resident.** Wren is a unique child with original character art, a daylong town schedule, real walking around houses and scenery, and three in-world friendship experiences with Pip. Bring Pip into the village to meet Wren, make an authored choice together, **actually walk both children to the little marked discovery spot**, and only then decide how to remember the afternoon. These real shared days change their peer friendship and Connections Atlas. Wren is **not** an adult, romantic option or automatically part of Poppy's household. No new navigation tab, account, currency or save reset.

[Read the v2.9.5 new-young-resident development and QA report](WREN_OF_MAPLEWOOD_V295_QA_AND_GENERATIONS.md).

## Previous release — v2.9.4 A Bond Built by Living

# Hearth & Harbor v2.9.4 — A Bond Built by Living

**Poppy and Pip's family bond now evolves from actual shared days.** Three authored family chapters unlock through real childhood care, home activities, personal initiative and social memories—not a click-to-fill relationship meter. Each optional, face-to-face reflection saves a lasting two-choice memory that affects Pip's future dialogue, original sprite gestures and confidence approaching Poppy, adds a unique handmade piece to the cottage wall, and appears in the Connections Atlas. Aging remains optional; no new navigation tab, currency, paywall or save reset.

[Read the v2.9.4 family relationship implementation, QA plan and Generations direction](POPPY_PIP_BOND_V294_QA_AND_GENERATIONS.md).

## Previous release — v2.9.3 Pip Comes to You

# Hearth & Harbor v2.9.3 — Pip Comes to You

**Pip can seek Poppy out in the playable cottage.** After real chosen guardianship and while Poppy is quietly at home, Pip may take a short genuine path around furniture to stand beside her and ask to share a little idea. The invitation appears as small original in-world child artwork, not a forced pop-up. Tap Pip to accept or simply carry on. All actual rewards still require the original completed, timed Poppy Daybook activity, with no extra money or save reset.

[Read the v2.9.3 development, mobile performance and QA report](PIP_COMES_TO_YOU_V293_QA_AND_GENERATIONS.md).

## Previous release — v2.9.2 Pip's Own Little Ideas

# Hearth & Harbor v2.9.2 — Pip's Own Little Ideas

**Pip can now ask Poppy to do something together.** A real nearby conversation offers one of four personally authored household activities, shaped by Pip's genuinely earned favorite interests. Poppy can let Pip lead or show them how, but the decision is saved **only after the original timed Household Daybook action really finishes with both characters at the same furniture**. Pip physically walks around the room to join. Their choices have modest lasting childhood consequences and distinct later dialogue, no invented rewards or new navigation tab.

[Read the v2.9.2 family life changes and QA report](PIPS_OWN_LITTLE_IDEAS_V292_QA_AND_GENERATIONS.md).

## Previous release — v2.9.1 Pip's Living Cottage Day

# Hearth & Harbor v2.9.1 — Pip's Living Cottage Day

**Pip walks the cottage for real.** The existing routine and earned Homegrown Personality interests now drive a genuinely navigated child actor instead of moving Pip through walls and furniture with a clock-position interpolation. A safe grid route follows your actual cottage floor and placed furnishings. Pip uses original stride-driven animation and honors real household activities, visiting neighbors and family rituals first. A compact Daybook line shows what the child is doing, without adding a new tab, reward currency or storage key.

[Read the v2.9.1 navigation fix, regression and Generations report](PIPS_LIVING_COTTAGE_DAY_V291_QA_AND_GENERATIONS.md).

## Previous release — v2.9.0 Guests Who Remember

# Hearth & Harbor v2.9.0 — Guests Who Remember

**Your guests now feel like participants.** When Poppy, Pip and an actual Maplewood neighbor share a timed cottage activity, the visitor and Pip each perform small original pixel-animated work, and Pip's truly earned interests influence their conversation. Afterward, six individually illustrated postcards appear in the actual cottage wall, recording the real choices made. The adult may remember the experience in later town conversations and take small, grid-routed visits back toward their normal community routines. **No extra tab, currency, account, save reset or artificial completion.**

[Read the v2.9.0 features, QA notes and Generations direction](PIPS_GUESTS_WHO_REMEMBER_V290_QA_AND_GENERATIONS.md).

## Previous release — v2.8.9 Living Cottage Visits

# Hearth & Harbor v2.8.9 — Living Cottage Visits

**Invite Maplewood's real adults to visit Pip and Poppy at home.** Talk face-to-face in town, meet the neighbor after they actually walk to the cottage on the next day, bring them through the normal door, then join all three characters at real household furniture. Finish a genuine Poppy Daybook task and make a meaningful final decision before the game records a family memory. All six villagers have distinctive personal scenes; the original iPhone 2.5D style, prior saves and existing relationships stay intact.

[Read the v2.8.9 family visit implementation, quality checks and Generations roadmap](PIPS_LIVING_COTTAGE_VISITS_V289_QA_AND_GENERATIONS.md).

## Previous release — v2.8.8 Homegrown Personality

# Hearth & Harbor v2.8.8 — Pip's Homegrown Personality

**Pip develops four distinct real household interests from the things you actually do together.** Read, tidy, cook or create with Pip through the existing timed Poppy Daybook action: after two genuine completed days of that kind, Pip gains an original little handmade cottage decoration and starts naturally choosing related activities in the actual world. The strongest interest shapes Pip's afternoon. During the real household activity Pip now visibly carries the appropriate little book, basket, napkin or crayons. No new scrolling menu, currency, save reset or artificial reward system.

[Read the v2.8.8 quality and Generations development report](PIPS_HOMEGROWN_PERSONALITY_V288_QA_AND_GENERATIONS.md).

## Previous release — v2.8.7 The Village Remembers

# Hearth & Harbor v2.8.7 — The Village Remembers

**Maplewood's adults remember what Pip actually helped create.** After a genuine project, its maker now walks back to the saved pixel-art keepsake during the day. Bring Poppy and Pip to the real site, talk with the villager, and choose a personal follow-through. Each outcome becomes a true family-history memory, affects later dialogue, and adds a lasting original pixel ribbon to the actual world object. The original child and adult relationships, save file, mobile art direction and prior updates remain intact.

[Read the v2.8.7 development and quality report](PIPS_VILLAGE_REMEMBERS_V287_QA_AND_GENERATIONS.md).

## Previous release — v2.8.6 Companion Paths

# Hearth & Harbor v2.8.6 — Pip's Companion Paths

**Pip now actually navigates Maplewood around houses, gardens, ponds and fences rather than trying to walk straight through scenery.** The optional escort reuses Poppy's existing grid pathfinding, follows changes of direction, never teleports across obstacles, pauses cleanly for dialogue, and moves with distance-driven child animation. Family crafts and adventures now explain when Pip has not reached their actual object yet, so Poppy can wait and retry. Older saves, village crafts and handmade keepsakes remain unchanged.

[Read the v2.8.6 movement changes, QA and Generations roadmap](PIPS_COMPANION_PATHS_V286_QA_AND_GENERATIONS.md).

## Previous release — v2.8.5 Living Neighborhood Keepsakes

# Hearth & Harbor v2.8.5 — Living Neighborhood Keepsakes

**Maplewood now remembers Pip's genuinely completed neighborhood projects in its actual 2.5D town.** Six separate original hand-crafted pixel decorations appear after you truly help those particular villagers. Tap a finished keepsake, walk to it in the world, and read the exact choices your household made. During real craft work, Poppy, Pip and the adult neighbor now visibly participate with grounded hand-and-paper animation; after completion, a short celebration marks the moment. All records stay in the same original old-save-compatible system, without new accounts, passive prizes or added currencies.

[Read the v2.8.5 development report, release QA and Generations direction](PIPS_LIVING_NEIGHBORHOOD_V285_QA_AND_GENERATIONS.md).

## Previous release — v2.8.4 Neighborhood Helpers

# Hearth & Harbor v2.8.4 — Pip's Neighborhood Helpers

**New: six authored, physically played crafts with Maplewood's real adults.** Once Pip has met a resident and reached the first optional growth chapter, Poppy and Pip can help the real villager in town. Choose an idea, physically walk to and tap two glowing craft pieces, and make a final thoughtful choice. Only a genuinely finished project becomes a small memory and strengthens the appropriate child need and adult friendship. Three different completed neighbor projects earn a little community ribbon visible on Pip's playable character. Existing saves and earlier adult, Pip and seasonal family systems are preserved.

[Read the v2.8.4 activity implementation, quality checks and Generations handoff](PIPS_NEIGHBORHOOD_HELPERS_V284_QA_AND_GENERATIONS.md).

## Previous release — v2.8.3 The Family Seasons Sampler

# Hearth & Harbor v2.8.3 — The Family Seasons Sampler

**Poppy and Pip can now revisit their genuinely earned handmade family keepsakes through three playable rituals.** Begin in person beside Pip in the cottage, walk to the physical wall frame, make a meaningful first choice, then finish a real timed Poppy household activity beside the actual furniture before making a final choice. The Welcome Ribbon inspires a letter, the Sunday Recipe Card a supper, and the Orchard Print a creative nature memory. Queuing, canceling or opening a menu never generates an instant reward.

Each actual completed moment records the day, season, heirloom and two selected decisions. As Poppy and Pip make memories across different in-game seasons, **a new seasonal quilt sampler gradually appears as original illustrated artwork on the playable cottage wall**. Three distinct seasons complete it, with only +1 home comfort. Earlier saves and adult/child gameplay remain intact without forcing aging, fictitious relatives or passive money.

[Read the v2.8.3 implementation, QA and Generations roadmap](PIPS_FAMILY_SEASONS_V283_QA_AND_GENERATIONS.md).

## Previous release — v2.8.2 The Little Legacy Shelf

**Poppy and Pip can now turn real long-running family traditions into three handmade keepsakes in the playable cottage.** Each is grounded in one of the original adult Home & Town Traditions (Welcome House, Sunday at the Table, Roots by the Window), authentic completed childhood experiences, and a final real Poppy Daybook household routine with Pip physically joining. Merely opening a menu or queuing earns nothing.

The Welcome Ribbon, Sunday Recipe Card and Orchard Window Print are illustrated as distinct permanent framed artworks on the actual 2.5D cottage wall, with a small +1 home comfort each. The Connections Atlas preserves the true family memory date, without inventing biological kinship, adult employment or another guardian. Existing saves, earlier resident household traditions and all previous Pip progression remain compatible.

[Read the v2.8.2 implementation, QA and Generations handoff](PIPS_FAMILY_LEGACY_V282_QA_AND_GENERATIONS.md).

## Previous release — v2.8.1 Pip's Growing Adventures

**Pip's Growing Child and Independent Child stages now unlock six distinct physical activities in the actual 2.5D village.** Growing children can explore flowers with Mabel, help Rosie make the market welcoming, and practice color with Bea. Independent children can put together stories with Jun, plan recipe ideas with Oliver, and learn about the pond with Finn.

These are not instant menu rewards: Poppy must actually walk with Pip to the real neighbor, **tap three separate glowing illustrated world objects** and physically walk to each stop, then make a final reflective choice. A completed journey creates one genuine dated child memory per day and a small need boost. The memories appear in the Connections Atlas, without inventing family ties. There is no new paid service, account, passive income or separate save key; existing games and childhood progression remain compatible.

[Read the v2.8.1 implementation, QA and Generations roadmap](PIPS_GROWING_ADVENTURES_V281_QA_AND_GENERATIONS.md).

## Previous release — v2.8.0 Pip's Growing Seasons

**Pip can now genuinely grow through two optional developmental childhood milestones.** After earning a foundation in real story/nature/art activities, helpful cottage routines, bedtime care, neighbor friendships, and later completed dreams and independent projects, the player can choose to celebrate **Growing Child** and then **Independent Child**. Nothing happens just because time passed or a menu was opened; Pip remains a child without invented birthdays, parents, adult jobs or passive currency.

Growth visibly affects the **actual playable 2.5D world**: Pip's sprite gets taller, new original accessories appear, the family cottage gains a handmade height-chart, and Pip's morning and afternoon dream-based project stations become more independent. The Daybook shows truthful milestone progress and the Connections Atlas records genuine dates. All previous saved progress and gameplay remain compatible under the unchanged local save key.

[Read the detailed v2.8.0 QA, save migration and Generations roadmap](PIPS_GROWING_SEASONS_V280_QA_AND_GENERATIONS.md).

## Previous release — v2.7.9 Maplewood's Little Guides

**Pip can now develop real, lasting bonds with the village's six existing adult neighbors.** Each real two-part neighbor encounter increases genuine familiarity, permanently retaining the progress even after old scrapbook pages roll off. After two distinct shared days, Poppy may explicitly choose that neighbor as Pip's favorite village guide—this is friendship, not a new legal or biological family link.

Guided afternoons are **off by default**. After choosing to allow them, Pip can spend noon to 5 PM next to their guide at the villager's **actual moving location** in Maplewood, provided the character is present and there is a valid place to stand. Original child sprite and world props, touch position, map navigation and the Daybook follow Pip to the genuine spot. Poppy can join a different two-part activity with each real guide; only finished in-person sessions become dated childhood memories and small capped need benefits. No automatic payments, fabricated school or passive grinding.

[Read the v2.7.9 implementation, QA and Generations handoff](MAPLEWOOD_LITTLE_GUIDES_V279_QA_AND_GENERATIONS.md).

## Previous release — v2.7.8 Pip’s Independent Little Projects

**Pip’s childhood dreams now shape what they actually do inside the playable cottage.** After choosing optional guardianship and a childhood dream, Pip independently follows a different morning and afternoon schedule, with real locations, movement, character working frames and handmade little world props for storytelling, caring for home or exploring nature. Unselected dreams leave earlier schedules intact, and peaceful rest and bedtime remain familiar.

Visit Pip at the actual project station between 6 AM and 6 PM to optionally join a genuinely interactive two-step activity. A completed activity records an authentic per-day memory and small child-only encouragement. Canceled/remote/menu-only activities grant nothing. Earned aspirations enrich world art, and completed project days appear in the Connections Atlas without changing real family ties or adult systems. Older saves remain compatible with the original storage key.

[Read the v2.7.8 implementation, QA and Generations handoff](PIPS_INDEPENDENT_PROJECTS_V278_QA_AND_GENERATIONS.md).

## Previous release — v2.7.7 Pip's Little Dreams

**Pip can now pursue a real, chosen childhood aspiration.** Keeper of Stories, A Heart for Home and The Wonder Collector combine already-playable Story, Nature, Art, neighboring-villager conversations, cozy bedtime memories and actual household help into six earned chapters across three lifelong interests. Standing beside Pip after optional guardianship lets you choose or switch dreams; switching never erases previous achievements.

Real completed activities, not instant menu clicks, make progress. Claiming an unlocked chapter gives a small one-time encouragement, an original visible aspiration emblem on Pip, and—on completing both chapters of a dream—an illustrated framed keepsake in the playable cottage. True dated achievements also appear in the Connections Atlas, without invented biological parentage or new adult-romance rules. All existing saves and the original iPhone offline game remain compatible.

[Read the v2.7.7 technical QA and Generations handoff](PIPS_LITTLE_DREAMS_V277_QA_AND_GENERATIONS.md).

## Previous release — v2.7.6 Little Helping Hands

**Pip now participates in Poppy's actual cottage routines.** After choosing guardianship, stand beside Pip and invite them to read, tidy, set the table or create together. Poppy's existing Daybook walks her to real household furniture and finishes the normal timed activity. Only that genuine first daily completion creates a childhood memory; opening a menu or queuing a task gives nothing.

Pip appears near the real furniture while helping. Three different shared tasks on three distinct days earn an original handmade cloth banner illustrated on the playable cottage wall and a small capped comfort benefit. No coins, invented family relationships, punitive care rules or new storage accounts. Every previous save, adult household feature, childhood activity, neighbor walk and bedtime memory remains compatible.

[Read the v2.7.6 implementation, quality gates and Generations roadmap](LITTLE_HELPING_HANDS_V276_QA_AND_GENERATIONS.md).

## Previous release — v2.7.5 Pip's Neighbor Walks

**Pip can now join a real village walk and meet actual residents.** After opting into guardianship, visit Pip in the cottage and take a stroll; Pip follows Poppy's position in the playable 2.5D town. The live child is more than a static menu icon, with movement, directional sprite frames, and a small illustrated companion ribbon.

Bring Pip near the actual six residents to play distinct two-step child-appropriate activities. Both parts and a genuinely present adult are required before an authentic memory is earned; events are saved with the real game day and added to the Connections Atlas as history, never as a fictitious family relationship. Adult marriages, jobs, friendship and household finances remain untouched. Previous iPhone saves and all earlier Pip activities are preserved.

[Read the v2.7.5 implementation and Generations handoff](PIPS_NEIGHBOR_WALKS_V275_QA_AND_GENERATIONS.md).

## Previous release — v2.7.4 Permanent Child Learning

**Pip's genuine childhood growth now survives long playthroughs.** The three Storytelling, Nature and Creativity practice records only advance after real completed activities, and permanently retain earned milestones when the bounded scrapbook rolls over after many days. Earlier saves migrate safely from their real remaining memories. The original save key, all adults, Pip's routine, cottage, guardianship and bedtime gameplay remain unchanged.

[Read the small v2.7.4 quality patch and migration report](PERMANENT_CHILD_LEARNING_V274_QA.md).

## Previous release — v2.7.3 Pip's Living Day

**Pip now lives a visible daily rhythm.** Maplewood's first younger resident moves smoothly through four in-world routines with animated walking/facing and handmade little activity props. After you choose to become Pip's guardian, a different household routine runs inside Poppy's cottage. Pip's Daybook shows real current activities, daily schedules and three earned learning tracks based on completed Story, Nature and Art activities.

A new two-part cozy bedtime ritual, available only after 6 PM when the guardian visits Pip in the cottage, creates a genuine saved bedtime memory on completion, once per day. It gives a small Joy/Confidence benefit—no coins, forced aging, fake parentage or instant menu rewards. Original local saves, six adults, their homes, marriages and earlier gameplay stay intact.

[Read the v2.7.3 QA and Generations handoff](PIPS_LIVING_DAY_V273_QA_AND_GENERATIONS.md).

## Previous release — v2.7.2 Little Sprouts: Pip Arrives

**Our first real younger resident has arrived in the playable world.** Pip is a smaller character in Maplewood, with their own name, Child stage, Joy/Curiosity/Confidence needs, proximity-based meetings, three genuine three-part activities and a saved history of earned moments. Pip appears in the Connections Atlas but is not included in adult-only jobs, marriage or romance.

Spend time with Pip across three different in-game days and complete all three kinds of activities to unlock an optional guardian invitation. If the player deliberately accepts, Pip actually moves into Poppy's playable cottage, with a real avatar there and a guardian connection in the Atlas—not an invented biological family. This is an early childhood pilot, not yet schools, full parenting or v3.0.

[Read the v2.7.2 QA and Generations handoff](LITTLE_SPROUTS_V272_QA_AND_GENERATIONS_HANDOFF.md).

## Previous release — v2.7.1 Our Connections Atlas

**The first reliable family graph is playable.** The new illustrated Connections Atlas connects each of Maplewood's seven actual residents and seven households to only those marriages, chosen-family promises, living arrangements, moves and family portraits that the original game has truly recorded. Living together is never mislabeled as marriage or ancestry. Tap any earned Family Portrait on the playable house wall to read its history, explore the two people and visit their authentic family album. The Atlas grants no coins, children, guardians, fake memories or passive bonuses. It works offline on iPhone and preserves the original save key.

The existing Family Portraits feature remains fully functional. The update also removes duplicate family menu entries and a stray visual brace from v2.7.0.

[Read the v2.7.1 technical QA and Generations handoff](CONNECTIONS_ATLAS_V271_QA_AND_GENERATIONS.md).

## Previous release — v2.7.0 Our Family Portraits

**Generations Prelude, first playable slice:** Real married or voluntarily chosen-family residents living together can make one of three illustrated household portraits. Both must genuinely complete their own read, chat, or hobby activity through existing household routines; queuing or choosing does not instantly grant a keepsake. The resulting shared portrait is drawn inside the actual residence, saves its original family and day, and gives a modest +2 comfort (up to two per home). Moves or later family separation never erase an earned memory. Older saves and offline iPhone play remain compatible. No children, fake family relationships or full multigeneration system are claimed.

[Read the v2.7 implementation, QA and next Generations steps](FAMILY_PORTRAITS_V270_QA_AND_GENERATIONS_HANDOFF.md).

## Previous release — v2.6.0 Village Memory Walk

**Maplewood itself can now remember your life in the village.** The new **🌿 Village Memory Walk** connects previously completed public works to authentic stories from the Household Chronicle. Restore the Blossom Promenade, Lantern Plaza and Rosie's Orchard Cart, and earn matching real home traditions, roommate projects or shared suppers. Then travel to each spot in the playable 2.5D town to install an original illustrated public memorial. Merely selecting a story or opening a menu cannot install it.

Each of the **three distinct, tappable, season-aware public exhibits** becomes a permanent feature of the village, preserving the real home and original day of the event. Visiting an installed place on foot gives a small, once-daily **+4 Fun and +2 Social**, without coins, items, paywalls, passive rewards or repeats. Once all three sites are installed, an original flower-decorated **Village Story Tree** becomes visible and there is one final small celebration.

The release preserves the original `hearth-harbor-save-v1` key; old saves retain their existing homes, Chronicle, town projects and heirlooms. The new data is strictly sanitized and cached for iPhone browser offline play. **35 new regression checks** target **589 full-suite tests**. A physical iPhone Safari screenshot/touch/VoiceOver and long-session QA pass remains outstanding.

**This is the requested v2.6 checkpoint. Stop development here** until we decide how to proceed toward v3.0 Generations.

[Read the v2.6 technical QA and v3.0 planning handoff](V26_MEMORY_WALK_QA_AND_30_HANDOFF.md).

## Previous milestone — v2.5.37 Heirloom Cabinet

**Your household's actual memories can now become real possessions that travel between homes.** The new **✦ Heirloom Cabinet** lets you choose an already completed Chronicle event—a home move, roommate collaboration, supper, tradition or personal nook—and have an actual resident (or Poppy) **finish a real Hobby activity** to make its commemorative object. A button can queue that hobby into the maker's existing independent Daybook or Poppy's own cottage routine without granting an instant reward.

Five distinct original Canvas2D miniatures—the First House Key, Together Figurine, Family Supper Plate, Village Memory Wreath and Favorite Nook Album—appear in carved display cabinets inside the **actual playable home**. Each object has a unique saved origin and maker and can be **gifted as a single physical item** to a real resident in another occupied home. The object moves; it never duplicates, while its original historical memory stays in its source home's Chronicle. Two kept items per home give up to **+4 home comfort** under the original 100 cap. The system has no income, currencies or fake relatives.

The original `hearth-harbor-save-v1` data remains compatible; new heirloom history is stored in a safe optional field. **36 new regression checks** bring the full expected suite to **554 tests**. Physical iPhone Safari visual, touch and VoiceOver QA is still outstanding.

[Read v2.5.37 architecture, test coverage and Generations roadmap](HEIRLOOM_CABINET_V2537_QA_AND_ROADMAP.md).

## Previous milestone — Seasons of Life v2.5.36

**Optional adult life chapters have arrived.** Open **🍂 Seasons of Life · Birthdays** from the Menu, Journal, or a home's Daybook. Aging remains **off by default** for all existing saves. Enabling it uses the game's actual **28-day seasonal year**, giving each of the six adult residents a staggered birthday and gradual Young Adult → Adult → Elder chapters after two and five village years. It can be **paused and resumed** without catching up missed days, changing old saves or losing earned history.

On a real birthday milestone, you can ask a current housemate to **genuinely cook a birthday meal or have a birthday conversation**; completed real manual/autonomous activities earn small capped social and relationship rewards and a permanent history. Two real birthday celebrations in a home earn an original hand-painted **birthday garland and +2 comfort**. Elders have silver-haired resident sprite variations and can grant small additional benefits from **genuinely completed mentorship**, including the Hobby Studio.

No forced age changes, invented children, extra currencies, automatic birthday payouts or punitive elder stat reductions. **33 new regression tests** target **518 in total**. Existing `hearth-harbor-save-v1` storage is unchanged and new life-stage data is strictly cleaned on import. Physical iPhone Safari visual, touch and VoiceOver QA remains outstanding.

[Read v2.5.36 architecture, test and Generations roadmap](SEASONS_OF_LIFE_V2536_QA_AND_ROADMAP.md).

## Previous milestone — Little Acts of Care v2.5.35

**Housemates can now look after one another based on their actual needs.** Visit a two-resident home, open the Daybook and choose **💗 Little Acts of Care**. When a roommate's Food, Social, Fun or Energy falls below 60, the other resident can genuinely help by completing a corresponding real Meal, Chat, Read or Tidy activity. Guide the caregiver yourself or put that specific action into their independent daily schedule; selecting the request alone never grants benefits.

Successfully finishing the correct activity restores up to **12** of the recipient's current need, gives the caregiver **+2 Social** and strengthens their existing relationship by **+1**, all strictly capped and once per home and involved resident per day. Three separate genuine days of caring unlock an original **hand-stitched quilt** displayed inside that home and **+2 home comfort** under the normal 100 cap. The game remembers who helped whom, preserves authentic household history, and disallows farming by repeating tasks, changing homes, or canceling a request.

The existing `hearth-harbor-save-v1` storage remains compatible; the optional caring history is carefully cleaned on import. **33 new regression tests** increase the expected full suite to **485**, including a simulation that runs the actual guided household action from `game.js`. Physical iPhone Safari rendered/touch/VoiceOver testing remains outstanding.

[Read the v2.5.35 implementation, QA and Generations roadmap](LITTLE_ACTS_OF_CARE_V2535_QA_AND_ROADMAP.md).

## Previous milestone — Passing It On v2.5.34

**Neighbors can now actually teach and learn from one another inside the home.** Choose a mentor and learner in a two-person household and pick one of **four real skills**: reading, cooking, tidying or creative hobbies. The mentor must genuinely finish the selected activity before the learner can perform the matching real activity. Queue the next step in that resident's independent Daybook or guide them manually; the system never skips a room animation or pays rewards for a button click.

A fully completed session gives small, capped relationship and needs benefits plus a persistent lesson in the learner's record. **Two, four and six genuine completed lessons** build confidence in that subject, adding **+2, +3 or +4 Fun** when that resident genuinely completes a matching activity on a later day. Learned knowledge survives moving homes. Every lesson includes visible progress in a new illustrated learning book, and an original subject-specific chart is drawn into the actual playable residence. Unfinished sessions can be canceled without losing earned lessons.

The storage key remains `hearth-harbor-save-v1` with sanitized optional mentorship records. No new currency, forced aging, children, invented relations or passive rewards. **35 new regression cases** bring the intended full suite to **452**. Physical iPhone Safari rendered visual/touch/VoiceOver QA remains outstanding.

[Read the v2.5.34 implementation, tests and Generations roadmap](PASSING_IT_ON_V2534_QA_AND_ROADMAP.md).

## Previous milestone — Family Roots v2.5.33

**Family Roots brings genuinely different connections into the same household record:** real existing marriages, actual co-residents, and optional non-romantic chosen-family bonds earned through meaningful shared activities. Each home’s residents appear in a new warm, mobile-friendly family book, alongside the marriage and promise history. A couple's wedding is never invented or replaced by a generic roommate tag, and moving houses doesn't erase a genuine connection.

**Chosen family** is available when two current housemates have completed at least two actual shared projects on separate days, built a minimum friendship bond and eased any serious tension. The promise itself is free and grants no rewards. Afterwards, a genuine once-daily completed conversation between co-residents can restore a modest amount of Social, build trust and gently ease tension. A pair-of-leaves keepsake appears directly in the actual residence scene, and the relationship can later be ended—even after a house move—without deleting memories.

Saves keep the existing `hearth-harbor-save-v1` key; original weddings and all existing gameplay stay authoritative. The new relationship link record is sanitized on import. **27 new regression checks** bring the intended suite to **417**, including old saves, wedding precedence, moving, voluntary reversal and reward limits. A physical iPhone Safari visual, touch and VoiceOver review is still outstanding.

[Read v2.5.33 implementation, QA and future Generations roadmap](FAMILY_ROOTS_V2533_QA_AND_ROADMAP.md).

## Previous milestone — The Household Chronicle v2.5.32

**Every home can now remember its own story.** The new **📖 Household Chronicle** pulls genuine previously earned milestones from your existing save—roommate moves, completed two-person projects, family suppers, full three-part traditions, and personal keepsakes—into a single warm, dated household journal. It tracks **Poppy’s cottage and all six residences separately** and preserves memories even if neighbors move elsewhere.

Browse a home’s history, choose up to **two moments to display**, and watch small, original illustrated memory frames appear in the **actual 2.5D home scene**, with different art for each type of remembered moment. Visible framed memories give +1 permanent home comfort each (max +2 per home, within the game’s existing cap). Unpinning frees display space but never deletes the original event. Only genuinely recorded source events are eligible; merely opening the journal grants no rewards.

Your original `hearth-harbor-save-v1` storage and older in-game progress remain compatible. The Chronicle is the foundation for future generational history, **not** forced aging, invented families or a replacement game mode. **24 new automated tests** target **390/390 regression checks** in total. Physical iPhone Safari visual, touch and VoiceOver QA remain outstanding.

[Read v2.5.32 architecture, quality coverage and the Generations roadmap](HOUSEHOLD_CHRONICLE_V2532_QA_AND_ROADMAP.md).

## Previous milestone — Personal Corners v2.5.31

**Six different neighbors now have different homes that feel like theirs.** Mabel enjoys a real potted plant, Rosie a comfortable chair, Oliver a rug, Jun a bookcase, Bea fresh flowers, and Finn a lamp. Placing each favorite furnishing in their *current residence* creates a bespoke original in-world décor detail beside the actual furniture and **+2 home comfort per happy resident**, within the existing cap.

Each resident can earn a small, bounded daily happiness/social benefit by **genuinely finishing their favorite routine with that furniture present**; three separate days earn a personal handmade memento that lives alongside the furnishing. The Household Daybook shows each roommate’s wishlist, matched furniture, progress and memory history. Another important fix: **Little Passions Studio hobby completion now correctly counts toward active two-person Storybook Corner projects**.

No additional purchases are required beyond the game's existing furniture options, and no new currency or outside services are introduced. Saves remain compatible under the original `hearth-harbor-save-v1` key. **22 new regression scenarios** bring the suite to an expected **366 tests**. Physical iPhone Safari visual/gesture/VoiceOver QA remains outstanding.

[Read v2.5.31 implementation, test coverage and Generations roadmap](PERSONAL_CORNERS_V2531_QA_AND_ROADMAP.md).

## Previous milestone — Shared Scenes v2.5.30

**Roommate projects now unfold visibly inside the actual residence.** While two residents work through a breakfast, storybook, or evening-lantern project, the game draws their original shared work area, personal contribution markers and **live activity progress following each resident’s real position**. These indicators reflect the existing manual and autonomous activity timers; paused or canceled work cannot pretend to be finished.

The improvement is in the playable Canvas2D game itself, not a promotional mockup. It does not alter rewards or saves, and the three earned wall-shelf keepsakes from v2.5.29 remain intact. **16 new regression cases**, target total **344**. Physical iPhone Safari visual/touch tests remain outstanding.

[Read v2.5.30 implementation and quality notes](SHARED_SCENES_V2530_QA_AND_ROADMAP.md).

## Previous milestone — Together at Home v2.5.29

**Roommates now have projects that truly require both people.** Open an occupied two-resident home’s Daybook and choose **💗 Together at Home · Roommate Projects**. Pick one of three cooperative household stories: **A Breakfast Worth Sharing** (real meal + real tidy), **The Storybook Corner** (read + hobby), or **The Evening Lantern** (chat + meal). Each part must actually finish in the right home, completed by a different resident, on the same in-game day. You can guide residents manually or use **Add these tasks to both residents’ independent plans**, which prechecks both schedules without replacing existing work.

Finishing the two complementary routines earns modest bounded friendship/need improvements, a dated memory, and an original permanent **teapot, illustrated storybook or lantern** on that particular home’s illustrated wall shelf. Each unique keepsake adds +2 permanent comfort (up to +6, within the game's existing 100 cap). Choices and queues never grant rewards by themselves; completed projects are limited to once per home per in-game day, and moving away or abandoning a project never creates phantom progress.

Existing saves remain compatible under `hearth-harbor-save-v1`. New optional project data is strictly sanitized. **26 new regression tests** bring the intended total to **328**, including activity-completion and home/schedule anti-duplication safeguards. Real physical iPhone Safari visual/touch/VoiceOver QA remains outstanding.

[Read v2.5.29 development and QA documentation](TOGETHER_AT_HOME_V2529_QA_AND_ROADMAP.md).

## Previous milestone — Daybook Baton v2.5.28

**You can switch between directly guided household residents without losing their activity plans.** The manual Daybook now remembers each person's current unfinished routine and up to three waiting tasks. Switch from Mabel to Rosie, come back to Mabel, and she resumes at her first unfinished activity; her existing timed activity restarts safely instead of granting a shortcut reward. Plans also survive returning to town and re-entering the home on the same in-game day, or a normal save reload. Intentional Clear Routine and walking interruptions still remove the selected resident's plan, not anyone else's.

A **Saved Daybook Routines** scrapbook inside the household Daybook shows everyone’s unfinished tasks, with compact visual timelines and badges beside residents. The existing v2.5.27 autonomous schedules and Poppy's solo Daybook remain separate. There's no new currency, XP gain or passive needs restoration; genuine manual activity completion remains the only way to receive the existing rewards.

The game keeps its existing `hearth-harbor-save-v1` key with strict optional imported-data sanitation. **24 additional regression checks** bring the intended total to **302 tests**, including direct simulation of the game's actual switch, queue, cancellation and completion functions. A physical iPhone Safari/VoiceOver rendered QA review remains outstanding.

[Read v2.5.28 development and QA notes](DAYBOOK_BATON_V2528_QA_AND_ROADMAP.md).

## Previous milestone — Everybody Has a Little Day v2.5.27

**Residents can now follow separate plans in the same occupied household.** Open an actual residence's Daybook and choose **🗓️ Plan everyone's day** to give each roommate up to three ordered activities from the existing real routines: Rest, Make a Meal, Read, Tidy, Spend Time Together and Enjoy a Hobby. They walk to the proper room spots and complete their own timed actions while you guide someone else or explore the residence. Plans override casual autonomy temporarily—even with Auto OFF—and return residents to their usual needs/personality routines afterward.

Your instructions are stored in the same local game save and kept independent per resident. The planner includes a compact schedule timeline, accessible controls to undo the last task or clear just one resident's plan, and a genuine dated work-history log. Activities only grant their original effects when finished in the room: no new coin earnings, new currency, auto-XP or shortcuts. Pausing time or leaving the household suspends progress; old-day and stale plans expire safely and canceled tasks cannot create phantom rewards. The existing manually controlled resident queue remains available separately.

**QA:** 24 new tests include simulated execution of the actual resident-update function with two separate schedules, ensuring the game genuinely moves/finishes activities rather than merely displaying a plan. This brings the intended suite to **278 checks**. Automated checks do not confirm real iPhone Safari visual/touch performance; that remains outstanding.

[Read the v2.5.27 QA and Generations roadmap](HOUSEHOLD_SCHEDULES_V2527_QA_AND_ROADMAP.md).

## Previous milestone — Our Household Promises v2.5.26

**Households now choose how they care for one another.** Open the new **Household Promises** book from Menu, Journal or Daybook. Assign residents a Home Caretaker, Family Cook, Story Keeper, Warm Host or Creative Maker responsibility; actual roommates must choose different roles, and all assignments can be changed or turned off for free. Their real Daybook actions—not button presses—fulfill the promise. After urgent needs and personal aspirations, resident autonomy now makes time for assigned responsibilities rather than relying only on generic personality loops.

A genuine first daily matching activity grants a **small, once-per-resident need bonus** to the resident and their housemate (or a bounded solo benefit for Poppy). All role effects use existing needs, with no passive coin farming, new food inventory, currencies or paid services. The journal remembers little acts of care across real days. **Three successfully completed responsibilities in a home earn an original, permanently illustrated handwoven rug in that home's actual world scene.** Moving or switching roles cannot duplicate the daily rewards, and previously saved households migrate safely under the unchanged `hearth-harbor-save-v1` key.

**24 new automated checks** extend the intended regression suite to **254 tests**, testing honest action completion, personalities and planner priorities, moving households, save continuity, differentiated benefits, 2.5D artwork and offline/mobile integration. Physical iPhone Safari rendering and VoiceOver validation remain outstanding and must not be inferred from automated tests.

[Read v2.5.26 development, QA and the Generations roadmap](HOUSEHOLD_PROMISES_V2526_QA_AND_ROADMAP.md).

## Previous milestone — Home & Town Traditions v2.5.25

**Homes now develop a genuine history with their village.** Open the Home & Town Memory Book from Menu, Journal or a household Daybook. All seven residences can undertake three different, multi-day storylines requiring **actual completed home routines and successful village commissions** in sequence: The Welcome House (chat → Bea’s welcome card → tidy), Sunday at the Table (meal → Oliver’s actual dish delivery → chat), and Roots by the Window (hobby → Rosie’s pantry delivery → read). Each chapter is on a separate in-game day, and you can explicitly choose which household receives credit for town work.

Every completed tradition earns a **permanent original framed picture on that household’s in-world wall**, along with **+3 permanent home comfort** (up to +9 per home, under the established comfort cap). The story remembers who participated and when, but creates no new coins, currencies or automatic payments. Real Daybook activity completion, resident autonomy, interactive hobby completion, and the existing final trade-fulfillment event are the only progress sources—menu taps and cancelled activities cannot spoof completion. Trade crafting also now shows the next required item rather than hiding it.

The original `hearth-harbor-save-v1` storage key remains intact. The new optional record is validated during save import; all established recipes, décor, trades and relationships remain unchanged. **24 new automated tests** bring the suite to an expected **230** checks; human iPhone Safari rendered/gesture QA still remains outstanding.

[Read v2.5.25 development notes and the road to v3.0](HOME_TOWN_TRADITIONS_V2525_QA_AND_ROADMAP.md).

## Previous milestone — Honeybun Café Service & Fair Harvests v2.5.24

**Honeybun Café work is now a real playable shift**, not a single tap that instantly pays coins. Serve three actual Maplewood neighbors with two-part pastry-and-drink orders using an illustrated serving tray, eight distinct food/drink choices and six successful steps. Each in-game day offers one paid 45-coin shift, with the original Energy/Fun exchange and café work quest still intact. After you've been paid, you can replay the full minigame as free practice, but repeating it doesn't pay again. Wrong choices are forgiving, and leaving doesn't cost anything.

**The garden economy now respects an in-game day.** Each of the original four flower plots can be harvested for its original 24-coin (or premium 38-coin) reward once per in-game day, instead of providing infinite money by rapidly planting and harvesting the same plot. A harvested plot displays **Resting until tomorrow** until the in-game day changes. All old gardens and boosts remain intact, and the game still supports ordinary manual progress without real-world wait timers or purchases.

There are no new paywalls, separate currencies or changes to cooked-food inventory. `hearth-harbor-save-v1` remains the only save key, with safe defaults for the optional new café-work and harvest record. **17 new automated tests** bring the full intended suite to **206** tests; physical iPhone Safari screenshots, actual touch performance and VoiceOver review still need player-device QA.

[Read the v2.5.24 development and Generations notes](CAFE_SERVICE_V2524_QA_AND_ROADMAP.md).

## Previous milestone — Little Trades & Kindness v2.5.23

**Maplewood's shops now offer meaningful daily work tied to actual village life.** The newly illustrated Village Trades board sits on the lane near Rosie's market, and Village Trades is also accessible from Menu, Journal, Town Hall, or by talking to Rosie, Oliver and Bea. Choose a real commission, walk to the shop and complete a differentiated, touch-friendly task. Rosie's market packs two actual Hearth Kitchen pantry ingredients into a delivery; Oliver wraps and delivers one real saved cooked dish with quality-based pay; Bea helps you paint a seasonal welcome card with a small materials fee. All three have tactile illustrated worktops with changing artwork, gentle wrong-choice retries and clear results.

**The game remembers your work:** distinct once-per-in-game-day rewards, permanent totals, a village work journal, friendship and modest needs recovery, and a hand-painted sign ribbon after three completed commissions with a shopkeeper. No account, paid infrastructure or extra currency. Your existing saved kitchens, 12 recipes, prepared dishes, residents, social histories, decorating and festivals carry forward under the same `hearth-harbor-save-v1` key; the new optional trade record is validated on import. Trading does not mint cooking XP or duplicate dishes. Resources are only consumed when a real job finishes.

**QA:** 21 additional automated checks cover actual pantry/dish transactions, no duplicate daily rewards, cancel safety, bad imported saves, seasonal rotation, physical travel, small iPhone controls and offline assets. The release aims for **189 automated tests** in the GitHub QA workflow. A physical iPhone Safari screenshot/touch and VoiceOver check remains outstanding.

[Read the v2.5.23 development and Generations notes](VILLAGE_TRADES_V2523_QA_AND_ROADMAP.md).

## Previous milestone — Living Worktops v2.5.22

**Hearth Kitchen now shows the food changing as you cook it.** Six existing touch-first cooking techniques have new hand-authored SVG worktop illustrations that evolve on real successful actions: sliced produce appears on the chopping board; each seasoning sits on the recipe's illustrated plate; skewers visibly fill with their actual vegetables; pastry pockets reveal the chosen berry, honey or garden filling; biscuits carry different stamped shapes; and dishes acquire the garnishes the player actually places. Choosing an ingredient previews it softly on the next position, while a wrong placement never paints a success. These images are original SVG artwork, not OS emoji used as food art.

The original twelve recipes, six touch-first worktop control systems, older nine kitchen techniques, ingredient costs, one-to-three-star quality, chef XP, prepared dishes, family suppers, daily relationship caps and local saves **remain unchanged**. Visual progress is derived from the existing transient cooking state, not a new inventory or hidden progress counter. The artwork does not intercept taps: full-size HTML buttons and accessible status remain the only active input. Worktop artwork is compact at 390px and below, with reduced-motion support. All worktop assets are offline cached.

**QA:** 11 new regression checks cover the six worktops, true item-specific transitions, selection previews, wrong-choice safety, invalid data, styling and asset order. Together with the previous 157 cases, the automated suite now targets **168 tests**. GitHub Actions must confirm before claiming a successful release. A physical iPhone Safari art/touch/VoiceOver audit and actual rendered screenshot review are still outstanding and must not be inferred from automated source checks.

[Read the v2.5.22 QA and Generations roadmap](LIVING_WORKTOPS_V2522_QA_AND_ROADMAP.md).

## Previous milestone — Kitchen Moments v2.5.21

**Cooking now tells a more satisfying, truthful story.** After finishing each preparation technique, the next worktop briefly celebrates what you actually achieved and shows a compact one-to-three-star technique assessment. When a dish is plated, a new **Your little kitchen moments** journal reviews every technique in the recipe with its own outcome, not a fabricated perfect result. It works with all twelve recipes and both the new craft worktops and the existing tap/gesture controls.

This is a **feedback and presentation milestone**, not an economy rewrite. The original scores, 1–3-star plated-dish threshold, ingredient costs, XP, pantry, cooked plates, residents' favorites, family suppers and local save data remain unchanged. The extra feedback uses only transient scores from the current cooking session; closing a recipe cannot mint a plate. Compact responsive styles include a 390px-or-smaller layout and respect reduced-motion preferences.

**Quality gate:** Seven new automated regression checks cover first-step clarity, previous-step feedback, real per-technique result grades, one/two/three-star outcomes, save/XP safety and small-screen CSS. Together with the existing 150 tests, the intended CI suite covers **157 tests**. This is not a claim of physical iPhone Safari testing or full screenshot-driven visual review; those are still outstanding before the larger household and v3.0 Generations milestones.

[Read the v2.5.21 development, QA and Generations roadmap](KITCHEN_MOMENTS_V2521_QA_AND_ROADMAP.md).

## Previous milestone — Kitchen Polish v2.5.20

**Hearth Kitchen is now easier to play on a small iPhone screen.** The six interactive cooking worktops introduced in v2.5.19 now share a more compact, cohesive interface with the game's existing original food illustrations. Previously, a large decorative cooking panel sat above each new worktop and pushed the actual controls further down the screen; the new design retains the artwork in a slim illustrated header and makes the tactile board the main attraction.

**Practical improvements:** better responsive spacing and bigger usable touch targets; one meaningful preparation-progress indicator instead of two redundant bars; readable counts such as “2 of 3 placed”; clear feedback for each ingredient selection; keyboard/VoiceOver focus preserved after valid or mistaken taps; scrolling reset to the start of every new recipe step; and safe cleanup of the current worktop when cooking is canceled or dismissed. Reduced-motion support remains in place. The original twelve recipes, ingredients, cooking XP, saved dishes and household-meal connections have not changed.

The game remains iPhone-browser-first, free, and save-compatible with the existing local save. **150 of 150 automated tests pass**, including eleven new regression checks for scrolling, craft UI composition, accessible focus, progress, closing mid-cook and offline content. A real rendered iPhone Safari visual and touch audit is still outstanding and should not be assumed from unit tests.

[Read the v2.5.20 QA and Generations roadmap](KITCHEN_POLISH_V2520_QA_AND_ROADMAP.md).

## Previous milestone — Kitchen Craft v2.5.19

**Hearth Kitchen just got more hands-on.** The original twelve recipes now include six redesigned cooking techniques that actually play differently instead of depending on generic "tap until done" controls. Your new touch-friendly worktops let you:

- **Chop** by making four deliberate cut marks across the chopping board.
- **Season** by choosing a real spice and applying it to the correct part of the food, with different recipes requiring different combinations.
- **Thread garden skewers** by choosing vegetables and placing each one on the next empty spot.
- **Fill pastries** with berry, honey or garden filling depending on the recipe.
- **Stamp biscuits** with different shaped cutters in the correct order.
- **Garnish** real plates by selecting toppings and arranging them in their own positions; salads, pancakes, tart, fish and dumplings each have different details.

The recipe book now introduces these worktops. On each one, the actual interaction is required to finish the step; the old generic tap button cannot skip it. Wrong selections have gentle retries and only a modest effect on the existing quality score. All other cooking gestures, relaxed-timing steps, recipe ingredients, cooking XP, completed dish storage, and favorite-food reactions are intact.

**The game is still save-compatible:** no new saved fields, ingredients, currency or paywalls. Cooked dishes continue to work with eating, sharing and **At Our Table** household dinners. The new features are precached for iPhone offline use. Automated GitHub QA covers all twelve full recipe cooking paths and the six new techniques: **139 tests pass**, including 14 new tests. Real iPhone Safari and visual screenshot testing remain outstanding.

[Read v2.5.19 Kitchen Craft development and QA notes](KITCHEN_CRAFT_V2519_QA_AND_ROADMAP.md).

## Previous milestone — Little Passions Studio v2.5.18

**All six Maplewood residents finally have genuinely different playable hobbies.** Visit a resident's real occupied home, then open **Daybook → Little Passions Studio** or choose Studio from Menu. Poppy walks to the corresponding in-world hobby station and launches a tactile, mobile-friendly activity tied to that specific character:

- **Mabel — Bloom by Bloom:** soil, seed, water and sunlight in order.
- **Rosie — Market Basket:** sort three different fruits into the correct market crates.
- **Oliver — A Perfect Pastry:** fold, press and turn a pastry through a five-step kneading pattern.
- **Jun — Choose the Chapter:** write a tiny story using branching choices with different combinations of outcomes.
- **Bea — Tiny Color Study:** select pigments and paint the matching four canvas squares.
- **Finn — Little Lure Workshop:** weave a fishing lure using left/right loops and a finishing knot.

These are **six different interaction patterns**, not just six renamed hobby menus. No timer, penalty, ingredient requirement, extra coins or paid content is involved. Activities become available only for actual residents currently living in the home. The same resident can complete one Studio project per in-game day, and after three studio days earns original framed hobby art that follows them to their home.

**The Studio respects all existing household progression.** On a resident's first daily hobby, a successful activity triggers their normal Daybook hobby restoration, furniture effects, aspiration progress, and personal hobby history. If they have already done a hobby autonomously that day, the Studio is still playable as practice and can add a studio memory, but does **not** pay the prior need or aspiration rewards again. The resident appears as their existing sprite during a brief in-world celebration, with normal autonomy paused and resumed safely.

The original local save key, previous household furniture, family suppers, cooking, seasonal festivals, village friendships, collections, town improvements and archives are preserved. New browser assets also work with the existing iPhone offline worker. **125 automated regression tests now pass** (15 new), although real iPhone Safari and screenshot-driven gameplay checks remain outstanding.

See [v2.5.18 Little Passions QA and roadmap](HOBBY_STUDIO_V2518_QA_AND_ROADMAP.md).

## Previous milestone — Helping Hands v2.5.17

**Poppy can now work side-by-side with the residents of Maplewood.** Visit an occupied neighbor home and open **Daybook → Helping Hands**, or find it in Menu while visiting. Pick a real resident and choose one of three little cooperative activities: **Window Garden** 🪴, **Cozy Sorting** 🧺, or **Memory Craft** 🎨. Poppy walks to the activity station, then you complete three easy, tappable hands-on steps. Each activity requires different objects and answers; mistakes are gentle and never cost money or ingredients.

After completing the steps, the actual resident's sprite joins Poppy at the work area for a brief animated scene. Residents pause their regular autonomy during the event and resume afterward. Both characters gain a modest Fun/Social lift, existing friendship improves, and the household remembers the project in a dated **Helping Hands journal**. One completion per resident per game day prevents farming. Complete **three projects in one home** to unlock a permanent hand-painted keepsake on that home's wall. You can leave an unfinished project without losing anything.

All original cooking recipes, Supper Together meals, household aspirations, furniture, festivals, resident relationships, nature collections and prior saves are preserved in the existing local save. The new game modules are cached for iPhone offline use. **110 automated regression tests pass**, including fresh saves, wrong choices, daily caps, canceled activities, resident sprite scenes, and permanent wall artwork. Physical iPhone Safari and screenshot-based visual testing still remain outstanding.

See [v2.5.17 Helping Hands development and QA](HELPING_HANDS_V2517_QA_AND_ROADMAP.md).

## Previous milestone — Thoughtful Households v2.5.16

**Residents now make better choices about their everyday lives.** The six Maplewood neighbors consider urgent needs, their next real Roots & Keepsakes aspiration step, activities already completed that day, household companionship and their own personalities before choosing what to do at home. They still walk to the existing functional furniture, complete timed tasks, and respond to their surroundings; this is real household simulation logic, not a checklist of invented rewards.

**Living together now creates little memories.** When real housemates complete caring activities such as chatting, cooking a simple meal or tidying, they can strengthen their existing relationship bonds and remember the moment. These modest Social/Fun and relationship bonuses happen at most once per housemate pair per in-game day, with save/reload protection. Residents show responsive in-world reaction icons, and positive household connections can appear as a Connected mood without overriding urgent needs or interpersonal conflict.

Open a resident household's **Daybook → Household Rhythms** to see why each resident is likely to do something next and read the recent daily memories. The existing cooking, At Our Table suppers, furniture, aspirations, villager stories, festivals and local save all remain intact. There is no extra currency, premium feature or offscreen AI simulation.

**QA:** Eleven new permanent regression cases join the previous 87, for **98 automated tests**. As with earlier releases, a rendered full-browser and real iPhone Safari playtest is still needed before we declare the game's overall experience polished. See [v2.5.16 QA and Generations roadmap](HOUSEHOLD_RHYTHMS_V2516_QA_AND_ROADMAP.md).

## Previous milestone — Supper Together v2.5.15

**Supper is now a real little shared experience rather than just a button that adjusts needs.** In the existing **At Our Table** feature, you choose a dish you truly cooked in Hearth Kitchen, select a conversation theme, and walk to the dining area. Then the new **Set the supper table** activity lets you choose a linen color, optionally light a candle, and **tap a place for each actual dinner participant**. The Serve button is enabled only after every place is ready. You may leave without consuming the plate; no real-time timers, failure penalties, or additional currencies were added.

**Real resident character art now joins the supper in the room.** The actual neighbors living in the home move smoothly from their normal positions to separate dinner places, display warm expressions and topic-specific reactions, and enjoy an animated household gathering. Everyday autonomy pauses during this brief scene and resumes from their dinner positions afterward. New hand-painted tabletop napkins, utensils, linens, candlelight and steam give the existing world more personality. The original twelve recipes, favorite foods, family scrapbook, and framed keepsakes after three suppers remain fully functional. Poppy can also enjoy a quiet one-person cottage supper.

The original local save is preserved with **no new persistent data schema**, and existing relationships, festivals, decorating, aspirations, village projects and cooked-plate inventory remain intact. The regression suite now covers **87 automated tests** (11 new), although an actual iPhone Safari playtest and rendered screenshots remain outstanding. See [v2.5.15 Supper Together QA and roadmap](SUPPER_TOGETHER_V2515_QA_AND_ROADMAP.md).

## Previous milestone — At Our Table v2.5.14

**A meaningful new household-and-cooking connection on the road to v3.0 Generations.** The twelve recipes you prepare in **Hearth Kitchen** now have a second purpose beyond eating them or using the old quick Share action: host a real **family supper** in Poppy's cottage or an occupied neighbor home. Choose a prepared plate, select one of **three conversation themes**, and walk to the dining area. Only when you arrive does the supper consume **exactly one** real cooked dish from your plate shelf.

At a neighbor's home, the dinner includes the actual residents who live there. Their needs recover, favorite foods earn a little extra friendship, and conversation can strengthen their existing Town Bonds and reduce Tensions. **One featured supper per in-game day per home** creates a persistent, quality-rated memory; three completed suppers unlock a little framed **family-table keepsake** displayed in the real room. At home, Poppy can also enjoy a quiet supper and progress an existing meal-related aspiration. All supper benefits are free of real-money purchases and don't invent coins, extra ingredients, or new residents.

Find **At Our Table** in Menu, Journal, household Daybooks, or directly beside the prepared-meal shelf in Hearth Kitchen. Existing saves, full cooking minigames, relationships, aspirations, room decorating, festivals, fishing, museum, gardening and village progress remain intact under the same local save key. The automated suite covers **76 regression scenarios**. Physical iPhone Safari and screenshot-based end-to-end testing remain outstanding.

See [v2.5.14 QA and Generations roadmap](FAMILY_TABLE_V2514_QA_AND_ROADMAP.md).

## Previous milestone — Little Atelier v2.5.13

**Decorating is more flexible and forgiving.** Poppy's cottage and all six resident homes now have their own **furniture storage**. Store purchased furnishings instead of selling them, then put them back in the room later without paying again. Stored pieces preserve ownership and rotation, and the usual furniture placement rules still apply. Your stored items persist in the existing local save.

**Undo / Redo is now built into decorating** for the most recent ten furniture changes in each room. Moves, rotations, purchases, sales, storage, and retrieval can all be undone, including restoring the correct coin amount on a mistaken purchase or sale. Undo is session-only and refuses to reverse a change if other gameplay has changed the coin balance or room layout. Wallpaper, quests, relationships and other non-decorating systems are intentionally unaffected.

Open Poppy's **Decorate** menu or a resident's **Daybook → Decorate this home** to find Little Atelier. Both have large touch-friendly Store, Place, Undo and Redo controls. The previously introduced **Rooms With Purpose** functional furniture combinations, aspirations, saved memories, cooking, nature, festivals and household activities remain intact. No ads, premium currency or online services have been added.

Added **ten regression tests**; the full automated suite now covers **66 scenarios** including earlier development. Physical iPhone Safari playtesting and screenshot-based visual QA are still outstanding. [v2.5.13 development and QA notes](ATELIER_V2513_QA_AND_ROADMAP.md).

## Previous milestone — Rooms With Purpose v2.5.12

**Household decorating now changes how people live in their homes.** Arrange matching furnishings close together to create four functional areas: a **Storybook Nook** (bookshelf + lamp), **Restful Retreat** (bed + rug), **Gathering Corner** (sofa + flowers) and **Creative Corner** (chair + fern). The existing drawn-in dollhouse bed, sofa and bookshelves count as real furniture, so you don't have to buy duplicates. These spaces add modest extra need restoration **only after Poppy or a resident completes the matching real Daybook activity**. Choose one home focus for a small additional benefit; changing it costs nothing.

Each home also earns a permanent illustrated **House Charm** after three genuine daily furniture uses. Floor accents appear at the locations of functional corners. Purchased furniture is now inspectable by tapping it in the world, with a way to launch the appropriate household activity instead of granting unlimited free needs. Built-in beds, seating and shelves likewise use the real Daybook routine instead of giving repeated instant boosts. All of these mechanics work with the existing guided and autonomous household systems. This is a genuine quality and gameplay upgrade, not a separate menu-only currency.

Find the new **Rooms With Purpose** guide in **Menu, Journal, or a household Daybook**, including Poppy's cottage and six residences. Your existing \`hearth-harbor-save-v1\` data, aspirations, cooking, relationships, town upgrades, festivals, fishing, museum and household history are retained. The updated automated regression suite checks the 11 new behaviors along with 45 earlier tests. Physical iPhone Safari and screenshot-driven UX testing are still outstanding. See [v2.5.12 QA and roadmap](FUNCTIONAL_HOMES_V2512_QA_AND_ROADMAP.md).

## Previous milestone — Roots & Keepsakes v2.5.11

**A meaningful household-life milestone on the road to v3.0 Generations.** Poppy and all six Maplewood residents now have three selectable personal aspirations each: **Cozy Maker**, **Story Keeper**, and **Caring Heart**. Every aspiration is completed by using *real household activities* through the existing Daybook, including guided residents and resident autonomy in the currently visited home. Goals take **three separate in-game days** and must be completed in order. A household member earns each aspiration's reward only once, even across reloads, repeated routines or switching goals.

As characters finish their goals, **lasting framed memories** appear on the walls of their actual home or shared residence: original pixel-painted flowers, storybooks and hearts. The new **Roots & Keepsakes** journal shows each person's current journey, progress and completed memories. Open it from **Menu**, **Journal**, Poppy's own **Daybook**, or a resident's household **Daybook**. Earlier cooking, festivals, shops, fishing, museum, town upgrades, dating, weddings, and household progress are all retained in the same local save; no real money or service fees.

This is **not** v3.0 Generations yet: household autonomy, richer furniture and family care, physical iPhone Safari playtests, and long-term legacy data still need work. The new aspiration module was tested against all seven characters, three tracks per person, save migration and reward caps; the GitHub automated suite passed. See [v2.5.11 QA and Generations prerequisites](ASPIRATIONS_V2511_QA_AND_ROADMAP.md).

## Previous milestone — Little Moments Together v2.5.10

**Your village improvements now bring neighbors closer together.** Four recurring paired scenes appear at actual upgraded places in Maplewood: Mabel and Jun's **Poetry Garden**, Bea and Finn's **Lantern Workshop**, Rosie and Oliver's **Shared Orchard Table**, and Finn and Jun's **Stories by the Water**. The two residents navigate to their meeting positions in the existing game world and interact with unique animated props rather than teleporting into unrelated menus.

In **Menu / Journal / Town Hall → Neighbors Together**, discover when each story is available. The first two alternate on season day 1; the orchard and pond scenes happen on season days 6 and 7. These are **in-game recurring events**, not real-world deadlines. Once both residents are physically present, you can join their outing and choose one of two distinctive outcomes. Choices improve the NPCs' **existing relationship bonds**, help ease tension, grow friendships and create lasting memories, with rewards limited once per scene per seasonal cycle.

**The important routines remain intact:** the new meetups never override dates, weddings, promises, established personal visits, urgent care or resident home time. Earlier households, cooking, decorations, collecting, festivals and saved progress remain intact with no additional cost. Automated regression checks now cover the new scenes. Real-device iPhone Safari testing and screenshot-based route QA are still outstanding.

Read [v2.5.10 development and QA notes](NEIGHBOR_SCENES_V2510_QA_AND_ROADMAP.md).

## Previous milestone — A Village in Motion v2.5.9

**The six Maplewood residents now actively work, prepare and socialize around the seasonal village festivals**, rather than merely gathering in one spot. Each has an individual schedule, destination and visible animated activity props: Mabel's garlands, Rosie's fruit baskets, Oliver's pastry trays, Jun's handwritten invitations, Bea's painting, and Finn's lanterns. In-game **day 2** is now a genuine festival preparation day; on days **3–5** neighbors change duties throughout morning, afternoon and evening. During ordinary days, completed garden, lantern, orchard and pond improvements also become part of their routines.

**Help make the village feel like home.** Open the new Community Diary through Menu, Journal or Town Hall, pick a neighbor and walk over to help. Six neighbors each have three distinct activities and stories (18 options). One completed act per in-game day during days 2–5 gives a modest friendship, Hearts, Fun and Social reward. Choices persist in the diary and become little hand-made decorations during the festival. No real-time deadlines or new currencies.

The scheduler explicitly preserves **dates, weddings, partner promises, friend visits, important encounters and household care** over the new jobs. All prior features and existing saves remain intact; iPhone-first with no paid services. The automatic regression suite passed, while physical Safari rendering and full route playthroughs remain outstanding. Read [v2.5.9 QA and next steps](VILLAGE_LIFE_V259_QA_AND_ROADMAP.md).

## Previous milestone — Maplewood Festival Market v2.5.8

**The Crafts and Treats stalls are now playable village destinations.** On days 3–5 of each in-game season, visit Bea's Crafts table to create one of four seasonal twelve-patch keepsakes with a real color/quality minigame. Bring an actual dish you prepared in Hearth Kitchen to the Treats stall, where Oliver and Rosie share it with the village—one prepared plate is consumed, exactly once, and a quality-stamped supper memory is saved. Seasonal snack purchases restore needs with a once-per-day cap. Both activities integrate existing residents, relationships, kitchen ingredients, and town upgrade bonuses rather than inventing disconnected menus.

Open the **Festival Market** from Menu, Journal, Town Hall, the Festival Calendar or through festival-related residents, then **walk to either actual stall** in Maplewood. You can also tap the illustrated awnings in the village on festival days. Both permanent memories appear in the Market Scrapbook, and completed stalls receive visual embellishments. All previous game systems and saves remain compatible; no payments, ads, subscriptions or real-time deadlines.

The first full automated regression suite for this milestone passed, including previous town-improvement and resident festival checks. Physical iPhone Safari and screenshot-driven full playtesting are still pending. [v2.5.8 QA & roadmap](FESTIVAL_MARKET_V258_QA_AND_ROADMAP.md) documents the actual scope and remaining work.

## Previous milestone — The Village We Grow v2.5.7

**A playable village-improvement milestone.** Maplewood now has an interactive **Town Projects** board near Town Hall. Help four neighbors build permanent improvements in two stages each: Mabel's flowering promenade, Bea's lantern plaza, Finn's lily-pond deck and Rosie's orchard cart. Each upgraded location changes the walkable game's environmental artwork and offers a useful **once-per-in-game-day interaction**. The orchard cart supplies a small seasonal parcel to the existing Hearth Kitchen pantry. Total construction contributions are 375 in-game coins, with no timers, ads, or real-money purchases.

On festival days 3–5, the town also gains original, illustrated seasonal **Crafts** and **Treats** stalls and subtle ambient decorations. These stalls are visual foundations; they do **not** yet implement extra shopping interactions. All previous cooking, fishing, museum, Cloverbank, household, friendship and festival features remain.

Visit the improvement board through **Menu / Journal / Town Hall**, by asking a host neighbor about village improvements, or by tapping the newly painted sign. Once constructed, tap finished locations to enjoy their daily benefits. Existing saves are backward-compatible and remain on device. See [v2.5.7 QA & roadmap](STEWARDSHIP_V257_QA_AND_ROADMAP.md) for verified checks and remaining iPhone Safari testing.

## Previous milestone — Together in Maplewood v2.5.6

**Living Village community milestone.** Festivals now include resident-led activities and lasting local memories instead of just minigames. At every seasonal festival (in-game days **3–5**), find the Festival Friends board through **Menu**, **Journal**, **Town Hall** or **Festival Calendar**. Select a resident to walk toward them, talk to them and choose **Help with the festival**. Each host offers a distinct personal project; there are eight authored collaborations across the four seasons, featuring three different control styles and accessible alternatives.

Helping both hosts in a season unlocks a persistent **Community Portrait**. Repeat plays remain available without repeated money, hearts or friendship awards. Previous memories appear in the Community Scrapbook archive, and small decorations celebrate completed projects in the town plaza. All prior activities, NPC relationships, households, collectibles and existing saves are retained.

This remains an early milestone, not finished festival production art, broader village simulation or Generations. [Read the development and QA notes](COMMUNITY_V256_QA_AND_ROADMAP.md). Automated festival tests now run through [GitHub Actions](.github/workflows/cozy-qa.yml), but physical iPhone Safari testing is outstanding.

## Previous milestone — Festival Days v2.5.5

The next **Living Village** slice builds on Cloverbank Grove without replacing it. Maplewood now has a Festival Plaza sign, seasonal decorations, resident gatherings, a community calendar, and four original touch-first games: Spring **Petal Parade** (flower-crown arranging), Summer **Lantern Tide** (lantern timing), Autumn **Harvest Home** (leaf color matching), and Winter **Winter Wishlights** (constellation tracing). The celebrations happen on in-game days **3–5** of every seven-day season and return in subsequent years. You can find the calendar in **Menu**, **Journal**, **Town Hall** or at the plaza sign.

Completing a seasonal activity for the first time awards a modest set of capped rewards, two host friendships, and an entry in the new Festival Scrapbook. Replaying for fun is allowed without additional currency farming. Progress is backwards-compatible with existing local saves; no paid services. This is a playable event foundation, **not** final crowd artwork, festival breadth, or iPhone QA. See [Festival Days QA & roadmap](FESTIVAL_V255_QA_AND_ROADMAP.md) for what was tested and remains unverified.

## Previous milestone — Cloverbank Grove v2.5.4

The first **Living Village** vertical slice. Original iPhone-first 2.5D life sim, deployed to GitHub Pages.

## This release
- 16 collectible nature discoveries (4 common + 3 per season).
- Six discoverable glowing field sites each in-game day.
- Seasonal nature guide, persistent satchel, and village Curiosity Cabinet displays.
- Donations consume one find, award a one-time 18-coin reward and exhibition grants on 4/8/12/16 displays.
- Village noticeboard is now an interactive collection hub.
- All earlier household, cooking, romance, weddings, and saves retained.

## Controls
Tap a glowing nature treasure while in town and Poppy walks to pick it up. Open **Journal → Field Guide**, or tap the village noticeboard for the Cabinet. The season changes every seven game days.

## Limitations
This is the start of v2.5, not the complete village expansion. Museum building, wildlife animations, bug-catching minigames, new areas, and festivals remain on the roadmap. Physical iPhone Safari should be tested.
## v2.5.1 — The Little Museum

Maplewood now has a **walkable museum building** on the eastern village path. Walk inside to explore a 2.5D gallery of sixteen specimen cases, which fill as discoveries are donated. Tap individual exhibits to read about specimens or contribute a find. The curator's desk accepts donations and offers a once-per-in-game-day guided tour (+8 Fun). The Field Guide and Cabinet link to the museum; tap the exit or Town to return outside. The existing cooking, household, and relationship systems remain in place. The museum doesn't add a new save key: the collection is read from the existing `nature.donated` array, with only a validated `museumTourDay` added to the nature state.

This is a museum vertical slice for the larger Living Village expansion, not its completion. Resident curators, themed museum quests, and additional collections remain future work.

## v2.5.2 — The Meadow Net

Eight seasonal insects now have an illustrated, touch-driven net-catching activity. Enter via the Meadow Net sign in the village or Journal / Menu → Meadow Net. Insects flutter, dart, scuttle, leap, perch, or float. Aim and release on the canvas or use a large Swing button. Optional Cozy mode removes the timer and gives a larger net. Your catches and best ratings are saved. Four museum-native species (Honeywing Butterfly, Dewdrop Beetle, Golden Cicada, Lagoon Dragonfly) also enter the existing nature satchel for donation. First discoveries grant a one-time bonus; repeated catches do not grant endless coins. Existing saves migrate to a validated `nature.bugHunt` record. This is an early bug-catching vertical slice; Safari performance and touch gestures still require testing on a physical iPhone.

## v2.5.3 — Lily Pond Stories: seasonal fishing milestone

- Replaces the original bobber timing bar with an illustrated 3-stage fishing activity: aim and cast, hook the fish when the bobber dips, then reel by managing line tension.
- 12 original fish species: 4 year-round, 2 per season; gliding, darting, zigzagging, surging and stubborn fish have different movement and pull behavior.
- Pond Almanac (Journal, Menu, or Lily Pond) tracks seasonal appearances, lifetime catch counts, and best 1–3-star catch quality.
- Cozy fishing option extends the bite window and removes line-break pressure; touch casting, hold/release, and large tap controls provided.
- Catches increase the existing fishing quest, record an entry in the save-compatible fishing log, and grant +1 fish ingredient to the Hearth Kitchen pantry (up to the 99-ingredient limit); first catches award 12 coins.
- The Little Museum curator now links to a Pond Life Gallery. Fish observations may be registered once, without removing cooking ingredients or affecting the original 16 Curiosity Cabinet exhibits.
- Existing flower, insect, museum, household, wedding, and cooking save data is preserved. The existing Meadow Net journal callback was retained to preserve bug catching.

### QA and current limitations

17 simulated gameplay and persistence/validation checks passed: successful three-step catch, cast timing, reel tension, pantry/quest/reward effects, museum catalogue, missed hook, seasonal restrictions and old save defaults. Browser script syntax and page/offline asset wiring checked. These are **scripted simulation checks**, not a physical iPhone Safari playthrough; final device touch and performance QA remains outstanding.

The Pond Life Gallery is currently a curator's illustrated record directory, **not** a second walkable museum room. Larger fishing locations, fish cooking variants and aquatic exhibitions remain future work.

## v2.5.4 — Cloverbank Grove: a new walkable exploration area

The Living Village's first woodland destination is a completely separate, scrolling **Cloverbank Grove** scene reached via a decorated trail gate on Maplewood's east side. Its original pixel-style landscape includes a winding stone path, seasonal trees, a brook, meadow flowers, lanterns, benches, and four seasonal palettes. Walkable collision boundaries and pathfinding prevent walking off-trail or through the largest scenery. Tap the gate to travel, tap landmarks to walk to them, and tap the sign near the bottom of the grove to return to town.

Three activities available once per in-game day:

1. **Berry Hollow:** Gather either berries or herbs (+2, capped at 99) and add them to the existing Hearth Kitchen pantry.
2. **Whispering Brook:** Choose a stone to skip across the brook. A flat pebble produces four skips and a modest one-time 7-coin reward; all choices restore Fun.
3. **Sunbeam Lookout:** Sketch a season-specific scene for your scrapbook or send a postcard to one of the six neighbors (+3 friendship and Social). Preserve one sketch for each season.

Completing all three activities grants a **20-coin daily trail reward**. The Grove Album tracks visits, completed moments, memories, and all four seasonal sketches. A new Journal link opens the album, and Menu offers a route to the woodland. The feature uses the existing save key, cleans imported Grove data, and preserves the full cooking, fishing, insect, museum, social, household and wedding systems.

### v2.5.4 quality notes

- 17 static, drawing-mock, asset-link and pathfinding checks passed (including all four seasonal palettes and the entrance-to-landmark routes).
- 13 simulated interaction checks passed (pantry gains, once-daily limits, postcards, relationship changes, season sketch persistence, completion reward, new-day reset and saves).
- GitHub Pages v2.5.4 homepage and the new scene JavaScript/CSS files were independently confirmed publicly reachable.
- **Remaining:** Real-device Safari tap feel, final visual QA in a full browser, and performance of woodland canvas rendering on lower-end iPhones.

This is the first woodland exploration slice, **not** the completion of the v2.5 Living Village expansion. Future work includes more fully interactive town facilities, seasonal community festivals, larger environmental art passes, and greater NPC participation in these destinations.
