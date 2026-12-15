"use client";

import { useState } from "react";
import Link from "@/components/plain-link";
import { WHY } from "@/lib/worlds";

// "מה הביא אותך?" — a list, one line opens at a time.
export default function HomeWhy() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="o-qs">
      {WHY.map((q, i) => {
        const on = open === i;
        return (
          <div className={on ? "o-qi open" : "o-qi"} key={q.said}>
            <button type="button" className="o-qb" aria-expanded={on} aria-controls={`why-${i}`} onClick={() => setOpen(on ? null : i)}>
              <span><b>״{q.said}</b><small>{q.twist}״</small></span>
              <i aria-hidden="true">+</i>
            </button>
            <div className="o-qp" id={`why-${i}`} role="region" aria-hidden={!on}>
              <div>
                <p>{q.question}</p>
                <nav aria-label="להמשיך מכאן">
                  <Link href={q.read} tabIndex={on ? 0 : -1}>לקרוא: {q.readTitle}</Link>
                  <a href="#meet" tabIndex={on ? 0 : -1}>לדבר על זה איתי</a>
                </nav>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
