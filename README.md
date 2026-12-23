# fanimate.org

The website for [Fanimate](https://github.com/toonittmedia/fanimate), the free, open-source 2D character animation app. It has the home page, the install guide, the Assistant page and the release notes.

## Stack

- [Next.js](https://nextjs.org) 16 with the App Router, React 19 and TypeScript (strict)
- [GSAP](https://gsap.com) with `@gsap/react` for the site's motion (see `src/components/Motion.tsx`)
- Plain CSS: one design system in `src/app/globals.css`, CSS Modules for component styles
- No runtime dependencies beyond those; the brand assets are copied in from the app repository

## Working on it

Needs Node 20.9 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm test         # node --test (release parsing)
pnpm typecheck    # tsc --noEmit
pnpm build        # production build
```

Other scripts:

- `pnpm sync-brand` copies colours, logos and fonts from a clone of the Fanimate repository at `../fanimate` (or a path given as an argument, or `FANIMATE_REPO`) into `public/brand/`. Fonts are subset to WOFF2, which needs Python with `pip install fonttools brotli`. The output is committed, so a deploy never needs the app repository.
- `pnpm shots [base-url]` starts headless Chrome (found at `CHROME` or the usual install path), screenshots `/`, `/install`, `/assistant` and `/whats-new` at 390, 820 and 1360 px wide into `shots/`, and prints the console errors and failed requests of each page. It exits non-zero if any page logged a console error. Run it against `pnpm dev` or `pnpm start`. It uses Node's built-in WebSocket, so it needs nothing installed.

## Layout

```
src/
  app/              Routes (App Router): page.tsx (home), install/, assistant/, whats-new/,
                    layout.tsx (fonts, header, footer), globals.css (design system),
                    robots.ts, sitemap.ts, not-found.tsx
  components/       Header, Footer, Motion (all GSAP motion), Downloads, HeroCta,
                    CodeBlock (commands with a Copy button)
  lib/
    films.ts        The films on the home page (sample scenes for now)
    releases.js     Reads the latest GitHub release and picks the download for each platform (tested)
tests/              node:test suites for lib/
scripts/            sync-brand.mjs, shots.mjs
public/brand/       Brand assets copied by sync-brand (do not edit by hand)
```

## Design

The site follows the **Premiere** direction: one dark theme, films first, few words. Display type is Archivo at its widest and small print is IBM Plex Mono, both loaded with `next/font`. Colours are the app's brand colours (violet, keyframe amber, bone teal), set once at the top of `globals.css`. There is no theme switch and no live demo of the app.

Motion is GSAP only, in `Motion.tsx`: the hero still pushes in and drifts, film stills wipe in, everything else fades up. Only transform, opacity and clip-path are animated, and nothing moves for visitors who turn on Reduce Motion.

The pictures in `public/films/` are placeholders: panels from Pepper&Carrot by David Revoy, shared under CC BY 4.0, which asks for credit. Swap in real films made in Fanimate by editing `src/lib/films.ts`, and keep the credit while any Pepper&Carrot picture is on the page.

## Writing for the site

- Describe only what exists in a released Fanimate. A feature that is still being built is labelled with the release that brings it ("In development, coming in 0.5").
- No em dashes in any text. Plain, short, sentence case.
- Colours come from the brand tokens through CSS variables; do not hard-code them in components.

## Deploying to Vercel

1. In Vercel, import this repository. The framework preset is **Next.js**; the defaults for the build command and output need no change.
2. Under **Settings, Domains**, add `fanimate.org` and `www.fanimate.org`.
3. At the domain's DNS provider, add:

   | Name | Type | Value |
   |---|---|---|
   | `@` (apex) | A | `76.76.21.21` |
   | `www` | CNAME | `cname.vercel-dns.com` |

   Vercel shows the exact records it expects for your project on the Domains page; confirm them there, as they can differ.
4. Each push to `main` deploys; pull requests get preview deployments.

Security headers and caching for `/brand/` are set in `next.config.mjs`.

## Contributing

Issues and pull requests are welcome. Before opening one, run `pnpm typecheck`, `pnpm test` and `pnpm build`, and for visual changes `pnpm shots` and look at the three widths. The clean-room rule of the app applies here too: no artwork, icons or text from other animation products.

## Licence

The site's code is available under either the [MIT](LICENSE-MIT) or the [Apache 2.0](LICENSE-APACHE) licence, at your option. The fonts, Inter and JetBrains Mono, are under the SIL Open Font License. The Fanimate name and logo are covered by the app repository's brand rules.
