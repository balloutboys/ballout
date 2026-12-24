import type { Metadata } from "next";
import VSL from "@/components/VSL";
import Memberships from "@/components/Memberships";
import Founders from "@/components/Founders";
import VideoBackdrop from "@/components/VideoBackdrop";
import Testimonials from "@/components/Testimonials";
import { Checks, CtaBand, Faq } from "@/components/Blocks";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Membership",
  description: "Join the BallOutBoys Athletics membership: year-round baseball and softball player development in metro Atlanta.",
};


export default function MembershipPage() {
  return (
    <>
      <section className="page-head has-video" style={{ paddingBottom: 80 }}>
        <VideoBackdrop start={3} />
        <div className="wrap">
          <div className="center stack" style={{ maxWidth: 900, margin: "0 auto" }}>
            <span className="eyebrow">BallOutBoys Membership</span>
            <h1 className="h-lg">Train like the next level <span className="accent">is already yours.</span></h1>
            <p className="lead">Watch the video, then pick your plan. This is how BallOutBoys athletes build strength, movement and the habits that get them seen.</p>
          </div>
          <div style={{ maxWidth: 960, margin: "40px auto 0" }}>
            <VSL url={site.vsl.membership} title="Watch: In-Season Training" />
          </div>
          <div className="btn-row" style={{ justifyContent: "center", marginTop: 32 }}>
            <a href={site.links.foundersDeposit} target="_blank" rel="noopener" className="btn btn-primary">Hold your Founders spot</a>
            <a href={site.links.advisingCall} target="_blank" rel="noopener" className="btn btn-ghost">Book your free athlete advising call</a>
          </div>
          <p className="muted" style={{ textAlign: "center", marginTop: 16 }}>{site.stats[0].value} athletes trained · {site.stats[1].value} college commits</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="stack reveal">
            <span className="eyebrow">What you get</span>
            <h2 className="h-lg">Everything in <span className="accent">one place</span></h2>
            <p className="lead">Your membership runs through the BallOutBoys app. Book sessions, follow your program and track your progress.</p>
          </div>
          <div className="reveal">
            <Checks items={[
              "Up to 4 one-hour small-group sessions a week",
              "Strength, speed and hitting in groups of 5–8",
              "Retest every 4 weeks so you can watch your numbers move",
              "Baseball & softball · ages 13+ · in person or online",
              "Pro-level habits: nutrition, recovery and routine",
              "Book and manage everything in the app",
              `Coaching from ${site.coach}, who has played the game at the pro level`,
            ]} />
          </div>
        </div>
      </section>

      <Testimonials title={<>Real athletes. <span className="accent">Real results.</span></>} />

      <Founders />

      <section className="section alt" id="plans">
        <div className="wrap">
          <div className="center stack reveal" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Plans</span>
            <h2 className="h-lg">Pick your <span className="accent">membership</span></h2>
            <p className="lead">Pick a plan, then see pricing and check out securely in the BallOutBoys app.</p>
          </div>
          <Memberships />
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <div className="stack reveal" style={{ marginBottom: 28 }}>
            <span className="eyebrow">FAQ</span>
            <h2 className="h-md">Questions</h2>
          </div>
          <Faq items={[
            { q: "Who is the membership for?", a: "Baseball and softball athletes who are serious about getting better, from youth players to high school and college athletes chasing the next level." },
            { q: "Where is training?", a: `We train in ${site.location}. Exact session locations are shared in the app after you join.` },
            { q: "How do I book sessions?", a: "Once you join, everything is in the BallOutBoys app: your schedule, bookings and program." },
            { q: "What are the Founders Membership terms?", a: "Founders pricing ends Jan 31, 2027, or when 30 spots fill. $299/month for months 1–6, then $350/month. Open to the first 30 sign-ups. 30-Day Guarantee: +5 mph exit velo in 30 days, or the next month is free. Hold a spot with a $50 refundable deposit that goes toward the first month. Ages 13 and up. Included: 4 sessions a week, groups of 8 or fewer, retesting every 4 weeks." },
            { q: "Which plan should I pick?", a: "Founders Membership is open to the first 30 sign-ups. The 12 Month Membership is the best value for a full year. The 6 Month plan covers a full season. Walk-On is the easiest way to get started." },
            { q: "I'm already a member. How do I sign in?", a: "Use the Client Login button at the top of the page." },
          ]} />
        </div>
      </section>

      <CtaBand
        title="Your spot is waiting."
        lead="Hold a Founders spot with a $50 refundable deposit. 300+ athletes trained · 30+ college commits."
        primary={{ href: site.links.foundersDeposit, label: "Hold your Founders spot", external: true }}
        secondary={{ href: "#plans", label: "See all plans" }}
      />
    </>
  );
}
