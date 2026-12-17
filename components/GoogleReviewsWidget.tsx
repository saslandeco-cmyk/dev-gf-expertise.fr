"use client";

import { useEffect } from "react";
import Script from "next/script";

const TRUSTINDEX_SRC = "https://cdn.trustindex.io/loader.js?65ef23687a63957d9906eeb8168";

// Trustindex's standalone "universal" embed (account dashboard > Widgets >
// Embed code) - independent of WordPress, fetches live review data itself
// via its own hash-identified API (verified: a genuine request to
// cdn.trustindex.io/widgets/.../content.html, 200 OK) rather than depending
// on a cached copy, so new reviews show up without anyone touching this
// site's code or content.
//
// The script always appends its widget as a bare <div class="ti-widget">
// directly on <body>, wherever that lands in the DOM - this watches for
// that element and relocates it inside this page's own <footer> once it
// appears.
//
// Rendered individually by each eligible page (not the root layout), so it
// only exists on pages that actually have a footer to put it in - blog
// articles and WordPress archive/author/category listings never render it.
export default function GoogleReviewsWidget() {
  useEffect(() => {
    let placed = false;

    function tryPlace(widget: Element) {
      if (placed) return;
      const footer = document.querySelector("footer");
      if (!footer) return;
      footer.appendChild(widget);
      placed = true;
    }

    const existing = document.querySelector(".ti-widget");
    if (existing) tryPlace(existing);
    if (placed) return;

    const observer = new MutationObserver((mutations) => {
      if (placed) {
        observer.disconnect();
        return;
      }
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) continue;
          const widget = node.classList.contains("ti-widget") ? node : node.querySelector(".ti-widget");
          if (widget) {
            tryPlace(widget);
            observer.disconnect();
            return;
          }
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return <Script src={TRUSTINDEX_SRC} strategy="lazyOnload" />;
}
