import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/plain-link";

import SiteHeader from "@/app/site-header";
import SiteFooter from "@/app/site-footer";

export const metadata: Metadata = {
  title: "הרצאות וסדנאות — מזל טוב סולומון",
  description: "הרצאת סלון על הספר משוגעת, סדנת גבולות ועונג ומפגש שיח פתוח. לערבי סלון, מועדוני קריאה, קהילות וקבוצות פרטיות.",
};

const wa = (text: string) => `https://wa.me/972548197733?text=${encodeURIComponent(text)}`;

const SAY = [
  "אני אוהבת אותו. לא בא לי.",
  "לאן נעלמה התשוקה?",
  "הילדה הטובה שכבר ממש עייפה.",
  "דייטים, אהבה ומיניות באמצע החיים.",
];

const ASK = [
  "איך מרגיש ה״כן״ שלי?",
  "איך אני יודעת שאני רוצה משהו, ולא רק רוצה שמישהו אחר יהיה מרוצה?",
  "מה קורה לי כשאני מבקשת בדיוק את מה שנעים לי?",
  "האם מותר לי להפסיק משהו שביקשתי בעצמי?",
  "כמה עונג אני מרשה לעצמי לקבל?",
];

function Book({ text, label }: { text: string; label: string }) {
  return (
    <a className="tk-btn" href={wa(text)} target="_blank" rel="noreferrer">
      {label} ← <small>נפתח בוואטסאפ</small>
    </a>
  );
}

