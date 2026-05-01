# Blumen Floristik Marthashof — Website

A static, mobile-first website for the Berlin flower shop **Blumen Floristik Marthashof**, focused on driving WhatsApp orders.

> 100 % static (HTML / CSS / JS) — no backend, no build step, no dependencies. Ready to deploy anywhere (AWS S3, Netlify, Vercel, GitHub Pages, simple FTP, …).

---

## Folder structure

```
website/
├── index.html             ← single-page site (DE primary + EN toggle)
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/                ← all photos (replace freely – see IMAGE_GUIDE.md)
│   ├── hero/
│   ├── bouquets/
│   ├── gallery/
│   ├── about/
│   └── logo/
├── IMAGE_GUIDE.md         ← how to swap images & edit content
└── README.md              ← this file
```

---

## Run locally

Just open `index.html` in your browser — that's it.

For a slightly nicer dev experience (auto-reload), you can serve the folder with any static server, e.g.:

```bash
cd website
python3 -m http.server 8080
# then visit http://localhost:8080
```

---

## Deploy to AWS S3 (static hosting)

1. **Create an S3 bucket** with the same name as your domain (e.g. `marthashof.de`).
2. In *Bucket → Properties → Static website hosting*, enable it and set:
   - Index document: `index.html`
   - Error document: `index.html`
3. Make the bucket public (or front it with CloudFront — recommended for HTTPS).
4. **Upload the entire `website/` folder content** (not the folder itself):

   ```bash
   aws s3 sync ./website s3://YOUR-BUCKET-NAME --delete \
     --cache-control "public,max-age=3600"
   ```

5. (Optional, recommended) Add **CloudFront** in front for HTTPS + global CDN, then point your domain (Route53) to the CloudFront distribution.

> The site is fully static — no Lambda, no backend, no API.

---

## Deploy alternatives

- **Netlify / Vercel / Cloudflare Pages**: drag-and-drop the `website/` folder.
- **GitHub Pages**: push to a repo, enable Pages on the main branch.
- **Plain hosting / FTP**: upload all files into the public web root.

---

## Customising

| What to change       | Where                                   |
|----------------------|-----------------------------------------|
| Photos               | `images/…` (see `IMAGE_GUIDE.md`)       |
| Text content         | `index.html` (DE in body, EN in `data-en`) |
| Colours              | `css/styles.css` → `:root { … }` block  |
| Fonts                | `index.html` `<link>` + `:root --serif/--sans` |
| WhatsApp number      | `index.html` — search for `491621035206` (12 places) |
| Phone                | `index.html` — search for `0162 1035206` |
| Address              | `index.html` — search for `Schwedter Str. 37` |
| Instagram link       | `index.html` — search for `instagram.com/` |
| Opening hours        | `index.html` — search for `10:00 – 19:00` |

---

## Features

- ✅ Mobile-first responsive
- ✅ Bilingual DE / EN toggle (DE default, persisted in localStorage)
- ✅ Sticky WhatsApp floating button on every screen
- ✅ Pre-filled WhatsApp messages on every order CTA
- ✅ Smooth scroll, scroll reveal animations, floating petal animation
- ✅ Lightweight (no frameworks, no analytics, no trackers)
- ✅ White-label — **no Emergent branding anywhere**
- ✅ Credit footer: **Design by Alka — www.alka.website**

---

## Credits

- Typography: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) + [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)
- Demo photos: [Unsplash](https://unsplash.com) (license-free, replace with your own)
- Design & build: [Alka](https://www.alka.website)

---

© Blumen Floristik Marthashof · Schwedter Str. 37 · 10435 Berlin
