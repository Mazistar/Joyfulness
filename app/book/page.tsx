import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/plain-link";

import SiteHeader from "@/app/site-header";
import SiteFooter from "@/app/site-footer";
import { WORLDS, worldHref } from "@/lib/worlds";
export const metadata: Metadata = {
  title: "משוגעת — ספר מאת מזל טוב סולומון",
  description: "היומן שהפך לרומן. נורמלית מדי בשביל המחלקה הסגורה. משוגעת מדי בשביל העולם בחוץ. ספר על אישה שמחזירה לעצמה את הגוף שלה.",
  openGraph: { images: ["/images/meshugaat-cover.webp"], siteName: "מזל טוב סולומון", locale: "he_IL" },
};

const PAYBOX = "https://links.payboxapp.com/BofSynHdH3b";

// place: where the photo was taken (fill in), alt: short description
const readerPhotos = [
  { src: "/images/readers/r01.webp?v=2", place: "כינרת", alt: "סימניית משוגעת מול ים ורכס הרים" },
  { src: "/images/readers/r02.webp?v=2", place: "תאילנד", alt: "משוגעת על שולחן מול חוף סלעי, עם קפה וסודה" },
  { src: "/images/readers/r03.webp?v=2", place: "הודו", alt: "משוגעת ליד ערסל אדום מול הרים ירוקים" },
  { src: "/images/readers/r04.webp?v=2", place: "שדות אורז, צפון תאילנד", alt: "סימניית משוגעת בספר פתוח מול שדות אורז" },
  { src: "/images/readers/r05.webp?v=2", place: "ברכבת, תאילנד", alt: "משוגעת באמבטיה מול חלון ונוף ירוק" },
  { src: "/images/readers/r06.webp?v=2", place: "בקליניקה", alt: "משוגעת ומשקפיים על שולחן זכוכית בבית" },
  { src: "/images/readers/r07b.webp", place: "בבריכה", alt: "משוגעת על ספסל בפארק, לצד כלב" },
  { src: "/images/readers/r09-laos.webp", place: "לאוס", alt: "משוגעת על גיטרה לבנה בחדר בלאוס" },
  { src: "/images/readers/r08.webp?v=2", place: "ההשקה", alt: "מזל טוב סולומון חותמת על ספרים בערב ההשקה" },
];

