# wellfind-client: agent guide

Public website: marketing, local SEO, student enquiry and teacher application forms, account deletion page. Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript, Tailwind 4, npm. No login.

Workspace map: `../AGENTS.md`. Find pages and files: Grep `../docs/index/website.md`.

Before any feature, fix or issue: check saved audits in `../docs/audits/` (steps: "Audits" in `../AGENTS.md`).

## Layout

```
app/          pages; seo/[slug] serves keyword URLs rewritten in next.config.ts
components/   by section: home, classes, locality, inquiry, teacher, seo, navigation, ui
content/      class, location and FAQ copy        data/    locality and SEO page data
config/site.ts  business details                  lib/api.ts  all API calls
proxy.ts      trailing-slash redirects
```

## Rules

- API calls only through `lib/api.ts`; base URL is `NEXT_PUBLIC_API_URL` (baked in at build time).
- SEO is a core requirement: keep metadata, canonical URLs, `components/JsonLd.tsx`, `app/sitemap.ts` correct. Removing or renaming a URL needs a redirect in `next.config.ts`.
- No invented reviews, testimonials, statistics or guaranteed results.
- Some files are large (copy-heavy): Grep first.

## Commands

```bash
npm run dev                     # port 3000
npx tsc --noEmit
npm run lint
npm run build
```

## Working rules

Smallest complete change; no unrelated refactors or new dependencies; run the smallest relevant check and report honestly. Then follow "definition of done" in `../AGENTS.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
