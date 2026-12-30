import type { Metadata } from "next";
import Link from "next/link";
import VSL from "@/components/VSL";
import { Checks, CtaBand, Faq } from "@/components/Blocks";
import { Arrow } from "@/components/Icons";
import { site } from "@/site.config";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Summer Program",
  description: "The BallOutBoys Athletics summer program: baseball and softball training in metro Atlanta.",
};

export default function SummerPage() {
  const s = site.summer;
  const open = s.registrationOpen;
  const details = [
    { k: "Dates", v: s.dates },
    { k: "Who", v: s.ages },
    { k: "Where", v: s.location },
    { k: open ? "Book" : "Registration", v: open ? s.price : "Closed for now" },
  ];
  const how = open
    ? [
        { t: "Book your free call", d: "A free strategy call with Coach Ned to cover your goals and how our development system works. This call is for fit\u2014acceptance isn\u2019t guaranteed." },
        { t: "Lock in your spot", d: "If it\u2019s a fit, we go over the program and pricing and reserve your athlete\u2019s spot." },
        { t: "Start training", d: `${s.dates}: small groups, real coaching, and a stronger athlete by fall.` },
      ]
    : [
        { t: "Registration closed", d: "Summer program registration is closed for now." },
        { t: "Join the membership", d: "Train year-round with BallOutBoys while summer registration is closed." },
        { t: "Keep building", d: `${s.dates} is the summer window. Membership keeps athletes developing until then.` },
      ];
  return (
    <>
      <section className="page-head" style={{ paddingBottom: 80 }}>
        <div className="wrap">
          <div className="center stack" style={{ maxWidth: 900, margin: "0 auto" }}>
            <span className="eyebrow">Summer {s.year}</span>
            <h1 className="h-lg">Summer is where <span className="accent">the gap is made.</span></h1>
            <p className="lead">While everyone else takes the summer off, BallOutBoys athletes get stronger, faster and sharper. Watch the video to see how it works.</p>
          </div>
          <div style={{ maxWidth: 960, margin: "40px auto 0" }}>
            <VSL url={site.vsl.summer} title={`Watch: Summer ${s.year} Program`} />
          </div>
          <div className="how reveal">
            <p className="eyebrow" style={{ justifyContent: "center" }}>How it works</p>
            <ol className="how-steps">
              {how.map((x, i) => (
                <li key={x.t} className="card"><span className="num">0{i + 1}</span><div><h3>{x.t}</h3><p>{x.d}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" id="reserve">
        <div className="wrap">
          {open ? (
            <>
              <div className="center stack reveal" style={{ marginBottom: 32 }}>
                <span className="eyebrow">Reserve your spot</span>
                <h2 className="h-lg">Lock in <span className="accent">summer {s.year}</span></h2>
                <p className="lead">Pick a time below to reserve your athlete&rsquo;s spot and get the full schedule.</p>
              </div>
              <div className="embed-frame">
                <iframe src={`${site.links.summerSignup}?hide_gdpr_banner=1&primary_color=1763c9`} title="Reserve a summer program spot" loading="lazy" style={{ minHeight: 760 }} />
              </div>
              <p className="muted center" style={{ marginTop: 16, fontSize: 14 }}>
                Calendar not loading? <a className="accent" href={site.links.summerSignup} target="_blank" rel="noopener">Reserve on Calendly</a>.
              </p>
            </>
          ) : (
            <div className="center stack reveal" style={{ maxWidth: 720, margin: "0 auto" }}>
              <span className="eyebrow">Registration</span>
              <h2 className="h-lg">Summer program registration is <span className="accent">closed for now.</span></h2>
              <p className="lead">Join our membership instead.</p>
              <div className="btn-row" style={{ justifyContent: "center", marginTop: 8 }}>
                <Link href="/membership" className="btn btn-primary">See memberships <Arrow /></Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <Testimonials title={<>Hear it from <span className="accent">them</span></>} />

      <div className="stats" id="details">
        {details.map((d) => (<div className="stat" key={d.k}><div className="l" style={{ marginTop: 0, marginBottom: 6 }}>{d.k}</div><div className="v" style={{ fontSize: 26 }}>{d.v}</div></div>))}
      </div>

      <section className="section">
        <div className="wrap split">
          <div className="stack reveal">
            <span className="eyebrow">The program</span>
            <h2 className="h-lg">Built to <span className="accent">transform</span> your season</h2>
            <p className="lead">A focused summer block that builds the strength, speed and skill you&rsquo;ll carry into fall ball and next spring.</p>
          </div>
          <div className="reveal">
            <Checks items={[
              "Rotational power and bat speed development",
              "Arm care, throwing and defensive work",
              "Speed, agility and strength training",
              "Pro habits: nutrition, recovery and routine",
              "Mental game and confidence",
              "Small groups so every athlete gets coached",
            ]} />
          </div>
        </div>
      </section>

      <CtaBand
        title={open ? "Don't waste your summer." : "Keep training this summer."}
        lead={open ? `${s.spots}. Reserve your spot for Summer ${s.year}.` : "Summer program registration is closed for now. Join our membership instead."}
        primary={open ? { href: "#reserve", label: "Reserve my spot" } : { href: "/membership", label: "See memberships" }}
        secondary={open ? { href: "/membership", label: "See memberships" } : undefined}
      />

      <section className="section">
        <div className="wrap narrow">
          <div className="stack reveal" style={{ marginBottom: 28 }}>
            <span className="eyebrow">FAQ</span>
            <h2 className="h-md">Questions</h2>
          </div>
          <Faq items={[
            { q: "Who can join?", a: `${s.ages}. All skill levels who are ready to work.` },
            { q: "When is it?", a: open ? `${s.dates}, ${s.year}. Reserve your spot now and you'll get the full schedule.` : `${s.dates}, ${s.year}. Summer program registration is closed for now.` },
            { q: "How do I get started?", a: open ? "Book your free call below and we'll walk you through the program and whether it is the right fit." : "Summer program registration is closed for now. Join our membership instead." },
            { q: "What should my athlete bring?", a: "Glove, bat, training shoes, water and a ready-to-work attitude." },
            { q: "Can members join?", a: open ? "Yes. Members and non-members can both join the summer program." : "Summer program registration is closed for now. Members can keep training through the membership." },
          ]} />
        </div>
      </section>

    </>
  );
}
