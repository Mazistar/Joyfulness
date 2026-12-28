import Image from "next/image";
import JourneyExperience from "./journey-experience";
import SubscribeForm, { FORMS } from "./subscribe-form";
import WorldsGate from "./worlds-gate";
import HomeWhy from "./home-why";
import SiteFooter from "./site-footer";
import Link from "@/components/plain-link";
import SiteHeader from "@/app/site-header";
import { meetHref } from "@/lib/worlds";

// Words of the headline come in one after another.
const W = ({ d, children }: { d: number; children: string }) => <i style={{ animationDelay: `${d}s` }}>{children}</i>;

export default function Home() {
  return (
    <div className="home-page o-home">
      <SiteHeader className="magazine-header" />

      <main id="top">
        <section className="o-hero" aria-labelledby="home-title">
          <Image src="/images/mazi-hero-color.webp" alt="מזל טוב סולומון מחייכת, נשענת על קטיפה בורדו מול הים" width={1672} height={941} priority sizes="100vw" />
          <h1 id="home-title">
            <span className="a"><W d={0}>לא</W> <W d={0.08}>בא</W> <W d={0.16}>לי</W></span>
            <span className="b"><W d={0.35}>להיות</W> <W d={0.43}>חזקה</W>{" "}<br /><em><W d={0.6}>היום.</W></em></span>
            <small className="o-lucky">איזה מזל שבאת.</small>
          </h1>
          <p className="o-about">על רצון, עונג, אהבה ואינטואיציה. בגוף ראשון.<a className="o-toworlds" href="#why">מה הביא אותך? <i aria-hidden="true">↓</i></a></p>
          <a className="o-slot" href="#meet"><span>מפגש אישי · רחובות</span><strong>בואי נכיר</strong><i aria-hidden="true">←</i></a>
        </section>

        <section className="o-why" id="why" style={{ scrollMarginTop: 85 }} aria-labelledby="why-title">
          <div>
            <h2 id="why-title">מה הביא אותך?</h2>
            <p className="o-intro">איזה משפט יכולת לכתוב בעצמך? לחצי עליו.</p>
            <HomeWhy />
            <p><a href="#olamot">לכל ארבעת העולמות ↓</a></p>
            <p className="o-may">ויש לנו רשות לדבר על הכול.<span>גם על סקס.</span><span>גם על אלוהים.</span><span>גם על ההוא שלא החזיר לך הודעה מאתמול.</span></p>
          </div>
        </section>

        <WorldsGate />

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

        <section className="o-mq" aria-label="האם גם את משוגעת?">
          <b>אין לך 4 דקות? יש שתיים.</b>
          <span>האם גם את משוגעת? 12 שאלות, ותעודה רשמית שאף מוסד לא הסכים לאשר.</span>
          <Link href="/mivchan">יאללה, תבדקו אותי ←</Link>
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
            <a className="meet-button" href={meetHref("מהעמוד הראשי, מהחלק של המפגש האישי")} target="_blank" rel="noreferrer">בא לי להכיר אותך ←</a>
            <p className="o-wa">נפתח בוואטסאפ, עם הודעה מוכנה</p>
          </div>
        </section>

        <section className="o-me" aria-labelledby="me-title">
          <img src="/images/worlds/me.webp" alt="מזל טוב סולומון מחייכת באור, בפרופיל" loading="lazy" />
          <div>
            <h2 id="me-title">לא הייתי חזקה.<br />הייתי מעולה <strong>בלהיעלם.</strong></h2>
            <p>מבחוץ הייתי אישה מתפקדת. עסק, עמותה, משכנתא, ילדים. מבפנים, משהו הלך ונעלם בלי להפריע לאף אחד.</p>
            <ul aria-label="מה אני עושה">
              <li>סופרת · <em>משוגעת</em></li>
              <li>מלווה נשים בקליניקה ברחובות</li>
              <li>מנחה סדנאות ומרצה</li>
              <li>מלמדת בקורס בינלאומי למנהיגות ויצירת עתיד</li>
            </ul>
            <p>הדרך שלי נקראת Joyfulness&rlm;: <Link href="/articles/10-achuz-yoter-oneg">10% יותר עונג בכל מה שאת כבר עושה ←</Link></p>
            <Link className="o-more" href="/about">הסיפור שלי ←</Link>
          </div>
        </section>

        <section className="o-bookband" id="letters" aria-labelledby="book-title">
          <div>
            <img src="/images/meshugaat-cover.webp" alt="כריכת הספר משוגעת" loading="lazy" />
            <div>
              <p className="o-k">היומן שהפך לרומן</p>
              <h2 id="book-title">משוגעת</h2>
              <blockquote>לא הצלחתי להפסיק לחשוב על הספר. הדבר הראשון שעשיתי כשחזרתי הביתה זה להמשיך לקרוא.<cite>אבי, 51 · לא קורא בדרך כלל</cite></blockquote>
              <div className="o-gift">
                <strong>הפרק הראשון, ישר למייל שלך.</strong>
                <SubscribeForm className="o-gift-form" formId={FORMS.letters} inputId="email" label="כתובת המייל שלך" buttonText="שלחי לי את הפרק" thanks="קיבלתי. הפרק הראשון כבר בדרך אלייך." />
                <small>ואחר כך, מדי פעם, מכתב קטן ממני.</small>
              </div>
              <p className="o-booklinks"><Link href="/book">לעמוד הספר ←</Link><span>בקרוב: אודיובוק בקול שלי</span></p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter form={false} />
    </div>
  );
}
