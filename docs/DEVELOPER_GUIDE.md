# Hearth & Harbor — Developer Guide (v3.3)

This replaces the old `CLAUDE_DEVELOPER_HANDOFF.md` (now in `docs/history/`). It describes the game as it actually is.

## What it is

A static browser game deployed free on GitHub Pages and played mostly on iPhone (Safari or Home Screen app). No build step and no npm packages: `index.html` loads plain CSS and JS files with `defer`, in a fixed order, ending with `game.js`.

## Layout

- `index.html`: the page, bottom bar and the ordered list of every stylesheet and script. **Order matters**: modules register on `window` before `game.js` uses them.
- `game.js`: the core (about 300 KB). State, save sanitizing (`cleanSave`), rendering, walking and pathfinding (`findPath`, `isWalkable`), scenes (`goScene`), the action router (`handleAction`), and the hub screens.
- `*-vNNN.js` / `*-vNNN.css`: about 70 feature modules (Pip, Wren, festivals, households and so on). Each exposes `window.HearthSomething` with `clean()` for its save data and `setup(api)` for behavior. The number is the release that added it, not a version to bump.
- `hubs-v31.js` / `hubs-v31.css`: rendering helpers for the hub screens (cards, sections, back button).
- `tester-v31.js`: the tester saves.
- `sw.js`: offline support. It is registered by `game.js` on HTTPS only and works network-first, so updates arrive whenever the phone is online.
- `tests/*.test.cjs`: Node regression tests (no dependencies). `tests/browser-smoke.cjs` drives real Chrome.

## Rules that keep the game working

1. **Never rename the save key** `hearth-harbor-save-v1`. New save fields must be optional and sanitized in `cleanSave`.
2. **`cleanSave` runs at script start.** Anything it calls must already exist at that point: no `const` defined further down in `game.js`. A v3.1 draft broke this and every load silently started a new game. `tests/hubs-goals-v31.test.cjs` and the browser smoke test guard against it.
3. **Every button goes through `handleAction`** in `game.js`. Buttons use `data-act="prefix-name"`. If a module renders a button, `handleAction` must forward that prefix (usually to `littleSprouts.handle` for Pip modules). `tests/action-routing-v301.test.cjs` fails if any button is unrouted. Six Pip features were dead for weeks before this existed.
4. **One home per feature.** New features get exactly one card in one hub (`people`, `familyHub`, `albumHub`, `householdHub`, `collectHub`, `journal` or `menu` in `game.js`). Don't add another list of buttons. `tests/hubs-goals-v31.test.cjs` fails on duplicates.
5. **No version numbers in player-facing text.** The version appears once, in the Menu footer.
6. **Real play only.** Rewards, memories and milestones come from completed in-world activities, not from opening a screen. The Pip modules check that presence and dates are genuine.
7. **Doorways must land on open ground.** `goScene` calls `snapPlayerToOpenGround()`. Keep it if you add scenes.

## Hubs at a glance

| Bottom bar | Function | Contents |
|---|---|---|
| Home | `ownDaybook()` (at home) | Plan activities, Arrange cottage, Cook, Household hub, Family hub |
| People | `people()` | Neighbor rows (About → `neighborPage(id)`, Find), Friendship, Neighbors' lives |
| Family | `familyHub()` | Pip's Daybook, Family Album (`albumHub()`), Seasons of Life, Family Roots |
| Collect | `collectHub()` | Museum, Field Guide, Meadow Net, Pond Almanac, Grove, Trail Album |
| Journal | `journal()` | Today's 3 goals, First steps, Village goals, Around town |
| Menu | `menu()` | Your look, saves, tester saves (hidden) |

Household (`householdHub()`) is reached from Home, from the residence Daybook and from the Menu while visiting a home. Opening a feature from a hub adds a "‹ Back" button automatically (`showModal` tracks `hubReturn`).

Two nav buttons keep their old element ids: `decorateBtn` is now **Family** and `styleBtn` is now **Collect**.

## Art (v3.2 overhaul, in progress)

All new art is real pixel art, drawn by code in `tools/art/` from one shared palette, and packed into PNG sprite sheets in `assets/art/`.

