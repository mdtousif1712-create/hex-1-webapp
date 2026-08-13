# HEXING Luxury Homepage

Production-oriented luxury fashion ecommerce homepage inspired by premium editorial retail experiences. The project uses original branding, original copy, dummy product data, and placeholder media only. It does not copy Louis Vuitton code, logos, fonts, product photography, trademarks, or proprietary assets.

## Stack

- Next.js 15 App Router
- React 19 + TypeScript
- TailwindCSS
- Framer Motion
- GSAP ScrollTrigger
- Lenis smooth scrolling
- Embla Carousel
- Lucide Icons + React Icons
- Next metadata, Open Graph image route, and JSON-LD

## Structure

- `app/` routes, metadata, layout, Open Graph image
- `components/` header, footer, cursor, providers, reusable UI
- `sections/` homepage editorial sections
- `animations/` shared Framer Motion variants
- `hooks/` Lenis/scroll/motion utilities
- `constants/` navigation, products, images, timeline
- `lib/` SEO and general utilities
- `styles/` global Tailwind and editorial styling
- `public/` placeholder font/media folders

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment

The included `vercel.json` is configured for Vercel. Set `NEXT_PUBLIC_SITE_URL` to the deployed domain so metadata and structured data resolve to production URLs.

## Notes

Remote image and video sources are used as replaceable placeholders. For a real brand launch, swap them for licensed campaign assets in `constants/images.ts` and `constants/products.ts`, then update the image domains in `next.config.mjs` if needed.
