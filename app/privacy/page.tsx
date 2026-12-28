import type { Metadata } from "next";
import SiteHeader from "@/app/site-header";

// Facts checked in the code and on the live site, 28.12.2026: emails go to MailerLite (app/subscribe-form.tsx);
// questionnaire answers become a letter in app/api/report and are not stored; no cookies are set;
// Cloudflare Web Analytics and Google Fonts load on every page. Update this page when any of that changes.
export const metadata: Metadata = {
  title: "פרטיות — מזל טוב סולומון",
  description: "מה קורה למייל שלך ולתשובות שלך באתר של מזל טוב סולומון.",
};

const WA = `https://wa.me/972548197733?text=${encodeURIComponent("היי מזל טוב, יש לי שאלה על הפרטיות באתר")}`;

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader className="inner-header" />
      <main className="legal-page">
        <h1>מה קורה עם מה שאת משאירה כאן</h1>
        <p className="legal-lead">בקצרה: אני שומרת רק את המייל שלך, ורק אם נתת לי אותו. אני לא מוכרת אותו לאף אחד.</p>

        <h2>מי אחראית על המידע</h2>
        <p>אני, מזל טוב סולומון, בעלת האתר meshugaat.com. לכל שאלה על פרטיות אפשר <a href={WA} target="_blank" rel="noreferrer">לכתוב לי בוואטסאפ, 054-8197733</a>.</p>

        <h2>המייל שלך</h2>
        <p>כשאת נרשמת, אני משתמשת בכתובת שלך כדי לשלוח לך את מה שביקשת, ומדי פעם מכתב ממני, שיכול לכלול גם הזמנה למפגש, להרצאה או לספר. הכתובת נשמרת ב-MailerLite, השירות שדרכו אני שולחת מיילים, והוא פועל מחוץ לישראל.</p>
        <p>את לא חייבת לתת לי מייל, לפי חוק או בכלל. אם לא תתני, פשוט לא אוכל לשלוח לך. כל שאר האתר פתוח.</p>
        <p>הכתובת נשמרת עד שתבקשי לצאת. אפשר להסיר את עצמך בקישור שבתחתית כל מייל, או לכתוב לי.</p>

        <h2>התשובות שלך בשאלונים</h2>
        <p>התשובות במכתב ובמבחן ״גם את משוגעת״ משמשות רק כדי להכין לך את התוצאה באותו רגע. הן לא נשמרות באתר, ואני לא רואה אותן.</p>

        <h2>וואטסאפ</h2>
        <p>הכפתורים פותחים וואטסאפ עם הודעה מוכנה. שום דבר לא נשלח עד שאת שולחת. מה ששלחת נשאר בשיחה בינינו, וחלים עליו גם תנאי הפרטיות של וואטסאפ.</p>

        <h2>מה קורה מאחורי הקלעים</h2>
        <p>האתר לא שומר עוגיות (cookies) ואין בו פיקסלים של פרסום. Cloudflare, שמארחת את האתר, סופרת כניסות ומודדת מהירות. הפונטים נטענים מ-Google. כדי להציג לך את העמוד, שתי החברות מקבלות פרטים טכניים כמו כתובת IP וסוג הדפדפן.</p>

        <h2>הזכויות שלך</h2>
        <p>אפשר לבקש לראות את המידע שיש לי עלייך, לתקן אותו או למחוק אותו. כתבי לי ואטפל בזה. אם משהו לא נפתר בינינו, אפשר לפנות לרשות להגנת הפרטיות.</p>

        <p className="legal-date">עודכן: 28 בדצמבר 2026</p>
      </main>
    </>
  );
}
