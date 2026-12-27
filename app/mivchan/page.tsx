import type { Metadata } from "next";
import Link from "@/components/plain-link";
import Quiz from "./quiz";

import SiteHeader from "@/app/site-header";
export const metadata: Metadata = {
  title: "האם גם את משוגעת? — מבחן בלתי מדעי בעליל",
  description: "12 שאלות. שתי דקות. ותעודה רשמית שאף מוסד לא הסכים לאשר.",
};

export default function MivchanPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playpen+Sans+Hebrew:wght@400;600&display=swap" precedence="default" />
      <SiteHeader className="inner-header mq-header" />
      <main id="main" tabIndex={-1} className="mq-page">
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
