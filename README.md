# Xiaoyun Yuan · Personal Homepage

Source for **https://pi.xiaoyunyuan.net** (and https://yuanxy92.github.io).

Rebuilt with [Astro](https://astro.build) in the "Academic Editorial" design: static HTML output,
no client-side framework, self-hosted fonts.

## Structure

```
public/            static assets served at the site root (images, CV, mypaper, resources, videos)
src/
  data/            structured content: news.ts, publications.ts
  layouts/         Base.astro (head, masthead nav, footer)
  components/      PublicationItem.astro, NewsList.astro
  pages/           one file per route (/ = index, /publications/, /interns/, /teaching/,
                   /hobbies/, /team/, /research/, legacy research detail pages, 404)
  styles/          global.css (design tokens + all components)
astro.config.mjs   site URL + redirects (/lab → https://xiaoyunyuan.net/)
```

## Commands

```bash
npm install        # Node 22+
npm run dev        # local preview at http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
```

## Editing content

- **News**: append an item to `recentNews` (or `archivedNews`) in `src/data/news.ts`.
- **Publications**: add an entry to `recentPubs` / `journalPubs` / `conferencePubs` in `src/data/publications.ts`.
- **Thumbnails**: put images in `public/mypaper/paper_icon/`.
- **Images / PDFs / videos**: put files in `public/...` and reference them as `/...`.

## Old URLs

Old Jekyll permalinks (`/publications/`, `/interns/`, `/teaching/`, `/hobbies/`, `/team/`, `/research/`,
`/research/PACT/`, `/research/gigapixel/`, `/research/optical_computing/`, `/lab/`, `/404.html`) are
kept. `/lab/` and `/about/` redirect.

## Deployment

GitHub Pages: build with `npm run build` and publish `dist/` (GitHub Actions, Pages source = GitHub Actions,
with `CNAME` = `pi.xiaoyunyuan.net` copied by Astro from `public/CNAME`).
