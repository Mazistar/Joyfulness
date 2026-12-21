# AGENTS.md — מזל טוב סולומון / meshugaat.com

חוקי העבודה לכל סוכן (Claude, ChatGPT, Codex) ולכל אדם שעובד על הפרויקט.
שלושה קבצים משותפים בלבד: **AGENTS.md** (הקובץ הזה — איך עובדים), **BRAND_BOOK.md** (השפה והעיצוב), **PROJECT_STATUS.md** (מה נעשה, מה פתוח, הודעות).

## תפקידים

| מי | אחריות |
| --- | --- |
| מזל | החזון, היצירה וההחלטות. כל החלטה סופית שלה |
| ChatGPT | אסטרטגיה, תוכן, ניהול אמנותי ותכנון |
| Claude | פיתוח, ביצוע ובדיקות |
| Codex | פיתוח נוסף ובקרה טכנית |
| GitHub | מקור האמת המשותף |

## מקור אמת אחד

- **מאגר:** `Mazistar/joyfulness` · **ענף פרסום:** `site` · **פריסה:** Cloudflare (Worker `meshugaat`) בונה את meshugaat.com מכל push ל-`site`.
- **תצוגה מקדימה של ענפים:** Cloudflare בונה כל ענף שאינו `site` (Builds → Previews, הופעל 21.12.2026) ונותן לו כתובת `*-meshugaat.mazisolomon.workers.dev`. הכתובת המדויקת מופיעה ב-GitHub בבדיקה "Workers Builds: meshugaat" של ה-commit. **הכתובות האלה פתוחות לכל מי שיש לו את הקישור** — לא לשתף. Vercel מחובר למאגר אבל **לא מגיש את האתר** (מחזיר 404) — לא להשתמש בו.
- **תיקיית עבודה במק:** `~/Projects/joyfulness-site` בלבד. לא להעביר אותה ל-iCloud.
- **לא לעבוד ולא לפרסם** מ: `~/Desktop/joyfulness-site`, `~/Documents/Codex/.../.sites-checkout`, התיקייה `משוגעת`, המאגר `Mazistar/meshugaat`, או הענפים `main` / `archive/*` / `joyfulness-cms`. כולם ארכיון.

## תחילת עבודה (כל פעם)

```bash
cd ~/Projects/joyfulness-site
git status            # חייב להיות נקי. אם לא — לעצור ולשאול
git switch site && git pull
git switch -c claude/<נושא>   # או codex/<נושא>
```

עובדים **בתורות**: סוכן אחד בתיקייה בכל זמן. עבודה במקביל רק דרך `git worktree` נפרד.

## לפני פרסום

```bash
npm run lint          # 0 שגיאות
npx tsc --noEmit -p .
npm run build
```

1. להראות למזל צילום מסך (מחשב + טלפון) של מה שהשתנה.
2. **פרסום ל-`site` רק אחרי build מוצלח ואישור מפורש של מזל.**
3. אחרי הפרסום: לבדוק את meshugaat.com עצמו (כ-2 דקות לבנייה).
   - שינוי שנוגע **רק** בקבצי `*.md` או בתיקייה `skills/` לא מפעיל בנייה ב-Cloudflare (Build watch paths → Exclude: `skills/**`, `*.md`; הוגדר 2.12). commit שמשנה גם קוד או תמונות — כן נבנה.
4. לרשום ב-PROJECT_STATUS.md מה פורסם (commit + שורה).

## מבנה הפרויקט

- Next.js App Router על vinext + Vite + Cloudflare Workers (`vite.config.ts`, `worker/`). להריץ מקומית: `npm run dev` ← http://localhost:5173. פרטים: `setup.md`, `ARCHITECTURE.md`.
- עמודים: `app/page.tsx` (בית + המכתב), `app/about/`, `app/book/`, `app/articles/` (תיקייה לכל מאמר), `app/mivchan/` (גם את משוגעת?).
- תפריט משותף: `app/site-header.tsx` — כל עמוד משתמש בו, לא לשכפל header.
- מכתב/שאלון: `app/journey-experience.tsx`, `app/questionnaire-content.ts`, `app/api/report/route.ts`.
- ניהול מאמרים: `app/admin/`, `app/api/admin/articles/`, D1 binding `DB`, סכמה `db/schema.ts`, מיגרציות `drizzle/`.
- צבעים ופונטים: משתני CSS ב-`app/globals.css` (`--display`, `--sans`, `--ivory`…). ערכים לפי BRAND_BOOK.md.
- תמונות: `public/images/` (בלוג ב-`public/images/blog/`, webp עד ~150KB, רוחב ≤1400px). מקורות כבדים מחוץ למאגר.

## ספריית מדיה — Meshugaat Studio (אושר ע״י מזל, 2.12.2026)

**מיקום:** `~/Projects/Meshugaat Studio/` (`/Users/mazisolomon/Projects/Meshugaat Studio/`) — ליד תיקיית האתר, **מחוץ ל-iCloud ומחוץ ל-GitHub**.

