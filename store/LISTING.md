# Miro listing

<!-- markdownlint-disable no-bare-urls -->

What to fill in for the app on Miro, in three places: the app's settings (**Profile settings → Your apps → Soaring Symbols**), the Marketplace profile (the developer's page on the Marketplace, edited by a Team Admin) and the app submission form Miro's partnerships team sends. Keep this file in step with what is set there. The rules quoted below are from Miro's [Marketplace listing guidelines](https://developers.miro.com/docs/marketplace-listing-guidelines), [design guidelines](https://developers.miro.com/docs/design-guidelines) and [security guidelines](https://developers.miro.com/docs/security-guidelines).

## App settings

- App name: Soaring Symbols (Miro's naming rule allows the plain name or "Soaring Symbols for Miro"; never "Miro …").
- App URL: https://miro.soaringsymbols.org/
- Permissions: `boards:read` and `boards:write`, nothing else.
- Icons: `store/icon-colored.svg` (colored) and `store/icon-outline.svg` (outline). Miro takes only square SVGs that pass the SVG 1.1 schema.

## Images

The listing takes one to six screenshots or YouTube videos: PNG or GIF, at most 1258×706 and 8 MB each, full bleed with no rounded corners or padding, on no white or light gray background, with at most one or two lines of text covering at most 20% of the image, and without logos, named `screenshot-1.png` onward in the order they appear.

Copied from `exports/miro/` in [soaring-symbols/brand](https://github.com/soaring-symbols/brand), which renders them; change them there first. They show airline marks, the app's whole subject, although the guideline asks for no logos: ask Miro's review whether that is fine. In this order:

1. `store/screenshot-1.png`: The Soaring Symbols panel beside a frame of airline logos on a board, with the Vietnam Airlines logo just dropped there and selected.
2. `store/screenshot-2.png`: The panel listing the airline alliances and airlines, with a search field for names and codes.
3. `store/screenshot-3.png`: Vietnam Airlines' logo, stacked logo and icon in color, in monochrome painted in the airline's gold, and for dark backgrounds.

## Description

Under 450 characters, with the key features and how to set it up.

```text
Add airline logos, icons and tail designs to your boards. Search hundreds of airlines by name or IATA/ICAO code, and the oneworld, SkyTeam and Star Alliance marks, then click a mark or drag it onto the board.

- Color, monochrome in any color, and dark-background versions
- Earlier logos of rebranded airlines
- Pick the size of added marks

To start, open Soaring Symbols from the apps in the board's toolbar.
```

## Resources and links

- Website: https://soaringsymbols.org/ecosystem
- Privacy policy (required): https://soaringsymbols.org/privacy, which covers the Miro app.
- Help: https://github.com/soaring-symbols/miro#readme
- Support: https://github.com/soaring-symbols/miro/issues

## Categories

Chosen in the submission form, whose list the docs don't give: Design, or the nearest to it.

## Scope justification

```text
boards:read: miro.board.viewport.get, to place a clicked mark in the middle of the part of the board the user sees.
boards:write: miro.board.createImage, to add the mark the user clicked or dragged as an image, then miro.board.select to select it.
The app reads nothing else from the board, stores no data and has no backend or OAuth: its panel is static files on miro.soaringsymbols.org, and it loads the airline list and SVGs of the open-source soaring-symbols npm package from jsDelivr.
```

## Marketplace profile

Required before the first listing, edited by a Team Admin of the developer team.

- Brand logo: the Soaring Symbols mark, e.g. `exports/web/` or `marks/rounded-signal.svg` in soaring-symbols/brand.
- Developer name: Soaring Symbols.
- Developer description: An open-source collection of airline and alliance logos, icons and tail designs as SVG, with apps for the tools designers use.
- Operating country: the maintainer's.
- Public contact email: the maintainer's, typed in (not kept in the repository).
- Privacy policy URL: https://soaringsymbols.org/privacy
- Support link: https://github.com/soaring-symbols/miro/issues

## Security

- HTTPS only, through the Worker on miro.soaringsymbols.org.
- The headers Miro requires on every response, from `src/_headers`: `Strict-Transport-Security`, `Referrer-Policy`, `X-Content-Type-Options` and `Cache-Control: no-cache, no-store`. No `X-Frame-Options`, which would stop Miro from showing the app.
- No credentials, tokens or personal data, and no dependency with a known medium, high or critical vulnerability (`npm audit` before submitting).