export default function TalksPage() {
  return (
    <>
      <SiteHeader className="inner-header" />

      <main className="tk">
        <section className="tk-hero" aria-labelledby="tk-title">
          <div>
            <p className="tk-kind">הרצאות וסדנאות</p>
            <h1 id="tk-title">יש דברים שממש כדאי <strong>לדבר עליהם.</strong></h1>
            <p className="tk-lead">על עונג. על מיניות. על גבולות.<br />על החופש לרצות ועל האומץ לשנות את דעתנו.</p>
            <p>סיפורים אישיים, שיחה פתוחה והומור. לפעמים גם על דברים שממש לא מצחיקים.</p>
            <p className="tk-note">כתוב בלשון נקבה. גם גברים מוזמנים.</p>
          </div>
          <figure>
            <Image src="/images/mazi-bar-mirror.webp" alt="מזל טוב סולומון בשמלה ירוקה, מדברת עם הבבואה שלה במראה גדולה" width={1600} height={1337} priority sizes="(max-width: 820px) 100vw, 44vw" />
          </figure>
        </section>

        <section className="tk-item tk-wine" aria-labelledby="tk-story">
          <div className="tk-in">
            <header>
              <p className="tk-kind">הרצאת סלון על הספר</p>
              <h2 id="tk-story">משוגעת. הסיפור שלי.</h2>
              <p className="tk-sub">עונג, מיניות, אהבה מחוץ לתבנית, ומה שביניהם.</p>
            </header>
            <div className="tk-body">
              <p>איך מצאתי את עצמי, אישה באמצע החיים, אמא לשני ילדים, מתחילה הכול מחדש?<br />ואיך מכל זה יצא ספר?</p>
              <p>במפגש אינטימי אני מקריאה קטעים מ״משוגעת״ ומספרת את הסיפור שמאחורי הסיפור.</p>
              <p>על הניסיון להיות נורמלית, ועל המחיר ששילמתי עליו. על אהבה, קנאה ותשוקה. על הגוף שלי, ששנים רציתי להיעלם ממנו, ועל הדרך חזרה אליו.</p>
              <p>בסוף פותחים לשאלות.<br /><strong>כן, גם לשאלות האלה.</strong></p>
              <p className="tk-fit">לערבי סלון, מועדוני קריאה, חוגי בית, קהילות וקבוצות פרטיות.</p>
              <dl>
                <div><dt>משך</dt><dd>50 דקות, ועוד כחצי שעה לשאלות</dd></div>
                <div><dt>מחיר</dt><dd>1,800 ₪ <small>כולל מע״מ</small></dd></div>
              </dl>
              <Book label="בא לי לארח את משוגעת" text="היי מזל טוב, הגעתי מהאתר. בא לי לארח את ההרצאה ״משוגעת. הסיפור שלי״" />
            </div>
          </div>
        </section>

        <section className="tk-item" aria-labelledby="tk-workshop">
          <div className="tk-in">
            <header>
              <p className="tk-kind">סדנה חווייתית</p>
              <h2 id="tk-workshop">גבולות ועונג</h2>
              <p className="tk-sub">כמה פעמים אמרת כן, ורק בדרך הביתה הבנת שממש לא בא לך?</p>
            </header>
            <div className="tk-body">
              <p>לפעמים הגוף כבר יודע. הבטן מתכווצת קצת. הנשימה נעצרת. משהו בתוכנו מבקש להתרחק.</p>
              <p>ואנחנו מחייכות ואומרות, <strong>״בטח, בכיף״.</strong></p>
              <p>בסדנה נכיר את האיתותים הקטנים שמספרים לנו מתי נעים, מתי בא לנו עוד, מתי מספיק, ומתי אנחנו פשוט עוד לא יודעות. בתרגילים אישיים, בזוגות ובקבוצות קטנות.</p>
              <ul className="tk-list">{ASK.map((q) => <li key={q}>{q}</li>)}</ul>
              <p>כל אחת בוחרת כמה להשתתף. אפשר גם להתבונן, לנוח ולשנות את הדעה תוך כדי.<br />בעצם, זה חלק מהתרגול.</p>
              <dl>
                <div><dt>משך</dt><dd>שעה וחצי</dd></div>
                <div><dt>מחיר</dt><dd>1,950 ₪ <small>כולל מע״מ</small></dd></div>
              </dl>
              <Book label="בא לי להתנסות" text="היי מזל טוב, הגעתי מהאתר. בא לי לשמוע על הסדנה ״גבולות ועונג״" />
            </div>
          </div>
        </section>

        <section className="tk-item tk-petrol" aria-labelledby="tk-circle">
          <div className="tk-in">
            <header>
              <p className="tk-kind">מפגש שיח</p>
              <h2 id="tk-circle">לדבר על מה שלא מדברות עליו</h2>
              <p className="tk-sub">יש משהו שקורה כשאישה אחת בחדר אומרת בקול את מה שכולן חשבו שרק הן מרגישות.</p>
            </header>
            <div className="tk-body">
              <p>משהו בגוף נרגע. ופתאום יש על מה לדבר.</p>
              <p>אני מביאה סיפורים, שאלות וקטעים מהספר. אתן מביאות את עצמכן. אפשר לדבר על:</p>
              <ul className="tk-list">{SAY.map((q) => <li key={q}>{q}</li>)}</ul>
              <p>ואפשר גם לבחור יחד נושא אחר.</p>
              <dl>
                <div><dt>משך</dt><dd>לפי הקבוצה</dd></div>
                <div><dt>מחיר</dt><dd>1,480 ₪ <small>כולל מע״מ</small></dd></div>
              </dl>
              <Book label="יש לי נושא שבא לי לדבר עליו" text="היי מזל טוב, הגעתי מהאתר. יש לי נושא שבא לי לדבר עליו במפגש שיח" />
            </div>
          </div>
        </section>

        <section className="tk-me" aria-labelledby="tk-me">
          <h2 id="tk-me">ומי אני?</h2>
          <p>אני מזל טוב סולומון. סופרת, מנחת סדנאות, מרצה ומלווה נשים בקליניקה שלי ברחובות. כתבתי את ״משוגעת״.</p>
          <p>יש לי חיבה מיוחדת לשאלות שמביך לשאול, לשיחות שמתארכות הרבה מעבר למה שתכננו, ולרגע הזה שבו מישהי אומרת לי בהקלה:</p>
          <blockquote>״וואי, חשבתי שרק אני ככה.״</blockquote>
          <Link href="/about">עוד קצת עליי ←</Link>
        </section>

        <section className="tk-end" aria-labelledby="tk-end">
          <h2 id="tk-end">אז איפה נפגשות?</h2>
          <p>בסלון שלכן, בקהילה, במועדון הקריאה, או בערב שבא לכן לעשות בו משהו קצת אחר.</p>
          <p>ספרי לי מי אתן, כמה אתן ומה מתחשק לכן שיקרה. נחשוב יחד מה מתאים.</p>
          <Book label="בואי נדבר" text="היי מזל טוב, הגעתי מעמוד ההרצאות והסדנאות באתר. בא לי לספר לך על הקבוצה שלנו" />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
