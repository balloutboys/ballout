import type { Metadata } from "next";
import { Checks, Faq, PageHead } from "@/components/Blocks";
import { External } from "@/components/Icons";
import { booking, site } from "@/site.config";
import Reviews from "@/components/Reviews";

export const metadata: Metadata = {
  title: "1-on-1 Lessons",
  description: "Book a private 1-on-1 baseball or softball lesson with BallOutBoys Athletics in metro Atlanta. Pay securely online.",
};

export default function LessonsPage() {
  const lesson = booking.find((b) => b.id === "1on1")!;
  return (
    <>
      <PageHead eyebrow="Private training" title={<>1-on-1 <span className="accent">Lessons</span></>} lead="Personalized instruction built around your swing, your arm, and your individual development goals. Choose a time, book your session, and come ready to work.">
        <div className="btn-row" style={{ marginTop: 26 }}>
          <a href="#book" className="btn btn-primary">Book a lesson</a>
        </div>
      </PageHead>

      <section className="section tight">
        <div className="wrap narrow stack-lg reveal">
          <span className="eyebrow">Our approach</span>
          <h2 className="h-md">Skills, mindset <span className="accent">and confidence.</span></h2>
          <p className="lead" style={{ maxWidth: "none" }}>At Ball Out Boys, we&rsquo;re passionate about helping athletes sharpen their skills, strengthen their mindset, and build confidence on and off the field. Our goal is to guide players to trust in their abilities, embrace new techniques, and develop both mentally and physically so they can compete at the highest levels of baseball.</p>
          <p className="lead" style={{ maxWidth: "none" }}>We believe in pairing athletes&rsquo; commitment and dedication with trainers who serve not just as coaches, but also as mentors and role models. Together, we help players elevate their skills, decision-making, and overall potential as athletes.</p>
        </div>
      </section>

      <section className="section alt" id="book">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start", marginBottom: 32 }}>
            <div className="stack">
              <span className="eyebrow">Book now</span>
              <h2 className="h-lg">Schedule your <span className="accent">session</span></h2>
            </div>
            <Checks items={["Hitting, throwing, fielding or speed", "Fully personalized to the athlete, any age", "5-lesson pack for ages 8–13 only", "Reschedule from your confirmation email"]} />
          </div>
          <div className="cta-band" style={{ padding: "40px 24px" }}>
            <h3 className="h-md">Ready to book?</h3>
            <p className="lead">Pick your times and pay securely in the BallOutBoys app.</p>
            <div className="btn-row" style={{ justifyContent: "center", marginTop: 22 }}>
              <a href={lesson.url} target="_blank" rel="noopener" className="btn btn-white">Book 1-on-1 lessons <External /></a>
            </div>
          </div>
        </div>
      </section>

      <Reviews ids={["larry", "karen", "ismael"]} title={<>1-on-1 <span className="accent">results</span></>} />

      <section className="section">
        <div className="wrap narrow">
          <Faq items={[
            { q: "What ages can take lessons?", a: "1-on-1 lessons are open to athletes of any age. The 5-lesson pack is only for athletes ages 8–13. Athletes under 13 start with a free assessment, then can continue with 1-on-1 lessons or, if they are ages 8–13, the 5-lesson pack. Group-training memberships are for ages 13+." },
            { q: "How do I pay?", a: "You pay securely in the BallOutBoys app when you book." },
            { q: "Can I reschedule or cancel?", a: "Yes. Manage your sessions in the BallOutBoys app. See our Terms of Service for the cancellation policy." },
            { q: "Where are lessons held?", a: `In ${site.location}. The exact location is in your confirmation.` },
            { q: "Are lessons included in membership?", a: "Individual lessons are not included in membership. All private lessons are booked and paid for separately based on each athlete\u2019s individual development needs." },
          ]} />
        </div>
      </section>
    </>
  );
}
