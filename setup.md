# Joyfulness website: local setup

This guide explains how to install and run the Joyfulness website on a local computer.

## 1. Prerequisites

Install the following before continuing:

- **Node.js 22.13.0 or newer**
- **npm** (included with Node.js)
- A terminal application, such as Terminal on macOS

Check the installed versions:

```bash
node --version
npm --version
```

The Node.js version must be `v22.13.0` or newer. If Node.js is not installed, download the current LTS release from [nodejs.org](https://nodejs.org/).

## 2. Open the project folder

Open Terminal and move into the project:

```bash
cd ~/Projects/joyfulness-site
```

All commands in the rest of this guide should be run from this directory.

`~/Projects/joyfulness-site` is the only working copy of the site. It is deliberately outside iCloud: iCloud's "Optimize Mac Storage" removes local copies of files, which breaks Git and `node_modules`. Older copies (`~/Desktop/joyfulness-site` and the Codex `.sites-checkout` folder) are kept only as archives until this copy has been verified, and should not be edited.

## 3. Install dependencies

For a clean, reproducible installation based on `package-lock.json`, run:

```bash
npm ci
```

This creates the local `node_modules` directory. It may take a few minutes the first time and requires an internet connection.

If dependencies are intentionally changed later, use `npm install` instead. Commit both `package.json` and `package-lock.json` when adding or updating packages.

## 4. Start the development server

Run:

```bash
npm run dev
```

When startup completes, open:

[http://localhost:5173](http://localhost:5173)

The development server watches the source files and refreshes the site as changes are made. Keep the terminal window open while working. Press `Control+C` in that terminal to stop the server.

If port 5173 is already in use, choose another port:

```bash
npm run dev -- --port 5174
```

Then open `http://localhost:5174`.

## 5. Create a production build

To confirm that the project can be built for deployment, run:

```bash
npm run build
```

The generated output is written to `dist/`. This directory is intentionally excluded from Git because it can always be regenerated.

To run the production build locally after a successful build:

```bash
npm run start
```

Wrangler will print the local address in the terminal. Open that address in a browser. Press `Control+C` to stop the server.

## 6. Optional checks

Run the code-quality check:

```bash
npm run lint
```

For a fresh dependency installation in automated or managed environments, the project also provides:

```bash
npm run install:ci
```

For ordinary local development, `npm ci` is sufficient.

## Environment variables and services

The public website and questionnaire do not require API keys or a third-party service. Questionnaire answers are processed in memory, and the report is generated locally by the server route.

## Article database (Cloudflare D1)

The article management system requires a Cloudflare D1 database:

- `/admin` (the article editor) and `/api/admin/articles` read and write articles.
- `/articles/[slug]` serves articles stored in the database.
- `/articles` (the blog index) lists the static articles **and** published articles from the database, so it also needs the table. On a fresh database without the table, `/articles` returns a 500 error.

The binding is named `DB` and is declared in `.openai/hosting.json`:

```json
{
  "project_id": "appgprj_6ae85fcb7d608191b8243cc7dc0cbc44",
  "d1": "DB",
  "r2": null
}
```

The schema lives in `db/schema.ts` (table `articles`). Migrations live in `drizzle/`. The first migration is `drizzle/0000_right_speed_demon.sql`, which creates the `articles` table, the unique index on `slug`, and the `(status, published_at)` index.

### Initializing the database in a fresh installation (local)

Run once, after installing dependencies:

```bash
npm ci
npm run build
npx wrangler d1 execute site-creator-d1 --local --persist-to .wrangler/state \
  --config dist/server/wrangler.json --file drizzle/0000_right_speed_demon.sql
```

`npm run dev` and `npm start` both use the local database under `.wrangler/state`. Run the command only on a new database. On a database that already has the table, it fails with `table articles already exists` and changes nothing.

To check that the table exists:

```bash
npx wrangler d1 execute site-creator-d1 --local --persist-to .wrangler/state \
  --config dist/server/wrangler.json --command "SELECT name FROM sqlite_master WHERE type='table'"
```

### Schema changes

After an intentional change to `db/schema.ts`, generate a new migration and apply only the new file, in the same way:

```bash
npm run db:generate
```

Commit the schema change and the new file under `drizzle/` together, so the migrations always match the schema.

### Production

In production, the hosting platform supplies the real D1 binding for `DB`. Apply the same migration files in order to the remote database (for example, `wrangler d1 execute <database> --remote --file drizzle/0000_right_speed_demon.sql`), once, before using `/admin`. Do not run a remote migration until the target database and the deployment have been confirmed.

The main page, the static article pages, the book, the about page, the questionnaire and the report route work without the database. R2 storage is not configured.

If external services or model-backed report generation are added later, put secrets in `.env.local` and access them only from server-side code. Files matching `.env*` are ignored by Git. Never place API keys in client-side code or commit them to the repository.

## Main project locations

- `app/page.tsx` — main page entry point
- `app/journey-experience.tsx`, `app/questionnaire-content.ts` — questionnaire and report experience
- `app/api/report/route.ts` — local report-generation endpoint
- `app/about/` — about page
- `app/book/` — the book "משוגעת" and its chapters (`haetz`, `yom-echad-ani-aof`)
- `app/articles/` — blog index and the static articles (one folder per article)
- `app/articles/[slug]/` — articles stored in the D1 database
- `app/admin/`, `app/api/admin/articles/` — private article editor and its API
- `lib/article-admin.ts`, `lib/article-content.tsx` — editor access rules and article rendering
- `db/schema.ts`, `drizzle/` — database schema and migrations
- `app/globals.css` — global styling
- `public/` — images and public assets
- `components/` — shared interface components
- `ARCHITECTURE.md` — product behavior and architecture notes
- `AGENTS.md` — working rules for Claude, ChatGPT/Codex and other AI agents

## Troubleshooting

### `node` or `npm` is not found

Install Node.js 22.13.0 or newer, close and reopen Terminal, and check the versions again:

```bash
node --version
npm --version
```

### The installed Node.js version is too old

Upgrade Node.js to version 22.13.0 or newer, then reinstall the project dependencies:

```bash
npm ci
```

### Dependency installation fails

Confirm that the internet connection is working and that the terminal is inside the project directory. Then retry:

```bash
cd ~/Projects/joyfulness-site
npm ci
```

### The development port is already in use

Stop the other process using port 5173, or start this site on a different port:

```bash
npm run dev -- --port 5174
```

### Changes do not appear in the browser

Save the edited file and refresh the browser. If necessary, stop the server with `Control+C` and run `npm run dev` again.

### Start command fails after a clean checkout

The production server requires generated build files. Run the build first:

```bash
npm run build
npm run start
```

## Quick start

After Node.js is installed, these are the only commands needed for normal local development:

```bash
cd ~/Projects/joyfulness-site
npm ci
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

Single command (installs dependencies only if they are missing, then starts the site on port 5173):

```bash
cd ~/Projects/joyfulness-site && { [ -d node_modules ] || npm ci; } && npm run dev
```
