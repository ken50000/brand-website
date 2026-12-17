# ITS KENNY MOSS: brand website

Static site for Kenny Moss (DJ, artist, creator): Spotify music, TikTok and Instagram, and booking for DJ sets, features and paid promotion.

No build step. Open `index.html` or serve the folder (e.g. `python3 -m http.server`).

## Files
- `index.html`: page structure (hero, Spotify music section, Follow My Journey, services, booking, footer)
- `styles.css`: all styling, animations and mobile layout
- `main.js`: **edit here** to update releases (`RELEASES`), the singles list (`TRACKS`) and the booking email (`BOOKING_EMAIL`)
- `assets/img/`: photos from Kenny's Instagram

## Official links
- Instagram: https://www.instagram.com/itskennymoss
- TikTok: https://www.tiktok.com/@itskennymoss
- Spotify: https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz

## Adding a new release
Copy the release's Spotify link (e.g. `https://open.spotify.com/album/<ID>`), then add a line to the top of `RELEASES` in `main.js`. For the cover, open `https://open.spotify.com/oembed?url=<release link>` and copy the last 24 characters of `thumbnail_url` into `cover("...")`.

## Booking form
With `BOOKING_EMAIL` empty, the form copies the request and opens an Instagram DM. Set an email address in `main.js` to have it open a pre-filled email instead.
