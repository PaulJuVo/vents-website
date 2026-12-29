# vents website

Static Astro site for the vents iPhone app. Built for Cloudflare Workers with static assets.

## Commands

```sh
npm install
npm run dev
npm run build
npx wrangler dev
```

`wrangler dev` serves `dist/`. Do not deploy or change DNS without asking.

## Design

Same design system as the app, see `DESIGN.md` in the vents project. The tokens are in `src/styles/global.css`.

## Homepage pictures and video

- Example events: `src/data/posts.ts`. Without a `picture` they show the sun.
- Video: `public/intro.mp4` (H.264, no sound, 540 x 960) with `public/intro-poster.jpg`.

Keep these files in this project. Every image in the app's `vents-bucket` becomes a default picture in the app, and the privacy page says that this website loads nothing from other websites.

## App Store link

Set `APP_STORE_URL` in `src/config.ts`. While it is empty, the homepage shows “coming soon to the app store”. When a URL is set, the official App Store badge is shown.

## Invite links

`/i/<code>` is rewritten to the invite page. The browser address stays `/i/<code>`.

With the app installed, iOS opens the invite in the app (`public/.well-known/apple-app-site-association`). Otherwise the page shows the App Store badge, and below it a link that opens the invite with `vents://` for browsers inside other apps, which often ignore universal links.
