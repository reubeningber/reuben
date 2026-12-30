# reubeningber.com — AI Agent Guide

Personal blog and portfolio site for Reuben Ingber. Built with Astro 5, Tailwind CSS, and deployed to GitHub Pages via GitHub Actions (DNS hosted on Cloudflare). Pull requests get Netlify deploy previews (`netlify.toml`); Netlify never serves production.

## Tech Stack

- **Framework**: Astro 5 (static site generation, no SSR)
- **Styling**: Tailwind CSS v3
- **Content**: Astro Content Collections (Markdown files)
- **Images**: Cloudinary (cloud name stored in `PUBLIC_CLOUDINARY_CLOUD_NAME` env var)
- **Analytics**: Google Analytics (GA4 tag `G-8DBW26ND7K`, hardcoded in `BaseLayout.astro`) + Cloudflare Web Analytics (beacon token hardcoded in `CloudflareAnalytics.astro`)
- **Site URL**: `https://reubeningber.com`

## Key Commands

Node is pinned to 26 in `.nvmrc`. Every GitHub workflow reads it via `node-version-file: .nvmrc`, so bump the version there and nowhere else.

```bash
nvm use          # switch to the Node version in .nvmrc
npm run dev      # local dev server
npm run build    # production build to /dist
npm run preview  # preview the build
```

## Project Structure

```
src/
  content/
    config.ts           # Content collection schema
    posts/              # All blog posts as Markdown files
  layouts/
    BaseLayout.astro    # Root HTML shell — <head>, analytics, OG tags, structured data
    PostLayout.astro    # Wraps BaseLayout for article pages; handles image display, post nav
  components/
    Header.astro        # Site nav (START HERE, WORK, ARTICLES, FIELD NOTES, PHOTOS, CONTACT)
    OpenToWorkBanner.astro # Orange strip above the header on every page: OPEN TO WORK (expands to the same message as the /work/ box) | Resume | Email Me | LinkedIn, all from src/data/work.ts; remove from BaseLayout once Reuben takes a new role
    Footer.astro        # Footer
    PostList.astro      # Renders the newest posts as PostCard image cards, then the rest as PostRow items; used on /articles/
    PostCard.astro      # One post as a card: lead image, "date in Category", title, two-line summary
    PostRow.astro       # One post in a list: title, subtitle or excerpt, "date in Category", optional thumbnail
    SelectedWorkList.astro  # Selected work as a list (name, bold result line, paragraph); /work/ shows all, the homepage the top 3
    Breadcrumbs.astro   # Breadcrumb nav component
    ReadingCover.astro  # Book cover card for /reading — hover-reveals a genre badge (top-left) and a 5-star rating row (bottom); data-title/data-author/data-audio/data-rating/data-genre attrs drive client-side filtering
  pages/
    index.astro                         # Homepage — statement with portrait, top 3 selected work, 3 Building with AI posts as PostCard cards, a swipeable scroll-snap row on phones and three across from md up (homepageAiPosts in series.ts), a short bio with 3 of his photos (each linking to its photos.reubeningber.com page), recent field notes
    articles/index.astro                # All articles — full PostList
    articles/[...slug].astro            # Individual post pages
    articles/category/[category].astro  # Category archive pages
    contact.astro
    work.astro                          # Job-search page: pitch, roles wanted, selected work (#selected-work, via SelectedWorkList.astro), resume and contact links; share image is public/og/work.png
    resume.astro                        # HTML resume (no phone number); print-friendly, since header, footer and banner are print:hidden. The downloadable PDF, public/reuben-ingber-resume.pdf, is built from this page by scripts/make-resume-pdf.sh: rerun it and commit the PDF whenever work.ts or this page changes
    start-here.astro
    identity-statement.astro
    parenting.astro                     # Pillar page — see "Series (pillar pages)" below
    adhd-and-motivation.astro           # Pillar page
    reading.astro                       # Tabbed year-by-year book log (2026 down to 2020, plus a trailing "2019…" tab for older/undated reads) — covers link out to Amazon; search by title/author and a "Filters" popover (icon-only on mobile, audiobooks toggle + exact-star-rating picker + genre dropdown) all span every year, switching to a cross-year results grid; selecting a year tab clears all filters and returns to plain browsing
    rss.xml.js                          # RSS feed
    sitemap.xml.js                      # Sitemap — the only one; @astrojs/sitemap was removed because it listed draft posts
  data/
    work.ts              # Content for /work/, /resume/ and the homepage (pitch, selected work with a bold result line each, experience, skills); edit here, not in the pages
  utils/
    icons.ts             # Shared inline-SVG star path constants (STAR_FILLED/STAR_EMPTY), used by ReadingCover.astro and reading.astro
  styles/
    global.css
```

