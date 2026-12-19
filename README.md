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

## App Store link

Set `APP_STORE_URL` in `src/config.ts`. While it is empty, the homepage shows “coming soon to the app store”. When a URL is set, the official App Store badge is shown.

## Invite links

`/i/<code>` is rewritten to the invite page. The browser address stays `/i/<code>`.
