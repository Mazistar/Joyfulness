import type { Metadata } from "next";
import Link from "@/components/plain-link";
import SiteHeader from "@/app/site-header";
import SiteFooter from "@/app/site-footer";

// DRAFT for Mazi's approval — not legal advice. Facts checked in the code on 23.12.2026:
// emails go to MailerLite (subscribe-form.tsx); questionnaire answers are turned into a letter on the server
// (app/api/report) and are not written to any database.
export const metadata: Metadata = {
  title: "פרטיות · מזל טוב סולומון",
  description: "מה קורה למייל שלך ולתשובות שלך באתר של מזל טוב סולומון.",
  robots: { index: false },
};

export default function Privacy() {
  return (
    <>
      <SiteHeader className="inner-header" />
      <main className="o-page">
        <p className="o-draft">טיוטה לאישור מזל. לא פורסם.</p>
        <h1>מה קורה עם מה שאת משאירה כאן</h1>
        <p>בקצרה: אני שומרת רק את מה שצריך כדי לכתוב לך, ולא מוכרת ולא מעבירה את זה לאף אחד.</p>

        <h2>המייל שלך</h2>
        <p>כשאת נרשמת לפרק הראשון או למכתבים, כתובת המייל נשמרת אצל MailerLite, השירות שדרכו אני שולחת מיילים. אני משתמשת בה רק כדי לשלוח לך את מה שביקשת, ומדי פעם מכתב ממני. בתחתית כל מייל יש קישור לעזיבה, ואפשר גם לכתוב לי ואמחק.</p>

        <h2>התשובות שלך בשאלונים</h2>
        <p>התשובות במכתב וב״האם גם את משוגעת?״ משמשות רק כדי לכתוב לך את התוצאה ברגע. הן לא נשמרות באתר ולא נשלחות אליי.</p>

        <h2>וואטסאפ</h2>
        <p>כפתורי ״בואי נכיר״ פותחים וואטסאפ עם הודעה מוכנה. ההודעה לא נשלחת עד שאת שולחת אותה בעצמך.</p>

        <h2>רוצה שאמחק משהו?</h2>
        <p>כתבי לי ואמחק את המייל שלך מהרשימה. <Link href="/">חזרה לעמוד הבית</Link></p>
      </main>
      <SiteFooter />
    </>
  );
}
