import type { Metadata } from "next";
import Link from "@/components/plain-link";

import SiteHeader from "@/app/site-header";
export const metadata: Metadata = {
  title: "10% יותר עונג — Joyfulness · מזל טוב סולומון",
  description: "לא חיים חדשים. רק קצת יותר נעים בתוך החיים שכבר יש לך. על הגישה Joyfulness: להוסיף עשרה אחוז עונג לכל מה שאת כבר עושה.",
};

const why = [
  ["הגוף מתחיל לסמוך עלייך שוב.", "הבעיה לא הייתה שהגוף לא יודע מה נעים לו. הבעיה הייתה שלימדתי אותו שאני לא תמיד מקשיבה. כל פעם שאת עוצרת לשים לב, את מחזירה קצת מהאמון הזה."],
  ["מי שיודעת מה נעים לה, יודעת גם מה לא.", "גבול לא סוגר את הדלת בפני עונג. הוא מאפשר לך לפתוח אותה בלי לפחד שלא תוכלי לסגור. ה״כן״ נהיה אמיתי, וה״לא״ נהיה קל יותר."],
  ["העונג הוא מצפן.", "כשאת מכירה את התחושה של ״זה נעים לי״, קל יותר לשמוע גם את ה״משהו פה לא בסדר״. אותו שריר משמש לאינטואיציה."],
  ["זה מותר גם בתקופה קשה.", "אפשר לצחוק בתוך אבל, להתענג על אוכל כשיש דאגות ולרצות מגע גם כשהחיים מבולגנים. העונג הוא לא פרס על סוף הבלגן. הוא הדלק שלך בתוכו."],
];

const principles = [
  ["הגוף הוא המפתח. העונג הוא השפה.", "לא מתחילות מהראש. מתחילות ממה שהגוף מרגיש עכשיו."],
  ["להרגיש, לא להשתפר.", "אין פה ציונים ואין גרסה מתקדמת. יש רק השאלה: נעים לי, או לא?"],
  ["להוסיף, לא לחפש.", "לא צריך חופשה או סדנה. העונג כבר נמצא בספה, בכלים, במצעים. שמש. מים. טעם."],
  ["בלי מטרה ובלי תמונה בסוף.", "אמבטיה לא צריכה לרפא אותך. מנוחה לא צריכה להפוך אותך לפרודוקטיבית. רק תחושה: זה נעים לי, אני רוצה להישאר עוד קצת."],
  ["מותר לשנות את דעתך. גם באמצע. במיוחד באמצע.", "מה שהדליק אותך פעם לא חייב להדליק אותך היום. מעניין אותי מה נעים לאישה שאת עכשיו."],
  ["הכול מבשיל בזמנו.", "כמו המנגו. לא צריך לטפס. מספיק להושיט יד."],
];

