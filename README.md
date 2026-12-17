# ITS KENNY MOSS: brand website

Static site for Kenny Moss (artist, creator): Spotify music, TikTok and Instagram, and requests for features, music promotion and brand promotion.

No build step. Open `index.html` or serve the folder (e.g. `python3 -m http.server`).

## Files
- `index.html`: homepage (poster intro, About, content, stats, Work With Me + promo packages, music, more from Kenny)
- `book/`: the booking page at `/book` (`book/index.html`, `book/book.css`, `book/book.js`). Edit services, prices and questionnaire questions in `book/book.js`
- `assets/poster/`: photocopy cutouts and textures for the poster intro, made from the photos in `assets/img/`
- `styles.css`: all styling, animations and mobile layout
- `main.js`: **edit here** to update releases (`RELEASES`), the singles list (`TRACKS`)
- `assets/img/`: photos from Kenny's Instagram

## Official links
- Instagram: https://www.instagram.com/itskennymoss
- TikTok: https://www.tiktok.com/@itskennymoss
- Spotify: https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz

## Adding a new release
Copy the release's Spotify link (e.g. `https://open.spotify.com/album/<ID>`), then add a line to the top of `RELEASES` in `main.js`. For the cover, open `https://open.spotify.com/oembed?url=<release link>` and copy the last 24 characters of `thumbnail_url` into `cover("...")`.

## Booking page
`/book` shows two categories: 01 Promote something, then 02 Book my talent (song features plus the "Book me to perform" cards: live music performance, appearances, promotional appearances and campaigns). Picking a service opens its own step-by-step questionnaire with a review screen. Link straight to a service with `book/?service=<key>` (keys are in `SERVICES` in `book/book.js`).

Requests are posted to [FormSubmit](https://formsubmit.co), which emails them to `BOOKING_EMAIL` (set in `book/book.js`). The first request ever sent triggers a one-time "Activate form" email from FormSubmit to that inbox; click it once and requests flow normally. After activating, you can swap the address in `FORM_ENDPOINT` for the random alias FormSubmit gives you so the email isn't in the page source. If sending fails, the form offers a pre-filled email and a copy-address button instead.
