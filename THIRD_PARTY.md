# Third-party parts in Stamen

These parts were made by others. They're used under their own licenses, not the Lumette license. `npm ci` installs them; none of their files are in this folder.

## In the site

| Part | License | Where it's from |
|---|---|---|
| React and React DOM (with Scheduler, loose-envify and js-tokens) | MIT | https://github.com/facebook/react |
| three.js, including `RoomEnvironment` from its examples | MIT | https://github.com/mrdoob/three.js |
| Lenis (the smooth scroll) | MIT | https://github.com/darkroomengineering/lenis |
| Lucide icons (lucide-react) | ISC | https://github.com/lucide-icons/lucide |

With everything they pull in, the site installs 8 packages. `npm ls --omit=dev --all` lists them.

## Fonts (loaded from Google Fonts)

| Font | License | Where it's from |
|---|---|---|
| Fraunces | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Fraunces |
| Geist | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Geist |
| Geist Mono | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Geist+Mono |

## Tools used to build it (not shipped in `dist/`)

| Part | License | Where it's from |
|---|---|---|
| Vite and @vitejs/plugin-react | MIT | https://github.com/vitejs/vite |
| Tailwind CSS | MIT | https://github.com/tailwindlabs/tailwindcss |
| PostCSS and Autoprefixer | MIT | https://github.com/postcss/postcss |
| TypeScript | Apache-2.0 | https://github.com/microsoft/TypeScript |
| Type definitions (@types/react, @types/react-dom, @types/three) | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |
