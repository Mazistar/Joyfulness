import Link from "@/components/plain-link";
import SubscribeForm, { FORMS } from "./subscribe-form";
import { ITEMS, WORLDS, meetHref, worldHref } from "@/lib/worlds";

// One article per world.
const READ = [["bali", 0], ["ten", 1], ["sind", 2], ["naim", 3]] as const;
// Dots on dark: petrol and wine are too dark there, so they get a lighter tone of the same color.
const DOT: Record<string, string> = { "#22393D": "#5d8a90", "#53151E": "#c4868d" };

export default function SiteFooter({ form = true }: { form?: boolean }) {
  return (
    <footer className="o-ft">
      <div>
        <div className="o-ft-top">
          <div>
            <p className="o-ft-brand">מזל טוב סולומון<small>החיים, בגוף ראשון</small></p>
            <p className="o-ft-sig">איזה מזל שבאת.</p>
            <ul>
              <li><a href="https://www.instagram.com/mazaltov_joyfulness/" target="_blank" rel="noreferrer">אינסטגרם</a></li>
              <li><a href={meetHref("מהאתר")} target="_blank" rel="noreferrer">וואטסאפ</a></li>
            </ul>
          </div>
          <div>
            <h2>העולמות</h2>
            <ul>
              {WORLDS.map((w) => (
                <li key={w.slug}><Link href={worldHref(w)}><span className="o-dot" style={{ background: DOT[w.color] ?? w.color }} />{w.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="o-ft-art">
            <h2>לקרוא עכשיו</h2>
            <ul>
              {READ.map(([k, i]) => (
                <li key={k}>
                  <Link href={ITEMS[k].href}><span className="o-dot" style={{ background: DOT[WORLDS[i].color] ?? WORLDS[i].color }} />{ITEMS[k].title}</Link>
                  <small>{WORLDS[i].title} · {ITEMS[k].minutes}</small>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>להיפגש</h2>
            <ul>
              <li><Link href="/#meet">מפגש אישי · רחובות</Link></li>
              <li><a href={meetHref("מהאתר, לשיחת היכרות")} target="_blank" rel="noreferrer">שיחת היכרות</a><small>נפתח בוואטסאפ</small></li>
              <li><Link href="/talks">הרצאות וסדנאות</Link></li>
              <li><Link href="/book">משוגעת · הספר</Link><small>בקרוב: אודיובוק בקול שלי</small></li>
              <li><Link href="/about">מי אני</Link></li>
            </ul>
          </div>
        </div>
        {form && <div className="o-ft-mid">
          <strong>הפרק הראשון של משוגעת, במייל.</strong>
          <SubscribeForm className="o-ft-form" formId={FORMS.letters} inputId="footer-email" label="כתובת המייל שלך" buttonText="שלחי לי" thanks="קיבלתי. הפרק הראשון כבר בדרך אלייך." />
        </div>}
        <div className="o-ft-bot">
          <span>© מזל טוב סולומון · התשובות שלך לא נשמרות באתר · <Link href="/privacy">פרטיות</Link></span>
          <nav aria-label="עוד"><Link href="/articles">בגוף ראשון · כל המאמרים</Link><Link href="/mivchan">האם גם את משוגעת?</Link></nav>
        </div>
      </div>
    </footer>
  );
}
