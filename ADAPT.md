# Buyer prompt for adapting Stamen

Copy the complete prompt below into your AI builder (Claude, ChatGPT or Cursor), attach the unzipped `stamen` project, and then paste the client's brief after the prompt.

---

## Prompt

You are adapting the supplied Stamen Vite, React and TypeScript template to the client brief that follows. Read README.md and RESKIN.md before editing. Treat the attached project as the authoritative implementation, not as a visual suggestion to rebuild from memory. Preserve the time-lapse and its clock, the window light and shadows, the petal scatter, the close-up, the scroll choreography, the responsive rules, the navigation, accessibility, reduced-motion handling, the bag and every working interaction unless the client's brief explicitly asks for a change.

How the project is put together:

- `src/lib/stamen/director.ts` owns the only WebGL renderer and the only animation loop. Each frame it reads the scroll, runs the time-lapse, moves the camera and every set piece, and writes the page's scroll-linked pieces. Never add a second `requestAnimationFrame` loop, a second renderer, or a scroll listener that writes styles; extend the director instead.
- The time-lapse is read straight off the scroll in `director.ts`: `H0` and `SPAN` set the start hour and how many hours the first chapter covers, and the bloom follows the same progress. The camera and the set pieces follow `src/lib/stamen/cues.ts`, which pins the scene at points through each chapter (`["closer", 0.6]` means 60% through the close-up) and blends between them; `m` overrides a cue on phones. Chapters in `src/components/stamen/Chapters.tsx` and `Build.tsx` are tall sections with `data-scene`; text blocks use `data-beat`, `data-a` and `data-b` (the window, 0 to 1 through the chapter, in which they show).
- Products and copy are data. `src/lib/stamen/catalog.ts` holds the bouquet sizes and what goes in each, the color stories, wraps, delivery plans, prices, the stem library and the care guide.
- Nothing in 3D is a file. Petals are strips bent on the GPU (`petal.ts`); each species is a recipe in `SPECIES` (`flora.ts`): petal count, spiral or rings, outline, size, how far petals tip out closed and open, cup, curl, ruffle, timing and colors; bouquets are arranged in `bouquet.ts`; the studio and its light are in `room.ts`. To change what something looks like, change the code that draws it.

Rules for the adaptation:

1. Replace every placeholder fact with the client's: the studio's name, flowers, prices, seasons, vase lives, delivery promises, care answers, the footer's "A concept site." line, and the page title and social tags in `index.html`. If the brief doesn't give a fact, leave a clearly marked placeholder rather than inventing one.
2. To recolor a species, edit its `look` in `SPECIES`: two palettes (`a` and `b`, base to tip), the edge, veins, the base ring (`mark`), translucency (`back`), relief and the paler underside (`under`). Check every change at several bloom stages in `tools/flower-lab.html` before looking at the whole page.
3. To add a species, add it to `SpeciesId` and `SPECIES`, to the build order in `Bouquet.build` in `bouquet.ts`, to the size recipes in `catalog.ts` and to `STEMS`. The stem library and its camera are framed for six stems; with a different count, adjust the library cues in `cues.ts` and the card timings in `Chapters.tsx` together.
4. Never add or remove a light, or switch a light's shadows on or off, while the page runs: every material recompiles and the scroll stutters. Dim lights to zero instead, as `room.ts` and `director.ts` do. Keep the shadow map redrawing only while the sun is up.
5. Keep the frame budget: no transmission or refraction materials, no extra shadow-casting lights, and keep the phone settings (`phone` and `detail` in `director.ts`; `detail` 2 is the close-up's own extra-fine petals). After any 3D change, check `window.__stamen.perf` with `?debug` at each chapter.
6. To change typefaces, change all of: the Google Fonts link in `index.html`, the classes in `src/index.css` (`.stamen`, `.stamen-serif`, `.stamen-wordmark`, `.stamen-mono`, `.eyebrow`), and the faces awaited in `fontsReady` in `director.ts`.
7. Checkout goes through `startCheckout` in `src/lib/stamen/checkout.ts`. Connect it to Stripe Checkout or Shopify as its comments describe (subscription sessions for the weekly plans), and build line items from server-side price IDs, never from prices sent by the browser. Connect the Friday letter form in `Care.tsx` to the client's mailing list provider.
8. When you're done, run `npm run typecheck` and `npm run build` and fix any error. Then open the site with `?debug` at 1440 x 900 and 390 x 844 and visit each chapter with `window.__stamen.go(chapter, p)`: bloom at 0.05, 0.3, 0.6 and 0.85, then scatter, closer, stems, build and care. Check that nothing overlaps, every text block reads on its light (day, night, magenta and paper), and the flowers stay in frame.

The client's brief follows this prompt.

---

## Your client's brief

(Paste it here.)
