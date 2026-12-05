"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";

type Win = { src: string; title: string; detail: string; pos?: string };

/** Hardware Earned: auto-advancing slideshow of team wins with arrows, dots and swipe. */
export default function Wins() {
  const wins = site.wins as Win[];
  const n = wins.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 5000);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  if (!n) return null;
  const go = (d: number) => setI((x) => (x + d + n) % n);

  return (
    <section className="section alt">
      <div className="wrap">
        <div className="stack reveal" style={{ marginBottom: 36 }}>
          <span className="eyebrow">Wins</span>
          <h2 className="h-lg">Hardware <span className="accent">earned</span></h2>
        </div>
        <div
          className="wins-show reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true); }}
          onTouchEnd={(e) => {
            const s = touchX.current; touchX.current = null; setPaused(false);
            if (s == null) return;
            const dx = e.changedTouches[0].clientX - s;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }}
          aria-roledescription="carousel"
          aria-label="Team wins"
        >
          {wins.map((w, k) => (
            <figure key={w.src} className={`win-slide${k === i ? " on" : ""}`} aria-hidden={k !== i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.src} alt={`${w.title} team photo`} loading={k === 0 ? "eager" : "lazy"} style={w.pos ? { objectPosition: w.pos } : undefined} />
              <figcaption><span className="pill white">{w.detail}</span><strong>{w.title}</strong></figcaption>
            </figure>
          ))}
          {n > 1 && (
            <>
              <button className="slides-arrow prev" aria-label="Previous win" onClick={() => go(-1)}>‹</button>
              <button className="slides-arrow next" aria-label="Next win" onClick={() => go(1)}>›</button>
              <div className="slides-dots">
                {wins.map((w, k) => (<button key={w.src} aria-label={`${w.detail}: ${w.title}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
