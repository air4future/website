# Air4Future — Website

Premium one-page site for air4future.com. Pure HTML/CSS/JS. No framework, no build step, no external requests. Every file you see is exactly what ships.

## Preview locally

```bash
cd ~/Desktop/air4future-website
python3 -m http.server 4173
```

Then open http://localhost:4173

## The 3 things to do before going live

1. **Connect Kit (ConvertKit)** — open `js/config.js` and paste your form ID into `KIT_FORM_ID`. Where to find it: app.kit.com → Grow → Landing Pages & Forms → open your form → the number in the URL (`app.kit.com/forms/1234567/edit` → `1234567`). Until then, both forms automatically show the "comment GUIDE on Instagram" fallback, so nothing is broken.
2. **Fill the Impressum** — open `legal/impressum.html` and replace the `[PLACEHOLDERS]` with your address. Legally required in Germany before publishing. Same for the hosting provider line in `legal/datenschutz.html` (section 2).
3. **Deploy** (below) and point the domain.

## Everyday edits

| What | Where |
|---|---|
| Member count, links, contact email, Kit ID | `js/config.js` |
| All text and sections | `index.html` (search for the text you see on the page) |
| Colors, spacing, typography | `css/style.css` → the `:root` block at the top |
| Portfolio images | drop optimized images into `assets/img/portfolio/` and copy one `<figure class="work-item">` block in `index.html` |

## Hero video (optional upgrade)

Export a 10–20 second graded clip (1080p or 1440p, H.264, no audio, ~5–10 MB) and save it as `assets/video/hero-loop.mp4`. The site detects it automatically and upgrades the hero from the Florence still to the video loop. Delete the file to go back.

## Deploy

The site is static files — any host works. Easiest options:

- **Netlify**: app.netlify.com → "Add new site" → "Deploy manually" → drag the whole `air4future-website` folder in. Done.
- **Vercel / Cloudflare Pages**: same idea, drag-and-drop or connect a Git repo.

Then point the domain: in your host's dashboard add `air4future.com` as a custom domain and follow its DNS instructions (you'll change the DNS records that currently point to Framer). Framer can be cancelled once the new site is live.

## Structure

```
index.html              the whole page
legal/                  Impressum + Datenschutz (German, required)
css/style.css           design system: tokens → base → components → sections
js/config.js            ← the file you edit
js/main.js + modules/   reveal, nav, faq, forms (Kit), scroll effects
assets/img/             optimized WebP + JPEG in multiple sizes (srcset)
assets/fonts/inter/     self-hosted Inter (subset, 52 KB)
assets/video/           optional hero-loop.mp4 slot
favicon.svg, robots.txt, sitemap.xml, apple-touch-icon.png
```

Built July 2026. Images: Fabian's own footage (Lightroom exports + previous site assets).
