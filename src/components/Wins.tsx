"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";

type Win = { src: string; title: string; detail: string; pos?: string };

/** Hardware Earned: compact row of small win cards (same size as "The BallOutBoys way" cards); swipe, arrows, auto-advance. */
export default function Wins() {
  const wins = site.wins as Win[];
  const row = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const step = (d: number) => {
    const el = row.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".win-card");
    const w = card ? card.offsetWidth + 20 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (d > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: d * w, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => step(1), 4000);
    return () => clearInterval(t);
  }, [paused]);

  if (!wins.length) return null;
  return (
    <section className="section">
      <div className="wrap">
        <div className="look-head reveal" style={{ marginBottom: 28 }}>
          <div className="stack">
            <span className="eyebrow">Wins</span>
            <h2 className="h-lg">Hardware <span className="accent">earned</span></h2>
          </div>
          <div className="win-nav">
            <button className="slides-arrow" aria-label="Previous wins" onClick={() => step(-1)}>‹</button>
            <button className="slides-arrow" aria-label="Next wins" onClick={() => step(1)}>›</button>
          </div>
        </div>
        <div
          ref={row}
          className="win-row"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setTimeout(() => setPaused(false), 6000)}
          aria-label="Team wins"
        >
          {wins.map((w) => (
            <figure key={w.src} className="card win-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.src} alt={`${w.title} team photo`} loading="lazy" style={w.pos ? { objectPosition: w.pos } : undefined} />
              <figcaption><span className="pill">{w.detail}</span><h3>{w.title}</h3></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
