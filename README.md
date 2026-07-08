# BookVerse

A static, production-ready online library for reading public-domain books, built with React 19, Vite, TypeScript, and Tailwind CSS. No backend, no database, no server — deploys directly to Cloudflare Pages.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build to /dist
npm run preview    # preview the production build locally
```

## Deploying to Cloudflare Pages

1. Push this repo to GitHub/GitLab.
2. In Cloudflare Pages, create a project from the repo.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. No environment variables are required.

The `public/_redirects` file (`/* /index.html 200`) is required so deep links like `/books/dracula` don't 404 on a static host — it's already included.

## Project structure

```
src/
  components/       shared UI (BookCard, BookSpine/Shelf, Navbar, Footer, SEO, Breadcrumbs)
  data/              sample catalog: books.ts, authors.ts, categories.ts, blog.ts, legal.ts
  hooks/             localStorage-backed hooks (favorites, bookmarks, progress, reader settings)
  pages/             one file per route
  types/             shared TypeScript interfaces
public/
  robots.txt, sitemap.xml, _redirects, favicon.svg
```

## Design

A "reading room" identity distinct from generic templates: deep ink-green background, brass/gold accents (foil-stamped book covers), Fraunces for display type, Source Serif 4 for the reader's body text. The signature interaction is the **Shelf** — books render as spines you pull forward on hover, echoing a physical library rather than a generic card grid.

## Scaling the catalog past the 17 sample books

Everything is built around the `Book` type in `src/types/index.ts` and the helper functions in `src/data/books.ts` (`booksByCategory`, `booksByAuthor`, `trendingBooks`, etc.) — swap the in-memory `books` array for a generated JSON file (or paginated fetch) and the rest of the app, including routing, SEO, and the reader, keeps working unchanged. At 100,000+ books you'll want to:

- Split `books.ts` into chunked JSON files fetched on demand (by category/letter) instead of one array.
- Add pagination to `Books.tsx`, `CategoryDetail.tsx`, and `AuthorDetail.tsx`.
- Generate `sitemap.xml` as a build step (a script, not by hand) once the catalog is dynamic — see `scripts/` note below.

## Wiring in real book text

Chapter content in `src/data/books.ts` is placeholder prose so the reader (table of contents, themes, font controls, progress) can be fully exercised without a network call. To go live:

1. Add a `src/utils/textSource.ts` with a function that fetches real text keyed by `book.sourceUrl` — e.g. Project Gutenberg's plain-text mirrors, Standard Ebooks' HTML/EPUB, or Wikisource's REST API.
2. Split the fetched text into chapters (Gutenberg texts are usually plain `.txt` with chapter markers you can split on).
3. Cache fetched text in `localStorage` or `IndexedDB` so repeat visits don't re-fetch.

## SEO notes

This is a client-rendered SPA — `SEO.tsx` sets title, meta description, canonical URL, Open Graph/Twitter tags, and JSON-LD per route on mount. That's enough for social sharing and works for most modern crawlers, but for guaranteed indexing of every book/author/category page, consider adding a prerendering step at build time (e.g. a Puppeteer script that visits each route and saves static HTML) before deploying to Cloudflare Pages.

## What's included vs. what's a next step

**Included:** Home, Books, Categories (+ detail), Authors (+ detail), Book Details, Reader, Search, Trending, Popular, New, Classics, About, Contact, Privacy, Terms, DMCA, Disclaimer, Cookies, FAQ, Blog (+ post), 404 — all wired, styled, and using the sample catalog.

**Good next steps:** real book text integration, pagination for a larger catalog, a build-time sitemap generator script, and prerendering for SEO.
