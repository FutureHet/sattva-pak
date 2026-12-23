# Sattva Pak — Artisanal Gujarati Winter Pak

**Live Site:** https://futurehet.github.io/sattva-pak/

A responsive, luxury editorial web application for **Sattva Pak**, a small-batch homemade Gujarati winter wellness food brand (*Shiyadu Pak*) based in **Kalol, Gujarat**, configured for static export and **GitHub Pages** deployment.

## Features

- **Editorial Design System**: Warm Alabaster (`#FAF6F0`), Parchment Cream (`#F2EAE0`), Deep Terracotta (`#9C4128`), Antique Gold (`#C29B52`), Espresso Charcoal (`#2A211C`), Warm Taupe (`#6B5B53`), paired with `Playfair Display` and `Inter`.
- **Announcement Bar & Sticky Header**: Weekly Kalol batch schedule strip, centered serif wordmark, smooth navigation links, mobile menu drawer, and direct WhatsApp ordering CTA.
- **Hero & Story Sections**: Split editorial hero showcasing `./images/trio-showcase.jpg`, origin narrative, three core philosophy pillars, and weekly small-batch rhythm (`Mon–Wed`, `Thu–Fri`, `Sat–Sun`).
- **Interactive Collection**: Adadiya Pak, Salam Pak, Khajur Pak, and The Winter Trio Hamper with interactive weight pills, animated INR pricing, pre-filled `https://wa.me/...` order links, and expandable **Ingredient Ledger** accordions.
- **Packaging Gallery & Lightbox**: Three-card showcase wired to `./images/logo.png`, `./images/adadiya-cover.jpg`, and `./images/trio-showcase.jpg` with keyboard-accessible lightbox zoom.
- **Contact, NRI Gifting & FAQ Footer**: Kalol dispatch details, WhatsApp concierge quick-order card, structured WhatsApp inquiry form generator, storage/dispatch FAQ accordion, and FSSAI placeholder notice.
- **GitHub Pages Ready**: Built with `vite` (`base: './'`) and relative `./images/...` asset helper plus `.github/workflows/deploy.yml`.

## Local Development

```bash
npm install
npm run dev
```

Build and preview the static production bundle:

```bash
npm run build
npm run preview
```

## Asset Mapping (`public/images/`)

- `public/images/logo.png` — Sattva Pak crest & emblem
- `public/images/adadiya-cover.jpg` — Adadiya Pak box cover artwork
- `public/images/trio-showcase.jpg` — Overhead showcase of winter specialty boxes and brass-lid jars

To swap in your own photography, replace those three files using the exact same filenames.

## Pre-Publish Checklist

1. **Update live business constants** in `src/lib/config.ts`:
   - `whatsappNumber` and `whatsappDisplay`
   - `fssaiNumber`
   - `instagramHandle`, `instagramUrl`, `email`
   - `currentBatchLabel`
2. **Confirm final INR prices** per weight tier in `src/data/catalog.ts`.
3. **Claims check**: Copy is framed around culinary ingredients and traditional winter nourishment rather than medical/curative guarantees.
4. **GitHub Pages Setup**: Push to `main`, then open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. The workflow at `.github/workflows/deploy.yml` builds `./dist` and deploys automatically.
