import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { articles } from "@/db/schema";
import { isArticleAdmin } from "@/lib/article-admin";
import { eq } from "drizzle-orm";

type ArticleInput = {
  id?: string;
  slug?: string;
  title?: string;
  category?: string;
  excerpt?: string;
  body?: string;
  heroWord?: string;
  readTime?: string;
  status?: "draft" | "published";
};

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validate(input: ArticleInput) {
  const article = {
    slug: clean(input.slug, 100).toLowerCase(),
    title: clean(input.title, 180),
    category: clean(input.category, 80),
    excerpt: clean(input.excerpt, 400),
    body: clean(input.body, 50_000),
    heroWord: clean(input.heroWord, 30),
    readTime: clean(input.readTime, 40),
    status: input.status === "published" ? "published" as const : "draft" as const,
  };

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    throw new Error("הכתובת הקצרה צריכה להיות באנגלית, במספרים ובמקפים בלבד.");
  }
  if (!article.title || !article.category || !article.excerpt || !article.body) {
    throw new Error("יש למלא כותרת, נושא, הוק ותוכן.");
  }
  if (!article.heroWord) article.heroWord = "מילים";
  if (!article.readTime) article.readTime = "5 דקות קריאה";
  return article;
}

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!isArticleAdmin(user)) {
    return Response.json({ error: "אין הרשאה לערוך מאמרים." }, { status: 403 });
  }

  try {
    const input = (await request.json()) as ArticleInput;
    const value = validate(input);
    const now = new Date().toISOString();
    const db = getDb();

    if (input.id) {
      const existing = await db.select().from(articles).where(eq(articles.id, input.id)).limit(1);
      if (!existing[0]) return Response.json({ error: "המאמר לא נמצא." }, { status: 404 });

      await db.update(articles).set({
        ...value,
        updatedAt: now,
        publishedAt: value.status === "published" ? existing[0].publishedAt ?? now : null,
      }).where(eq(articles.id, input.id));

      return Response.json({ ok: true, id: input.id });
    }

    const id = crypto.randomUUID();
    await db.insert(articles).values({
      id,
      ...value,
      createdAt: now,
      updatedAt: now,
      publishedAt: value.status === "published" ? now : null,
    });
    return Response.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "לא הצלחנו לשמור את המאמר.";
    const duplicate = message.toLowerCase().includes("unique");
    return Response.json(
      { error: duplicate ? "הכתובת הקצרה כבר נמצאת בשימוש." : message },
      { status: 400 },
    );
  }
}