const everyday = [
  ["יושבת על הספה?", "לשקוע לתוכה. לסדר את הכרית עד שנוח באמת."],
  ["עושה כלים?", "לשים מוזיקה שאת אוהבת. ליהנות מהקצף, מהקרצוף, מזה שהכול נקי בסוף."],
  ["נכנסת למיטה?", "להיכנס באמת. להרגיש את המצעים, את הכובד של השמיכה, את הפינוק."],
  ["שוכבת?", "עוד נשימה אחת. לשקוע עוד קצת. לתת למזרן להחזיק אותך."],
  ["מקלחת, קפה, נהיגה, מנוחה?", "אותו דבר. רק עם עוד קצת גוף בפנים."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "10% יותר עונג: הגישה Joyfulness",
  description: "להוסיף עשרה אחוז עונג לכל מה שאת כבר עושה: למה זה עובד, דוגמאות מחיי היומיום ושישה עקרונות.",
  inLanguage: "he",
  author: { "@type": "Person", name: "מזל טוב סולומון", url: "https://meshugaat.com/about" },
  publisher: { "@type": "Person", name: "מזל טוב סולומון" },
  mainEntityOfPage: "https://meshugaat.com/articles/10-achuz-yoter-oneg",
  datePublished: "2026-12-15",
};

export default function TenPercentPleasurePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader className="inner-header article-header" />

      <main className="article-page">
        <article>
          <header className="article-hero">
            <p className="article-meta">Joyfulness&rlm; · 3 דקות קריאה</p>
            <h1><small className="geo">מה זה 10% עונג: הגישה Joyfulness</small>10% יותר<br /><em>עונג.</em></h1>
            <p className="article-deck">לא חיים חדשים. רק קצת יותר נעים בתוך החיים שכבר יש לך.</p>
            <div className="article-hero-mark" aria-hidden="true"><span>10%</span></div>
          </header>

          <div className="article-body">
            <p>Joyfulness זה השם של הדרך שלי, והיא פשוטה להחריד: לא מוסיפים לחיים עוד משימה. מוסיפים עשרה אחוז עונג לכל מה שאת כבר עושה.</p>

            <section>
              <h2><small className="geo">למה להתחיל מעשרה אחוז עונג ולא משינוי גדול</small>למה 10% ולא יותר</h2>
              <p>כי מאה אחוז זה עוד פרויקט. עוד משהו להצליח בו, לעמוד בו, להיכשל בו. כבר יש לך מספיק כאלה.</p>
              <p>לאכול נכון. לזוז יותר. לישון טוב. לנשום. לאהוב את הגוף. ועכשיו גם ליהנות כמו שצריך.</p>
              <p>אני לא רוצה להשתפר בעונג. אני רוצה להרגיש אותו.</p>
              <p>עשרה אחוז זה מספיק קטן כדי שלא תצטרכי חופשה, זמן פנוי או רשות ממישהו. ומספיק גדול כדי שהגוף ישים לב שמשהו השתנה.</p>
              <p>אותו קפה, רק לשבת איתו חמש דקות בלי הטלפון. אותה מקלחת, רק שהיד נוגעת בגוף בעדינות. אותו ערב, רק בלי להפוך אותו לעוד משימה.</p>
            </section>

            <section>
              <h2><small className="geo">דוגמאות לעונג בחיי היומיום: ספה, כלים, מיטה ומקלחת</small>איך זה נראה ביום רגיל</h2>
              <p>קחי משהו שאת כבר עושה, ותני לו עוד עשרה אחוז.</p>
              {everyday.map(([q, a]) => <p key={q}><strong>{q}</strong> {a}</p>)}
              <p>ולסמוך על זה שתמיד יש שם עוד קצת עונג. הוא לא צריך הזמנה מיוחדת. הוא רק מחכה שתשימי לב.</p>
            </section>

            <aside className="article-pause">
              <span>רגע לפני שאת ממשיכה</span>
              <p>מה הדבר הבא שתעשי היום? תני לו עוד עשרה אחוז.</p>
            </aside>

            <section>
              <h2><small className="geo">מה מקבלים מעונג יומיומי: אמון בגוף, גבולות ואינטואיציה</small>למה זה טוב לך</h2>
              {why.map(([q, a]) => <p key={q}><strong>{q}</strong> {a}</p>)}
            </section>

            <section>
              <h2><small className="geo">שישה עקרונות של גישת Joyfulness</small>העקרונות של Joyfulness</h2>
              <ol className="article-principles">
                {principles.map(([q, a]) => <li key={q}><strong>{q}</strong> {a}</li>)}
              </ol>
            </section>

            <div className="article-ending">
              <p>את לא צריכה להבין את זה.</p>
              <p>רק לנסות פעם אחת ולשים לב מה קרה.</p>
              <blockquote>איזה מזל שבאת.</blockquote>
            </div>

            <nav className="article-next" aria-label="להמשך קריאה">
              <span>להמשך קריאה</span>
              <Link href="/articles/kama-makom-la-naim">את יודעת מה כולם צריכים. אבל מה נעים לך? ←</Link>
              <Link href="/articles/hamitos-shel-lihyot-normalit">חזקה עאלק. ←</Link>
            </nav>
          </div>

          <footer className="article-author">
            <img className="author-photo" src="/images/mazi-author.webp" alt="מזל טוב סולומון" />
            <div>
              <span>כתבה</span>
              <h2>מזל טוב סולומון</h2>
              <p>יוצרת Joyfulness ומחברת הספר ״משוגעת״. כותבת ומלווה נשים בחזרה אל הגוף, הרצון ומה שעושה להן טוב.</p>
            </div>
          </footer>

          <section className="article-cta">
            <p className="kicker">אם בא לך להמשיך משם ביחד</p>
            <h2>שיחת היכרות.<br />45 דקות, חינם.</h2>
            <p>נדבר על מה שנעים לך, ועל מה שעוד לא.</p>
            <Link className="button button-light" href="/#meet">לקבוע שיחה</Link>
          </section>
        </article>
      </main>

      <footer>
        <span>© מזל טוב סולומון</span>
        <span>מרחב אנושי · עדין · לא שיפוטי</span>
        <Link href="/articles">חזרה לבלוג</Link>
      </footer>
    </>
  );
}
