"use client";

import { useMemo, useState } from "react";
import SubscribeForm, { FORMS } from "./subscribe-form";
import {
  chooseResult,
  interludes,
  letterOpening,
  personalTouches,
  questions,
  quietNear,
  reliefNote,
  resultLetters,
  sofaTopics,
  type ResultKey,
} from "./questionnaire-content";

export default function JourneyExperience() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [interlude, setInterlude] = useState<string | null>(null);
  const [resultKey, setResultKey] = useState<ResultKey | null>(null);
  const [loading, setLoading] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [error, setError] = useState("");
  const [savingPdf, setSavingPdf] = useState(false);

  // Saves only the letter as an A4 PDF (printing the page would print the whole site).
  async function savePdf() {
    const letter = document.querySelector<HTMLElement>(".simple-result");
    if (!letter) return;
    setSavingPdf(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      await html2pdf()
        .set({
          margin: [12, 12, 14, 12],
          filename: "michtav-mimazal.pdf",
          image: { type: "jpeg", quality: 0.95 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            onclone: (doc: Document) => doc.body.classList.add("pdf-export-mode"),
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["css", "avoid-all"] },
        })
        .from(letter)
        .save();
    } finally {
      setSavingPdf(false);
    }
  }

  const question = questions[step];
  const selected = answers[question?.id] ?? "";
  const progress = Math.round(((step + 1) / questions.length) * 100);
  const result = resultKey ? resultLetters[resultKey] : null;
  const personalTouch = useMemo(() => personalTouches[answers.free_hour] ?? personalTouches.unsure, [answers.free_hour]);

  // One choice per question, so choosing moves on by itself (a short pause lets her see what she picked).
  function select(value: string) {
    setError("");
    const id = question.id;
    const atStep = step;
    const nextAnswers = { ...answers, [id]: value };
    setAnswers(nextAnswers);
    window.setTimeout(() => {
      if (interludes[id]) {
        setInterlude(id);
        return;
      }
      if (atStep === questions.length - 1) finish(nextAnswers);
      else setStep(atStep + 1);
    }, 280);
  }

  function finish(finalAnswers: Record<string, string> = answers) {
    setLoading(true);
    window.setTimeout(() => {
      setResultKey(chooseResult(finalAnswers));
      setLoading(false);
    }, 650);
  }

  function continueAfterInterlude() {
    setInterlude(null);
    if (step === questions.length - 1) finish();
    else setStep((value) => value + 1);
  }

  function reset() {
    setStep(0);
    setAnswers({});
    setInterlude(null);
    setResultKey(null);
    setError("");
  }

  if (result) {
    return (
      <div className="journey-app simple-report-app" aria-live="polite">
        <div className="simple-report-toolbar controls">
          <button className="primary-action" type="button" onClick={savePdf} disabled={savingPdf}>{savingPdf ? "מכינה קובץ…" : "לשמור את המכתב כ־PDF"}</button>
          <button className="secondary-action" type="button" onClick={reset}>למלא שוב</button>
        </div>

        <article className="simple-result" tabIndex={-1}>
          <header className="simple-result-head">
            <p className="report-kicker">המכתב שלך</p>
            <h2>{result.title}</h2>
            <p>זו לא הגדרה שלך. זה רק צילום קטן של המקום שבו ה״כן״ וה״לא״ שלך נמצאים עכשיו.</p>
          </header>

          <div className="simple-result-copy">
            <section className="letter-worldview">
              {letterOpening.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>

            {result.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

            {(quietNear[answers.quiet_near] || answers.free_evening === "relief") && (
              <section className="letter-near">
                {quietNear[answers.quiet_near] && <p>{quietNear[answers.quiet_near]}</p>}
                {answers.free_evening === "relief" && <p>{reliefNote}</p>}
              </section>
            )}

            <section>
              <h3>{result.sectionTitle}</h3>
              {result.section.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>

            <section className="simple-practice">
              <span>{result.practiceTitle}</span>
              {result.practice.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>

            <section className="personal-touch">
              <span>משהו קטן שבחרת לעצמך</span>
              <h3>{personalTouch.title}</h3>
              <p>{personalTouch.text}</p>
              <p><strong>{personalTouch.practice}</strong></p>
            </section>

            <section className="simple-carry-question">
              <span>שאלה לקחת איתך</span>
              <p>{result.carryQuestion}</p>
            </section>

            <aside className="fairy-whisper simple-fairy">
              <span>לחישה מהפיה</span>
              <small>בספר ״משוגעת״, הפיה היא הקול שיודע לפניי. לפעמים היא לוחשת גם כאן.</small>
              <p>{result.fairyWhisper}</p>
              <a href="/book#fairy">מי זאת הפיה? ←</a>
            </aside>
          </div>

          {(() => {
            const topic = sofaTopics[answers.sofa] ?? sofaTopics.want_more;
            const text = `היי מזל, קיבלתי את המכתב באתר. בא לי לדבר ${topic.message}.`;
            return (
              <section className="result-meet">
                <p className="result-invite">{topic.invite}</p>
                {topic.note && <p className="result-care">{topic.note}</p>}
                <p>ואם משהו במכתב הזה פגש אותך, ובא לך להכיר אותי קצת יותר, יש אצלי מקום על הספה. אפשר להתחיל משיחה.</p>
                <p className="letter-signature">מזל טוב ♡</p>
                <a className="meet-button" href={`https://wa.me/972548197733?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">בא לי לדבר איתך ←</a>
                <p className="result-hint">נפתח וואטסאפ, ונוכל להכיר קצת.</p>
              </section>
            );
          })()}

          <p className="letter-pdf-footer">מזל טוב סולומון · החיים, בגוף ראשון</p>

          <footer className="simple-result-footer">
            <p className="result-keep">המכתב הזה שלך. אולי תרצי לחזור אליו בעוד כמה ימים.</p>
            <button className="secondary-action" type="button" onClick={savePdf} disabled={savingPdf}>{savingPdf ? "מכינה קובץ…" : "לשמור כ־PDF"}</button>
            <SubscribeForm
              className="stop-form result-subscribe"
              formId={FORMS.letters}
              inputId="result-email"
              label="ואם בא לך, מדי פעם אני שולחת מכתב קטן במייל."
              thanks="קיבלתי. המכתב הבא יגיע אלייך."
            />
          </footer>
        </article>
      </div>
    );
  }

  if (stopped) {
    return (
      <div className="journey-app" aria-live="polite">
        <section className="app-screen center stop-screen" tabIndex={-1}>
          <p className="kicker dark">רגע</p>
          <h3>יופי, אמרת די.</h3>
          <p className="stop-lead">זה מעולה. תודה שאת שומרת על עצמך ויודעת מתי מספיק לך.</p>
          <SubscribeForm className="stop-form" formId={FORMS.stop} inputId="stop-email" label="אם את רוצה עדכון על פוסט חדש בבלוג, הכניסי כאן את המייל" thanks="קיבלתי. כשיעלה פוסט חדש, אכתוב לך." />
          <p className="stop-closing">את כבר יודעת שאת יכולה להגיד די בכל שלב.</p>
          <button className="quiet-action" type="button" onClick={() => setStopped(false)}>בעצם, בא לי להמשיך ←</button>
        </section>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="journey-app" aria-live="polite">
        <section className="app-screen center report-loading">
          <div className="loading-orbit" aria-hidden="true">✦</div>
          <h3>ביסים קטנים, גיברת.<br />לאן את ממהרת?</h3>
          <p>המכתב שלך כמעט מוכן.</p>
        </section>
      </div>
    );
  }

  if (interlude) {
    const pause = interludes[interlude];
    return (
      <div className="journey-app" aria-live="polite">
        <section className="app-screen center interlude-screen" tabIndex={-1}>
          <p className="kicker dark">רגע קטן באמצע</p>
          <blockquote className="interlude-line">{pause.line}</blockquote>
          <p className="interlude-turn">{pause.turn}</p>
          <div className="controls reflection-controls">
            <button className="primary-action" type="button" onClick={continueAfterInterlude}>להמשיך ←</button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="journey-app" aria-live="polite">
      <section className="app-screen" tabIndex={-1}>
        <div className="progress-row">
          <span>{step + 1} מתוך {questions.length}</span>
          <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
        </div>
        <div className="question-wrap">
          <p className="question-eyebrow">{question.eyebrow}</p>
          <h3>{question.text}</h3>
          {question.hint && <p className="question-hint">{question.hint}</p>}
          <div className="answers">
            {question.options.map((option) => (
              <button
                key={option.value}
                className={`answer ${selected === option.value ? "selected" : ""}`}
                type="button"
                aria-pressed={selected === option.value}
                onClick={() => select(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className="controls">
          {step > 0 && <button className="quiet-action" type="button" onClick={() => { setError(""); setStep((value) => value - 1); }}>→ לחזור</button>}
        </div>
        <p className="error" role="status">{error}</p>
        {step > 0 && <button className="stop-button" type="button" onClick={() => setStopped(true)}>די לי, תודה.</button>}
      </section>
    </div>
  );
}
