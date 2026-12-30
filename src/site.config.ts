/**
 * BallOutBoys Athletics: every link, price and media file on the site lives here.
 * Edit this file to update the website. Empty strings ("") hide or fall back gracefully.
 */

export const site = {
  name: "BallOutBoys Athletics",
  coach: "Coach Ned",
  legalName: "Ball Out Boys, LLC",
  coachPhoto: "/media/merch/multicolor-tee-bw.jpg",
  /** Slideshow next to the story on the About page. */
  coachSlides: [
    "/media/merch/multicolor-tee-bw.jpg",
    "/media/athletes/power-swing.jpg",
    "/media/athletes/pop-up-catch.jpg",
    "/media/athletes/pride-ready.jpg",
    "/media/athletes/ready-third-base.jpg",
    "/media/athletes/dugout.jpg",
    "/media/athletes/power-swing-logo.jpg",
  ],
  shortName: "BallOutBoys",
  tagline: "Baseball & softball player development",
  location: "Metro Atlanta, GA",
  motto: "Ball out at all times. You never know who's watching.",
  /** Quote in the site footer. */
  footerQuote: {
    text: "The best players execute when opportunity meets preparation. Therefore, \u201cBall Out\u201d at all times you never know who\u2019s watching.",
    by: "Ned Flemister Jr",
  },

  // Contact shown in the footer, Privacy Policy and Terms. Leave "" to hide.
  contactEmail: "info@balloutboysathletics.com",
  contactPhone: "",

  social: {
    instagram: "https://www.instagram.com/trainwithneddy/",
    tiktok: "https://www.tiktok.com/@trainwithneddy6",
    youtube: "https://www.youtube.com/@BalloutboysAthletics",
  },

  links: {
    newClientSignup: "https://beturrapp.com/join/balloutboys-athletics?package=0899e30e-0731-4cb5-944d-c53e7929b95b",
    foundersDeposit: "https://beturrapp.com/join/balloutboys-athletics?package=0899e30e-0731-4cb5-944d-c53e7929b95b",
    clientSignIn: "https://beturrapp.com",
    onlineStore: "https://www.balloutboysathletics.com",
    skool: "https://www.skool.com/the-rotational-force-blueprint-4992/about",
    ebookCheckout: "https://buy.stripe.com/8x25kD8lUds60O1aze3VC05",
    // Stripe Payment Link > After payment > "Don't show confirmation page" > redirect to this page:
    ebookThankYou: "https://www.balloutboysathletics.com/ebook/thank-you",
    skoolClassroom: "https://www.skool.com/the-rotational-force-blueprint-4992/classroom/623a61f2",
    skoolApp: "https://apps.apple.com/app/id6447270545",
    lessonsBooking: "https://balloutboys.as.me",
    // Athlete advising call (ebook bonus: 3-day free trial). Replace with your own booking link.
    advisingCall: "https://calendly.com/balloutboysathletics/strategy-call",
    merchStore: "https://balloutboysmerch.com",
    // Your Google Business reviews link (shows a "Read on Google" button). Leave "" to hide.
    googleReviews: "https://share.google/WstQeSODwrDuPo35r",
    // Where the summer program "Reserve a spot" buttons go. Hidden while site.summer.bookingOpen is false.
    summerSignup: "https://calendly.com/balloutboysathletics/summer-pogram",
  },

  /**
   * Background highlight reel for the home page hero (like the example video).
   * Drop .mp4 files in /public/media/highlights/ and list them here, e.g.
   *   "/media/highlights/hitting-1.mp4"
   * Keep each clip short (5-10s), muted, under ~8 MB. They crossfade in order.
   */
  /** What plays behind the home headline: "photos" (bright, rotating heroPhotos) or "videos" (heroHighlights). */
  heroMode: "videos" as "photos" | "videos",

  /**
   * Phone (vertical) versions are the same filename ending in "-v.mp4", centered on the hitter.
   * portraitClips are already vertical and play on phones as-is.
   */
  heroHighlights: [
    "/media/highlights/night-at-bat.mp4",
    "/media/highlights/game-at-bat.mp4",
    "/media/highlights/base-hit.mp4",
    "/media/highlights/night-game-pitch.mp4",
    "/media/highlights/day-game-at-bat.mp4",
    "/media/highlights/day-at-bat-2.mp4",
  ] as string[],

  /**
   * Athlete photos. Drop images in /public/media/athletes/ and list them here.
   * They show in the home page gallery and the About page.
   */
  athletePhotos: [
    { src: "/media/athletes/power-swing.jpg" },
    { src: "/media/athletes/night-swing.jpg" },
    { src: "/media/athletes/softball.jpg" },
    { src: "/media/athletes/captured-by-jss.jpg", caption: "Photo: Jayleigh's Sideline Shots" },
    { src: "/media/athletes/college-portrait.jpg" },
    { src: "/media/athletes/pop-up-catch.jpg" },
    { src: "/media/athletes/dugout.jpg" },
    { src: "/media/athletes/pride-ready.jpg" },
    { src: "/media/athletes/second-base.jpg" },
    { src: "/media/athletes/diving-stop.jpg" },
    { src: "/media/athletes/walk-up.jpg" },
    { src: "/media/athletes/infield-throw.jpg" },
    { src: "/media/athletes/youth-fielding.jpg" },
    { src: "/media/athletes/slide-second.jpg" },
    { src: "/media/athletes/ready-third-base.jpg" },
    { src: "/media/athletes/at-bat.jpg" },
    { src: "/media/athletes/infield-ready.jpg" },
  ] as { src: string; name?: string; caption?: string }[],

  /** Photos that rotate behind the home page headline until heroHighlights videos are added. */
  heroPhotos: [
    "/media/athletes/power-swing.jpg",
  ],

  /** Vertical (phone) clips. They show as tall tiles in the Highlights section only. */
  portraitClips: ["/media/highlights/cage-swing.mp4"] as string[],

  /** Merch lookbook photos (merch page). */
  merchPhotos: [
    { src: "/media/merch/athletics-tee-portrait.jpg", alt: "BallOutBoys Athletics black tee" },
    { src: "/media/merch/multicolor-tee.jpg", alt: "BallOutBoys multicolor tee" },
    { src: "/media/merch/orange-star-jacket.jpg", alt: "BallOutBoys black and orange star zip hoodie set" },
    { src: "/media/merch/five-star-hoodie.jpg", alt: "BallOutBoys 5-Star zip hoodie" },
    { src: "/media/merch/the-champ-tee.jpg", alt: "The Champ youth tee, back print" },
    { src: "/media/merch/train-develop-compete-tee.jpg", alt: "Train Develop Compete tee, back print" },
    { src: "/media/merch/gods-favorite-tee.jpg", alt: "God's Favorite tee" },
    { src: "/media/merch/globe-performance-tee.jpg", alt: "BallOutBoys globe performance tee and shorts" },
    { src: "/media/merch/multicolor-hoodie.jpg", alt: "BallOutBoys multicolor hoodie" },
    { src: "/media/merch/ball-out-girls-blue-set.jpg", alt: "Ball Out Girls blue sports bra and shorts set" },
    { src: "/media/merch/black-tee.jpg", alt: "BallOutBoys black globe tee" },
    { src: "/media/merch/globe-tee-back.jpg", alt: "BallOutBoys youth tee, back print" },
    { src: "/media/merch/youth-long-sleeve.jpg", alt: "BallOutBoys youth long sleeve" },
    { src: "/media/merch/stick-talk-tee.jpg", alt: "Stick Talk youth tee" },
    { src: "/media/merch/multicolor-tee-car.jpg", alt: "BallOutBoys multicolor tee, standing on a car at night" },
    { src: "/media/merch/multicolor-tee-bw.jpg", alt: "BallOutBoys multicolor tee" },
  ],

  /** Team results with photos (home + about pages). */
  wins: [
    { src: "/media/athletes/team-champions.jpg", title: "42 Classic", detail: "Champions" },
    { src: "/media/athletes/team-fathers-day-pg-champions.jpg", title: "Perfect Game Father's Day Classic", detail: "Champions" },
    { src: "/media/athletes/team-baseballface-cares-champions.jpg", title: "Baseballface Cares Tournament", detail: "Champions", pos: "center 62%" },
    { src: "/media/athletes/team-finalist.jpg", title: "Perfect Game Sunday Series", detail: "Finalist" },
    { src: "/media/athletes/team-pg-atlanta-fall-finalist.jpg", title: "Perfect Game Atlanta Fall Classic", detail: "Finalist" },
    { src: "/media/athletes/team-pg-summer-showdown-finalist.jpg", title: "Perfect Game Summer Showdown", detail: "Finalist", pos: "center 72%" },
    { src: "/media/athletes/team-pg-select-festival-finalist.jpg", title: "Perfect Game Select Festival", detail: "Finalist" },
  ],

  /** Sponsor logos shown on the home page. bg = tile color behind the logo. */
  partners: [
    { name: "Midnight Vending LLC", src: "/media/partners/midnight-vending.png", bg: "#000000" },
    { name: "ECS Agency", src: "/media/partners/ecs-agency.jpg", bg: "#fbfaf6" },
    { name: "The Rack", src: "/media/partners/the-rack.png", bg: "#ffffff" },
    { name: "Jayleigh's Sideline Shots", src: "/media/partners/jayleighs-sideline-shots.png", bg: "#000000" },
    { name: "Executive Stay Co", src: "/media/partners/executive-stay-co-logo.png", bg: "#ffffff" },
  ] as { name: string; src: string; bg: string; url?: string }[],

  /**
   * Video testimonials (YouTube or Vimeo links). Parents show in a big row, athletes below.
   * summer: true also shows it on the Summer page.
   */
  testimonials: [
    { url: "https://vimeo.com/1246780769", label: "Summer program parent", type: "parent", summer: true },
    { url: "https://vimeo.com/1246780772", label: "Youth parent", type: "parent" },
    { url: "https://vimeo.com/1246780773", label: "100 → 110 MPH exit velo", type: "athlete", results: ["Gained 10+ lbs", "Built an in-season routine", "Plus strength in all lifts"] },
    { url: "https://vimeo.com/1246780770", label: "92 → 99 MPH exit velo", type: "athlete", results: ["Mental game: learning the swing & trusting the outcome", "Plus strength in all lifts"] },
    { url: "https://vimeo.com/1246780766", label: "82 → 92 MPH exit velo", type: "athlete", results: ["All-time record box jump (56 in)", "Plus strength in all lifts"] },
    { url: "https://vimeo.com/1246780771", label: "65 → 76 MPH exit velo", type: "athlete", results: ["\u201cSmoother mechanics on both sides of the plate\u201d", "Plus strength in all lifts"] },
    { url: "https://vimeo.com/1246780774", label: "62 → 73 MPH exit velo", type: "athlete", results: ["Mental game: less overthinking allowed cleaner mechanics", "Plus strength in all lifts"] },
  ] as { url: string; label: string; type: "athlete" | "parent"; summer?: boolean; results?: string[] }[],

  /** Join popup (shows once a week per visitor). */
  popup: { image: "/media/merch/five-star-hoodie.jpg" },

  /** Founder Member grand-opening offer. Hides automatically after the deadline (end of that day, ET). */
  founders: {
    spots: 30,
    deadlineLabel: "Jan 31",
    deadline: "2027-01-31T23:59:59-05:00",
    guarantee: "+5 MPH",
    guaranteeText: "exit velo in your first 30 days",
    perks: [
      "3 one-hour small-group sessions a week (4 once the facility opens in Feb 2027)",
      "Strength, speed & hitting in groups of up to 8",
      "Retest every 4 weeks: watch your numbers move",
      "Baseball & softball · ages 13+ · in person or online",
    ],
    fineprint: "Founder pricing is for the first 6 months; month-to-month is not eligible. After 6 months, membership becomes month to month unless you sign a new 6- or 12-month contract. Closes Jan 31, 2027 or when all 30 spots fill, whichever comes first. *30-Day Exit Velo Guarantee: eligibility terms apply.",
  },

  /**
   * VSL (video sales letter) videos. Use a YouTube / Vimeo link or an mp4 path
   * in /public/media/. Empty shows a "video coming soon" frame.
   */
  vsl: {
    // In-season VSL: plays at the top of the Membership page.
    membership: "https://youtu.be/4cnKOWIALp8",
    summer: "https://youtu.be/l7GpSgUfe7E",
  },

  /** Acuity: Stripe is connected inside Acuity (Business Settings > Payment Settings). */
  acuity: {
    // Optional: your Acuity owner ID from the embed code ("schedule.php?owner=XXXXX").
    // When set, the booking calendar embeds directly on the Lessons page.
    ownerId: "",
  },

  /**
   * Shopify Buy Button: shows your merch with "Add to cart" right on the Merch page.
   * Shopify admin > Sales channels > Buy Button > create a Collection button.
   * Copy domain, storefrontAccessToken and the collection id from the generated code.
   */
  shopify: {
    domain: "vzvsbk-hu.myshopify.com",
    // Public Buy Button token (safe to publish; it can only read products and create carts).
    storefrontAccessToken: "5efa64e4de5c5d3cab08c5123e2abfe5",
    // Public storefront where the Ghosthop waitlist form signs people up for emails.
    storefrontUrl: "https://balloutboysmerch.com",
    collections: [
      { id: "453813764347", title: "Sport Performance", url: "https://balloutboysmerch.com/collections/sport-performance", image: "https://cdn.shopify.com/s/files/1/0771/9750/8859/collections/5STARPhotoroom_20251029_125158.png?v=1776139048" },
      { id: "453813862651", title: "Streetwear", url: "https://balloutboysmerch.com/collections/streetwear", image: "https://cdn.shopify.com/s/files/1/0771/9750/8859/collections/Photoroom_20251029_133703.jpg?v=1776139208" },
      { id: "453814223099", title: "Ball Out Girls", url: "https://balloutboysmerch.com/collections/ball-out-girls", image: "https://cdn.shopify.com/s/files/1/0771/9750/8859/collections/Photoroom_20251029_121043.jpg?v=1776140406" },
      { id: "453813993723", title: "Kids Sports Gear & Fashion", url: "https://balloutboysmerch.com/collections/kids-sports-gear-fashion", image: "https://cdn.shopify.com/s/files/1/0771/9750/8859/collections/Photoroom_20251030_195559.jpg?v=1776139898" },
    ],
  },

  stats: [
    { value: "300+", label: "Athletes trained" },
    { value: "30+", label: "College commits" },
    { value: "5+", label: "Years coaching" },
    { value: "ATL", label: "Metro Atlanta based" },
  ],

  summer: {
    year: "2027",
    dates: "June 1 – July 31",
    ages: "Ages 13+ · baseball & softball",
    location: "Metro Atlanta",
    price: "Book your free call",
    spots: "Limited spots",
    // The Summer Program event in Calendly is off. Flip to true when it is
    // turned back on and the booking calendar shows again on /summer and /book.
    bookingOpen: false,
  },
};

