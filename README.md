# Willow & Ember Restaurant

A static-export Next.js + Tailwind CSS website for a fictional high-end Modern American restaurant.

## Stack

- Next.js App Router
- React
- Tailwind CSS v4
- TypeScript
- Static export for Cloudflare Pages
- CSS-based ambient effects, no WebGL runtime

## Pages

- `/` - Homepage
- `/menu` - Full menu
- `/menu/category/starters` - Starters detail page
- `/menu/category/mains` - Mains detail page
- `/menu/category/desserts` - Desserts detail page
- `/menu/category/cocktails` - Cocktails detail page
- `/about` - Restaurant story, chef, ingredients, and space
- `/gallery` - Restaurant, food, bar, and private dining gallery
- `/reservations` - Static reservation form with client-side success state
- `/events` - Private events and package cards
- `/contact` - Address, hours, map placeholder, parking, and contact form

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static Production Build

```bash
npm install
npm run build
```

The static site is exported to:

```text
out
```

This project does not use API routes, server actions, SSR-only data fetching, cookies, headers, or server runtime features.

## Cloudflare Pages Settings

Use these settings in Cloudflare Pages:

```text
Build command: npm run build
Build output directory: out
Root directory: outputs/willow-ember-restaurant
Node version: 22
```

If the repository root is already `willow-ember-restaurant`, leave Root directory empty or set it to `/`.

You can also set an environment variable:

```text
NODE_VERSION=22
```

Node.js `20.9.0` or newer is required by the project dependencies.

## Static Export Configuration

`next.config.mjs` uses:

```js
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true
  }
};
```

`images.unoptimized` is required because static export cannot use the Next.js image optimization server.

## Performance Notes

- Large PNG photos were converted to compressed JPG files.
- The unused menu background video was removed from page usage and deleted from `public`.
- The previous hero video was replaced with a compressed JPG background to reduce first-screen bandwidth.
- The previous WebGL/Three.js liquid background was replaced with a pure CSS ambient background.
- No GSAP is used.
- Scroll listeners are limited to the sticky header and use passive listeners.
- The homepage 3D dish cylinder uses CSS transforms and small compressed JPG images.

Current largest public assets are compressed JPG photos:

```text
public/images/menu/smoked-oysters.jpg
```

## Project Structure

```text
willow-ember-restaurant/
  app/
    about/page.tsx
    components/
      BorderGlow.tsx
      EtherBackground.tsx
      HeroShowcase.tsx
      MenuCategoryDialogGrid.tsx
      PageHero.tsx
      SectionLabel.tsx
      SiteFooter.tsx
    contact/page.tsx
    events/page.tsx
    gallery/page.tsx
    menu/
      category/[id]/page.tsx
      page.tsx
    reservations/
      page.tsx
      ReservationForm.tsx
    data.ts
    globals.css
    layout.tsx
    page.tsx
    SiteHeader.tsx
  public/
    images/
      menu/
      story/
      restaurant-hero.jpg
  next.config.mjs
  package.json
  postcss.config.mjs
  README.md
  tsconfig.json
```

## Deploy Checklist

```bash
npm install
npm run build
```

Upload or deploy the generated `out` directory through Cloudflare Pages.
