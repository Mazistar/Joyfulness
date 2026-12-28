import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/plain-link";

import SiteHeader from "@/app/site-header";

const meetHref = (from: string) =>
  `https://wa.me/972548197733?text=${encodeURIComponent(`היי מזל, הגעתי ${from} ואשמח להכיר`)}`;

export const metadata: Metadata = {
  title: "מי אני? — מזל טוב סולומון",
  description: "הסיפור האישי של מזל טוב סולומון — על הילדה הטובה, על הרגע שהגוף עצר, ועל עונג כדרך להכיר את עצמי.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader className="inner-header article-header" />

      <main className="about-page">
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <p className="section-label">האישה שמאחורי המילים</p>
            <h1 id="about-title">הייתי ממש טובה<br />בלהיות בסדר.<br /><strong>פחות טובה בלהיות אני.</strong></h1>
          </div>
          <figure>
            <Image
              src="/images/mazi-about-book.webp"
              alt="מזל טוב סולומון מחייכת אל המצלמה ומחזיקה את הספר משוגעת"
              width={1200}
              height={1800}
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
            />
          </figure>
        </section>

        <article className="about-story">
          <p className="about-opening">סביר להניח שאת פה כי בא לך לדעת מי עומדת מאחורי כל זה. לפני תארים וספרים, דבר אחד: מה שאת רואה היום לא קרה בן לילה. הוא נבנה אבן אחר אבן, מתוך פירוק של כל התבניות שהחזיקו אותי.</p>

            <p>וזה לא היה פוטוגני.<br />זה היה חשוף, מטלטל ומפחיד.</p>

          <section className="o-ch">
            <span className="o-ch-n"><bdi dir="ltr">01</bdi></span>
            <div>
              <h2>הילדה הטובה</h2>
            <p>שנים הייתי ״הילדה הטובה״. תפקדתי מעולה. החזקתי את הבית, את העבודה, את כל התפקידים. הייתי מנכ״לית של חברת מחקר, לימדתי תכנות, שיווק ויזמות, בניתי אסטרטגיות תוכן לחברות מזון, תקשורת ותרופות. מבחוץ זה נראה כמו הצלחה.</p>
  
            <p>ומתחת לשריון המהודק, העונג שלי נקבר. כששאלו אותי מה בא לי, אמרתי: לא משנה לי.<br />ובאמת, כבר לא ידעתי.</p>
            </div>
          </section>
          <section className="o-ch">
            <span className="o-ch-n"><bdi dir="ltr">02</bdi></span>
            <div>
              <h2>הגוף עצר</h2>
            <p>עד שהכול התפורר. הגוף שלי הפסיק לשתף פעולה.</p>
  
            <div className="about-pair">
              <figure className="about-photo about-photo-bw"><img src="/images/mazi-bw-face.webp" alt="מזל טוב סולומון בעיניים עצומות, יד על הלחי, בשחור־לבן" loading="lazy" /></figure>
              <blockquote>היום אני יודעת שלא הייתי חזקה.<br />הייתי מעולה בלהיעלם.</blockquote>
            </div>
            </div>
          </section>
          <section className="o-ch">
            <span className="o-ch-n"><bdi dir="ltr">03</bdi></span>
            <div>
              <h2>בלי תבנית</h2>
            <p>שם, בלי שום תבנית להישען עליה, שאלתי: מי אני עכשיו?</p>
  
            <blockquote className="about-question">כשאין תבנית שמחזיקה אותך,<br />אף תבנית גם לא יכולה לכלוא אותך.</blockquote>
  
            <p>הפסקתי לבקש פטור או אישור להיות מי שאני. הפסקתי לחכות לרגע הבטוח. התחלתי מדברים קטנים: השמש על הפנים. ביס ממשהו טעים. להגיד ״לא״ ולגלות שהעולם ממשיך להתקיים.</p>
            </div>
          </section>
          <section className="o-ch">
            <span className="o-ch-n"><bdi dir="ltr">04</bdi></span>
            <div>
              <h2>עונג</h2>
            <p>התחלתי להתעניין ברצון שלי. בגבולות שלי. במיניות שלי. וגיליתי שעונג הוא הרבה יותר מתחושה נעימה. הוא דרך להכיר את עצמי, ודרך להתפתחות אישית ותודעתית.</p>
            </div>
          </section>
          <section className="o-ch">
            <span className="o-ch-n"><bdi dir="ltr">05</bdi></span>
            <div>
              <h2>משוגעת</h2>
            <p>הסכמתי לחיות כמו משוגעת ולכתוב כמו משוגעת. ככה נולד הספר.</p>
            <figure className="about-photo-book"><img src="/images/mazi-book-laugh.webp" alt="מזל טוב סולומון צוחקת במבט למעלה, מחזיקה את הספר משוגעת" width={1000} height={1500} loading="lazy" /></figure>
            </div>
          </section>
          <section className="o-ch">
            <span className="o-ch-n"><bdi dir="ltr">06</bdi></span>
            <div>
              <h2>היום</h2>
            <p>היום אני כותבת, מלווה נשים, מנחה ומרצה. ואני עובדת עם מה שאני מכירה מבפנים: הבושה, האשמה, ה״כן״ שיוצא לפני שהספקת לשאול את עצמך. ועם הגוף, שיודע הרבה לפני שהראש מסכים להודות.</p>
            </div>
          </section>

          <p className="about-closing">את לא צריכה להיות חסרת פחד. את לא צריכה תוכנית מושלמת.<br />אפשר להתחיל משאלה אחת קטנה: <strong>מה בא לי?</strong></p>

          <div className="about-signature">
            <span>באהבה,</span>
            <strong>מזל טוב</strong>
          </div>
        </article>

        <section className="about-trust" aria-labelledby="trust-title">
          <h2 id="trust-title">מה עוד כדאי לדעת עליי</h2>
          <ul>
            <li><b>כ־20 שנה</b>מלווה אנשים בתקופות קשות</li>
            <li><b>עמותה</b>שותפה להקמת עמותה לסיוע לנפגעי פוסט־טראומה</li>
            <li><b>״משוגעת״</b>המהדורה הראשונה נמכרה תוך חודש</li>
            <li><b>מלמדת</b>בקורס בינלאומי למנהיגות ויצירת עתיד</li>
            <li><b>3 שנים</b>לימודים מתקדמים בחיבור למודעות־על</li>
            <li><b>תואר</b>במנהל עסקים</li>
            <li><b>לפני כל זה</b>מנכ״לית חברת מחקר, מרצה לתכנות, שיווק ויזמות, ואסטרטגית תוכן</li>
          </ul>
        </section>

        <section className="about-choose o-doors3" aria-labelledby="choose-title">
          <h2 id="choose-title">אז, מה <strong>בא לך?</strong></h2>
          <div className="o-doors3-grid">
            <a href={meetHref("מהעמוד ״מי אני״, למפגש אישי")} target="_blank" rel="noreferrer">
              <b>מפגש אישי</b><span>שעה וחצי בקליניקה ברחובות, רק את ואני. מתחילות בשיחת היכרות קצרה.</span><i>בואי נכיר ← <small>נפתח בוואטסאפ</small></i>
            </a>
            <Link href="/talks">
              <b>הרצאות וסדנאות</b><span>לקבוצות ולערבי סלון. על רצון, עונג והחופש להיות את.</span><i>לראות מה מתאים לכן ←</i>
            </Link>
            <Link href="/book">
              <b>הספר</b><span>משוגעת. היומן שהפך לרומן, והפרק הראשון במייל.</span><i>לקרוא קצת ממני ←</i>
            </Link>
          </div>
          <p>ואפשר גם פשוט להישאר כאן עוד קצת.</p>
        </section>
      </main>

      <footer>
        <span>© מזל טוב סולומון</span>
        <span>פחות להחזיק. יותר להרגיש.</span>
        <Link href="/">חזרה לדף הבית</Link>
      </footer>
    </>
  );
}
