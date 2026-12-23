import Link from "@/components/plain-link";
import SiteHeader from "@/app/site-header";
import SiteFooter from "@/app/site-footer";
import { WORLDS, worldHref } from "@/lib/worlds";

export const metadata = { title: "העמוד הזה הלך לאיבוד · מזל טוב סולומון" };

export default function NotFound() {
  return (
    <>
      <SiteHeader className="inner-header" />
      <main className="o-page o-404">
        <h1>העמוד הזה הלך לאיבוד.</h1>
        <p>קורה גם לטובות שבינינו. אולי הכתובת השתנתה, אולי פשוט הגעת לכאן במקרה. בואי נחזור למקום שמחכה לך.</p>
        <nav aria-label="לאן ממשיכים">
          <Link href="/">לעמוד הבית</Link>
          {WORLDS.map((w) => <Link key={w.slug} href={worldHref(w)}>{w.title}</Link>)}
          <Link href="/articles">כל המאמרים</Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
