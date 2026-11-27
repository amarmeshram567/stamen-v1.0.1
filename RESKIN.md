# Re-skin Stamen

Colors, type, copy, the flowers and the light, file by file. Everything in 3D is drawn in code, so there are no images or models to swap: you change the numbers and words that draw them.

After a change, run `npm run dev` and check it with `?debug` and `window.__stamen.go(chapter, p)` at desktop and phone sizes. For flower changes, `/tools/flower-lab.html` shows every species at any bloom stage, and `/tools/scene-lab.html?bloom=0.7&hours=18` shows the bouquet in the room at any hour.

## 1. Brand colors

| Token | Where | Value | What it colors |
|---|---|---|---|
| `--magenta` | `src/index.css`, `.stamen` | `#d6176f` | The brand accent. The buttons and marks also use `#d6176f` and its hover `#a80f55` directly in the components: search for both. |
| `--plum` | `src/index.css`, `.stamen` | `#2a0a1c` | Type on light (the lit wall, paper, the cards). The phone menu, the dialogs' backdrop and the logo's center also use `#2a0a1c` directly. |
| `--cream` | `src/index.css`, `.stamen` | `#fff4f1` | Type at night and on magenta |
| `--blush` | `src/index.css`, `.stamen` | `#f9d7e3` | A spare soft pink, not used by default |
| `.stamen-card` | `src/index.css` | `rgba(255, 246, 244, 0.96)` | The order form, the bag and the dialogs, the same on every light |
| `FIELD` | `src/lib/stamen/director.ts` | `#b3135f`, `#4d0629`, `#ff5aa0` | The magenta color field (mid, edge, glow) behind the scatter, the close-up and the care section |
| `PAPER` | `director.ts` | `#f6dfe6`, `#e7c3cf`, `#fff6f8` | The blush paper behind the stems and the builder |
| Before the first paint | `index.html` | `#2a1430` | The background and `theme-color` until the page loads |

The type follows the light by itself: the director sets `html[data-stamen-tone]` to `day`, `night`, `field` or `paper`, and `src/index.css` gives each its ink.

## 2. The studio and its light

All in `src/lib/stamen/room.ts`.

| What | Where | Value |
|---|---|---|
| The wall and the ledge | `wallMat`, `ledgeMat` | `#efe3dc`, `#e4d6cd` |
| The room's fill light at each time of day | `SKY` | night `#4a1c5a`, dawn `#f2b8a8`, day `#fff1ec`, dusk `#e98aa6` |
| The sun's color, low to high | `SUN` | `#ff9a6a`, `#ffd2a6`, `#fff3e2` |
| The window's panes | `windowGobo` | two by three panes, drawn on a canvas |
| Sunrise and sunset | `daylight` | 06:00 and 20:00 |

The time-lapse's span is `H0` (the start hour, 7.4 for 07:24) and `SPAN` (57.3 hours) in `director.ts`.

## 3. The flowers

Each species in `SPECIES` (`src/lib/stamen/flora.ts`) has a `look`:

