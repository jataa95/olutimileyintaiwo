# Olutimileyin Taiwo

Website for the painter Olutimileyin Taiwo, Lagos. Built with Next.js; every page is static.

```bash
npm install
npm run dev
```

## Editing

- **Paintings**: `src/content/paintings.ts`. One entry each: title, year, size, wall colours, the artist's words. Set `sold: true` for a red dot. Order in the file is the order on the site.
- **Images**: `public/paintings/<slug>.webp` (full) and `<slug>-400.webp` (400px wide). Compress to WebP before adding. Update `px` in the entry when an image changes.
- **Contact and links**: `src/content/site.ts`. Fill in `email` and the enquiry page offers it too.
- **Address**: set `NEXT_PUBLIC_SITE_URL` once there is a custom domain. On Vercel it falls back to the project's production URL.

## Image sources

The current images are cropped from Instagram screenshots, about 720px wide, with app buttons retouched out. In places (the lower corners, some signatures) that means small areas are reconstructed. Replace them with the artist's original photographs when available.
