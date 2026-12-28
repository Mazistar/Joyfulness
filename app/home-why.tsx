"use client";

import { useState } from "react";
import Link from "@/components/plain-link";
import { WHY, WORLDS, worldHref } from "@/lib/worlds";

// "מה הביא אותך?" — a list, one line opens at a time.
export default function HomeWhy() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="o-qs">
      {WHY.map((q, i) => {
        const world = WORLDS[[2, 2, 1, 3, 0, 2][i]];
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
                  <Link href={worldHref(world)} tabIndex={on ? 0 : -1}>לעולם ״{world.title.replace(/\.$/, "")}״ ←</Link>
                </nav>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
