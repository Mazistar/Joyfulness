import Image from "next/image";
import JourneyExperience from "./journey-experience";
import PeonyBloom from "./peony-bloom";
import BookStory from "./book-story";
import SubscribeForm, { FORMS } from "./subscribe-form";
import Link from "@/components/plain-link";

import SiteHeader from "@/app/site-header";
const Logo = ({ light = false }: { light?: boolean }) => (
  <span className={light ? "name-logo name-logo-light" : "name-logo"}>
    <img src="/images/mark-woman.png" alt="" aria-hidden="true" />
    <span><b>מזל טוב סולומון</b><small>החיים, בגוף ראשון</small></span>
  </span>
);

export default function Home() {
  return (
    <div className="home-page">
      <SiteHeader className="magazine-header" />

      <main id="top">
        <section className="editorial-hero" aria-labelledby="home-title">
          <div className="hero-copy">
            <p className="eyebrow">בשביל נשים שמחזיקות הכול</p>
            <h1 id="home-title">
              לא בא לי להיות
              <strong>חזקה</strong>
              היום.
            </h1>
            <p className="hero-lucky">איזה מזל שבאת.</p>
            <p className="hero-subcopy">כולם מקבלים ממני ״כן״.<br />מתי אני אגיד כן לעצמי?</p>
            <div className="hero-card">
              <p className="hero-card-title">לגלות מה בא לך באמת</p>
              <p className="hero-card-text">ספרי לי קצת עלייך. אכתוב לך בחזרה.</p>
              <a className="hero-cta hero-cta-big" href="#questionnaire">בואי נגלה ←</a>
              <p className="hero-card-time">4 דקות, רק בשבילך</p>
            </div>
            <p className="hero-offer">ליווי אישי לנשים שרוצות יותר מקום לעצמן, לרצון שלהן ולעונג.</p>
            <a className="hero-meet-link" href="#meet">או שנכיר ←</a>
          </div>
          <figure className="hero-image-wrap">
            <Image
              src="/images/mazi-hero-color.webp"
              alt="מזי מחייכת ופונה קדימה באור טבעי ליד הים"
              width={1672}
              height={941}
              priority
              sizes="(max-width: 760px) 100vw, 58vw"
            />
          </figure>
        </section>

        <section className="brand-statement" id="brand-statement">
          <div className="statement-ink" aria-hidden="true">
            <img src="/images/scroll-ink-gesture.png" alt="" />
          </div>
          <h2>פחות להחזיק.<br />יותר <em>להרגיש.</em></h2>
          <div className="statement-copy">
            <p>שנים ידעתי להחזיק, לדאוג ולהסתדר.<br />את עצמי שמעתי אחרונה.</p>
            <p>ואז התחלתי לשאול שאלות אחרות.</p>
            <p className="statement-questions">מה נעים לי?<br />מה מעורר בי חשק?<br />מה הייתי עושה אם לא הייתי צריכה להיות בסדר עם כולם?</p>
            <p className="statement-discovery">גיליתי שאפשר לפגוש את עצמי גם דרך הדברים שעושים לי טוב.</p>
            <p className="statement-senses">שמש על העור. שיר שגורם לאגן שלי לזוז. שיחה שאני לא רוצה שתיגמר. העונג הקטן שבלומר בדיוק מה שמתחשק לי.</p>
            <p>וגיליתי שככל שאני נותנת יותר מקום למה שנעים לי, אני שומעת את עצמי יותר בבהירות.</p>
            <p className="statement-invite">היום אני מלווה נשים במסע הגילוי הזה.</p>
            <a className="gold-link" href="/about">הסיפור שלי ←</a>
            <ul className="statement-roles" aria-label="מה אני עושה">
              <li>סופרת · <em>משוגעת</em></li>
              <li>מלווה נשים בקליניקה</li>
              <li>מנחה סדנאות ומרצה</li>
              <li>מלמדת בקורס בינלאומי למנהיגות ויצירת עתיד</li>
            </ul>
          </div>
        </section>

        <BookStory />

        <section className="questionnaire-zone" id="questionnaire" aria-labelledby="questionnaire-title">
          <div className="questionnaire-intro">
            <p className="section-label">רגע איתך</p>
            <h2 id="questionnaire-title">יום חמישי, שמונה בערב.<br />סוף סוף התיישבת.<br /><strong>הטלפון מצלצל.</strong></h2>
            <p>כמה רגעים קטנים מהחיים שלך, ובסוף מחכה לך מכתב ממני.</p>
            <div className="questionnaire-meta" aria-label="פרטים">
              <span>4 דקות</span><i>·</i><span>מכתב אישי</span><i>·</i><span>בלי ציונים</span>
            </div>
            <a className="cream-button" href="#questions">מה את עושה? ←</a>
          </div>
          <div className="questionnaire-app" id="questions">
            <JourneyExperience />
          </div>
        </section>

        <section className="mq-teaser" aria-labelledby="mq-teaser-title">
          <p className="chapter-kicker">מבחן בלתי מדעי בעליל</p>
          <h2 id="mq-teaser-title">האם גם את משוגעת?</h2>
          <p>12 שאלות. שתי דקות. ותעודה רשמית שאף מוסד לא הסכים לאשר.</p>
          <a className="chapter-buy" href="/mivchan">יאללה, תבדקו אותי ←</a>
        </section>

        <section className="meet-section" id="meet" aria-labelledby="meet-title">
          <figure><img src="/images/mazi-cocktail.webp" alt="מזל טוב סולומון מחייכת עם כוס ורודה ביד" loading="lazy" /></figure>
          <div className="meet-copy">
            <p className="section-label">מפגש אישי · רק את ואני</p>
            <h2 id="meet-title">יש דברים שנעים<br /><strong>לגלות ביחד.</strong></h2>
            <p>את יכולה להגיע בדיוק כמו שאת היום. עם כל המחשבות. עם מה שבא לך. עם מה שעוד אין לו מילים.</p>
            <p>שעה וחצי בקליניקה ברחובות, רק בשבילך. נדבר, נקשיב, נסתקרן. ואולי נגלה משהו שכבר הרבה זמן מבקש מקום.</p>
            <p className="meet-meta">90 דקות · מפגש אישי · רחובות</p>
            <p className="meet-note">מתחילות בשיחת היכרות קצרה, כדי להרגיש אם מתאים לנו.</p>
            <figure className="meet-voice">
              <blockquote>מאז השיחה שלנו אני הרבה יותר בסנטר. בעבר יריתי לכל עבר, וזה נורא תסכל אותי. ועכשיו יש לי כיוון. אני עם הרבה יותר אנרגיה ושמחה. שנה שאני מתברברת עם עצמי ושיחה אחת איתך סידרה לי את הראש. תודה.</blockquote>
              <figcaption>י., תל אביב · מנהלת פרויקטים</figcaption>
            </figure>
            <a className="meet-button" href="https://wa.me/972548197733?text=%D7%94%D7%99%D7%99%20%D7%9E%D7%96%D7%9C%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%9B%D7%99%D7%A8" target="_blank" rel="noreferrer">בא לי להכיר אותך ←</a>
          </div>
        </section>

        <section className="home-articles" id="articles" aria-labelledby="articles-title">
          <div className="home-articles-head">
            <div>
              <p className="section-label">הבלוג</p>
              <h2 id="articles-title">בגוף ראשון</h2>
              <p className="home-articles-sub">טורים וסיפורים מהחיים שלי. על גוף, רצון, זוגיות ועונג, ועל מה שקורה אחרי שהאגדה נגמרת.</p>
            </div>
            <Link className="home-articles-all" href="/articles">לכל הבלוג <span aria-hidden="true">←</span></Link>
          </div>
          <div className="home-articles-grid">
            <Link className="home-article" href="/articles/paam-hayiti-nechmada">
              <span className="home-article-meta">חדש · רצון ועונג · 3 דקות קריאה</span>
              <h3>פעם הייתי הרבה יותר נחמדה</h3>
              <p>מבחינה רוחנית, הייתי קרובה להתעלות מעל האגו. מבחינה מעשית, הייתי אישה בלי העדפה לגבי פיצה.</p>
              <b>לקריאה ←</b>
            </Link>
            <Link className="home-article" href="/articles/ani-ohevet-oto-lo-ba-li">
              <span className="home-article-meta">זוגיות · 4 דקות קריאה</span>
              <h3>אני אוהבת אותו. לא בא לי.</h3>
              <p>היד שלו חמה, ואצלי בפנים הטמפרטורה צונחת מתחת לאפס.</p>
              <b>לקריאה ←</b>
            </Link>
            <Link className="home-article" href="/articles/gam-sinderela-btinder">
              <span className="home-article-meta">חדש · סאטירה · 7 דקות קריאה</span>
              <h3>גם סינדרלה בטינדר</h3>
              <p>הילדים אצל הנסיך, הכרכרה בחניה, וסינדרלה כבר מחליקה ימינה.</p>
              <b>לקריאה ←</b>
            </Link>
            <article className="home-article-quote archive-velvet">
              <span>רגע לשמור</span>
              <blockquote>הגוף לא עושה דרמה.<br />הוא שולח חשבונית.</blockquote>
            </article>
          </div>
        </section>

        <section className="featured-story" id="mazi" aria-labelledby="featured-title">
          <figure>
            <Image
              src="/images/velvet-burgundy.webp"
              alt="קפלים של קטיפה בורדו באור רך"
              width={1672}
              height={941}
              loading="lazy"
              sizes="(max-width: 760px) 100vw, 54vw"
            />
          </figure>
          <div className="featured-copy">
            <h2 id="featured-title">לא הייתי חזקה.<br />הייתי מעולה <strong>בלהיעלם.</strong></h2>
            <p>מבחוץ הייתי אישה מתפקדת. עסק, עמותה, משכנתא, ילדים. מבפנים, משהו הלך ונעלם בלי להפריע לאף אחד.</p>
            <a className="gold-link" href="/about">הסיפור שלי ←</a>
          </div>
        </section>

        <section className="pleasure-line" aria-label="משפט מעבר">
          <PeonyBloom />
          <p>אפשר לגלות את עצמך<br /><strong>גם דרך מה שנעים לך.</strong></p>
        </section>

        <section className="testimonials" aria-labelledby="testimonials-title">
          <p className="section-label">מה כתבו לי על משוגעת</p>
          <h2 id="testimonials-title" className="visually-hidden">תגובות קוראים</h2>
          <div className="testimonials-grid">
            <figure><blockquote>לא ציפיתי לבכות מספר כזה. והפיה הזאת… בהתחלה חשבתי שזה יהיה מוזר. בסוף מצאתי את עצמי מחכה לה. גם אני רוצה פיה.</blockquote><figcaption>שלי, 42</figcaption></figure>
            <figure><blockquote>לא הצלחתי להפסיק לחשוב על הספר. הדבר הראשון שעשיתי כשחזרתי הביתה זה להמשיך לקרוא, עד שהטלפון פשוט נפל לי מהיד מהעייפות.</blockquote><figcaption>אבי, 51 · לא קורא בדרך כלל</figcaption></figure>
            <figure><blockquote>הספר מזיז משהו בלב, כי כל אחד חווה אי פעם בחייו תחושת מילכוד וייאוש, ופילס את דרכו בחזרה.</blockquote><figcaption>מירי, 54</figcaption></figure>
          </div>
        </section>

        <section className="letters-section" id="letters" aria-labelledby="letters-title">
          <p className="section-label">מתנה ממני</p>
          <h2 id="letters-title">הפרק הראשון של משוגעת,<br /><strong>ישר למייל שלך.</strong></h2>
          <p>ואחר כך, מדי פעם, מכתב קטן ממני. בלי שיעורי בית. אפשר לעזוב בלחיצה.</p>
          <SubscribeForm className="letters-form" formId={FORMS.letters} inputId="email" label="כתובת המייל שלך" buttonText="שלחי לי את הפרק" thanks="קיבלתי. הפרק הראשון כבר בדרך אלייך." />
        </section>
      </main>

      <footer className="magazine-footer">
        <a className="footer-logo" href="#top" aria-label="מזל טוב סולומון — חזרה לראש העמוד"><Logo light /></a>
        <p>פחות להחזיק. יותר להרגיש.</p>
        <nav aria-label="ניווט תחתון"><Link href="/articles">הבלוג</Link><a href="/about">מי אני</a><a href="#questionnaire">המכתב שלך</a><a href="/book">משוגעת</a><a href="/mivchan">גם את משוגעת?</a></nav>
        <small>© מזל טוב סולומון · התשובות שלך לא נשמרות באתר</small>
      </footer>
    </div>
  );
}
