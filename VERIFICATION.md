# Review report

The baseline was `9d15d91`. Its build failed on an unused timeline ref and its lint reported three errors and a hooks warning. The redesign removes the old video gate, nested scroll container, unused artwork and Framer Motion dependency.

## Confirmed schedule

| Celebration | Karachi local time | Venue |
| --- | --- | --- |
| Barat | Thursday, 14 January 2027, 8–10 PM | La Grande Marquee |
| Valima | Saturday, 16 January 2027, 2–4 PM | The Sapphire Banquet |

## Checks

- Clean npm installation, production build, lint and all seven Node tests passed. Tests include weekday formatting, timezone boundaries, calendar validity, double activation, errors and the 3.5-second fallback.
- Downloaded and parsed both calendar files with ical.js. The Barat runs 15:00–17:00 UTC on 14 January. The Valima runs 09:00–11:00 UTC on 16 January. Names and addresses matched.
- Chrome 159 desktop automation used 320, 390, 430, 768 and 1440 px widths, 740 × 360 landscape and 720 × 450 at double density to approximate 200% desktop zoom. Tested touch emulation at 2× and normal 1× desktop rendering. No document overflow or unexpected HTTP errors.
- Normal open, repeated activation, immediate access, early skip, keyboard and Escape, motion preference, replay, refresh, hash targets, focus, rotation, blocked images and fonts, unavailable session storage, delayed JavaScript and disabled JavaScript passed. Reviewed the cover, moving panels, names, schedule and closing. Short displays allow natural scrolling.
- A cold mobile-sized production request at `/wedding_card/` transferred 386,381 bytes with gzip for text and SVG, including essential fonts and cover assets. One local headless Chrome sample measured first contentful paint at 1.50 seconds and completion 2.42 seconds after activation. These are local measurements, not field performance. The opening recording uses timed browser frames at 25 fps.
- Tested the absolute preview URL with a temporary example domain and subpath, then rebuilt with relative paths. No deployment was performed.

## Before sharing

Confirm the public site URL for social previews and check the two guest entrances. The map destinations were checked against listings, not by driving there. Physical iOS Safari, Android Chrome, WhatsApp, native calendar applications and native browser zoom were unavailable. RSVP is omitted because no destination was supplied.
