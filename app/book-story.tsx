"use client";

import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";

type StoryStyle = CSSProperties & { "--book-progress": string };

const Arrow = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 160 100" aria-hidden="true">
    <path pathLength="1" d="M8 20c34 2 47 18 55 39 10 26 36 29 78 9" />
    <path pathLength="1" d="m126 58 18 10-15 13" />
  </svg>
);

export default function BookStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!section || reduceMotion.matches) return;

    setMotionReady(true);

    const update = () => {
      frameRef.current = null;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      section.style.setProperty("--book-progress", progress.toFixed(4));
    };

    const requestUpdate = () => {
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`book-story${motionReady ? " is-motion-ready" : ""}`}
      id="book"
      aria-labelledby="book-story-title"
      style={{ "--book-progress": "0" } as StoryStyle}
    >
      <div className="book-story-stage">
        <Image
          className="book-story-image"
          src="/images/meshugaat-story-burgundy.webp"
          alt="הספר משוגעת מוחזק ביד, באור חם על רקע בורדו"
          fill
          loading="lazy"
          sizes="100vw"
        />
        <div className="book-story-light" aria-hidden="true" />
        <div className="book-story-shade" aria-hidden="true" />
        <svg className="book-story-doodles" viewBox="0 0 1440 900" aria-hidden="true">
          <path className="doodle-sage" pathLength="1" d="M1047 126c50-42 103-43 145-9 31 25 23 67-10 74-40 9-68-50-32-77 35-26 82 5 91 45" />
          <path className="doodle-blue" pathLength="1" d="M774 715c-18 31-11 62 22 72 39 12 74-26 53-61-24-39-77-15-75 27" />
          <path className="doodle-rose" pathLength="1" d="m1262 600 16-28 15 28 30 5-22 22 5 31-28-14-28 14 5-31-22-22Z" />
        </svg>

        <div className="book-story-copy">
          <p className="book-story-kicker">היומן שהפך לרומן</p>
          <h2 id="book-story-title">
            <span className="book-beat book-beat-one">אמרו שאני משוגעת.</span>
            <span className="book-beat book-beat-two">אז חייתי כמו משוגעת.</span>
            <span className="book-beat book-beat-three">וכתבתי כמו משוגעת.</span>
          </h2>
          <p className="book-story-excerpt">על הרגע שבו השפיות כבר לא הצילה אותי, ועל החופש שהתחיל כשחדלתי להעמיד פנים.</p>
          <div className="book-story-actions">
            <a className="book-story-primary" href="/book">לקרוא כמה עמודים מתוכי</a>
            <a className="book-story-secondary" href="https://links.payboxapp.com/BofSynHdH3b" target="_blank" rel="noreferrer">הגרסה המחתרתית · 111 ₪</a>
          </div>
        </div>

        <div className="book-note book-note-one">
          <span>ילדה טובה.</span>
          <strong>עד שנמאס לה.</strong>
          <Arrow className="book-arrow book-arrow-one" />
        </div>

        <div className="book-note book-note-two">
          <span>הגוף הוא המפתח.</span>
          <strong>העונג הוא השפה.</strong>
          <Arrow className="book-arrow book-arrow-two" />
        </div>

        <blockquote className="book-note book-note-three">״גם אני רוצה פיה.״</blockquote>

      </div>

      <div className="book-story-bridge" aria-label="מעבר מהסיפור שלי אלייך">
        <div className="book-bridge-shadow" aria-hidden="true" />
        <svg className="book-bridge-line" viewBox="0 0 240 320" aria-hidden="true">
          <path pathLength="1" d="M184 8c-63 37-100 86-77 128 18 33 85 24 74 82-7 39-57 52-112 94" />
          <path pathLength="1" d="m82 289-14 24 29-2" />
        </svg>
        <div className="book-bridge-copy">
          <p className="book-bridge-first">אבל מספיק לדבר עליי.</p>
          <p className="book-bridge-second">מה איתך?</p>
          <span>ועכשיו, תורך ↓</span>
        </div>
      </div>
    </section>
  );
}
