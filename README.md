# Soaring Symbols for Miro

A Miro app to search airlines by name, IATA or ICAO code and add their [Soaring Symbols](https://github.com/soaring-symbols/soaring-symbols) logos, icons and tails to your boards, along with the marks of airline alliances.

> [!NOTE]
> The app isn't on the Miro Marketplace yet, which takes apps only once they have users in many organizations. [Install it from its link](#install) instead.

- Search 180+ airlines by name, other names they go by (SWISS), IATA or ICAO code, callsign or slug, and alliances (oneworld, SkyTeam, Star Alliance) by name. Cargo airlines are marked "Cargo", and searching "cargo" lists them.
- Click a mark to add it to the middle of your view, or drag it onto the board where you want it.
- Marks are added as images titled after the airline (e.g. "Vietnam Airlines logo"), at the width you pick, and the color of monochrome marks is yours to pick too, or the airline's primary color. Both are remembered.
- Each mark type gets a row with its color, mono and dark-background versions in columns; the dark one is shown on a dark preview.
- Airlines that changed their logo also list their earlier marks, under the years each was used.

## Install

1. Open the [installation link](https://miro.com/app-install/?response_type=code&client_id=3458764691750850052&redirect_uri=%2Fapp-install%2Fconfirm%2F), sign in to Miro if asked, pick the team to add the app to and allow it.
2. Open a board in that team, find **Soaring Symbols** among the apps in the board's toolbar (**More apps**, or the `+` at its end), and click its icon to open the panel.

Pin it from there to keep it in the toolbar.

## Development

Node 22.18 or newer.

```bash
npm install
npm run dev
```

`npm run dev` rebuilds on change and serves the app at `http://localhost:3100`. To open it on a board, create an app as under [Create an app on Miro](#create-an-app-on-miro), named **Soaring Symbols (dev)** and with `http://localhost:3100/` as its **App URL** (or [`app-manifest.dev.yaml`](app-manifest.dev.yaml) as its manifest).

Miro loads the app from your computer while `npm run dev` runs; Safari doesn't allow that, so use Chrome or another browser that does. Chrome lets a public site such as miro.com reach `localhost` only with permission: when the board asks, allow **Local network access** and **Apps on device**, or turn both on later in the site settings for miro.com (the icon left of the address). Without them the app's icon shows but the panel never opens. The hosted app needs neither.

### Create an app on Miro

1. In Miro, open **Profile settings → Your apps** and choose **Create new app**. Miro asks for a developer team the first time.
2. In the app's settings, set **App URL** to `https://miro.soaringsymbols.org/` and save, and under **Permissions** tick `boards:read` and `boards:write`. Those are what [`app-manifest.yaml`](app-manifest.yaml) holds, for a settings page that offers **Edit in Manifest** instead.
3. Under the app's icons, upload [`store/icon-colored.svg`](store/icon-colored.svg) as the colored icon and [`store/icon-outline.svg`](store/icon-outline.svg) as the outline icon; Miro takes only square SVGs.
4. Choose **Install app and get OAuth token** and pick the team to install it in.
5. Open a board in that team, find **Soaring Symbols** in the toolbar's apps (**More apps**), and click its icon to open the panel.

Its **Installation URL**, at the bottom of the app's settings, installs it on another team.

### Try the panel without Miro

With `npm run dev` running, open `http://localhost:3100/panel.html` in a browser and narrow the window to 368 px, the panel's width. The panel lists airlines and shows their marks as it does in Miro; clicking a mark only logs a notice, since adding needs a board.

| Command             | What it does                                             |
| :------------------ | :------------------------------------------------------- |
| `npm run build`     | Build the app into `dist/` with esbuild, ready to host.  |
| `npm run dev`       | Rebuild on every change and serve the app on port 3100.  |
| `npm run preview`   | Build, then serve it on port 3100 as the Worker does.    |
| `npm run typecheck` | Type-check with TypeScript.                              |
| `npm run lint`      | ESLint and Prettier.                                     |
| `npm test`          | Unit tests for the helpers in `src/` (Node test runner). |

## Deploying

The app is a Cloudflare Worker that serves `dist/` as static assets, set up in [`wrangler.jsonc`](wrangler.jsonc). Workers Builds runs `npm run build` and `npx wrangler deploy` on every push to `main` and serves the app at `https://miro.soaringsymbols.org`, so it reaches every board with the app at once.

To try the build as the Worker serves it, run `npm run preview`: it builds the app and serves it with `wrangler dev` on port 3100, where the development app finds it.

To set the Worker up again: in the Cloudflare dashboard, choose **Workers & Pages → Create → Import a repository**, pick this repository, and keep the project name from `wrangler.jsonc` (`soaring-symbols-miro`), `npm run build` as the build command and `npx wrangler deploy` as the deploy command. The first deploy adds the custom domain.

## Publishing

How the app is deployed, shared and submitted to the Miro Marketplace is in [`store/PUBLISHING.md`](store/PUBLISHING.md); the fields Miro asks for are in [`store/LISTING.md`](store/LISTING.md).

## License

The app's code is [MIT](LICENSE). The airline marks are trademarks of their owners; read the package's [Disclaimer](https://github.com/soaring-symbols/soaring-symbols/blob/main/DISCLAIMER.md) before using them.