## Content Collections

### Posts (`src/content/posts/`)

Blog articles. Frontmatter fields (`src/content/config.ts`):

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | yes | |
| `subTitle` | string | no | Shown under the title and used as excerpt in listings |
| `pubDate` | date | yes | Controls publish ordering and scheduling |
| `updatedDate` | date | no | |
| `draft` | boolean | no | Defaults `false`; drafts hidden in production |
| `image` | string | no | See Image Paths section below |
| `imageCredit` | string | no | Shown on hover over post image |
| `imageCreditUrl` | string | no | Makes imageCredit a link |
| `category` | string | no | Drives category pages; use consistent casing (e.g. "Fatherhood") |
| `description` | string | no | Used for meta description and RSS; falls back to first paragraph |
| `tags` | string[] | no | Used for meta keywords and schema |

### Naming convention

Post files are named `YYYY-MM-DD-slug-title.md`. The `pubDate` in frontmatter is the source of truth for ordering; the filename date is just for organization.

### Scheduled posts

Posts with a `pubDate` in the future are hidden automatically — the build filters them out. Set a future date to schedule a post.

### Field Notes (`src/content/field-notes/`)

Short-form entries: links, images, slideshows, videos, or embeds with optional commentary. Lives at `/field-notes/`. Paginated at 10 per page. Frontmatter fields:

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | yes | For `link` type, renders as an external link (↗) to `url` |
| `pubDate` | date | yes | Controls ordering and scheduling |
| `type` | `link` \| `image` \| `slideshow` \| `video` \| `embed` | yes | Determines how the entry is rendered |
| `url` | string (URL) | for link | Target URL; title becomes a link opening in new tab |
| `image` | string | for image | Cloudinary path (e.g. `web_assets/photo.jpg`) or full URL |
| `images` | string[] | for slideshow | List of Cloudinary paths |
| `video` | string | for video | Cloudinary path (e.g. `web_assets/clip.mp4`, extension optional) or full URL. Cloudinary videos get `q_auto` delivery and a first-frame poster; upload with `resource_type: video` |
| `embed` | string | for embed | Raw HTML embed code (iframe, etc.) |
| `draft` | boolean | no | Defaults `false`; drafts hidden in production |

The Markdown body is rendered as commentary below the media. Files follow the same `YYYY-MM-DD-slug.md` naming convention.

**Same-day ordering:** Sorting (`field-notes/[...page].astro`, `field-notes/rss.xml.js`) compares `pubDate` with a stable sort. If two entries share the same calendar date and `pubDate` has no time component, they tie and fall back to filesystem/collection order — not necessarily posting order. When adding a field note on a day that already has one, include a time on `pubDate` (e.g. `2026-07-24T12:00:00`) that's later than the existing entry's, so newer posts sort above older ones.

**Creating a log entry:**
```markdown
---
title: Some Article Worth Reading
pubDate: 2026-07-01
type: link
url: https://example.com/article
---

A sentence or two about why this is worth your time.
```

## Image Paths

All images go through Cloudinary. The `getImageConfig()` logic in `PostLayout.astro` handles three formats for the `image` frontmatter field:

