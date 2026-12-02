# Pivotal Assets — cinematic real-estate website

React + Vite. Every visual is your AI-generated footage. There's no stock video, no stock photography and no animation libraries (the scroll, motion and cursor engine is custom-written).

## The experience
1. **Intro:** a gold ring draws in, the emblem reveals, and the curtain splits open.
2. **The Journey (scroll-controlled):** scrolling plays your AI film frame by frame. The plot breaks ground, the tower rises floor by floor (with a live "Level 00 → 40" counter), and it tops out at the rooftop infinity pool. Golden hour then dissolves into dusk, the camera dives into a balcony and glides through the glass into the double-height penthouse. Scrolling back reverses it. Story text reveals on top in an After Effects style.
   - Phones get a dedicated portrait crop, so the tower fills the screen.
3. **Floor explorer:** your tower render with 7 clickable floor zones. Hover or tap a zone to light it up and open its animated floor plan (labelled illustrative).
4. **The rest of the site:** a "Why NCR?" map, Explore Services (AI loops), Why Choose Us, Tools, a lifestyle reel, testimonials, contact, and an About page.

## Run & deploy
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```
**Vercel:** push to GitHub, then Vercel → Add New → Project → import the repo. Vercel detects Vite; click Deploy. `vercel.json` already makes `/about` work.

## Edit everything in `src/content.js`
- `SETTINGS`:
  - `formEmail`: your Gmail address. Enquiries are sent via FormSubmit; confirm the one-time email after the first enquiry.
  - Phones, WhatsApp, address and social links.
  - Stats, founder, team and milestones (each is hidden until you fill it in).
- `JOURNEY.beats`: the text that appears over the film and when (0 → 1 scroll progress).
- `EXPLORER`: floor names and levels. The polygons are traced on `public/media/stills/explorer.jpg`.
- `SERVICES`, `LIFESTYLE`: which AI loop or still each section uses.

## Media (in `/public`)
- `journey/d/*.webp`: 346 desktop frames (1280×720).
- `journey/m/*.webp`: 346 phone frames (portrait crop).
- `media/loops/*.mp4`: seamless ambient loops cut from your clips.
- `media/stills/*.jpg`: stills and renders (Gemini watermark removed or cropped).

**To replace the journey with a new or longer film:** export frames with
`ffmpeg -i film.mp4 -vf "fps=12,scale=1280:720" -c:v libwebp -quality 62 public/journey/d/%04d.webp`
(and a 432×720 centre crop for `journey/m`), then set `JOURNEY.frames` to the new count.
