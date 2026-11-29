"use client";

import { useMemo, useState } from "react";
import type { Article } from "@/db/schema";

const emptyArticle = {
  id: "",
  slug: "",
  title: "",
  category: "גוף, רצון ועונג",
  excerpt: "",
  body: "",
  heroWord: "מילים",
  readTime: "5 דקות קריאה",
  status: "draft" as const,
};

type EditorArticle = typeof emptyArticle | Article;

export default function ArticleEditor({ initialArticles }: { initialArticles: Article[] }) {
  const [articles, setArticles] = useState(initialArticles);
  const [selectedId, setSelectedId] = useState("");
  const selected = useMemo<EditorArticle>(
    () => articles.find((article) => article.id === selectedId) ?? emptyArticle,
    [articles, selectedId],
  );
  const [form, setForm] = useState<EditorArticle>(selected);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function choose(article?: Article) {
    setSelectedId(article?.id ?? "");
    setForm(article ?? emptyArticle);
    setMessage("");
  }

  function update(field: keyof EditorArticle, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save(status: "draft" | "published") {
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/articles", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, status }),
      });
      const result = await response.json() as { ok?: boolean; id?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "לא הצלחנו לשמור.");
      const now = new Date().toISOString();
      const saved: Article = {
        id: result.id ?? form.id,
        slug: form.slug,
        title: form.title,
        category: form.category,
        excerpt: form.excerpt,
        body: form.body,
        heroWord: form.heroWord,
        readTime: form.readTime,
        status,
        createdAt: "createdAt" in form ? form.createdAt : now,
        updatedAt: now,
        publishedAt: status === "published" ? ("publishedAt" in form ? form.publishedAt : now) ?? now : null,
      };
      setArticles((current) => [saved, ...current.filter((article) => article.id !== saved.id)]);
      setSelectedId(saved.id);
      setForm(saved);
      setMessage(status === "published" ? "המאמר פורסם בהצלחה." : "הטיוטה נשמרה.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "לא הצלחנו לשמור.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-workspace">
      <aside className="admin-list">
        <button className="admin-new" type="button" onClick={() => choose()}>+ מאמר חדש</button>
        <div className="admin-existing-note">
          <strong>2 מאמרים קיימים</strong>
          <a href="/articles/hamitos-shel-lihyot-normalit" target="_blank">המיתוס של להיות נורמלית</a>
          <a href="/articles/kama-makom-la-naim" target="_blank">כמה מקום יש למה שנעים?</a>
        </div>
        {articles.map((article) => (
          <button className={article.id === selectedId ? "active" : ""} key={article.id} type="button" onClick={() => choose(article)}>
            <span>{article.status === "published" ? "פורסם" : "טיוטה"}</span>
            <strong>{article.title}</strong>
          </button>
        ))}
      </aside>

      <section className="admin-editor">
        <div className="admin-editor-heading">
          <div><span>{form.id ? "עריכת מאמר" : "מאמר חדש"}</span><h2>{form.title || "מה תרצי לכתוב היום?"}</h2></div>
          {form.id && <a href={`/articles/${form.slug}${form.status === "draft" ? "?preview=1" : ""}`} target="_blank">תצוגה מקדימה ↗</a>}
        </div>

        <div className="admin-fields">
          <label className="admin-field-wide"><span>כותרת המאמר</span><input value={form.title} onChange={(event) => update("title", event.target.value)} /></label>
          <label><span>נושא</span><input value={form.category} onChange={(event) => update("category", event.target.value)} /></label>
          <label><span>זמן קריאה</span><input value={form.readTime} onChange={(event) => update("readTime", event.target.value)} /></label>
          <label><span>כתובת קצרה באנגלית</span><input dir="ltr" placeholder="my-new-article" value={form.slug} onChange={(event) => update("slug", event.target.value)} /></label>
          <label><span>המילה הגדולה בעיצוב</span><input value={form.heroWord} onChange={(event) => update("heroWord", event.target.value)} /></label>
          <label className="admin-field-wide"><span>ההוק שיופיע בעמוד המאמרים</span><textarea rows={3} value={form.excerpt} onChange={(event) => update("excerpt", event.target.value)} /></label>
          <label className="admin-field-wide"><span>תוכן המאמר</span><small>פסקה חדשה: השאירי שורה ריקה · כותרת ביניים: התחילי ב־## · ציטוט: התחילי ב־&gt;</small><textarea className="admin-body-input" rows={24} value={form.body} onChange={(event) => update("body", event.target.value)} /></label>
        </div>

        <div className="admin-actions">
          <button type="button" disabled={saving} onClick={() => save("draft")}>שמירת טיוטה</button>
          <button className="admin-publish" type="button" disabled={saving} onClick={() => save("published")}>{saving ? "שומרת…" : "פרסום באתר"}</button>
          {message && <p role="status">{message}</p>}
        </div>
      </section>
    </div>
  );
}
