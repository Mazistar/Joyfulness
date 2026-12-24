import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/plain-link";

import SiteHeader from "@/app/site-header";
import SiteFooter from "@/app/site-footer";

export const metadata: Metadata = {
  title: "הרצאות וסדנאות — מזל טוב סולומון",
  description: "הרצאה על עונג, הרצאת סלון על הספר משוגעת, סדנת גבולות ועונג ומפגש שיח פתוח. לערבי סלון, מועדוני קריאה, קהילות וקבוצות פרטיות.",
};

const wa = (text: string) => `https://wa.me/972548197733?text=${encodeURIComponent(text)}`;

const SAY = [
  "לאן נעלמה התשוקה?",
  "הילדה הטובה שכבר ממש עייפה.",
  "דייטים, אהבה ומיניות באמצע החיים.",
  "מה עושים כשהחיים שבניתי כבר לא מתאימים לי?",
  "היחסים שלי עם הגוף המשתנה שלי.",
  "מונוגמיה, פוליאמוריה וכל מה שביניהן.",
  "מה בא לי להיות כשאהיה גדולה, עכשיו כשאני כבר גדולה?",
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
            <p>על כל הדברים שאנחנו מרגישות, חושבות, מדמיינות, ולפעמים מופתעות לגלות שעוד מישהי מרגישה בדיוק כמונו.</p>
            <p>אני מזמינה אתכן למפגשים שמשלבים סיפורים אישיים, ידע, התנסות, שיחה פתוחה והומור. לפעמים גם על דברים שממש לא מצחיקים.</p>
            <p className="tk-note">כתוב בלשון נקבה. גם גברים מוזמנים.<br />בכל המפגשים, נסיעות מעבר לאזור המרכז בתוספת תשלום.</p>
          </div>
          <figure>
            <Image src="/images/mazi-with-book.webp" alt="מזל טוב סולומון מחייכת בכורסה כחולה, בשמלת קטיפה בורדו, מחזיקה את הספר משוגעת" width={1300} height={1844} priority sizes="(max-width: 820px) 100vw, 44vw" />
          </figure>
        </section>

        <section className="tk-item tk-wine" aria-labelledby="tk-pleasure">
          <div className="tk-in">
            <header>
              <p className="tk-kind">הרצאה</p>
              <h2 id="tk-pleasure">עונג כדרך לחופש</h2>
              <p className="tk-sub">במשך שנים ידעתי להסביר מצוין למה אני סובלת.<br />כששאלו אותי מה מענג אותי, הייתי צריכה לחשוב על זה.</p>
            </header>
            <div className="tk-body">
              <details>
                <summary><span className="tk-open">לקרוא עוד</span><span className="tk-close">לסגור</span></summary>
                <div>
                  <p><strong>והאמת היא שהשאלה הזאת שינתה את חיי.</strong></p>
                  <p>מה היה קורה אם היינו משקיעות בלחקור את העונג שלנו את אותה מידת סקרנות שאנחנו משקיעות בלחקור את הכאב שלנו?</p>
                  <p>מה הקשר בין היכולת שלנו לחוות עונג לבין הבחירות שאנחנו עושות בחיים? למה לפעמים קל לנו יותר לתת מאשר לקבל? ולמה אפילו כשכבר יש לנו זמן לעצמנו, אנחנו מתקשות ליהנות ממנו?</p>
                  <p>בהרצאה נצא למסע בין הגוף לתודעה, בין ההרגלים שפיתחנו לאורך החיים לבין האפשרויות שעוד פתוחות בפנינו.</p>
                  <p>נכיר את הרבדים השונים של העונג, את הקשר בין עונג לרצון, ליצירתיות ולחופש הבחירה, ונגלה איך אפשר להיעזר במה שמענג אותנו כדי להתחיל ליצור את העתיד שאנחנו רוצות לחיות בו.</p>
                  <p>ואולי גם לפגוש, כבר עכשיו, את האישה שאנחנו בדרך להיות.</p>
                </div>
              </details>
              <p className="tk-fit">מתאים לקהילות, ימי נשים, ריטריטים וערבי תוכן.</p>
              <dl>
                <div><dt>משך</dt><dd>60 דקות, ועוד זמן לשאלות</dd></div>
                <div><dt>משתתפות</dt><dd>עד 30 <small>מעבר לזה בתיאום</small></dd></div>
                <div><dt>מחיר</dt><dd>2,200 ₪ <small>כולל מע״מ</small></dd></div>
              </dl>
              <Book label="להזמנת ההרצאה" text="היי מזל טוב, הגעתי מהאתר. אשמח להזמין את ההרצאה על עונג" />
            </div>
          </div>
        </section>

        <section className="tk-item" aria-labelledby="tk-story">
          <div className="tk-in">
            <header>
              <p className="tk-kind">הרצאת סלון על הספר</p>
              <h2 id="tk-story">משוגעת. הסיפור שלי.</h2>
              <p className="tk-sub">עונג, מיניות, אהבה מחוץ לתבנית, ומה שביניהם.</p>
            </header>
            <div className="tk-body">
              <p className="tk-out">בסיום ההרצאה נפתח את השיחה לשאלות.<br /><strong>כן, גם לשאלות האלה.</strong></p>
              <details>
                <summary><span className="tk-open">לקרוא עוד</span><span className="tk-close">לסגור</span></summary>
                <div>
                  <p>איך מצאתי את עצמי, אישה באמצע החיים, אמא לשני ילדים, מתחילה הכול מחדש?<br />ואיך מכל זה יצא ספר?</p>
                  <p>במפגש אינטימי אני מקריאה קטעים מתוך הרומן ״משוגעת״ ומספרת את הסיפור שמאחורי הסיפור.</p>
                  <p>על הניסיון להיות נורמלית ועל המחיר ששילמתי עליו. על אהבה, קנאה, תשוקה ומערכות יחסים מחוץ לתבנית. על הגוף שלי, שבמשך שנים היה מקום שממנו רציתי להיעלם, ועל הדרך שבה הפך למקום שרציתי לחזור אליו.</p>
                  <p>וגם על מה שקורה כשאישה מחליטה לכתוב את כל מה שאומרים לה שעדיף שתשמור לעצמה.</p>
                </div>
              </details>
              <p className="tk-fit">מתאים לערבי סלון, מועדוני קריאה, חוגי בית, קהילות וקבוצות פרטיות.</p>
              <dl>
                <div><dt>משך</dt><dd>50 דקות, ועוד כחצי שעה לשיחה ושאלות</dd></div>
                <div><dt>מחיר</dt><dd>1,800 ₪ <small>כולל מע״מ</small></dd></div>
              </dl>
              <Book label="בא לי לארח את משוגעת" text="היי מזל טוב, הגעתי מהאתר. בא לי לארח את ההרצאה ״משוגעת. הסיפור שלי״" />
            </div>
          </div>
        </section>

        <section className="tk-item tk-petrol" aria-labelledby="tk-workshop">
          <div className="tk-in">
            <header>
              <p className="tk-kind">סדנה חווייתית</p>
              <h2 id="tk-workshop">גבולות ועונג</h2>
              <p className="tk-sub">כמה פעמים אמרת כן, ורק בדרך הביתה הבנת שממש לא בא לך?</p>
            </header>
            <div className="tk-body">
              <p className="tk-out">לפעמים הגוף שלנו כבר יודע. הבטן מתכווצת קצת. הנשימה נעצרת. משהו בתוכנו מבקש להתרחק.<br />ואנחנו מחייכות ואומרות, <strong>״בטח, בכיף״.</strong></p>
              <details>
                <summary><span className="tk-open">לקרוא עוד</span><span className="tk-close">לסגור</span></summary>
                <div>
                  <p>בסדנה נלמד להכיר את השפה הפרטית של הגוף שלנו. את האיתותים הקטנים שמספרים לנו מתי נעים לנו, מתי אנחנו רוצות עוד, מתי מספיק ומתי אנחנו פשוט עוד לא יודעות.</p>
                  <p>דרך תרגילים אישיים, בזוגות ובקבוצות קטנות, נתנסה בהקשבה לעצמנו בנוכחות אדם אחר.</p>
                  <ul className="tk-list">{ASK.map((q) => <li key={q}>{q}</li>)}</ul>
                  <p>נבדוק מה קורה ליכולת שלנו להתמסר וליהנות כשאנחנו סומכות על עצמנו שנדע לעצור.</p>
                  <p>כל אחת בוחרת את מידת ההשתתפות שלה לאורך המפגש. אפשר גם להתבונן, לנוח ולשנות את הדעה תוך כדי.<br />בעצם, זה חלק מהתרגול.</p>
                </div>
              </details>
              <p><strong>יש תרגילים עם מגע, והמגע תמיד לבחירתך.</strong> אפשר לעשות את כל הסדנה גם בלעדיו.</p>
              <dl>
                <div><dt>משך</dt><dd>שעה וחצי</dd></div>
                <div><dt>מחיר</dt><dd>1,950 ₪ <small>כולל מע״מ</small></dd></div>
              </dl>
              <Book label="בא לי להתנסות" text="היי מזל טוב, הגעתי מהאתר. בא לי לשמוע על הסדנה ״גבולות ועונג״" />
            </div>
          </div>
        </section>

        <section className="tk-item tk-cash" aria-labelledby="tk-circle">
          <div className="tk-in">
            <header>
              <p className="tk-kind">מפגש שיח</p>
              <h2 id="tk-circle">לדבר על מה שלא מדברות עליו</h2>
              <p className="tk-sub">יש משהו שקורה כשאישה אחת בחדר אומרת בקול את מה שכולן חשבו שהן היחידות שמרגישות.</p>
            </header>
            <div className="tk-body">
              <p className="tk-out">אפשר לדבר, למשל, על<br /><strong>״אני אוהבת אותו. לא בא לי.״</strong></p>
              <details>
                <summary><span className="tk-open">לקרוא עוד</span><span className="tk-close">לסגור</span></summary>
                <div>
                  <p>משהו בגוף נרגע.<br />ופתאום יש על מה לדבר.</p>
                  <p>מפגש אינטימי, פתוח ומונחה, סביב נושא שמסקרן או מעסיק אתכן. אני מביאה סיפורים, שאלות, קטעים מהספר ונקודות מבט מתוך העולם שלי, ואתן מביאות את עצמכן.</p>
                  <p>ואפשר לדבר גם על…</p>
                  <ul className="tk-list">{SAY.map((q) => <li key={q}>{q}</li>)}</ul>
                  <p>ואפשר גם לבחור יחד נושא אחר.</p>
                </div>
              </details>
              <dl>
                <div><dt>משך</dt><dd>לפי אופי הקבוצה</dd></div>
                <div><dt>מחיר</dt><dd>1,480 ₪ <small>כולל מע״מ</small></dd></div>
              </dl>
              <Book label="יש לי נושא שבא לי לדבר עליו" text="היי מזל טוב, הגעתי מהאתר. יש לי נושא שבא לי לדבר עליו במפגש שיח" />
            </div>
          </div>
        </section>

        <section className="tk-me" aria-labelledby="tk-me">
          <h2 id="tk-me">ומי אני?</h2>
          <p>אני מזל טוב סולומון. סופרת, מנחת סדנאות, מרצה ומלווה נשים בקליניקה שלי ברחובות. מלמדת בקורס בינלאומי למנהיגות ויצירת עתיד ומחברת הרומן ״משוגעת״.</p>
          <p>כבר שנים אני חוקרת את הקשר בין גוף, עונג, מיניות, תודעה והיכולת שלנו ליצור שינוי בחיים.</p>
          <p>אני מביאה איתי למפגשים את מה שלמדתי, את מה שחקרתי ואת מה שחוויתי על בשרי.</p>
          <p>יש לי חיבה מיוחדת לשאלות שמביך לשאול, לשיחות שמתארכות הרבה מעבר למה שתכננו, ולרגע הזה שבו מישהי אומרת לי בהקלה:</p>
          <blockquote>״וואי, חשבתי שרק אני ככה.״</blockquote>
          <Link href="/about">עוד קצת עליי ←</Link>
        </section>

        <section className="tk-end" aria-labelledby="tk-end">
          <h2 id="tk-end">אז איפה נפגשות?</h2>
          <p>בסלון שלכן, בקהילה, בריטריט או בערב שבא לכן לעשות בו משהו קצת אחר.</p>
          <p>ספרי לי מי אתן, כמה אתן ומה מתחשק לכן שיקרה במפגש.<br />נחשוב יחד מה יתאים לכן.</p>
          <Book label="בואי נדבר" text="היי מזל טוב, הגעתי מעמוד ההרצאות והסדנאות באתר. בא לי לספר לך על הקבוצה שלנו" />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
