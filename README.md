# ITS KENNY MOSS: brand website

Static site for Kenny Moss (artist, creator): Spotify music, TikTok and Instagram, and requests for features, music promotion and brand promotion.

No build step. Open `index.html` or serve the folder (e.g. `python3 -m http.server`).

## Files
- `index.html`: page structure (hero, Work With Me, stats, Spotify music, Follow My Journey, music promotion, request form, footer)
- `styles.css`: all styling, animations and mobile layout
- `main.js`: **edit here** to update releases (`RELEASES`), the singles list (`TRACKS`) and the booking email (`BOOKING_EMAIL`)
- `assets/img/`: photos from Kenny's Instagram

## Official links
- Instagram: https://www.instagram.com/itskennymoss
- TikTok: https://www.tiktok.com/@itskennymoss
- Spotify: https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz

## Adding a new release
Copy the release's Spotify link (e.g. `https://open.spotify.com/album/<ID>`), then add a line to the top of `RELEASES` in `main.js`. For the cover, open `https://open.spotify.com/oembed?url=<release link>` and copy the last 24 characters of `thumbnail_url` into `cover("...")`.

## Request form
One form handles every request (features, music promotion, brand promotion, something else). Any button with `data-need="<key>"` jumps to it with that choice made.

Requests are posted to [FormSubmit](https://formsubmit.co), which emails them to `BOOKING_EMAIL` (set in `main.js`). The first request ever sent triggers a one-time "Activate form" email from FormSubmit to that inbox; click it once and requests flow normally. After activating, you can swap the address in `FORM_ENDPOINT` for the random alias FormSubmit gives you so the email isn't in the page source. If sending fails, the form offers a pre-filled email and a copy-address button instead.
