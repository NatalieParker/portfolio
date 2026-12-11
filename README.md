# Natalie Parker’s portfolio

A static React and Next.js portfolio built with TypeScript and plain CSS.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [the portfolio](http://localhost:3000/portfolio/).

## Build

```sh
npm run build
```

Next.js writes the static site to `out/`. The site uses the `/portfolio` base path for the `NatalieParker/portfolio` GitHub Pages project. Serve the export at that same path when checking the production build.

## Add featured project media

Place shareable files under `public/media/` and add them in display order to the project's `media` array in `content/projects.ts`. Use `/portfolio/media/` at the beginning of each URL.

- Screenshot entries use `kind: "image"` with `src`, `alt`, `width`, and `height`.
- Recording entries use `kind: "video"` with `src` and `label`. Add `poster` for a still image and `captions` with `src`, `language`, and `label` for a WebVTT caption track.
- Add the main walkthrough and portal screenshots to the LLNL STEM Games Portal's `media` array in `featuredProjects`. The gallery leads with the first video and uses labeled thumbnails to switch between items.
- Add gameplay screenshots and any shorter clips to `accelerationSimulator.media`. The first screenshot leads this gallery. Keep each project's files in its own folder under `public/media/`.
- Both media kinds accept a short visible `caption`. Empty galleries stay hidden until files are configured.
- MerchantTablet is a separate, video-only entry. Keep Jayu merchant tools media on its own card.