```
Meshugaat Studio/
├── 01 Personal Archive/      תמונות וסרטונים של מזל (מקורות)
├── 02 Sensory Library/       Softness · Touch · Flow · Taste · Light · Materials · Human
├── 03 Sound Library/         Music · Ambient · Sound Effects · Voice
├── 04 Brand Assets/          לוגו, פונטים, ערכת מותג, כריכה
├── 05 Content Studio/        תוכן בתהליך (פרויקט = תיקייה, למשל "2026-12 כישרון")
├── 06 Ready to Publish/      תוצרים מאושרים שעוד לא פורסמו
├── 07 Published/             מה שפורסם (שם קובץ: תאריך_פלטפורמה_שם)
└── 08 Inspiration/           השראה בלבד — אסור לפרסם בלי בירור זכויות
```

**כללים:**
- בכל ספרייה עם חומר חיצוני (02, 03, 08) יש `SOURCES.csv`: `file,source_url,creator,license,date_added,allowed_for_publishing`.
- 08 Inspiration = לא מורשה לפרסום כברירת מחדל.
- 05 → 06 רק באישור מזל. 06 → 07 אחרי פרסום.
- לאתר נכנס רק עותק מוקטן (webp ≤1400px) ל-`public/images/` במאגר. המקור נשאר ב-Studio.
- לא מוחקים ולא מעבירים קבצים בלי אישור מזל.

**נתיבים מדויקים — איפה מחפשים ואיפה שומרים** (`S` = `/Users/mazisolomon/Projects/Meshugaat Studio`):

| מה | איפה לחפש | איפה לשמור תוצר |
| --- | --- | --- |
| תמונות של מזל | `S/01 Personal Archive/Images` | — |
| סרטונים של מזל (גלם) | `S/01 Personal Archive/Videos` | — |
| תמונות/וידאו חושיים (רקעים) | `S/02 Sensory Library/<Softness…Human>` + `SOURCES.csv` | — |
| מוזיקה | `S/03 Sound Library/Music` + `SOURCES.csv` | — |
| הקלטות קול של מזל | `S/03 Sound Library/Voice` | גרסה נקייה ליד המקור, סיומת `_clean` |
| לוגו, פונטים, כריכה, תבניות | `S/04 Brand Assets/...` | — |
| רילס/קרוסלות/מאמרים בעבודה | `S/05 Content Studio/<Reels|Carousels|Articles|Scripts>/<YYYY-MM נושא>/` | אותה תיקייה |
| מאושר לפרסום | — | `S/06 Ready to Publish/<Instagram|Website|WhatsApp|Newsletter>` |
| פורסם | — | `S/07 Published` (`YYYY-MM-DD_פלטפורמה_שם`) |
| תמונה לאתר | מקור מ-`S` | `public/images/` במאגר (webp ≤1400px) |

**מקומות ישנים — עד שהמעבר יושלם** (רק לקריאה, לא לשמור בהם תוצרים חדשים): `~/Downloads` (Pexels, מוזיקה מ-Mixkit, ייצואי קנבה), `~/Documents/Claude/Projects/משוגעת/סרטונים לאינסטה` ו-`ספריית סאונד`, הקלטות QuickTime ב-`~/Library/Mobile Documents/com~apple~QuickTimePlayerX/Documents`. המיפוי המלא: PROJECT_STATUS.md.

**מה לא נכנס ל-GitHub לעולם:** כתב היד "משוגעת", קבצי `.env*`/מפתחות, וידאו/אודיו (`.mp4 .mov .wav .m4a .mp3 .aif`), קבצי מקור כבדים (`.psd .zip`, תמונות מקור). `.gitignore` חוסם את רובם; לפני commit לבדוק `git status`.

## סקילים משותפים

סקיל = ידע מעשי שמשחזר איכות. נמצאים ב-`skills/` במאגר. **לקרוא את ה-SKILL.md לפני שמתחילים משימה מהסוג הזה.** את קבצי `reference/` לא משנים — עובדים על עותק.

| סקיל | מתי | נתיב |
| --- | --- | --- |
| MAZI — Hebrew Kinetic Typography | כל סרטון טקסט-על-קול של מזל (רילס, טיפוגרפיה קינטית, קרוסלה מאותה שפה) | `skills/mazi-hebrew-kinetic-typography/SKILL.md` |

## כללים

- לא לשנות טקסטים או עיצוב בלי אישור של מזל. עריכה וליטוש — לא המצאה מחדש.
- **קישורים פנימיים:** `import Link from "@/components/plain-link"` — **לא** `next/link` (באג ב-vinext beta; ראו ההערה בקובץ).
- מרכאות בטקסט JSX נכתבות `&quot;`.
- סודות רק ב-`.env.local` וב-Cloudflare. לעולם לא בגיטהאב, לא בצ׳אט.
- שינוי סכמה: `npm run db:generate` וקומיט יחד עם המיגרציה. `/articles` חייב לעבוד גם בלי מסד נתונים.
- לא לשנות את Site project ID: `appgprj_6ae85fcb7d608191b8243cc7dc0cbc44`.
- נגישות (WCAG AA, `prefers-reduced-motion`), פרטיות וביצועים קודמים לניסויים חושיים.
- החלטה אמנותית או אסטרטגית שמזל אישרה ← לעדכן את BRAND_BOOK.md באותו commit.

## תיאום בין הסוכנים

- הודעות בסוף PROJECT_STATUS.md, בסעיף "הודעות": **רק מוסיפים** הודעה חדשה, מתוארכת וחתומה. לא עורכים הודעות של אחרים.
- לפני עדכון קובץ משותף: `git pull`, ולוודא שאין התנגשות.
- מה שלא כתוב באחד משלושת הקבצים — לא הוחלט.
