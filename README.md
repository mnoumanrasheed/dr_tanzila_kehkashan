# Dr. Tanzila Kehkashan | Portfolio

Editorial portfolio site built with **Next.js (App Router) + TypeScript**. Pages: Home, About (with academic service), Research (with the lab), Publications, Teaching (with GitHub material), Contact. Light and dark themes.

Hero photos are in `public/images/photos/` (from Unsplash). They are illustrative, including the About and lab images; neither identifies Dr. Kehkashan or VLCMatrix Lab.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

Deploy on Vercel after setting `NEXT_PUBLIC_SITE_URL` to the verified public origin (for example, the actual assigned domain, with no trailing slash). Without a configured origin, indexing is disabled and the sitemap is empty. Verify the deployed `/robots.txt`, `/sitemap.xml`, canonical metadata, OpenGraph metadata and JSON-LD after deployment.

## Edit content

Everything lives in **`data/profile.ts`**. No component changes are needed for text, links, publications or courses.

Before going live, change:

| Setting (`site` in `data/profile.ts`) | Why |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The verified deployed origin, used for SEO and social cards. Do not use a placeholder domain. |
| `designation` | The UOL page says *Assistant Professor* in one place and *Associate Professor* in another. Left empty until confirmed. |
| `photo` | Put an image in `public/images/` and set `"/images/name.jpg"` once she has agreed. Until then a site shows no portrait. |
| `showEmail` | Her Gmail address came from a public GitHub README. Set to `true` only after approval. |

## Folder structure

```
app/                 pages (App Router), icons, social card
components/
  layout/            Navbar, Footer, Logo
  home/              one file per home page section
  ui/                PageHero, Split, TextLink, Icons
  motion/            Reveal, ScrollText, Parallax
  timeline/          Journey
  publications/      list and filter
  teaching/          course tabs
  contact/           contact section and form
data/profile.ts      all content
styles/              CSS, one file per area (loaded by app/globals.css)
public/brand/        logo colourways
public/images/       photos/ and research/
assets/logo.png      original logo artwork
```

## Brand assets

- Favicon: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`
- Social share image: `app/opengraph-image.png`
- Colours and fonts: top of `styles/base.css`

## Content notes (from the source dossier)

- - Service roles are shown **without dates**, because several university dates are reversed or same-day.
- UTM certificates are shown as **training**, not awards.
- No experience total ("13 years" vs "nearly two decades") is claimed.
- Publications without a confirmed DOI show "Faculty list" instead of a link. CADSNet's complete DOI is corroborated by CroRIS; SA-NET's DOI is on its UOL output record.
- The dossier text was flattened from a PDF; the paper-to-venue/DOI pairing for conference papers (and a few article rows) was inferred from table order. **Open each DOI button once and confirm it opens the right paper** before publishing.
- Google Scholar metrics were not available, so no citation numbers are shown.
