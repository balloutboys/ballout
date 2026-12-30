import Link from "next/link";
import HighlightReel from "@/components/HighlightReel";
import BookingApp from "@/components/BookingApp";
import Founders from "@/components/Founders";
import Partners from "@/components/Partners";
import { CtaBand, Marquee } from "@/components/Blocks";
import { Arrow, External } from "@/components/Icons";
import { site } from "@/site.config";

export default function Home() {
  const { links } = site;
  return (
    <>
      <section className="hero">
        <HighlightReel />
        <div className="hero-content">
          <div className="wrap stack-lg">
            <p className="hero-tag">BallOutBoys Athletics <b>presents</b></p>
            <h1 className="h-xl">
              <span className="line">Building the foundation</span>
              <span className="line accent">of an elite athlete.</span>
            </h1>
            <p className="hero-sub">The Rotational Force Blueprint&trade;</p>
            <p className="lead">A guide to developing movement, rotational power, athleticism, and performance for the next level.</p>
            <div className="btn-row">
              <a href={links.foundersDeposit} target="_blank" rel="noopener" className="btn btn-primary">Join the Membership <Arrow /></a>
              <Link href="/lessons" className="btn btn-ghost">Book a 1-on-1 Lesson</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="stats">
        {site.stats.map((s) => (
          <div className="stat" key={s.label}><div className="v">{s.value}</div><div className="l">{s.label}</div></div>
        ))}
      </div>

      <Founders />

      <Marquee words={["Ball out", "Train like a pro", "Rotational force", "Faith first", "Next level", "Metro Atlanta"]} />

      <section className="section alt" id="book">
        <div className="wrap">
          <div className="split" style={{ alignItems: "end", marginBottom: 40 }}>
            <div className="stack reveal">
              <span className="eyebrow">Book with BallOutBoys</span>
              <h2 className="h-lg">All booking <span className="accent">options</span></h2>
            </div>
            <div className="stack reveal">
              <p className="lead">Lessons, memberships, a free athlete advising call or the summer program. Pick one and book it. Already a client? <a href={links.clientSignIn} target="_blank" rel="noopener" className="accent">Sign in here</a>.</p>
            </div>
          </div>
          <BookingApp />
        </div>
      </section>


      <section className="section">
        <div className="wrap">
          <a href={links.skool} target="_blank" rel="noopener" className="card hover reveal">
            <span className="pill">Free</span>
            <h3>The Rotational Force Blueprint</h3>
            <p>Join the free BallOutBoys Skool community: drills, breakdowns and a team of athletes chasing the same goal.</p>
            <span className="more">Join free <External /></span>
          </a>
        </div>
      </section>

      <Partners />

      <CtaBand
        title={<>Ready to <span style={{ color: "#fff" }}>ball out?</span></>}
        lead="New to BallOutBoys? Create your account in the app and pick your plan."
        primary={{ href: links.newClientSignup, label: "New Client Sign Up", external: true }}
        secondary={{ href: links.clientSignIn, label: "Existing Client Login", external: true }}
      />
    </>
  );
}
