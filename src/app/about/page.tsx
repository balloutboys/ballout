import type { Metadata } from "next";
import { CtaBand, PageHead } from "@/components/Blocks";
import Slideshow from "@/components/Slideshow";
import Wins from "@/components/Wins";
import Reviews from "@/components/Reviews";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story behind BallOutBoys Athletics, a baseball and softball player development program in metro Atlanta.",
};

const pillars = [
  { t: "Consistent development", d: "A structured development plan instead of random, occasional lessons." },
  { t: "Complete athlete training", d: "Hitting, strength and conditioning, athletic performance, and mental development." },
  { t: "Accountability", d: "Clear expectations, progress tracking, and consistent feedback." },
  { t: "Community", d: "An environment surrounded by athletes who take their development seriously." },
  { t: "Long-term growth", d: "Developing skills that translate into game performance, not just cage performance." },
];

const values = [
  { t: "Faith first", d: "Keep God first and hold unshakeable faith. Everything else is built on that." },
  { t: "See it first", d: "Visualize it before you live it. Train like the next level is already yours." },
  { t: "Pro habits", d: "The work behind closed doors: nutrition, recovery, discipline and the weight room." },
  { t: "Lift others", d: "Use the game you love to chase your dream and help others get there too." },
];

export default function AboutPage() {
  return (
    <>
      <PageHead eyebrow="About us" title={<>Built by a player, <span className="accent">for players.</span></>} lead={`${site.name} is a baseball and softball player development program out of ${site.location}, founded by ${site.coach}.`}>
        <div className="btn-row" style={{ marginTop: 26 }}>
          <a href="/docs/balloutboys-membership-overview.pdf" download className="btn btn-primary">Download our program overview (PDF)</a>
        </div>
      </PageHead>

      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="stack reveal">
            <span className="eyebrow">Our story</span>
            <h2 className="h-lg">From the cage to <span className="accent">indy ball</span> and back</h2>
            <Slideshow images={site.coachSlides} alt={`${site.coach}, founder of ${site.name}`} />
          </div>
          <div className="stack reveal" style={{ fontSize: 18, color: "#d3dae4" }}>
            <p>After graduating college, {site.coach}, our founder, worked a year as a baseball trainer at D-BAT back home in Georgia, then quit to chase the dream of playing pro ball, grinding through indy ball on and off for two years.</p>
            <p>When that chapter closed, it was time to come home to build BallOutBoys Athletics. Since then, BallOutBoys has coached athletes into colleges, premier high schools and top travel organizations.</p>
            <p>Today we&rsquo;re scaling, by the grace of God, to reach as many players as possible, building the foundation of an elite athlete through The Rotational Force Blueprint&trade;.</p>
            <p style={{ fontFamily: "var(--fh)", fontWeight: 800, fontStyle: "italic", fontSize: 28, textTransform: "uppercase", color: "#fff", lineHeight: 1.1 }}>&ldquo;{site.motto}&rdquo;</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="stack reveal" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Our philosophy · 5 pillars</span>
            <h2 className="h-lg">Don&rsquo;t just take lessons. <span className="accent">Commit to development.</span></h2>
            <p className="lead">BallOutBoys Athletics is built for serious athletes who want more than occasional instruction: a structured environment for continuous development, accountability, and measurable improvement.</p>
          </div>
          <div className="pillars">
            {pillars.map((p, i) => (
              <div key={p.t} className="card reveal"><div className="num">0{i + 1}</div><h3>{p.t}</h3><p>{p.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <div className="stats">
        {site.stats.map((s) => (<div className="stat" key={s.label}><div className="v">{s.value}</div><div className="l">{s.label}</div></div>))}
      </div>

      <section className="section alt">
        <div className="wrap">
          <div className="stack reveal" style={{ marginBottom: 36 }}>
            <span className="eyebrow">What we stand for</span>
            <h2 className="h-lg">The <span className="accent">BallOutBoys</span> way</h2>
          </div>
          <div className="grid g4">
            {values.map((v, i) => (
              <div key={v.t} className="card reveal"><div className="num">0{i + 1}</div><h3>{v.t}</h3><p>{v.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Wins />

      <Reviews title={<>Why families <span className="accent">trust Coach Ned</span></>} />

      <CtaBand
        title="Train with us."
        lead="Join the membership or book a 1-on-1 lesson."
        primary={{ href: "/membership", label: "See memberships" }}
        secondary={{ href: "/lessons", label: "Book a lesson" }}
      />
    </>
  );
}
