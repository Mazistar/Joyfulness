"use client";

import { useMemo, useState } from "react";
import SubscribeForm, { FORMS } from "./subscribe-form";
import {
  interludes,
  personalTouches,
  questions,
  resultLetters,
  sofaTopics,
  type ResultKey,
} from "./questionnaire-content";

function chooseResult(answers: Record<string, string>): ResultKey {
  const scores: Record<ResultKey, number> = {
    fast_yes: 0,
    relationship_boundary: 0,
    chosen_yes: 0,
  };

  for (const question of questions) {
    const selected = question.options.find((option) => option.value === answers[question.id]);
    if (selected?.result) scores[selected.result] += 1;
  }

  const highest = Math.max(...Object.values(scores));
  const tied = (Object.keys(scores) as ResultKey[]).filter((key) => scores[key] === highest);
  if (tied.length === 1) return tied[0];

  for (const question of questions) {
    const selected = question.options.find((option) => option.value === answers[question.id]);
    if (selected?.result && tied.includes(selected.result)) return selected.result;
  }

  return "chosen_yes";
}

export default function JourneyExperience() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [interlude, setInterlude] = useState<string | null>(null);
  const [resultKey, setResultKey] = useState<ResultKey | null>(null);
  const [loading, setLoading] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [error, setError] = useState("");

  const question = questions[step];
  const selected = answers[question?.id] ?? "";
  const progress = Math.round(((step + 1) / questions.length) * 100);
  const result = resultKey ? resultLetters[resultKey] : null;
  const personalTouch = useMemo(() => personalTouches[answers.free_hour] ?? personalTouches.unsure, [answers.free_hour]);

  function select(value: string) {
    setError("");
    setAnswers((current) => ({ ...current, [question.id]: value }));
  }

  function finish() {
    setLoading(true);
    window.setTimeout(() => {
      setResultKey(chooseResult(answers));
      setLoading(false);
    }, 650);
  }

  function next() {
    if (!selected) {
      setError("בחרי את התשובה שהכי קרובה אלייך עכשיו. היא לא חייבת להיות מושלמת.");
      return;
    }
    if (interludes[question.id]) {
      setInterlude(question.id);
      return;
    }
    if (step === questions.length - 1) finish();
    else setStep((value) => value + 1);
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
          <button className="primary-action" type="button" onClick={() => window.print()}>לשמור או להדפיס</button>
          <button className="secondary-action" type="button" onClick={reset}>למלא שוב</button>
        </div>

        <article className="simple-result" tabIndex={-1}>
          <header className="simple-result-head">
            <p className="report-kicker">{result.eyebrow}</p>
            <h2>{result.title}</h2>
            <p>זו לא הגדרה שלך. זה רק צילום קטן של המקום שבו ה״כן״ וה״לא״ שלך נמצאים עכשיו.</p>
          </header>

          <div className="simple-result-copy">
            {result.opening.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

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
              <p>{result.fairyWhisper}</p>
            </aside>
          </div>

          {(() => {
            const topic = sofaTopics[answers.sofa] ?? sofaTopics.unsure;
            const text = `היי מזל, קיבלתי את המכתב באתר. בא לי לדבר ${topic.message}.`;
            return (
              <section className="result-meet">
                <span>מפגש אישי · רק את ואני</span>
                <h3>{topic.opener}</h3>
                <p>מתחילות בשיחת היכרות קצרה, בלי התחייבות. ואם זה מתאים לשתינו, נקבע שעה וחצי בקליניקה ברחובות.</p>
                <a className="meet-button" href={`https://wa.me/972548197733?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">בא לי לדבר על זה ←</a>
              </section>
            );
          })()}

          <footer className="simple-result-footer">
            <p>המכתב נבחר מתוך שלושה טקסטים שנכתבו מראש. שום דבר כאן לא הומצא עלייך ולא נועד לאבחן אותך.</p>
            <SubscribeForm
              className="stop-form result-subscribe"
              formId={FORMS.letters}
              inputId="result-email"
              label="אם תרצי לקבל ממני מכתב כשעולה משהו חדש"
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
          <button className="primary-action" type="button" onClick={next}>{step === questions.length - 1 ? "לקבל את המכתב שלי ←" : "להמשיך ←"}</button>
          {step > 0 && <button className="quiet-action" type="button" onClick={() => { setError(""); setStep((value) => value - 1); }}>→ לחזור</button>}
        </div>
        <p className="error" role="status">{error}</p>
        {step > 0 && <button className="stop-button" type="button" onClick={() => setStopped(true)}>די לי, תודה.</button>}
      </section>
    </div>
  );
}