- `tools/art/kit.py`: the palette and drawing tools (pixels, lines, ellipses, ASCII stamps, outlines, palette swaps, sheet packing).
- `tools/art/characters.py`: one adult and one child body in layers (body, face, outfit, hair). It covers 4 outfits × 5 hairstyles × 3 directions × 4 walk frames, plus happy and surprised faces. Skin, hair and outfit use special **key colours** that `pixel-art-v32.js` swaps for each character's own colours at runtime, so the player's look and every neighbour's colours still work.
- `tools/art/town.py`, `tools/art/home.py`: buildings (4 roof colours plus signs), trees, shrubs, flowers, flowerbeds, benches, lamps, fences, the stall, picnic table, noticeboard, arch, and all cottage furniture. Each sprite matches its object's old footprint.
- `python3 tools/art/build.py` rebuilds every sheet plus `pixel-art-manifest.js` (frame rectangles, anchors, palette). Commit the PNGs and the manifest.
- `tools/art/preview.py` saves an enlarged contact sheet with real colours, which helps when editing.

`pixel-art-v32.js` loads the sheets and draws everything at **1 art pixel = 3 game units**. `resize()` snaps the zoom so each art pixel covers a whole number of screen pixels, and the camera snaps to the pixel grid, so nothing blurs or shimmers. The town ground and the cottage room are built pixel by pixel from the real path layout and room shape (about 85 ms once per season, then cached).

Every hook in `game.js` falls back to the older shape-drawn art while the sheets load or if they fail.

**v3.3 additions:** `game.js` draws the whole world into `lowCanvas` (1 px = 1 art pixel) between `beginPixelWorld()` and `endPixelWorld()`, then scales it up by a whole number with a sub-pixel camera offset. `pixel-font-v33.js` replaces `fillText`, `strokeText` and `measureText` on that canvas with a 5x7 face, or a 3x5 face for fonts under 15px. Emoji fall back to the browser's own font. `tools/art/town2.py` holds the landmarks and nature finds. `pixel-art-v32.js` builds the museum hall, the Grove and the six neighbour-home rooms. `pixel-ui-v33.css` (loaded last) gives the interface its pixel frames and icons (`assets/art/ui.png`, from `tools/art/ui.py`).

**In-world icons (v3.5):** `tools/art/icons.py` draws 11x11 pixel versions of the emoji the world uses into `assets/art/icons.png`. The pixel font asks `HearthPixel.icon(ch)` for each emoji in a string and draws the sprite when one exists; anything else still falls back to the native emoji. To find which emoji the world draws, log `fillText` calls on the low-res canvas during a crawl.

**Settling In guide (v4.0):** `guide-v40.js` owns the step list, the card (`#guide`, styled by `guide-v40.css`) and `state.guide` (`done`, `marks`, `hidden`, `finished`, `off`). Steps complete from game state (or a mark such as `guide.mark('nap')`), in any order. game.js supplies `go(target)` and `where(target)` for targets `npc:<id|any>`, `obj:<town action>`, `home:kitchen|bed`, `pip`, `decor` and `journal`, plus today's goals for after the opening. Priority: a need below 25, then the first open step, then today's next goal. To add a step, give it an id, icon, title, note, target, `done(state, guide)` and a beat line. The one-time fresh start (`hearth-harbor-fresh-start-v40`) moves an existing save to `hearth-harbor-save-before-v40`, restorable from the Menu.

**Kitchen pictures (v3.9):** `pixel-svg-v39.js` finds every `svg.k-art-svg`, inlines its computed styles (including the current frame of CSS animations) into a copy, draws that copy into a canvas behind the SVG at 2.5 screen pixels per art pixel, and snaps it to the picture's own colours. The SVG stays on top at opacity 0, so all pointer interactions are unchanged. Animated stages redraw 4 times a second (animated pieces snap to whole art pixels and finished frames are cached); still pictures redraw when the SVG changes. The SVG drop-shadow moves to the canvas so the hidden SVG costs nothing to paint. Add `data-native-art` to an ancestor to keep an SVG smooth.

