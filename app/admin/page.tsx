import Image from "next/image";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { articles } from "@/db/schema";
import { requireArticleAdmin } from "@/lib/article-admin";
import ArticleEditor from "./article-editor";
import Link from "@/components/plain-link";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireArticleAdmin("/admin");
  const savedArticles = await getDb().select().from(articles).orderBy(desc(articles.updatedAt));

  return (
    <main className="admin-page">
      <header className="admin-header">
        <Link href="/"><Image className="brand-logo" src="/images/joyfulness-logo.png" alt="Joyfulness" width={2172} height={724} priority /></Link>
        <div><span>מערכת התוכן של מזי</span><strong>שלום, {user.fullName ?? "מזי"}</strong></div>
        <a href="/articles" target="_blank">לצפייה באתר ↗</a>
      </header>
      <section className="admin-intro">
        <p>הסטודיו למילים שלך</p>
        <h1>לכתוב. לשמור.<br /><em>לפרסם כשמרגיש נכון.</em></h1>
      </section>
      <ArticleEditor initialArticles={savedArticles} />
    </main>
  );
}
