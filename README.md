# Stamen

**Lumette kit LM-25, version 1.0.1.** A scroll-driven launch site for STAMEN, a made-up flower studio that sends its flowers in bud.

A hand-tied bouquet stands in a stoneware vase in the corner of a studio, and the scroll is the clock. Three days of window light cross the wall with the bouquet's shadow in it, nights fall plum, and every peony, rose, ranunculus, tulip, anemone and cosmos opens petal by petal while a camera readout keeps the day, the hour, the frame and the bloom stage. At full bloom the petals scatter at the lens and the page floods magenta. Then a close-up of an anemone's stamens, labeled like a botanical plate, a stem library, a bouquet builder that rebuilds live, a bag, care and a newsletter. Every flower, the vase, the paper wrap and the light are built in code. The site loads no model, image or video files.

## Run it

You need Node.js 20.19 or later on Node 20, or 22.12 or later (Vite 8's range).

```bash
npm ci
npm run dev
```

`npm ci` installs the exact versions in `package-lock.json`. Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally |
| `npm run typecheck` | Strict TypeScript check |

npm may list advisories in build tools: Vite 8.2's dev server, and Tailwind CSS 3's file watcher and selector parser (braces, micromatch, chokidar, fast-glob, postcss-nested, postcss-selector-parser). They run only on your machine while you develop or build, and none of them ships in `dist/`; `npm audit --omit=dev` reports 0. The kit stays on Vite 8.2.0, the version it was built and tested with. Don't run `npm audit fix --force`: it jumps packages to new major versions this kit hasn't been tested with.

## Put it online

It's a static site with no server. Run `npm run build` and upload `dist/` to any static host: Vercel, Netlify, Cloudflare Pages, S3, or your own server. The three typefaces load from Google Fonts.

## What's in the box

```
index.html                  the page shell: title, social tags, favicon, fonts
package.json                the dependencies; package-lock.json pins every version
vite.config.ts, tsconfig.json, tailwind.config.js, postcss.config.js
                            build and type-check settings
src/main.tsx                mounts the page
src/index.css               Tailwind, plus every STAMEN style and color token
src/pages/Stamen.tsx        the page: the chapters in order
src/components/stamen/      Stage (canvas and smooth scroll), Loader, Nav,
                            Hud (the camera readout), Chapters, Build, Care
                            and the footer, Cart, Mark (the logo)
src/lib/stamen/
  petal.ts                  petals: one strip bent on the GPU, its tissue and
                            light, and the same bend in the shadow pass
  flora.ts                  the six species as recipes, and FlowerSet, which
                            opens and scatters every flower of a bouquet
  bouquet.ts                a bouquet: the hand-tied dome, stems, leaves,
                            eucalyptus, the vase, the paper wrap
  room.ts                   the studio wall and ledge, the sun through the
                            window, the moon, the color field
  director.ts               one renderer, one loop: the time-lapse clock, the
                            camera script, every set piece, the readout
  cues.ts                   the camera script: one cue per beat
  catalog.ts                sizes, color stories, wraps, plans, prices, the
                            stem library, the care guide
  cart.ts, checkout.ts      the bag (kept in the browser) and the checkout hand-off
  live.ts, util.ts          shared state and helpers
tools/flower-lab.html       a bench: every species at any bloom stage
tools/scene-lab.html        a bench: the bouquet in the room at any hour
ADAPT.md                    a prompt for adapting the kit in an AI builder
RESKIN.md                   changing colors, type, copy and the flowers by hand
LICENSE.md                  your license
PROVENANCE.md               how the design, the 3D and the copy were made
THIRD_PARTY.md              libraries and fonts made by others, and their licenses
CHANGES.md                  what changed in each version
```

## How it works

- **One director, one loop.** `director.ts` owns the only WebGL renderer and the only animation loop. Each frame it reads the scroll, runs the time-lapse, moves the camera and the flowers, and writes the page's scroll-linked pieces. Nothing else runs its own loop.
- **The scroll is the clock.** The first chapter maps straight onto three days (day one 07:24 to day three 16:42), so time runs at an even rate however fast you scroll. The bloom, the sun's place and the readout all come from that one number. The camera and the set pieces follow `cues.ts`, which pins the scene at points through each chapter and blends between them.
- **Petals are bent, not modeled.** Each petal is a flat strip that the vertex shader cups, curls and ruffles from four numbers per petal per frame. A flower opens by moving those numbers and each petal's hinge, outer petals first. The shadow pass runs the same bend.
- **The light is a window.** The sun is a spotlight carrying the window's panes, so a frame of light with the bouquet's shadow in it crosses the wall as the hours pass.
- **The scatter is deterministic.** Each petal has its own flight. Scroll back and every petal flies home.
- **Chapters are tall sections with a sticky stage.** Each has `data-scene`. Text blocks carry `data-beat` with `data-a` and `data-b`, the window they show in. `data-pin` elements follow points on the close-up flower. `data-hud` elements are written by the director.

## Debugging

Add `?debug` to the address. The console logs build timings, and `window.__stamen` lets you jump around:

```js
__stamen.go("closer", 0.6) // any chapter: bloom, scatter, closer, stems, build, care
__stamen.perf              // { ms, calls, tris } for the last frames
__stamen.state()           // the clock, the bloom, the scatter
```

The two benches in `tools/` open from the dev server: `/tools/flower-lab.html?species=peony,rose&blooms=0,0.5,1` and `/tools/scene-lab.html?bloom=0.7&hours=18`.

## Performance

Measured in Chromium at 1440 x 900: the time-lapse draws about 1.35 million triangles a frame, the shadow pass included, in 33 draw calls, and every chapter holds 60 fps with the CPU slowed 4x. The lights never leave the scene and the shadow map only redraws while the sun is up, so no shader recompiles mid-scroll. Phones get lighter petals, leaves and stems (about 200,000 triangles), a smaller shadow map and a 1.25 pixel-ratio cap, and the resolution steps down by itself if the frame rate drops.

## Browser support

Needs WebGL 2: current Chrome, Edge, Firefox and Safari, on desktop and phones. Reduced motion calms the sway and the drifting petals. Tested in headless Chromium at 1440 x 900 and 390 x 844. Safari, Firefox and real phones weren't part of the tests.

## Before it goes live

- **Checkout isn't connected.** `src/lib/stamen/checkout.ts` returns a note and takes no payment. Connect Stripe Checkout or Shopify there; the comments in the file say how, including the weekly plans.
- **The newsletter isn't connected.** The Friday letter form in `src/components/stamen/Care.tsx` checks the address and says thanks. Send it to your mailing list provider.
- **Every fact is a placeholder.** STAMEN is a made-up studio. The prices, seasons, vase lives, delivery promises and care answers are demo copy.

## Third-party parts

Installed by `npm ci`, not included in this folder (THIRD_PARTY.md has the sources):

- React and React DOM (MIT), three.js (MIT), Lenis (MIT), lucide-react (ISC)
- Build tools: Vite, Tailwind CSS, PostCSS, Autoprefixer, TypeScript (MIT or Apache 2.0)

Fonts, loaded from Google Fonts: Fraunces, Geist and Geist Mono, all under the SIL Open Font License 1.1.

## License

See `LICENSE.md`. Questions: lumette@parallelstudios.art.

New versions of this kit land in your Lumette library at https://lumette.ai/account. CHANGES.md lists what changed.
