import Link from "next/link";
import HighlightReel from "@/components/HighlightReel";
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
              <a href={links.advisingCall} target="_blank" rel="noopener" className="btn btn-primary">Book your free athlete advising call <Arrow /></a>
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

      <section className="section">
        <div className="wrap grid g3">
          <a href={links.skool} target="_blank" rel="noopener" className="card hover reveal">
            <span className="pill">Free</span>
            <h3>The Rotational Force Blueprint</h3>
            <p>Join the free BallOutBoys Skool community: drills, breakdowns and a team of athletes chasing the same goal.</p>
            <span className="more">Join free <External /></span>
          </a>
          <Link href="/merch" className="card hover reveal" style={{ display: "grid", gridTemplateColumns: "1fr 96px", gap: 18, alignItems: "center" }}>
            <div>
              <span className="pill">Merch</span>
              <h3>Rep the brand</h3>
              <p>BallOutBoys apparel and gear. Shop the latest drop.</p>
              <span className="more">Shop merch <Arrow /></span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.merchPhotos[0].src} alt={site.merchPhotos[0].alt} loading="lazy" style={{ width: 96, aspectRatio: "2/3", objectFit: "cover", borderRadius: 10 }} />
          </Link>
          <Link href="/ghosthop" className="card hover reveal">
            <span className="pill">Coming 2027</span>
            <h3>Ghosthop</h3>
            <p>A new product from BallOutBoys is on the way. Join the waitlist to get first access.</p>
            <span className="more">Join the waitlist <Arrow /></span>
          </Link>
        </div>
      </section>

      <Partners />

      <CtaBand
        title={<>Ready to <span style={{ color: "#fff" }}>ball out?</span></>}
        lead="New to BallOutBoys? Create your account in the app or book your free athlete advising call."
        primary={{ href: links.newClientSignup, label: "New Client Sign Up", external: true }}
        secondary={{ href: links.clientSignIn, label: "Existing Client Login", external: true }}
      />
    </>
  );
}
