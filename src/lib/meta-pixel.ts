/**
 * Meta (Facebook) Pixel. Override with NEXT_PUBLIC_META_PIXEL_ID if the pixel changes.
 * Default is "BALL OUT BOYS Meta Pixel".
 */
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "29110058925244535";

export type MetaStandardEvent =
  | "PageView"
  | "Lead"
  | "InitiateCheckout"
  | "CompleteRegistration"
  | "Purchase";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

/** Official Meta Pixel base snippet, with this site's pixel ID. */
export function metaPixelBaseCode(pixelId = META_PIXEL_ID) {
  return `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');
fbq('track', 'PageView');`;
}

export function trackMeta(event: MetaStandardEvent, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  const send = () => {
    if (typeof window.fbq !== "function") return false;
    if (params) window.fbq("track", event, params);
    else window.fbq("track", event);
    return true;
  };

  if (send()) return;

  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (send() || tries > 40) window.clearInterval(timer);
  }, 50);
}

function hostOf(url: URL) {
  return url.hostname.replace(/^www\./, "").toLowerCase();
}

/**
 * Map an outbound CTA href to a Meta standard event.
 * Returns null when the click is not a tracked conversion.
 */
export function metaEventForHref(href: string, base = "https://www.balloutboysathletics.com"): MetaStandardEvent | null {
  let url: URL;
  try {
    url = new URL(href, base);
  } catch {
    return null;
  }

  const host = hostOf(url);
  const path = url.pathname.toLowerCase();

  // Ebook Stripe Payment Link
  if (host === "buy.stripe.com") return "InitiateCheckout";

  // BallOutBoys app join / package checkout
  if (host === "beturrapp.com" && path.startsWith("/join")) return "CompleteRegistration";

  // Book-a-call: GHL booking widget/links, plus the Calendly call links currently on the site
  if (
    (host === "api.leadconnectorhq.com" && path.includes("/widget/booking")) ||
    host.endsWith("leadconnectorhq.com") ||
    host.endsWith("msgsndr.com") ||
    (host === "calendly.com" && path.startsWith("/balloutboysathletics/"))
  ) {
    return "Lead";
  }

  return null;
}