| Field | What it colors |
|---|---|
| `a`, `b` | Two palettes, base to tip. A bouquet's `tone` picks between them per flower. |
| `edge`, `edgeAmt` | The rim, most at the tip |
| `vein` | How dark the veins are |
| `mark`, `markAmt` | A ring of color at the base (the anemone's white eye) |
| `back` | How much the petal glows when the sun is behind it |
| `under` | How much paler the outside of the petal is |
| `relief` | The depth of the veins and the crinkle |
| `roughness`, `sheen`, `clearcoat` | The surface: velvet, satin or waxy (the tulip) |

The shape is the rest of the recipe: `petals`, `layout`, `outline` (from `OUTLINES` in `petal.ts`), `len` and `wid`, and how far each petal tips out, cups and curls when closed and when open.

Elsewhere:

| What | Where |
|---|---|
| Sepals | `SEPAL_LOOK` in `flora.ts` |
| Leaves and eucalyptus | `LEAF_LOOK` and `EUCALYPTUS_LOOK` in `src/lib/stamen/bouquet.ts` |
| Stamens, the boss, the cosmos disc | `colorCenters` in `flora.ts` |
| The vase | `makeVase` in `bouquet.ts`: the clay `#ece3da`, the speckle, the profile |
| The paper wrap and ribbon | `makeWrap` in `bouquet.ts`, colored from `WRAPS` in `catalog.ts` |
| The builder's color stories | `PALETTES` in `catalog.ts`: a `tone`, or full `looks` per species (see Wine) |

## 4. Type

| Face | Used for | Change it in |
|---|---|---|
| Fraunces (soft, wonky, 300 to 700, italic) | Headlines (`.stamen-serif`) and the wordmark (`.stamen-wordmark`) | `index.html` (Google Fonts link), `src/index.css`, `fontsReady` in `director.ts` |
| Geist 400 to 700 | Body copy (`.stamen`) | `index.html`, `src/index.css` |
| Geist Mono 400 to 600 | Labels (`.stamen-mono`, `.eyebrow`) and the camera readout (`.stamen-hud`) | `index.html`, `src/index.css`, `fontsReady` |

## 5. Logo

The mark is an SVG drawn in `src/components/stamen/Mark.tsx`: five petals round a dark center ringed with stamens. The favicon is the same drawing as a data URL in `index.html`. The word STAMEN is set in type in `Nav.tsx`, `Loader.tsx` and the footer in `Care.tsx`.

## 6. Copy

| What | Where |
|---|---|
| The film's words (the intro, day one, day two, day three) | `Bloom` in `src/components/stamen/Chapters.tsx` |
| "And then, let go." and the weekly plan | `Scatter` in `Chapters.tsx` |
| The close-up's words and its labels | `Closer` and `PARTS` in `Chapters.tsx` |
| The stem library | `STEMS` in `src/lib/stamen/catalog.ts`, with names and Latin names from `SPECIES` |
| The bloom stages in the readout | `stageOf` in `catalog.ts` |
| The readout's rate ("1 frame / 4 min") and the loader ("Developing") | `Hud.tsx`, `Loader.tsx` |
| The order form | `Build.tsx`, with sizes, palettes, wraps and plans from `catalog.ts` |
| Care, the Friday letter and the footer, including the "A concept site." line | `Care.tsx`, with the answers in `CARE` in `catalog.ts` |
| The page title, description and social tags | `index.html` |

## 7. Products and prices

| What | Where |
|---|---|
| Sizes, their stems and prices ($58, $88, $128) | `SIZES` in `catalog.ts` (each size's `recipe` is what the 3D bouquet is built from) |
| The vase add-on ($36) and free delivery over $80 | `VASE_PRICE`, `FREE_DELIVERY` in `catalog.ts` |
| Plan savings (15% weekly, 10% every other week) | `PLANS` in `catalog.ts` |
| Delivery fee ($12) and the bag's storage key | `DELIVERY` and `KEY` in `src/lib/stamen/cart.ts`. Change the key for a new brand, so old bags don't carry over. |
| Checkout | `startCheckout` in `src/lib/stamen/checkout.ts` |

## 8. Motion

| What | Where |
|---|---|
| Where the camera is in each chapter | `CUES` in `src/lib/stamen/cues.ts` (`m` is the phone version) |
| How long each chapter is | The `h-[...vh]` class on each section in `Chapters.tsx` and `Build.tsx` |
| When each text block shows | `a` and `b` on each `Beat` |
| The time-lapse bouquet | `hero.build` in `director.ts`: the Classic recipe, `tone` 0.3 |
| How the petals fly | `flight` in `FlowerSet.place` and the scatter block in `FlowerSet.pose` (`flora.ts`) |
| The heads' sway and lean to the window | `Bouquet.update` in `bouquet.ts` |