1. **Full Cloudinary URL** (`https://res.cloudinary.com/...`) — path is extracted and re-optimized
2. **`web_assets/` path** (e.g. `web_assets/my-photo.jpg`) — preferred new format; resolves to `https://res.cloudinary.com/{cloudName}/image/upload/.../v1761245976/{path}`
3. **`assets/images/` path** — legacy local path, served as-is from `/public`

All Cloudinary images use a blur-up loading pattern (tiny blurred placeholder behind the full image). Below-the-fold images fade in on load and use `loading="lazy"`; the LCP image (the homepage hero, an article's lead image) is visible immediately with `fetchpriority="high"` and no lazy loading, because an `opacity: 0` image doesn't count as painted and was pushing mobile LCP to ~5 s.

External Unsplash images (`images.unsplash.com`/`plus.unsplash.com`) get a width-based `srcset` through Unsplash's own `w=` query param (Cloudinary fetch isn't enabled on the account). Other external hosts are served as-is, so prefer uploading those to Cloudinary.

Performance notes: `astro.config.mjs` sets `build.inlineStylesheets: 'always'` so the Tailwind CSS doesn't block render, and the Rock Salt font is loaded non-blocking and subset to the glyphs in "Reuben Ingber" (`&text=`) in `BaseLayout.astro`. If you use Rock Salt for other text, update that subset.

The Cloudinary version token used throughout is `v1761245976`.

## Adding a New Post

1. Create `src/content/posts/YYYY-MM-DD-your-title.md`
2. Add frontmatter with at minimum `title` and `pubDate`
3. Write content in Markdown below the `---`

Example:
```markdown
---
title: My New Post
subTitle: An optional subtitle shown in listings
pubDate: 2026-06-16
category: Fatherhood
image: web_assets/my-photo.jpg
description: A short description for SEO.
tags: [parenting, kids]
---

Post content here.
```

## Layout & Styling Notes

- All pages inherit `BaseLayout.astro` — do not add analytics, OG tags, or structured data elsewhere
- Palette (tokens in `tailwind.config.cjs`, CSS variables in `global.css`): ink `primary` #1d2433 for text, headlines and links; graphite `secondary` #5b6472 for dates and captions; `rule` #e2e5ea for lines between list items; signal orange `accent` #c2410c for the Open to Work banner and the one main button on a page; light orange `highlight` #fdba74 for the marker under a hovered link (the text stays ink), text selection and marker highlights. Don't use orange for decoration.
- Type: Newsreader (`font-serif`) for headlines and article text, Hanken Grotesk (`font-sans`, the default) for the interface. Both load from Google Fonts in `BaseLayout.astro`. Article text is 19px with a 1.6 line height and about 70 characters per line (`.prose` in `global.css`).
- Headings are sentence case, written as-is (no `toUpperCase()`, no `uppercase`/`tracking-*` classes). The one exception is OPEN TO WORK in the banner. No arrows on link text, and no middle dots in meta lines.
- Inline links use the `link` class (ink, underlined). Lists of posts use `PostRow.astro` (title, subtitle or excerpt, "date in Category", optional thumbnail). The two newest posts and the topics on `/articles/` are cards (`PostCard.astro`), with a thin border and no shadow. Dates use `formatPostDate()` from `src/utils/content.ts`.
- Keyboard focus is a visible ink outline everywhere (`:focus-visible` in `global.css`); motion respects `prefers-reduced-motion`.
- The Rock Salt font (Google Fonts) is used only for the site logo/name in `Header.astro`
- Tailwind prose classes style Markdown body content in `PostLayout.astro`

## Analytics

Two analytics tools run in parallel via `BaseLayout.astro`:
- **Google Analytics (GA4)**: hardcoded tag `G-8DBW26ND7K`, always active in production
- **Cloudflare Web Analytics**: privacy-first, hardcoded beacon token in `CloudflareAnalytics.astro`, always active in production

Both are left out of Netlify deploy previews (`PUBLIC_DISABLE_ANALYTICS`).

## Environment Variables