export default function BookPage() {
  return (
    <>
      <SiteHeader className="inner-header article-header" />

      <main className="book-page">
        <section className="bookp-hero">
          <div className="bookp-hero-copy">
            <h1>משוגעת</h1>
            <p className="bookp-sub">היומן שהפך לרומן</p>
            <p className="bookp-tagline">נורמלית מדי בשביל המחלקה הסגורה.<br /><strong>משוגעת מדי בשביל העולם בחוץ.</strong></p>
            <p>ספר על הרגע שבו החיים המנומסים כבר לא הספיקו. על גוף, תשוקה, פחד, ועל האומץ להפסיק להיעלם בתוך מה שמצופה.</p>
            <p className="bookp-proof">המהדורה הראשונה נמכרה תוך חודש.</p>
            <p className="o-audio">בקרוב: אודיובוק בקול שלי</p>
            <div className="bookp-actions">
              <a className="chapter-buy" href="/book/haetz">לקרוא פרק ←</a>
              <a className="bookp-secondary" href="#underground">הגרסה המחתרתית</a>
            </div>
          </div>
          <figure>
            <Image src="/images/meshugaat-reading-scene.webp" alt="הספר משוגעת על מצעים מקומטים וקטיפה בורדו" width={1128} height={1410} priority sizes="(max-width: 760px) 100vw, 46vw" />
          </figure>
        </section>

        <section className="bookp-voices" id="fairy">
          <h2>שתי נשים חיות בתוכה</h2>
          <div>
            <article><span>הפיה</span><p>גורמת לגוף שלה לומר כן, רגע לפני שהפחד מספיק לדבר.</p></article>
            <article><span>המפלצת</span><p>לא מנסה להרוס אותה. רק להשאיר אותה בחיים.</p></article>
          </div>
        </section>

        <section className="bookp-chapter">
          <p className="chapter-kicker">לקרוא מתוך הספר</p>
          <h2>שני פרקים</h2>
          <div className="bookp-chapters">
            <a href="/book/haetz">
              <span>פרק ראשון לקרוא</span>
              <h3>העץ</h3>
              <p>״אני אחבק אותך כשאני ארצה, לא בגלל שביקשת.״</p>
              <b>לקרוא ←</b>
            </a>
            <a href="/book/yom-echad-ani-aof">
              <span>פרק שני · חושני ומיני, בלי פילטרים</span>
              <h3>יום אחד אני אעוף</h3>
              <p>״אני תכף בת חמישים, ומרגישה כמו בתולה.״</p>
              <b>לקרוא ←</b>
            </a>
          </div>
        </section>

        <section className="o-doors" aria-labelledby="doors-title">
          <div>
            <h2 id="doors-title">ארבע דלתות לספר</h2>
            <p>כל עולם באתר נכנס לספר מפרק אחר.</p>
            <div className="o-door-grid">
              {WORLDS.map((w) => (
                <Link key={w.slug} className="o-door" href={w.chapter.online ? w.chapter.href : worldHref(w)} style={{ "--c": w.color } as React.CSSProperties}>
                  <span className="w">{w.title}</span>
                  <blockquote>{w.chapter.quote}</blockquote>
                  <small>מתוך הפרק ״{w.chapter.name}״{w.chapter.pepper ? " · 🌶" : ""}</small>
                  <b>{w.chapter.online ? "לקרוא את הפרק ←" : "לעולם הזה ←"}</b>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonials bookp-testimonials">
          <p className="section-label">מה כתבו לי קוראות וקוראים</p>
          <div className="testimonials-grid">
            <figure><blockquote>לא ציפיתי לבכות מספר כזה. יש משהו בדרך שבה שלומית מדברת עם עצמה שמרגיש כל כך אינטימי, שכבר לא הרגשתי שאני קוראת דמות. והפיה הזאת… בסוף מצאתי את עצמי מחכה לה. גם אני רוצה פיה.</blockquote><figcaption>שלי, 42</figcaption></figure>
            <figure><blockquote>לא הצלחתי להפסיק לחשוב על הספר. הדבר הראשון שעשיתי כשחזרתי הביתה זה להמשיך לקרוא, עד שהטלפון פשוט נפל לי מהיד מהעייפות.</blockquote><figcaption>אבי, 51 · לא קורא בדרך כלל</figcaption></figure>
            <figure><blockquote>הספר מזיז משהו בלב, כי כל אחד חווה אי פעם בחייו תחושת מילכוד וייאוש, ופילס את דרכו בחזרה לשפיות, להגשמה, לשמחה.</blockquote><figcaption>מירי, 54</figcaption></figure>
          </div>
        </section>

        <section className="bookp-world" aria-labelledby="world-title">
          <p className="chapter-kicker">משוגעת בעולם</p>
          <h2 id="world-title">לאן היא כבר הגיעה</h2>
          <p className="bookp-world-sub">קוראות וקוראים שולחים לי את משוגעת מהמקומות שבהם קראו אותה.</p>
          <div className="bookp-world-grid">
            {readerPhotos.map((photo) => (
              <figure key={photo.src} className="polaroid">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.place || "\u00a0"}</figcaption>
              </figure>
            ))}
          </div>
          <div className="bookp-group">
            <p className="bookp-group-title">ואם את עוד לא בטוחה:</p>
            <p><a className="bookp-group-link" href="/mivchan">האם גם את משוגעת? · מבחן של שתי דקות ←</a></p>
          </div>
          <div className="bookp-group">
            <p className="bookp-group-title">יש גם קבוצה.</p>
            <p>קבוצת וואטסאפ קטנה לקוראות של ״משוגעת״. היא עוד מתגבשת, ואת מוזמנת להיות שם מההתחלה. בלי לחץ להגיב.</p>
            <a className="bookp-group-link" href="https://chat.whatsapp.com/I0EM5baXTnUECfft6XTBMX?mode=gi_t" target="_blank" rel="noopener noreferrer">להצטרפות לקבוצה ←</a>
          </div>
        </section>

        <section className="chapter-after" id="underground">
          <p className="chapter-kicker">הגרסה המחתרתית</p>
          <h2>לפני שהיא לומדת<br />להתנהג יפה.</h2>
          <p>הספר כפי שנכתב. לפני העריכה. לפני הליטוש. לפני הפילטרים.<br />גרסה מוגבלת, עותקים מוגבלים בהחלט, בהזמנה מוקדמת.</p>
          <a className="chapter-buy" href={PAYBOX} target="_blank" rel="noreferrer">להזמנת עותק · 111 ₪</a>
          <p className="bookp-kintsugi">הגוף הוא המפתח. העונג הוא השפה.<br />והמילים ממלאות את הסדקים <b>זהב</b>.</p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
