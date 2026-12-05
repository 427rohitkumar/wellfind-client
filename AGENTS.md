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

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
