# Gayatri Agro Seeds

A responsive, multi-page static corporate website for Gayatri Agro Seeds, built with React, TypeScript, Vite, React Router, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

The Vite development server will print a local URL to open in the browser.

## Production build

```bash
npm run build
npm run preview
```

The deployable static files are created in `dist/`. Upload that directory to a static host that supports SPA fallback routing, or configure the host to return `index.html` for unknown site routes.

## Before publication

- Replace the editable contact placeholders with verified business information.
- Connect the inquiry form to a secure form-handling service or backend. It intentionally does not claim to deliver messages until configured.
- Verify every product, product specification, certification, registration, destination, and service claim.
- Replace the `example.com` sitemap and robots URLs with the production domain.
- Review licensing and approvals for any selected external photography before publishing.

## Project structure

- `src/data/products.ts` — configurable categories and product cards
- `src/components/` — reusable layout and inquiry form
- `src/pages/Pages.tsx` — routed page content
- `src/styles.css` — responsive design system and layouts
