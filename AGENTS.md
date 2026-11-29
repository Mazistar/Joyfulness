# AGENTS.md — Joyfulness site

Working rules for every AI agent (Claude, ChatGPT/Codex, others) and for people working on this project.

## One working copy

- **Working folder:** `~/Projects/joyfulness-site` (`/Users/mazisolomon/Projects/joyfulness-site`). Work only here.
- Do not edit `~/Desktop/joyfulness-site` or `~/Documents/Codex/.../joyfulness-remote/.sites-checkout`. They are archives from before the November 2026 merge.
- Do not move this folder into iCloud (Desktop/Documents with iCloud sync). iCloud removes local copies of files and breaks Git.
- Before starting work: `git status`. Before finishing: commit, so the next agent starts from the same version.

## Running locally

```bash
cd ~/Projects/joyfulness-site && { [ -d node_modules ] || npm ci; } && npm run dev
```

The site runs at http://localhost:5173. Details, the D1 database and troubleshooting: `setup.md`.

## Checks before every commit

```bash
npm run lint     # must have 0 errors (warnings are allowed)
npx tsc --noEmit -p .
npm run build
```

## Project structure

- Next.js App Router running on vinext + Vite + Cloudflare Workers (`vite.config.ts`, `worker/`).
- Public pages: `app/page.tsx` (home + questionnaire), `app/about/`, `app/book/`, `app/articles/` (static articles, one folder each).
- Report: `app/journey-experience.tsx`, `app/questionnaire-content.ts`, `app/api/report/route.ts`.
- Article management: `app/admin/`, `app/api/admin/articles/`, `app/articles/[slug]/`, `lib/article-admin.ts`, `lib/article-content.tsx`.
- Database: Cloudflare D1, binding `DB` (`.openai/hosting.json`), schema `db/schema.ts`, migrations `drizzle/`.
- Site project ID: `appgprj_6ae85fcb7d608191b8243cc7dc0cbc44` — do not change.

## Rules

- Do not change the site's texts or design without explicit approval from Mazi.
- No deployment and no change to the production database without explicit approval.
- After a schema change: `npm run db:generate`, and commit the schema together with the new migration.
- The `/articles` page must keep working without the database (it shows the static articles); do not remove that protection.
- Internal links use `<Link>` from `next/link`; quotation marks in JSX text are written as `&quot;` (the lint rules require this).
- Never commit secrets: they go only in `.env.local` (ignored by Git).

## Current status (November 29, 2026)

- The Desktop version (article management) and the `.sites-checkout` version (new design, book, about, articles, questionnaire, images) are merged into this folder.
- lint: 0 errors. TypeScript: passes. Production build: passes.
- Local D1: the `articles` table exists in `.wrangler/state` only after initialization (see `setup.md`).
- Not done yet: deployment, production database initialization, and final privacy and contact copy (see `ARCHITECTURE.md`).
