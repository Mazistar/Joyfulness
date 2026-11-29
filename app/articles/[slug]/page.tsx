import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { articles } from "@/db/schema";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { isArticleAdmin } from "@/lib/article-admin";
import { ArticleContent } from "@/lib/article-content";

export const dynamic = "force-dynamic";

async function findArticle(slug: string) {
  const result = await getDb().select().from(articles).where(eq(articles.slug, slug)).limit(1);
  return result[0] ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) return { title: "מאמר — Joyfulness" };
  return { title: `${article.title} — Joyfulness`, description: article.excerpt };
}

export default async function ManagedArticlePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ preview?: string }> }) {
  const { slug } = await params;
  const { preview } = await searchParams;
  const article = await findArticle(slug);
  if (!article) notFound();

  if (article.status !== "published") {
    const user = await getChatGPTUser();
    if (preview !== "1" || !isArticleAdmin(user)) notFound();
  }

  return (
    <>
      <header className="inner-header article-header">
        <a className="article-brand" href="/" aria-label="Joyfulness — לדף הבית"><Image className="brand-logo" src="/images/joyfulness-logo.png" alt="Joyfulness" width={2172} height={724} priority /></a>
        <nav aria-label="ניווט ראשי"><a href="/articles">כל המאמרים</a><a href="/#questionnaire">השאלון</a><a href="/#book">משוגעת</a></nav>
      </header>
      <main className="article-page">
        <article>
          {article.status === "draft" && <div className="article-draft-banner">תצוגה מקדימה של טיוטה</div>}
          <header className="article-hero">
            <p className="article-meta">{article.category} · {article.readTime}</p>
            <h1>{article.title}</h1>
            <p className="article-deck">{article.excerpt}</p>
            <div className="article-hero-mark" aria-hidden="true"><span>{article.heroWord}</span></div>
          </header>
          <div className="article-body"><ArticleContent body={article.body} /></div>
          <footer className="article-author">
            <div className="author-mark" aria-hidden="true">מ</div>
            <div><span>כתבה</span><h2>מזל טוב סולומון</h2><p>יוצרת Joyfulness ומחברת הספר ״משוגעת״. כותבת ומלווה נשים בחזרה אל הגוף, הרצון ומה שעושה להן טוב.</p></div>
          </footer>
          <section className="article-cta"><p className="kicker">אם משהו כאן נגע בך</p><h2>אולי הגיע הזמן לבדוק<br />איזה ״כן״ שייך לך.</h2><p>עשר שאלות קצרות. בסוף יחכה לך דוח אישי שיחבר בעדינות בין התשובות שלך.</p><a className="button button-light" href="/#questionnaire">למסע הקצר אל ה״כן״ וה״לא״ שלי</a></section>
        </article>
      </main>
      <footer><span>© Joyfulness</span><span>מרחב אנושי · עדין · לא שיפוטי</span><a href="/articles">לכל המאמרים</a></footer>
    </>
  );
}
