import Link from "next/link";
import HighlightReel from "@/components/HighlightReel";
import BookingApp from "@/components/BookingApp";
import Founders from "@/components/Founders";
import Partners from "@/components/Partners";
import { CtaBand, Marquee } from "@/components/Blocks";
import { Arrow, External } from "@/components/Icons";
import { site } from "@/site.config";



const pillars = [
  { t: "Consistent development", d: "A structured development plan instead of random, occasional lessons." },
  { t: "Complete athlete training", d: "Hitting, strength and conditioning, athletic performance, and mental development." },
  { t: "Accountability", d: "Clear expectations, progress tracking, and consistent feedback." },
  { t: "Community", d: "An environment surrounded by athletes who take their development seriously." },
  { t: "Long-term growth", d: "Developing skills that translate into game performance, not just cage performance." },
];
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
              <a href={links.foundersDeposit} target="_blank" rel="noopener" className="btn btn-primary">Join the Membership <External /></a>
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

      <section className="section">
        <div className="wrap grid g2">
          <Link href="/ebook" className="card feature hover reveal" style={{ padding: 36 }}>
            <span className="pill">Ebook · Out now</span>
            <h3 style={{ fontSize: 40, marginTop: 16 }}>How to move like a pro before you&rsquo;re a pro</h3>
            <p>Mentality, nutrition, the weight room, discipline, money, God and your circle. Includes the free Skool community, a free month of the paid community and an advising call for a 3-day free trial.</p>
            <span className="more">Get the ebook <Arrow /></span>
          </Link>
          <div className="grid" style={{ gap: 20 }}>
            <a href={links.skool} target="_blank" rel="noopener" className="card hover reveal">
              <span className="pill">Free</span>
              <h3>The Rotational Force Blueprint</h3>
              <p>Join the free BallOutBoys Skool community: drills, breakdowns and a team of athletes chasing the same goal.</p>
              <span className="more">Join free <External /></span>
            </a>
            <Link href="/merch" className="card hover reveal" style={{ display: "grid", gridTemplateColumns: "1fr 110px", gap: 20, alignItems: "center" }}>
              <div>
              <span className="pill">Merch</span>
              <h3>Rep the brand</h3>
              <p>BallOutBoys apparel and gear. Shop the latest drop.</p>
              <span className="more">Shop merch <Arrow /></span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.merchPhotos[0].src} alt={site.merchPhotos[0].alt} loading="lazy" style={{ width: 110, aspectRatio: "2/3", objectFit: "cover", borderRadius: 10 }} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <Link href="/ghosthop" className="card hover reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "32px 36px" }}>
            <div>
              <span className="pill">Coming 2027</span>
              <h3 style={{ fontSize: 44, marginTop: 12 }}>Ghosthop</h3>
              <p>A new product from BallOutBoys is on the way. Join the waitlist to get first access.</p>
            </div>
            <span className="btn btn-ghost">Join the waitlist <Arrow /></span>
          </Link>
        </div>
      </section>

      <Partners />

      <CtaBand
        title={<>Ready to <span style={{ color: "#fff" }}>ball out?</span></>}
        lead="Hold a Founders spot with a $50 refundable deposit. 300+ athletes trained · 30+ college commits."
        primary={{ href: links.foundersDeposit, label: "Hold your Founders spot", external: true }}
        secondary={{ href: links.clientSignIn, label: "Existing Client Login", external: true }}
      />
    </>
  );
}