export type Membership = {
  id: string;
  name: string;
  blurb: string;
  /** Body paragraph shown under the blurb when this plan is picked. */
  body: string;
  /** Checklist shown for this plan. */
  features: string[];
  featured?: boolean;
};

const joinBase = "https://beturrapp.com/join/balloutboys-athletics?package=";
export const embedUrl = (id: string) => `https://beturrapp.com/embed/package/${id}`;
export const joinUrl = (id: string) => `${joinBase}${id}`;

export const memberships: Membership[] = [
  {
    id: "238d6eaf-c852-449f-a2e7-7b07bb802330",
    name: "Year Round Membership",
    blurb: "A full year of development. Best value for athletes chasing the next level.",
    body: "Twelve months of structured training: build strength in the offseason, keep it in season, and retest every 4 weeks so you can see the progress.",
    features: [
      "Small-group training: strength, speed & hitting",
      "Retest every 4 weeks to track your numbers",
      "Everything managed in the Beturr app",
    ],
    featured: true,
  },
  {
    id: "3f166ce2-636a-4e37-8ffb-94182d6e921f",
    name: "In Season Membership",
    blurb: "A full season block: offseason build plus in-season maintenance.",
    body: "Six months to build your base and carry it into the season. A strong fit for athletes with one big season ahead.",
    features: [
      "Small-group training: strength, speed & hitting",
      "Retest every 4 weeks to track your numbers",
      "Everything managed in the Beturr app",
    ],
  },
  {
    id: "0899e30e-0731-4cb5-944d-c53e7929b95b",
    name: "Founders Member Program",
    blurb: "For current 1-on-1 and summer program athletes plus the first 30 new sign-ups. Founder pricing plus the +5 MPH exit velo guarantee in your first 30 days.*",
    body: "Founder pricing is for the first 6 months, with a 6-month commitment. After 6 months, membership becomes month to month unless you sign a new 6- or 12-month contract. Founders skip the 3-day trial and start on testing day. Closes Jan 31, 2027 or when all 30 spots fill, whichever comes first.",
    features: [
      "Small-group training: strength, speed & hitting",
      "Retest every 4 weeks to track your numbers",
      "Everything managed in the Beturr app",
    ],
  },
  {
    id: "aeea575c-c913-42a7-b0fb-b27e37a637e3",
    name: "Walk-On Membership",
    blurb: "Get started without the long commitment. Earn your spot.",
    body: "Train with BallOutBoys month to month. Prove it to yourself, then lock in a longer plan when you're ready.",
    features: [
      "Small-group training: strength, speed & hitting",
      "Retest every 4 weeks to track your numbers",
      "Everything managed in the Beturr app",
    ],
  },
];

