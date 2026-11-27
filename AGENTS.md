# AGENTS.md

Instructions for AI coding agents working on the Soaring Symbols Miro app. Human-facing docs live in `README.md`.

## Project

A Miro app (Web SDK v2) whose panel searches the [Soaring Symbols](https://github.com/soaring-symbols/soaring-symbols) airlines and alliances and adds their logos, icons and tails to a board as images. It follows the [Webflow app](https://github.com/soaring-symbols/webflow), itself built on the [Figma plugin](https://github.com/soaring-symbols/figma): `src/data.ts`, `src/settings.ts`, the panel and their tests started as copies of the Webflow app's, so a fix to one usually belongs in the others.

- `app-manifest.yaml` — the app's manifest, pasted into **Edit in Manifest** in the app's settings on Miro: `sdkVersion: SDK_V2`, `sdkUri` (`https://miro.soaringsymbols.org/`, the hosted app) and the `boards:read` and `boards:write` scopes. `app-manifest.dev.yaml` is the same for a second app, Soaring Symbols (dev), that loads the development server instead; change both together.
- `wrangler.jsonc` — the Cloudflare Worker (`soaring-symbols-miro`) that serves `dist/` as static assets at `miro.soaringsymbols.org` (a custom domain, in the file, as for the website). Workers Builds runs `npm run build` and `npx wrangler deploy` on every push to `main`, and `wrangler deploy` replaces the Worker's settings with the file, so settings live there, not in the dashboard. Pushing to `main` deploys the app to every board that has it, so it is the release.
- `src/index.html` and `src/app.ts` — the headless page Miro loads on every board with the app: clicking the app's icon opens the panel (`openPanel`, `panel.html`).
- `src/panel.html` — the panel's page and styles. Miro's panel is 368 dp wide and as tall as the board, and the Web SDK doesn't tell an app the board's theme, so the page always has `data-theme="light"`; the dark theme's CSS from the Webflow app stays for when it does.
- `src/ui.ts` — the panel: the list and search (alliances with marks first, then airlines), the marks of an airline or alliance (a row per mark type, a column per file: color, mono, dark background), the column names as pills, and under them the size and the mono color (a picker, and the primary color in one click), and a footer whose tip changes with the view. Every tile is `miro-draggable`, and a drop adds its mark where it landed. It fetches everything from jsDelivr.
- `src/board.ts` — everything that calls the board: `addMark` creates an image (`createImage`) at the center of the view or where a tile was dropped, `width` set to the size (marks are square), the title and alt text naming the mark, then selects it; `notify` shows Miro's notifications (cut at 80 characters).
- `src/data.ts` — pure helpers shared by the panel and the tests: data URLs (`DATA_LINE`), search ranking, asset tiles for an airline or an alliance, older marks from `history`, tinting mono SVGs, and `svgDataUrl`, the base64 data URL a tinted mono mark is added as.
- `src/settings.ts` — the size and mono color, kept in `localStorage` (which may throw or come back empty; the defaults apply then).
- `scripts/build.js` — esbuild: `src/app.ts` → `dist/index.js` and `src/ui.ts` → `dist/panel.js`, with both pages copied next to them; `--serve` rebuilds on change and serves `dist/` at `http://localhost:3100`.
- `store/` — `LISTING.md` (what to fill in for the app's settings, the Marketplace profile and the submission form), `PUBLISHING.md` (deploying, sharing and submitting to the Marketplace, step by step), and the app's icons, which Miro takes only as square SVGs: `icon-colored.svg` is `marks/rounded-signal.svg` from [soaring-symbols/brand](https://github.com/soaring-symbols/brand), `icon-outline.svg` its `marks/icon-mono.svg` with a square `viewBox` (`41 41 430 430`) around the tiles. Both drop the marks' `role="img"`: Miro checks icons against the SVG 1.1 schema, which has no `role`.
- `src/_headers` — the response headers Miro's security guidelines require (HSTS, `Referrer-Policy`, `nosniff`, `Cache-Control: no-cache, no-store`), copied into `dist/` for Workers static assets. Never add `X-Frame-Options`: Miro shows the app in a frame.
- `test/` — unit tests for `src/data.ts` and `src/settings.ts`, run by Node's test runner with type stripping.

### Where the data comes from

As in the Figma plugin and the Webflow app: `airlines.json`, `alliances.json` and the SVGs come from the published `soaring-symbols` npm package through jsDelivr, pinned to one release line (`DATA_LINE`, `"0.<minor>"`, in `src/data.ts`), read from the exact release the line points at (`RESOLVE_URL`, `setDataVersion`), with the lists bundled from the `soaring-symbols` dependency as the fallback.

The app's own versions follow the package release they were built against (`version` in `package.json`, e.g. `0.6.1`).

When the library releases a new minor line, update the app in one change: set `DATA_LINE`, move the `soaring-symbols` dependency to the line (`npm install soaring-symbols@^0.<minor>.0`, plus `bun install`), adapt the code, and push it to `main`, which deploys it.

### Marks on the board

Color and dark marks are added by their jsDelivr URL of the exact release, which Miro fetches and keeps with the board, so a later release never changes a board. Mono marks are painted with the chosen color first (`tintSvg`) and added as a base64 data URL, which Miro's docs call experimental.

## Commands

| Command             | What it does                                                                         |
| :------------------ | :----------------------------------------------------------------------------------- |
| `npm run build`     | Build `dist/` (git-ignored), the folder to host.                                     |
| `npm run dev`       | Rebuild on change and serve `dist/` at `http://localhost:3100` for Miro.             |
| `npm run preview`   | Build, then serve `dist/` with `wrangler dev` on port 3100, as the Worker serves it. |
| `npm run typecheck` | `tsc --noEmit`, with the Web SDK types from `@mirohq/websdk-types`.                  |
| `npm run lint`      | ESLint, then Prettier in check mode.                                                 |
| `npm run format`    | Prettier.                                                                            |
| `npm test`          | `node --test` on `test/**/*.test.ts` (Node 22.18+).                                  |

Dependencies are tracked in both `package-lock.json` and `bun.lock`; update both together.

## Gotchas

- Mono SVGs are drawn in `currentColor`, which an image draws in black, so the panel replaces it with the chosen color (`tintSvg`) before adding it.
- The Web SDK only works on a board. Opened on its own (`npm run dev`, then `http://localhost:3100/panel.html` in a browser), the panel lists airlines and marks and a click only logs a notice (`inMiro` in `src/board.ts`, which also checks the page is in a frame, since the SDK script loads anywhere). Narrow the window to 368 px, the panel's width.
- Miro takes a data URL only in base64 (`svgDataUrl`), and SVG titles hold non-ASCII names (Aeroméxico), so it encodes UTF-8 bytes first.
- The Worker serves `panel.html` with a redirect to `/panel` (Workers assets' default `html_handling`), which the panel follows; `npm run dev` serves the file as it is.
- Port 3000, the port Miro's own templates use, is often taken by another project; the development server uses 3100, and `app-manifest.dev.yaml` with it.
- In the panel, a key handler that moves focus to a button must `preventDefault()`, or the same key press clicks that button.
- The size and mono color row (`#controls`) moves into the detail view's marks while an airline is shown, and leaves the document when the list replaces them; `ui.ts` keeps references to it and its parts, so never look them up by id after the first airline.

## Conventions

- Prettier (4 spaces, single quotes, no semicolons, trailing commas, width 80) and ESLint with `typescript-eslint`, including a blank line before `return`, as in the library repo.
- Commits follow Conventional Commits, e.g. `feat: add marks where they are dropped`.
