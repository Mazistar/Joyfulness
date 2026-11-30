import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/plain-link";

export const metadata: Metadata = {
  title: "מי אני? — מזל טוב סולומון",
  description: "הסיפור האישי של מזל טוב סולומון — על הילדה הטובה, על הרגע שהגוף עצר, ועל עונג כדרך להכיר את עצמי.",
};

export default function AboutPage() {
  return (
    <>
      <header className="inner-header article-header">
        <Link className="article-brand" href="/" aria-label="מזל טוב סולומון — לדף הבית">
          <span className="name-logo"><img src="/images/mark-woman.png" alt="" aria-hidden="true" /><span><b>מזל טוב סולומון</b><small>החיים, בגוף ראשון</small></span></span>
        </Link>
        <nav aria-label="ניווט ראשי">
          <Link href="/articles">הבלוג</Link>
          <Link href="/#questionnaire">המכתב שלך</Link>
          <a href="/book">משוגעת</a>
          <Link href="/#meet">מפגש אישי</Link>
        </nav>
      </header>

      <main className="about-page">
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <p className="section-label">האישה שמאחורי המילים</p>
            <h1 id="about-title">הייתי ממש טובה<br />בלהיות בסדר.<br /><strong>פחות טובה בלהיות אני.</strong></h1>
          </div>
          <figure>
            <Image
              src="/images/mazi-cocktail.webp"
              alt="מזל טוב סולומון בשמלה צבעונית, לוגמת מכוס קוקטייל ורודה"
              width={1100}
              height={1397}
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
            />
          </figure>
        </section>

        <article className="about-story">
          <p className="about-opening">סביר להניח שאת פה כי בא לך לדעת מי עומדת מאחורי כל זה. לפני תארים וספרים, דבר אחד: מה שאת רואה היום לא קרה בן לילה. הוא נבנה אבן אחר אבן, מתוך פירוק של כל התבניות שהחזיקו אותי.</p>

          <p>וזה לא היה פוטוגני.<br />זה היה חשוף, מטלטל ומפחיד.</p>

          <p>שנים הייתי ״הילדה הטובה״. תפקדתי מעולה. החזקתי את הבית, את העבודה, את כל התפקידים. הייתי מנכ״לית של חברת מחקר, לימדתי תכנות, שיווק ויזמות, בניתי אסטרטגיות תוכן לחברות מזון, תקשורת ותרופות. מבחוץ זה נראה כמו הצלחה.</p>

          <p>ומתחת לשריון המהודק, העונג שלי נקבר. כששאלו אותי מה בא לי, אמרתי: לא משנה לי.<br />ובאמת, כבר לא ידעתי.</p>

          <p>עד שהכול התפורר. הגוף שלי הפסיק לשתף פעולה.</p>

          <div className="about-pair">
            <figure className="about-photo about-photo-bw"><img src="/images/mazi-bw-face.webp" alt="מזל טוב סולומון בעיניים עצומות, יד על הלחי, בשחור־לבן" loading="lazy" /></figure>
            <blockquote>היום אני יודעת שלא הייתי חזקה.<br />הייתי מעולה בלהיעלם.</blockquote>
          </div>

          <p>שם, בלי שום תבנית להישען עליה, שאלתי: מי אני עכשיו?</p>

          <blockquote className="about-question">כשאין תבנית שמחזיקה אותך,<br />אף תבנית גם לא יכולה לכלוא אותך.</blockquote>

          <p>הפסקתי לבקש פטור או אישור להיות מי שאני. הפסקתי לחכות לרגע הבטוח. התחלתי מדברים קטנים: השמש על הפנים. ביס ממשהו טעים. להגיד ״לא״ ולגלות שהעולם ממשיך להתקיים.</p>

          <p>התחלתי להתעניין ברצון שלי. בגבולות שלי. במיניות שלי. וגיליתי שעונג הוא הרבה יותר מתחושה נעימה. הוא דרך להכיר את עצמי.</p>

          <p>הסכמתי להיות ״משוגעת״. ומתוך זה נולד הספר.</p>

          <p>היום אני כותבת, מלווה נשים, מנחה ומרצה. ואני עובדת עם מה שאני מכירה מבפנים: הבושה, האשמה, ה״כן״ שיוצא לפני שהספקת לשאול את עצמך. ועם הגוף, שיודע הרבה לפני שהראש מסכים להודות.</p>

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
            <li><b>לפני כל זה</b>מנכ״לית חברת מחקר, מרצה לתכנות, שיווק ויזמות, ואסטרטגית תוכן</li>
          </ul>
        </section>

        <section className="about-choose" aria-labelledby="choose-title">
          <h2 id="choose-title">אז, מה <strong>בא לך?</strong></h2>
          <div className="about-choose-grid">
            <Link href="/#questionnaire">לגלות משהו על עצמי <span>←</span></Link>
            <a href="/book">לקרוא קצת ממני <span>←</span></a>
            <a href="https://wa.me/972548197733?text=%D7%94%D7%99%D7%99%20%D7%9E%D7%96%D7%9C%2C%20%D7%A7%D7%A8%D7%90%D7%AA%D7%99%20%D7%A2%D7%9C%D7%99%D7%99%D7%9A%20%D7%91%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%9B%D7%99%D7%A8" target="_blank" rel="noreferrer">לפגוש אותך <span>←</span></a>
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