**Pixel font (v3.8):** `python3 tools/art/font.py` builds `assets/fonts/hearth-pixel.woff`/`.ttf` from the glyph table in `pixel-font-v33.js` (100 units per font pixel). `pixel-type-v38.css` applies it to modal titles (pixel bold via a one-pixel text-shadow), eyebrow/kicker labels, hub section labels and world toasts. Keep sizes at multiples of 10px so font pixels land on whole device pixels. Glyphs are trimmed to their inked columns at load, so text is proportional on canvas too.

**Mini-game canvases (v3.7):** call `HearthPixelCanvas.make(canvas, W, H, {base})` once when a mini-game's canvas is created (W×H are the game's own drawing coordinates; `base` is the backing scale it assumes in `setTransform`), and `HearthPixelCanvas.finish(canvas)` after each frame is drawn. The canvas shrinks to one pixel per art pixel, text uses the pixel font (shrinking or wrapping to fit), lines are at least one pixel wide, and `finish` snaps every pixel to the colours the game painted with. Pointer code must map through `getBoundingClientRect()` as the existing games do. The cooking pictures are handled separately, see below.

**Menu icons (v3.6):** `pixel-emoji-v36.js` watches the page with a MutationObserver and wraps each emoji that has a sprite in `<hh-px role="img" aria-label="…">` (a custom tag, so the game's `span` rules never style it), sized in whole pixels from the text size. It skips the status bar, the nav, `#timeBtn`, inputs and SVG; add `data-native-emoji` to any element that should keep phone emoji. New icons go in `tools/art/icons_ui.py` as 9x9 letter grids.

**Lighting (v3.4):** `HearthPixel.drawLighting()` runs on the pixel canvas just before `endPixelWorld()`. It applies a multiply tint from `lightLevels(minute)` plus additive pixel glows for lamps and house windows (window rectangles in `WIN`). `lowCtx.fillRect` snaps axis-aligned rectangles to whole art pixels.

**Not converted yet:** the cooking mini-game pictures (SVG with CSS animations; pixelating them safely needs a real-iPhone test), Pip and Wren's small props, festival decorations, and neighbour activity icons (still emoji). They are pixelated by the shared grid but not hand-drawn.

## Daily goals

`DAILY_POOL` in `game.js` lists eight goals, each reading an existing counter (chats, fish, insects, dishes cooked, café shifts, harvests, home activities, Pip outings). Each morning picks three with a seeded shuffle. Progress is the counter's rise since the day's snapshot, so goals can only be met by playing. Rewards are 25 coins each, plus a 20-coin bonus for all three. The Journal button shows a dot when something can be claimed.

## Testing

```bash
for js in *.js; do node --check "$js" || exit 1; done
node --test tests/*.test.cjs                 # ~1,450 tests, a few seconds
python3 -m http.server 8000 &                # then, with Chrome and playwright(-core) available:
node tests/browser-smoke.cjs http://localhost:8000/
```

CI (`.github/workflows/cozy-qa.yml`) runs all three on every push to `main`.

**Debug hook:** open the game with `?debug` in the address to get `window.HearthDebug` (state, `handleAction`, pathfinding helpers) and the tester saves. Without `?debug` nothing is exposed.

**Tester saves:** Menu → tap the footer line five times. Presets live in `tester-v31.js`. Loading one goes through `cleanSave` → `save()` → reload, because the running game re-saves itself when the page hides and would overwrite a direct localStorage write.

## Releasing

1. Make the change and add or adjust tests.
2. Bump `?v=` on every file you changed in `index.html`, and change `CACHE` in `sw.js` (keep older cache names as extra constants, since tests reference them).
3. Run all three checks above.
4. Push to `main`. GitHub Pages publishes in about a minute. On iPhone, close and reopen the Home Screen app.

## Known gaps (as of v3.1)

- **Little to buy.** There are only 8 furniture items, so coins pile up after the first few days. More furniture and outfits (with original pixel art) is the most needed content.
- **Never tested on a real iPhone** by the developers. Touch targets, Safari quirks and long sessions need a real-device pass.
- **`game.js` is very large.** Split it gradually, with tests, and only when touching an area anyway.
- Some feature screens still use the older inline style, inconsistent with the hubs.
