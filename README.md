# Ammar & Areej | The Golden Gatefold

A two-day Karachi wedding invitation in React, TypeScript, Vite, Tailwind and GSAP.

[Opening video](docs/opening.mp4) · [Mobile invitation](docs/mobile-full.jpg) · [Desktop invitation](docs/desktop-full.jpg) · [Verification](VERIFICATION.md) · [Artwork and sources](ASSETS.md)

| Closed cover | Open invitation |
| --- | --- |
| ![Champagne monogram on the espresso cover](docs/mobile-cover.jpg) | ![Ivory sheet with names and both dates](docs/mobile-hero.jpg) |

[Desktop cover](docs/desktop-cover.jpg) · [Desktop hero](docs/desktop-hero.jpg)

## Local review

Use Node 24 or newer. Run each command from the project directory.

```sh
npm ci
npm test
npm run lint
npm run build
npm run preview
```

For development, run `npm run dev`. The production build also renders the guest information into static HTML for browsers without JavaScript. Serve `dist/` over HTTP. Review media in `docs/` is excluded from the site.

## Editing the invitation

`src/data/wedding.ts` contains the couple, Karachi timezone, venues, map destinations, schedules and event end times. Use chronological instants with explicit UTC offsets. The first entry of each schedule sets its start. The first celebration controls the countdown. Each confirmed celebration with a valid end has its own calendar download. Leave RSVP absent until a destination and instructions are available.

Open the bare URL in a fresh tab for the gatefold, or use **Replay opening** at the foot. Reduced motion bypasses it. Direct links include `#events`, `#venue`, `#barat-venue` and `#valima-venue`.

The default build uses relative asset URLs. Set `VITE_SITE_URL` to the complete public HTTPS address, including any repository subpath, before a release build. This supplies the canonical Open Graph URL and absolute sharing image path. The artwork in `public/share.jpg` must be regenerated if the couple's names change.