| Variable | Purpose |
|---|---|
| `PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for image URLs |
| `SHOW_DRAFTS` | Set to `"true"` in dev to preview draft posts |
| `PUBLIC_DISABLE_ANALYTICS` | `"true"` leaves out GA4 and Cloudflare Web Analytics. Set in `netlify.toml` so deploy previews don't count as visits; unset in production |
| `PUBLIC_NOINDEX` | `"true"` adds `<meta name="robots" content="noindex, nofollow">`. Set in `netlify.toml` so deploy previews stay out of search results; never set it in production |
| `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Signed Cloudinary uploads (repo secrets); only used by `scripts/update-reading.mjs`, not the site build |
| `ANTHROPIC_API_KEY` | Optional. Used by `scripts/lib/genre.mjs` to classify new books' genre; falls back to a weaker Open Library keyword heuristic when unset. Not used by the site build |

## Navigation

Defined in `Header.astro`:
- START HERE → `/start-here/`
- WORK → `/work/`
- ARTICLES → `/articles/`
- FIELD NOTES → `/field-notes/`
- PHOTOS → `https://photos.reubeningber.com` (external)
- CONTACT → `/contact/`

## Automated Reading Sync

`.github/workflows/update-reading.yml` runs `scripts/update-reading.mjs` weekly (Mondays, plus manual `workflow_dispatch`). It diffs Reuben's public Goodreads "read" shelf (via its public embed widgets, not RSS, which Goodreads retired in October 2026) against `src/data/reading/{year}.json`, uploads new covers to Cloudinary under `reading_covers/{goodreads_book_id}`, looks up a genre for each new book (see below), and opens a PR (`peter-evans/create-pull-request`, branch `automated/update-reading`) when it finds anything new. The same run also mirrors Goodreads' "currently-reading" shelf to `src/data/reading/currently-reading.json`, which feeds the READING section on `/now` — so both `/reading` and `/now` stay in sync from one script/workflow. No-ops silently otherwise.

