# Nazrin Jahan & Jishin Badar — Wedding Invitation

Clone of the reference invitation site (same opening flow, scroll reveals, particles and music control), customised for the new couple. Plain HTML, CSS and JavaScript. No build step, no backend.

## Deploy on Vercel
1. Upload this folder to a GitHub repo (or run `vercel` inside it).
2. Framework preset: **Other**. No build command. Output directory: leave empty.

## Set your website address (needed for the WhatsApp preview)
After deploying, open `index.html` and replace every `https://nazrin-jishin.vercel.app` with your real address (canonical, `og:url`, `og:image`, `twitter:image`, `image_src`). Re-share the link; if WhatsApp shows an old preview, paste the link into https://developers.facebook.com/tools/debug/ and press "Scrape Again".

## Editing
- Wedding text: `index.html`
- Countdown target (IST): `js/countdown.js` → `TARGET`
- Calendar: `calendar/wedding.ics` and the Google Calendar link in `index.html`
- Colours and fonts: top of `css/theme.css`
- Opening video: `assets/video/opening.mp4`. Its first frame is `assets/images/cover.webp` and its last frame is `assets/images/invitation-background.webp`. If you ever change the video, re-export both frames from it.
- Music: `assets/audio/music.mp3`

Folder layout: `css/` (style.css + scenes.css from the reference, theme.css for this couple), `js/` (main.js, countdown.js, particles.js), `assets/`, `calendar/`.
