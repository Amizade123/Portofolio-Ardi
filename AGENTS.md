<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# my-portfolio

Personal portfolio using Next.js 16.2.9 App Router, React 19.2, JavaScript/JSX, and Tailwind CSS v4. UI copy is Indonesian.

## Run

Requires Node >= 20.9 (Next 16).

```bash
npm install          # or npm ci; package-lock.json is the only lockfile
npm run dev          # http://localhost:3000
npm run build        # production build; all routes prerender static
npm start            # serve the production build (after npm run build)
npm run lint         # ESLint CLI; Next 16 removed `next lint`
```

- Use npm. `package.json` still has a stale `packageManager: yarn` field, but there is no `yarn.lock`.
- `next build` does not run ESLint in Next 16; run `npm run lint` separately.
- No test runner, test script, or CI is configured.
- Contact form needs `.env.local`:
  ```bash
  NEXT_PUBLIC_WEB3FORMS_KEY=...
  ```
  The build succeeds without it, but form submissions fail at runtime.

## Architecture

- Source is `.js`/`.jsx` only. `tsconfig.json` and `@types/*` are create-next-app leftovers; do not migrate to TypeScript.
- Routes: `/` (`app/page.js`), `/about`, `/contact`. Layout/theme provider: `app/layout.js`.
- Server Components by default. Add `'use client'` only for hooks, browser APIs, or Framer Motion. Current client components: `Navbar`, `ThemeToggle`, `ContactForm`, `ScrollReveal`, `ProjectCard`, `CertificateCard`, `CertificateCarousel`, `ImageGallery`, `TechMarquee`, `ProfilePhoto`.
- Components are flat in `components/`; import via `@/components/...`. The `@/*` alias maps to the repo root, not `src/`.
- Content lives in `data/cv.js` (single source for Hero, About, Projects, Certificates, Contact, Footer, and metadata). Edit that file instead of hardcoding copy in components. `data/projects.json` and `data/certificates.json` are legacy and no longer imported.
- `lib/certificates.js` provides shared certificate image discovery and `getCertificateCount()`; Hero and About use it so the "Sertifikasi" statistic follows the actual uploaded images.
- Pages are statically generated: `data/cv.js` is read at build time, so rebuild after editing content for production.
- Images use `next/image` with `fill` + `unoptimized`; the parent needs dimensions. Project photos live in `public/images/projects/<project-id>/` (one folder per project); `ProjectsSection` auto-reads image files when `gambar` is empty, using the first sorted file as the cover. Certificate photos live in `public/images/certificates/<id>/` for main certs (`bnsp`, `toefl`) and `public/images/certificates/pendukung/` for supporting certs. Profile photo: `public/images/profile/profile.png`.
- Tailwind v4 is CSS-first: tokens and the `dark` variant live in `app/globals.css`; there is no `tailwind.config.*`.
- Dark mode is `next-themes` class mode: default dark, system disabled, `.dark` on `<html>`.
- Contact form posts directly to Web3Forms from the client.
- Match existing style: single quotes, no semicolons, 2-space indent, default-exported function components.

## Specs and gotchas

- `PRD.MD` and `AGENDS.MD` (sic) are product specs, not runtime instructions. They target Next 14+ and "Full Static Export", but the repo runs Next 16.2.9 and `next.config.ts` does not set `output: 'export'`. `npm run build` emits `.next/`, not `out/`.
- Project image folders exist at `public/images/projects/<id>/` for all 7 projects. Photos are named `01-cover.jpg`, `02-...`, `03-...`; the first file alphabetically becomes the card cover. Add JPG/PNG/WebP files there. Source PDFs and original screenshots are kept in `design-source/projects/<id>/` (not served). Certificate image folders are `public/images/certificates/bnsp/`, `toefl/`, and `pendukung/`; the first are the two main certificate cards and `pendukung/` feeds the supporting-certificate slider. Certificate images are not present yet. The CV is at `public/Cv/Ardi_Pratama_CV.pdf` (note the capital `C` in the URL).
- `ProjectCard` supports `judul`, `peran`, `periode`, `jenis`, `konteks`, `tag`, `poin`, `demo`, `kode`, and `gambar`. It renders `gambar[0]` as the card cover and opens a modal gallery with thumbnails, arrow keys, and Escape; projects without images use a category gradient placeholder.
- `CertificateCard` renders each main certificate (BNSP, TOEFL) with a `4:3` `object-contain` cover and a `Utama` badge; `CertificateCarousel` is a scroll-snap slider for `pendukung/` images with desktop arrows. Both open the shared `ImageGallery` modal, which handles keyboard navigation, thumbnails, and body scroll lock.
- `README.md` is the default create-next-app text. `CLAUDE.md` only contains `@AGENTS.md`; keep this file as the source of truth.
- Baseline: `npm run build` and `npm run lint` both pass.