`scripts/lib/genre.mjs` classifies each book into one fixed genre (see `GENRES` in that file). Primary path: asks Claude (`claude-haiku-4-5` via the Messages API, `ANTHROPIC_API_KEY`) to pick a genre from the list, since it recognizes most books directly rather than relying on a subject tag. If the key is set but the request fails (e.g. an expired key), the sync fails and no PR is opened, so books never land without a genre because of a bad key; fix it and re-run the workflow. Fallback (no key configured): scores the book's Open Library subject tags against keyword rules — the most specific/longest keyword match per subject wins, so e.g. "science fiction" doesn't get misclassified as "Science", and word-boundary matching keeps "nonfiction" from false-positiving as "Fiction". Both paths are best-effort: the Open Library subject data is crowd-tagged/BISAC noise (a "BUSINESS & ECONOMICS" tag doesn't mean a book is about business — it tanked *Nomadland* and *Dopesick* to "Business" before this was caught), so the keyword heuristic is meaningfully weaker than asking Claude. Either way, a book with no confident match gets no `genre` field rather than a guessed one — same optional-field treatment as `rating`/`audio`. The initial ~567-book backlog (2026-08-18) wasn't run through the API at all — Claude classified it directly from its own knowledge of the books in-session, which is why it's noticeably more accurate than the Open Library heuristic; going forward, new books picked up by the weekly sync go through `lookupGenre`'s API path (or the heuristic fallback if `ANTHROPIC_API_KEY` isn't set as a repo secret).

`src/data/reading/2019-and-earlier.json` holds reads from before the automation's 2020 cutoff plus older reads Goodreads has no finish date for. It's mostly hand-maintained, and the sync only files a new book here when it can't find a rating date for it (the PR says so, so it can be moved by hand). It only includes books with a star rating, since undated entries have no other way to signal they're worth surfacing. It feeds the "2019…" tab on `/reading`.

## Series (pillar pages)

`/building-with-ai/`, `/parenting/` and `/adhd-and-motivation/` are hand-curated hub pages that group related posts into sections. The groupings, intro copy and section headings live in `src/data/series.ts`. Post titles and summaries come from each post's frontmatter (`subTitle`, then `description`, then an excerpt), and `SeriesLayout.astro` renders the page with `CollectionPage`/`ItemList` schema. Any post listed in a series gets a "This post is part of …" link at the end (`PostLayout.astro`), and every series gets a card in the "Start with a topic" grid on `/articles/`, between the two latest-post cards and the rest of the list (`src/pages/articles/index.astro`, passed into `PostList`'s `after-recent` slot and built from the `series` array, so new series appear there automatically). Series pages are added to `sitemap.xml` automatically.

- **Adding a post to a series:** add its filename (without `.md`) to the right section in `src/data/series.ts`.
- **Adding a new series:** add an entry to `series`, then create `src/pages/{slug}.astro` (copy `parenting.astro`).
- `tests/unit/series.test.ts` fails if a listed post is missing or is a draft, or if a series has no page route.

## Changelog

`/changelog` (`src/pages/changelog.astro`) is a hand-maintained, reverse-chronological log of *site* changes — new pages, features, redesigns, engineering — sourced from PR/commit history. It's not automated like the reading sync above; there's no script that regenerates it. When you merge a PR that changes the site itself (not routine content like an article, field note, or photo), add an entry to the `entries` array at the top of the file: `{ date, title, url }`, newest first, `url` pointing at that PR (or commit, for pre-PR-era entries) on GitHub. Skip entries for: individual articles/field notes/photos (those have their own archives, linked from the page's intro), and automated PRs like the weekly Goodreads reading sync.

**Add the entry in the same PR, not after merge.** Waiting until after the merge is how entries kept getting missed (two backfills so far: #59 and #83). The workflow for any PR you open:

1. Decide whether it's changelog-worthy (rules below).
2. If it is, open the PR, then push a follow-up commit to the same branch that adds the entry, with `url` pointing at the new PR number. You only learn the number once the PR exists.
3. End the PR description with a `Changelog:` line saying what you did: `Changelog: added` or `Changelog: skipped (routine content)`. A PR without that line isn't finished.

What counts:
- **Log:** new pages, page sections, features, layout or design changes, SEO/accessibility work, analytics, CI/deploy/tooling changes (e.g. Node version bumps), tests, and new developer docs (e.g. first publishing `AGENTS.md`, adding `docs/`). New sections on existing pages count too (e.g. TINKERING on /now, #82).
- **Skip:** articles, field notes, photos, Pages CMS edits, automated Goodreads-sync PRs, copy refreshes inside an existing section (e.g. a monthly /now text update, /friends links, colophon wording), README tidy-ups, edits to existing docs (including this one), and changelog backfills themselves.
- When unsure, log it. A slightly long changelog is better than another backfill.

**Before opening a PR, check for gaps:** compare `gh pr list --state merged --limit 20` against the top of `entries`, and add anything site-facing that's missing to your PR.

## SEO & Structured Data

- `BaseLayout.astro` includes a `Person` schema for Reuben site-wide
- `index.astro` adds `WebSite` and `WebPage` schemas
- `PostLayout.astro` adds a `BlogPosting` schema per article
- Canonical URLs are computed from `Astro.site` + `Astro.url.pathname`
- OG and Twitter card meta tags are set in `BaseLayout.astro` via props

## Keeping documentation in sync

This repo has a history of docs drifting from reality (README described a removed PhotoSwipe/photo-albums system for months; `colophon.astro` claimed "Cloudflare Pages" hosting and listed only one analytics tool after both had changed). When a change affects the stack, hosting, analytics, deployment, or site structure:
- Update `README.md` and this file (`AGENTS.md`) in the same PR
- Update `src/pages/colophon.astro` (the "Last updated" date too) if the change touches anything it describes — stack, hosting, or analytics
- Check `docs/` for a relevant deep-dive file and update or extend it
- Add an entry to `src/pages/changelog.astro` if the change is site-facing (see [Changelog](#changelog) above) — not for routine content
