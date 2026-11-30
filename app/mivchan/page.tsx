import type { Metadata } from "next";
import Link from "@/components/plain-link";
import Quiz from "./quiz";

export const metadata: Metadata = {
  title: "האם גם את משוגעת? — מבחן בלתי מדעי בעליל",
  description: "12 שאלות. שתי דקות. ותעודה רשמית שאף מוסד לא הסכים לאשר.",
};

export default function MivchanPage() {
  return (
    <>
      <header className="inner-header mq-header">
        <Link className="article-brand" href="/" aria-label="מזל טוב סולומון — לדף הבית">
          <span className="name-logo"><img src="/images/mark-woman.png" alt="" aria-hidden="true" /><span><b>מזל טוב סולומון</b><small>החיים, בגוף ראשון</small></span></span>
        </Link>
        <nav aria-label="ניווט ראשי">
          <Link href="/book">הספר</Link>
          <Link href="/articles">הבלוג</Link>
          <a href="/about">מי אני</a>
        </nav>
      </header>
      <main className="mq-page">
        <Quiz />
      </main>
      <footer>
        <span>© מזל טוב סולומון</span>
        <span>החיים, בגוף ראשון</span>
        <Link href="/">חזרה לדף הבית</Link>
      </footer>
    </>
  );
}
