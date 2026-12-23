"use client";

import { useState } from "react";
import Link from "@/components/plain-link";
import SubscribeForm, { FORMS } from "../subscribe-form";
import { STAMPS, WORLDS, type Question } from "./questions";

const WHATSAPP_GROUP = "https://chat.whatsapp.com/I0EM5baXTnUECfft6XTBMX?mode=gi_t";
const COFFEE_TEXT = "היי מזל, עשיתי את המבחן ויצאתי משוגעת רשמית. אני רוצה להגיע לקפה עם המשוגעת";
const COFFEE_LINK = `https://wa.me/972548197733?text=${encodeURIComponent(COFFEE_TEXT)}`;
const SHARE_TEXT = "עשיתי מבחן בלתי מדעי בעליל וקיבלתי הכרה רשמית: גם אני משוגעת. עכשיו תורך.";
const WORLDS_PER_GAME = 6;
const PER_WORLD = 2;

function pick<T>(list: readonly T[], n: number): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

// 6 of the 8 worlds, 2 questions from each, mixed together: always 12, never one topic taking over.
function drawGame(): Question[] {
  return pick(pick(WORLDS, WORLDS_PER_GAME).flatMap((w) => pick(w.questions, PER_WORLD)), WORLDS_PER_GAME * PER_WORLD);
}

type Stage = "intro" | "play" | "result";

export default function Quiz() {
  const [stage, setStage] = useState<Stage>("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [stamp, setStamp] = useState("");
  const [saving, setSaving] = useState(false);

  function start() {
    setQuestions(drawGame());
    setIndex(0);
    setStage("play");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function next() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      return;
    }
    setStamp(STAMPS[Math.floor(Math.random() * STAMPS.length)]);
    setStage("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function share() {
    const url = `${window.location.origin}/mivchan`;
    if (navigator.share) {
      try {
        await navigator.share({ text: SHARE_TEXT, url });
        return;
      } catch {
        return; // she closed the share sheet
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${url}`)}`, "_blank", "noopener");
  }

  async function saveImage() {
    const el = document.getElementById("certificate");
    if (!el) return;
    setSaving(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(el, {
        backgroundColor: "#fcf5e7",
        scale: 2,
        useCORS: true,
        // the card fades in with an animation; without this the image comes out faded
        onclone: (doc) => doc.getElementById("certificate")?.style.setProperty("animation", "none"),
      });
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) return;
      const file = new File([blob], "meshugaat-rasmit.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], text: SHARE_TEXT });
          return;
        } catch {
          /* fall through to download */
        }
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    } finally {
      setSaving(false);
    }
  }

  if (stage === "intro") {
    return (
      <section className="mq-card mq-intro">
        <p className="chapter-kicker">מבחן בלתי מדעי בעליל</p>
        <h1>האם גם את משוגעת?</h1>
        <p className="mq-lead">תמיד חשדת שאת קצת יותר מדי בשביל הגדרה אחת?</p>
        <p>12 שאלות. שתי דקות. ותעודה רשמית שאף מוסד לא הסכים לאשר.</p>
        <button className="chapter-buy mq-start" onClick={start}>יאללה, תבדקו אותי</button>
        <p className="mq-small">משחק על נורמליות. לא אבחון של שום דבר.<br />האתר מדבר בלשון נקבה. השיגעון עצמו חוצה מגדרים.</p>
      </section>
    );
  }

  if (stage === "play") {
    const current = questions[index];
    const progress = ((index + 1) / questions.length) * 100;
    return (
      <section className="mq-card mq-play" aria-live="polite">
        <div className="mq-progress" aria-label={`שאלה ${index + 1} מתוך ${questions.length}`}>
          <span><bdi dir="ltr">{index + 1} / {questions.length}</bdi></span>
          <i><b style={{ width: `${progress}%` }} /></i>
        </div>
        <h2 key={index} className="mq-question">{current.q}</h2>
        <div className="mq-answers">
          {current.answers.map((label, i) => (
            <button key={`${index}-${i}`} className="mq-answer" onClick={next}>{label}</button>
          ))}
        </div>
        {index > 0 && <button className="mq-back" onClick={() => setIndex(index - 1)}>→ לשאלה הקודמת</button>}
      </section>
    );
  }

  const today = new Date().toLocaleDateString("he-IL", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <section className="mq-cert" id="certificate" aria-label="תעודה רשמית">
        <img className="mq-cert-bg" src="/images/certificate/certificate-bg.webp" alt="" aria-hidden="true" />
        <img className="mq-cert-logo" src="/images/mark-woman.png" alt="" aria-hidden="true" />
        <p className="mq-cert-date">תעודה רשמית · {today}</p>
        <h1 className="mq-cert-title">ברכות. נמצאה אצלך<br />חריגה מהנורמליות.</h1>
        <p className="mq-cert-script">
          גם את קצת משוגעת.
        </p>
        <p className="mq-cert-lucky">איזה מזל. כבר התחלנו לדאוג.</p>
        <p className="mq-cert-text">אולי נורמליות היא פשוט אוסף של דברים שהסכמנו עליהם לפני ששאלנו את עצמנו מה באמת בא לנו.</p>
        <div className="mq-cert-stamp"><span>{stamp}</span></div>
        <img className="mq-cert-seal" src="/images/certificate/certificate-seal.png" alt="חותמת: אושר! הוועדה לעניינים לא מוסברים" />
        <div className="mq-cert-sign">
          <b>מזל טוב סולומון</b>
          <i />
          <span>הוועדה לעניינים לא מוסברים</span>
        </div>
        <p className="mq-cert-foot">עכשיו זה רשמי. תשתמשי בזה בחוכמה. או שלא.</p>
      </section>

      <div className="mq-actions">
        <button className="chapter-buy" onClick={share}>לשלוח לחברה שצריכה אישור</button>
        <button className="bookp-group-link" onClick={saveImage} disabled={saving}>{saving ? "מכינה תמונה…" : "לשמור את התעודה כתמונה"}</button>
        <button className="mq-again" onClick={start}>לשחק שוב</button>
      </div>

      <section className="mq-book">
        <p className="chapter-kicker">משוגעת · היומן שהפך לרומן</p>
        <h2>אני לקחתי את השיגעון שלי צעד אחד רחוק יותר.<br /><strong>כתבתי אותו.</strong></h2>
        <p>נורמלית מדי בשביל המחלקה הסגורה. משוגעת מדי בשביל העולם בחוץ.</p>
        <Link className="chapter-buy" href="/book">בא לי להציץ בספר ←</Link>
      </section>

      <section className="mq-next">
        <SubscribeForm formId={FORMS.letters} className="mq-subscribe" inputId="mq-email" label="רוצה עוד מהשיגעון הזה? מכתבים ממני, ישר למייל." buttonText="תכתבי לי" />
        <p className="mq-quiet-links">
          או: <a href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer">קבוצת הוואטסאפ של משוגעת</a> · <a href={COFFEE_LINK} target="_blank" rel="noopener noreferrer">קפה עם המשוגעת</a>
        </p>
      </section>
    </>
  );
}
