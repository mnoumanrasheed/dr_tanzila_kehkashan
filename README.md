# Dr. Tanzila Kehkashan — Portfolio

Editorial portfolio site built with **Next.js (App Router) + TypeScript**. Pages: Home, About (with academic service), Research (with the lab), Publications, Teaching (with GitHub material), Contact. Light and dark themes.

Hero photos are in `public/images/` (from Unsplash; replace with real photos of the university or lab when available).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

Deploy for free on Vercel: push to GitHub, then "Import Project".

## Edit content

Everything lives in **`data/profile.ts`**. No component changes are needed for text, links, publications or courses.

Before going live, change:

| Setting (`site` in `data/profile.ts`) | Why |
| --- | --- |
| `url` | Your real domain (used for SEO / social cards) |
| `designation` | The UOL page says *Assistant Professor* in one place and *Associate Professor* in another. Left empty until confirmed. |
| `photo` | Put an image in `public/images/` and set `"/images/name.jpg"` once she has agreed. Until then a site shows no portrait. |
| `showEmail` | Her Gmail address came from a public GitHub README. Set to `true` only after approval. |

## Brand assets

- Source logo: `logo.png` in the root folder
- Site copies: `public/logo.png`, `public/logo-light.png` (for dark backgrounds), `public/logo-512.png`
- Favicon: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`
- Social share image: `app/opengraph-image.png`
- Colours and fonts: top of `app/globals.css`

## Content notes (from the source dossier)

- Counts on the home page (12 / 8 / 29 / 15) are the **listing counts on the UOL faculty page**, not verified career totals.
- Service roles are shown **without dates**, because several university dates are reversed or same-day.
- UTM certificates are shown as **training**, not awards.
- No experience total ("13 years" vs "nearly two decades") is claimed.
- Publications without a confirmed DOI show "Faculty list" instead of a link. CADSNet's DOI was incomplete in the source, so it has no link.
- The dossier text was flattened from a PDF; the paper-to-venue/DOI pairing for conference papers (and a few article rows) was inferred from table order. **Open each DOI button once and confirm it opens the right paper** before publishing.
- Google Scholar metrics were not available, so no citation numbers are shown.
