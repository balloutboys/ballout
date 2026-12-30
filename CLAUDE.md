# BallOutBoys Athletics: brand notes

## Main message (use site-wide)
- Eyebrow: **BallOutBoys Athletics presents**
- Headline: **Building the Foundation of an Elite Athlete**
- Program name: **The Rotational Force Blueprint™**
- Description: "A guide to developing movement, rotational power, athleticism, and performance for the next level."
- Byline: **By Nedrick "Coach Ned" Flemister Jr.**

"How To Move Like A Pro Before You're A Pro" is the **ebook title only**. Use it only on ebook pages, cards and links (`/ebook`, `/ebook/thank-you`, ebook card on home, `/links` ebook item). Everywhere else use the main message above.

## Business facts
- Owner/coach: Coach Ned (Nedrick Flemister Jr.), Ball Out Boys, LLC, metro Atlanta, GA
- Contact: info@balloutboysathletics.com · IG @trainwithneddy · TikTok @trainwithneddy6 · YouTube @BalloutboysAthletics
- Stats: 300+ athletes trained, 30+ college commits, 5+ years coaching
- Brand colors: black/white with royal blue from the logo (see `src/app/globals.css` tokens)

## Where things live
- Almost all links, media, prices and copy settings: `src/site.config.ts`
- Reviews: `src/reviews.ts`
- Memberships, lessons: Beturr (`beturrapp.com/join/balloutboys-athletics?package=…`); merch: Shopify Buy Button (balloutboysmerch.com); ebook: Stripe payment link → `/ebook/thank-you`

## Summer Program
- It is a paid program (price shared on the call). Never label it "Free".
- The booking button stays "Book your free call" (the strategy call is free).
- Description: "Book a free strategy call to cover your goals and how our development system works."
- Always include: "This call is for fit—acceptance isn't guaranteed."
- Customer-facing app name: say "Beturr app" (never "BallOutBoys app").
- Summer Program Calendly event is intentionally OFF until April. Keep `summer.bookingOpen: false` in `src/site.config.ts` until then; set it to true when the event is turned back on.
- The athlete advising call (strategy-call) is for Membership only.
- Deploys: every merge to `main` deploys to two Vercel projects ("ballout" and "balloutboys"), so each merge uses 2 deploys of the daily limit. Batch small edits into one PR when possible.
