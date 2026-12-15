import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { articles } from "@/db/schema";
import Link from "@/components/plain-link";

import SiteHeader from "@/app/site-header";
export const metadata: Metadata = {
  title: "הבלוג · בגוף ראשון — מזל טוב סולומון",
  description: "סיפורים, שיחות ומחשבות על גוף, רצון ועונג. מילים שאפשר להרגיש בגוף.",
};

export const dynamic = "force-dynamic";

// The static articles on this page never depend on the database. If D1 is
// unavailable or not yet migrated, show them without the managed articles.
async function loadPublishedArticles() {
  try {
    return await getDb()
      .select()
      .from(articles)
      .where(eq(articles.status, "published"))
      .orderBy(desc(articles.publishedAt));
  } catch (error) {
    console.error("Managed articles are unavailable; showing static articles only.", error);
    return [];
  }
}

export default async function ArticlesPage() {
  const managedArticles = await loadPublishedArticles();
  return (
    <>
      <SiteHeader className="inner-header" />

      <main className="articles-page">
        <section className="articles-masthead">
          <p className="kicker dark">הבלוג · בגוף ראשון</p>
          <h1>מילים שאפשר<br /><em>להרגיש בגוף.</em></h1>
          <p>אני כותבת כדי להבין מה לעזאזל קורה לי. בדרך הגוף נכנס לשיחה, אומר לא, מבקש עוד ומדי פעם פשוט סוגר את העסק.</p>
        </section>

        <section className="articles-list" aria-label="רשימות">
          <Link className="article-card" href="/articles/10-achuz-yoter-oneg">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/velvet-burgundy.webp)" } as CSSProperties} aria-hidden="true">
              <span>עוד עשרה<br />אחוז.</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">חדש · Joyfulness&rlm; · 3 דקות קריאה</p>
              <h2>10% יותר עונג</h2>
              <p>לא חיים חדשים. רק קצת יותר נעים בתוך החיים שכבר יש לך. על הספה, בכלים, במיטה: להוסיף עשרה אחוז עונג לכל מה שאת כבר עושה.</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          <Link className="article-card" href="/articles/ba-li">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/blog/ba-li.webp)" } as CSSProperties} aria-hidden="true">
              <span>כן. לא.<br />עוד.</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">חדש · רצון ועונג · 4 דקות קריאה</p>
              <h2>בא לי.</h2>
              <p>״או שאני אסכים. או שאני ארצה. מה אתה מעדיף?״ על ההבדל בין להסכים לבין לרצות, ועל המילה שאני הכי אוהבת: עוד.</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          <Link className="article-card" href="/articles/paam-hayiti-nechmada">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/blog/nechmada.webp)" } as CSSProperties} aria-hidden="true">
              <span>עוגה שלמה.<br />בשבילי.</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">חדש · רצון ועונג · 3 דקות קריאה</p>
              <h2>פעם הייתי הרבה יותר נחמדה</h2>
              <p>אם היו מוכרים אותי באיקאה, הייתי מגיעה באריזה שטוחה. על ״כן״ חשוד, עוגת שוקולד שלמה, והקשר בין להגיד לא לבין להרגיש עונג.</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          <Link className="article-card" href="/articles/ani-ohevet-oto-lo-ba-li">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/blog/lo-ba-li.webp)" } as CSSProperties} aria-hidden="true">
              <span className="art-long">ביסים קטנים, גיברת.<br />לאן את ממהרת?</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">זוגיות · 4 דקות קריאה</p>
              <h2>אני אוהבת אותו. לא בא לי.</h2>
              <p>היד שלו חמה, ואצלי בפנים הטמפרטורה צונחת מתחת לאפס. על אהבה, ריחוק, ומה שמתעורר דווקא בצלחת מנגו.</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          <Link className="article-card" href="/articles/eich-livchor-et-hagever-halo-nachon">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/blog/gever.webp)" } as CSSProperties} aria-hidden="true">
              <span>תברחי.<br />רק בדקתי ערנות.</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">פרק ב׳ · 5 דקות קריאה</p>
              <h2>איך לבחור את הגבר הלא נכון</h2>
              <p>התגרשת. מזל טוב. עכשיו נשאר רק למצוא גבר שיגרום לך להתגעגע לגרוש. מדריך מעשי, בשבע־עשרה עצות.</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          <Link className="article-card" href="/articles/gam-sinderela-btinder">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/blog/sinderela.webp)" } as CSSProperties} aria-hidden="true">
              <span>פרק ב׳<br />מתחיל עכשיו</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">חדש · סאטירה · 7 דקות קריאה</p>
              <h2>גם סינדרלה בטינדר</h2>
              <p>הילדים אצל הנסיך, הכרכרה בחניה, וסינדרלה כבר מחליקה ימינה. מה באמת קרה אחרי ה״באושר ובעושר״?</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          <Link className="article-card" href="/articles/hamitos-shel-lihyot-normalit">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/blog/hazaka.webp)" } as CSSProperties} aria-hidden="true">
              <span>לא בא לי.<br />ממש לא.</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">גוף, קול ועונג · 4 דקות קריאה</p>
              <h2>חזקה עאלק.</h2>
              <p>עשיתי כאילו לא מזיז לי. הגוף, מסתבר, לא קנה את הסיפור. על ילדה טובה, על נורמליות שעלתה לי ביוקר, ועל מנגו.</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          <Link className="article-card" href="/articles/kama-makom-la-naim">
            <div className="article-card-art has-photo" style={{ "--img": "url(/images/blog/naim.webp)" } as CSSProperties} aria-hidden="true">
              <span>מה נעים<br />לך עכשיו?</span>
              <i />
            </div>
            <div className="article-card-copy">
              <p className="article-meta">תודעת עונג · 6 דקות קריאה</p>
              <h2>את יודעת מה כולם צריכים. אבל מה נעים לך?</h2>
              <p>יכול להיות שאת יודעת מה כולם צריכים — ורק מול השאלה מה נעים לך פתאום נהיה שקט.</p>
              <span className="article-read">לקריאה <b aria-hidden="true">←</b></span>
            </div>
          </Link>

          {managedArticles.map((article, index) => (
            <a className="article-card" href={`/articles/${article.slug}`} key={article.id}>
              <div className={`article-card-art ${index % 2 === 0 ? "rose" : ""}`} aria-hidden="true">
                <span>{article.heroWord}</span>
                <i />
              </div>
              <div className="article-card-copy">
                <p className="article-meta">{article.category} · {article.readTime}</p>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
                <span className="article-read">לקריאת המאמר <b aria-hidden="true">←</b></span>
              </div>
            </a>
          ))}
        </section>

        <section className="articles-coming">
          <span>עוד בדרך</span>
          <p>זה הבית של הכתיבה שלי. בקרוב יצטרפו לכאן עוד סיפורים על גבולות, רצון, גוף, יחסים והחיים עצמם.</p>
        </section>
      </main>

      <footer>
        <span>© מזל טוב סולומון</span>
        <span>מרחב אנושי · עדין · לא שיפוטי</span>
        <Link href="/">חזרה לדף הבית</Link>
      </footer>
    </>
  );
}
