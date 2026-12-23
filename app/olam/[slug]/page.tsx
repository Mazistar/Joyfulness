import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/plain-link";
import SiteHeader from "@/app/site-header";
import SiteFooter from "@/app/site-footer";
import { ITEMS, WHY, WORLDS, meetHref, worldHref } from "@/lib/worlds";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WORLDS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = WORLDS.find((x) => x.slug === slug);
  if (!w) return {};
  return {
    title: `${w.title} ${w.sub} · מזל טוב סולומון`,
    description: `${w.line} מאמרים, קטעים מהספר משוגעת ושאלה אחת לדרך, מאת מזל טוב סולומון.`,
    openGraph: { images: [w.img] },
  };
}

export default async function WorldPage({ params }: Props) {
  const { slug } = await params;
  const i = WORLDS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = WORLDS[i];
  const q = WHY[w.ask];
  const vars = { "--c": w.color, "--bg": w.bg, "--tx": `url(${w.texture})` } as React.CSSProperties;

  const cards = w.items.map((k, j) => {
    const a = ITEMS[k];
    return (
      <Link key={k} className={`o-card${j === 0 ? " lead" : ""}${a.type ? " is-" + a.type : ""}`} href={a.href}>
        <img src={a.img} alt="" loading={j === 0 ? "eager" : "lazy"} />
        <div className="in">
          <span className="t">{a.kind}&rlm; <em>· {a.minutes}{w.shared.includes(k) ? " · גם בעולם אחר" : ""}</em></span>
          <h3>{a.title}</h3>
          <p>{a.line}</p>
        </div>
      </Link>
    );
  });
  cards.splice(2, 0, (
    <Link key="fairy" className="o-fairy" href="/book#fairy">
      <blockquote>{w.fairy}</blockquote>
      <span>מתוך משוגעת · הפיה ←</span>
    </Link>
  ));
  cards.push((
    <Link key="chapter" className="o-card o-chapter is-book" href={w.chapter.href}>
      <div className="in">
        <span className="t">מתוך משוגעת <em>· {w.chapter.online ? "פרק לקריאה באתר" : "קטע מהפרק"}{w.chapter.pepper ? " · 🌶" : ""}</em></span>
        <h3>{w.chapter.name}</h3>
        <p className="quote">{w.chapter.quote}</p>
        <p>{w.chapter.online ? "לקרוא את הפרק ←" : "לעמוד הספר ←"}</p>
      </div>
    </Link>
  ));
  if (w.soon) cards.push(<div key="soon" className="o-soon"><b>בקרוב</b><span>{w.soon}</span></div>);

  return (
    <>
      <SiteHeader className="inner-header" />
      <main className="o-world" style={vars}>
        <header className={w.light ? "o-wh light" : "o-wh"}>
          <div className="txt">
            <Link className="back" href="/#olamot">← לכל העולמות</Link>
            <span className="meta"><bdi dir="ltr">0{i + 1} / 04</bdi> · {w.sub}</span>
            <h1>{w.title}</h1>
            <q>{w.quote}</q>
            <p>{w.line}</p>
          </div>
          <img src={w.img} alt="" />
        </header>

        <div className="o-wb">
          <h2>{w.heading}</h2>
          <p className="sub">מאמרים, משחקים וקטעים מהספר</p>
          <div className="o-grid">{cards}</div>

          <aside className="o-ask" aria-label="שאלה לדרך">
            <b>״{q.said}</b>
            <small>{q.twist}״</small>
            <p>{q.question}</p>
            <a className="o-slot" href={meetHref(`מהעולם ״${w.title}״ באתר`)} target="_blank" rel="noreferrer" aria-describedby="wa-note"><span>לדבר על זה</span><strong>בואי נכיר</strong><i aria-hidden="true">←</i></a>
            <p className="o-wa" id="wa-note">נפתח בוואטסאפ, עם הודעה מוכנה</p>
          </aside>

          <nav className="o-others" aria-label="עולמות נוספים">
            {WORLDS.map((o, k) => (k === i ? null : (
              <Link key={o.slug} href={worldHref(o)} style={{ "--oc": o.color } as React.CSSProperties}><i aria-hidden="true" />{o.title}</Link>
            )))}
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
