"use client";
import { useEffect, useState } from "react";
import { site } from "@/site.config";
import { Check, External } from "./Icons";

/** Founders Membership offer. Renders nothing once the deadline has passed. */
export default function Founders() {
  const f = site.founders;
  const [expired, setExpired] = useState(Date.now() > new Date(f.deadline).getTime());
  // Re-check in the visitor's browser so the section hides after the deadline without a rebuild.
  useEffect(() => { setExpired(Date.now() > new Date(f.deadline).getTime()); }, [f.deadline]);
  if (expired) return null;
  return (
    <section className="section" id="founders">
      <div className="wrap">
        <div className="founders reveal">
          <div className="f-left">
            <span className="eyebrow">Founders Membership</span>
            <h2 className="f-title">Founders <span className="accent">Members</span></h2>
            <p className="lead" style={{ color: "#d3dae4" }}>Open to the first {f.spots} sign-ups. Founders pricing ends {f.deadlineLabel}, 2027, or when {f.spots} spots fill.</p>
            <p className="lead" style={{ color: "#d3dae4" }}>{f.priceNow}/month for months 1–6, then {f.priceLater}/month. Hold a spot with a {f.deposit} refundable deposit that goes toward the first month.</p>
            <ol className="f-perks">
              {f.perks.map((p, i) => (<li key={p}><span>0{i + 1}</span>{p}</li>))}
            </ol>
            <p className="f-fine">{f.fineprint}</p>
          </div>
          <div className="f-right">
            <span className="f-badge">Only {f.spots} Founders spots</span>
            <p className="f-label">30-Day Guarantee</p>
            <p className="f-big">{f.guarantee}</p>
            <p className="f-sub">{f.guaranteeText}</p>
            <p className="f-sub2">Show up. Do the work. Guaranteed.</p>
            <dl className="f-rows">
              <div><dt>{site.stats[0].value}</dt><dd>Athletes trained</dd></div>
              <div><dt>{site.stats[1].value}</dt><dd>College commits</dd></div>
              <div><dt>Ends</dt><dd>Founders pricing ends {f.deadlineDetail}</dd></div>
              <div><dt>{f.priceNow}</dt><dd>{f.priceDetail}</dd></div>
              <div><dt>{f.deposit}</dt><dd>{f.depositDetail}</dd></div>
            </dl>
            <a href={site.links.foundersDeposit} target="_blank" rel="noopener" className="btn btn-white btn-block">Hold your Founders spot <External /></a>
            <p className="f-sub2" style={{ marginTop: 12 }}>{site.stats[0].value} athletes trained · {site.stats[1].value} college commits</p>
            <p className="f-sub2" style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center" }}><Check size={18} /> Questions? DM @trainwithneddy or email {site.contactEmail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