/**
 * Booking page (/book). Each option opens its booking link. Beturr packages use joinUrl(<package id>).
 * Add a new option by copying one block. "url" can be any link: Beturr, Calendly, or a page on this site.
 */
export type BookingOption = {
  id: string;
  category: "Training" | "Calls" | "Programs";
  name: string;
  duration: string;
  who: string;
  summary: string;
  includes: string[];
  url: string;
  cta: string;
  free?: boolean;
};

export const booking: BookingOption[] = [
  {
    id: "1on1",
    category: "Training",
    name: "1-on-1 Lesson",
    duration: "Private session",
    who: "Baseball & softball · all ages",
    summary: "Private training with Coach Ned focused on your swing, your arm and your game.",
    includes: ["Hitting, throwing, fielding or speed: you pick the focus", "Drills to take home so the work sticks", "Book, pay and manage sessions in the Beturr app"],
    url: "https://beturrapp.com/join/balloutboys-athletics?package=24535870-23f8-4652-be61-e9a4c4cf59ff",
    cta: "Book",
  },
  {
    id: "membership",
    category: "Training",
    name: "Small-Group Membership",
    duration: "3 one-hour sessions a week (4 once the facility opens in Feb 2027)",
    who: "Ages 13+ · in person or online",
    summary: "Year-round small-group training in strength, speed and hitting, with a retest every 4 weeks.",
    includes: ["Groups of up to 8 athletes", "Retest every 4 weeks to track your numbers", "Year Round, In Season, Founders and Walk-On plans"],
    url: "https://beturrapp.com/join/balloutboys-athletics?package=0899e30e-0731-4cb5-944d-c53e7929b95b",
    cta: "Choose a membership",
  },
  {
    id: "advising",
    category: "Calls",
    name: "Athlete Advising Call",
    duration: "Phone or video call",
    who: "Athletes & parents",
    summary: "Talk with Coach Ned about your goals and get set up with a free 3-day training trial.",
    includes: ["Your goals, schedule and current level", "Which program fits best", "Set up your free 3-day trial"],
    url: "https://calendly.com/balloutboysathletics/strategy-call",
    cta: "Book my free call",
    free: true,
  },
  {
    id: "summer",
    category: "Programs",
    name: "Summer Program",
    duration: "June 1 – July 31",
    who: "Ages 13+ · baseball & softball",
    summary: "Book a free strategy call to cover your goals and how our development system works. This call is for fit\u2014acceptance isn\u2019t guaranteed.",
    includes: ["Rotational power and bat speed", "Speed, agility and strength", "Small groups so every athlete gets coached"],
    url: "https://calendly.com/balloutboysathletics/summer-pogram",
    cta: "Book your free call",
  },
];

/** Booking options currently shown on /book. Summer is hidden while booking is closed. */
export const visibleBooking: BookingOption[] = booking.filter(
  (b) => b.id !== "summer" || site.summer.bookingOpen,
);

export const nav = [
  { href: "/membership", label: "Membership" },
  { href: "/summer", label: "Summer Program" },
  { href: "/lessons", label: "1-on-1 Lessons" },
  { href: "/ebook", label: "Ebook" },
  { href: "/merch", label: "Merch" },
  { href: "/about", label: "About" },
];
