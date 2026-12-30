# Himanshu & Esha — Interactive Wedding Invitation

A mobile-first, scroll-through wedding invitation site.

## Preview locally

Open `index.html` in a modern browser, or serve this folder with a static server (recommended):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

1. Open `config.js` and set `hostWhatsAppNumber` to the host's WhatsApp number, including country code and digits only.
2. Add a licensed or royalty-free instrumental MP3 at `assets/music.mp3`. The music starts only after the guest taps to enter.
3. To create family-specific links, add entries under `familyLinks` in `config.js`, for example:

```js
familyLinks: {
  'family-a': { label: 'The Sharma Family', events: ['Mehendi', 'Sufi Night'] }
}
```

Share that family's link as `https://your-domain.example/?family=family-a`. Only listed function cards and RSVP options will appear. The default URL displays all functions. Add only confirmed invite lists.

## Deploy

Upload the complete folder to any static web host (Netlify, Vercel static hosting, GitHub Pages, or your own hosting). Keep the folder structure intact. No build step or backend is required.

## Notes

- Names, parents, venue, date range, event names and supplied timings are stored in `config.js`.
- The exact supplied Google Maps URL is used for directions.
- The RSVP form opens WhatsApp with a prefilled message once `hostWhatsAppNumber` is configured.
- Music is intentionally an optional local asset; no unlicensed track is bundled.
- The generated cover artwork is included in `assets/cover-art.png`.
