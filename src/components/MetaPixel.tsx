"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { metaEventForHref, trackMeta } from "@/lib/meta-pixel";

/**
 * Fires PageView on client-side navigations and records conversion clicks.
 * The base pixel snippet lives in the root layout so it is present in HTML.
 */
export default function MetaPixel() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  const purchased = useRef(false);

  // Base snippet already fires PageView on first load. Only fire again on later route changes.
  useEffect(() => {
    if (lastPath.current === null) {
      lastPath.current = pathname;
    } else if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      trackMeta("PageView");
    }

    if (pathname === "/ebook/thank-you" && !purchased.current) {
      purchased.current = true;
      trackMeta("Purchase", { content_name: "How To Move Like A Pro Before You're A Pro", content_type: "product" });
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const tracked = metaEventForHref(link.href);
      if (tracked) trackMeta(tracked);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
