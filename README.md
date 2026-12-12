# Restaurant POS & Management System — Product Website

Official promotional and documentation landing page for the offline-first Windows desktop application **Restaurant POS & Management System** (`sulav789/Restaurant-POS-and-Management-System`).

## Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **Framer Motion** + **GSAP (ScrollTrigger)** + **Lenis**
- **Lucide React**
- Live public **GitHub REST API** integration with `localStorage` caching (`src/lib/github.ts`)

## Local Development

```powershell
npm install
npm run dev
```

## Typecheck & Production Build

```powershell
npm run typecheck
npm run build
npm run preview
```

## Adding Real Application Screenshots

All 10 desktop interface screenshots are configured in `src/config/site.ts` and `src/data/productData.ts` and load from `public/images/screenshots/`.
Drop `.png` captures with the filenames below and the placeholders automatically switch to your real screenshots:

1. `public/images/screenshots/dashboard.png`
2. `public/images/screenshots/pos-interface.png`
3. `public/images/screenshots/table-management.png`
4. `public/images/screenshots/menu-management.png`
5. `public/images/screenshots/order-management.png`
6. `public/images/screenshots/billing-payments.png`
7. `public/images/screenshots/sales-reports.png`
8. `public/images/screenshots/user-management.png`
9. `public/images/screenshots/backup-restore.png`
10. `public/images/screenshots/application-settings.png`

## Deploying to Vercel

1. Push this website repository to GitHub/GitLab/Bitbucket.
2. Import the repository in the Vercel dashboard (Framework Preset: **Vite**).
3. `vercel.json` is pre-configured with `buildCommand: "npm run build"`, `outputDirectory: "dist"`, SPA rewrites, and cache headers.
4. Click **Deploy** (no environment variables or private tokens are required).
