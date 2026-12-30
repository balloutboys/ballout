import type { Metadata } from "next";
import VSL from "@/components/VSL";
import Founders from "@/components/Founders";
import Memberships from "@/components/Memberships";
import VideoBackdrop from "@/components/VideoBackdrop";
import Testimonials from "@/components/Testimonials";
import { Checks, CtaBand, Faq } from "@/components/Blocks";
import { Arrow } from "@/components/Icons";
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
            <p className="lead">Watch the video, then book your free athlete advising call. This is how BallOutBoys athletes build strength, movement and the habits that get them seen.</p>
          </div>
          <div style={{ maxWidth: 960, margin: "40px auto 0" }}>
            <VSL url={site.vsl.membership} title="Watch: In-Season Training" />
          </div>
          <div className="how reveal">
            <p className="eyebrow" style={{ justifyContent: "center" }}>How it works</p>
            <ol className="how-steps">
              {[
                { t: "Book your free call", d: "Pick a time for a free athlete advising call with Coach Ned." },
                { t: "Get your plan", d: "We go over your goals and match you to the membership that fits." },
                { t: "Start training", d: "Small-group sessions, retesting every 4 weeks, everything in the app." },
              ].map((x, i) => (
                <li key={x.t} className="card"><span className="num">0{i + 1}</span><div><h3>{x.t}</h3><p>{x.d}</p></div></li>
              ))}
            </ol>
          </div>
          <div className="btn-row" style={{ justifyContent: "center", marginTop: 32 }}>
            <a href={site.links.advisingCall} target="_blank" rel="noopener" className="btn btn-primary">Book your free athlete advising call <Arrow /></a>
          </div>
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
              "3 one-hour small-group sessions a week (4 once the facility opens in Feb 2027)",
              "Strength, speed and hitting in groups of up to 8",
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
            <p className="lead">Pick a plan, then book your free athlete advising call to get started.</p>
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
            { q: "Who is the membership for?", a: "Baseball and softball athletes ages 13 and up who are serious about getting better, from youth players to high school and college athletes chasing the next level. All group-training memberships are for ages 13+. Athletes under 13 start with a free assessment, then can continue with 1-on-1 lessons, which are open to any age, or the 5-lesson pack for ages 8–13." },
            { q: "Where is training?", a: `We train in ${site.location}. Exact session locations are shared in the app after you join.` },
            { q: "How do I book sessions?", a: "Once you join, everything is in the BallOutBoys app: your schedule, bookings and program." },
            { q: "Which plan should I pick?", a: "The Year Round Membership is the best regular value. The In Season plan covers a full season. Walk-On is month to month with no long-term commitment. New athletes ages 13+ can start with a free 3-day trial; Founders skip the trial and start on testing day." },
            { q: "I'm already a member. How do I sign in?", a: "Use the Client Login button at the top of the page." },
          ]} />
        </div>
      </section>

      <CtaBand
        title="Your spot is waiting."
        lead="Join today and start training like a pro."
        primary={{ href: site.links.advisingCall, label: "Book your free athlete advising call", external: true }}
        secondary={{ href: site.links.newClientSignup, label: "New Client Sign Up", external: true }}
      />
    </>
  );
}
