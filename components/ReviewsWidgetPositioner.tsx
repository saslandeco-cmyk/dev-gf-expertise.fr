"use client";

import { useEffect } from "react";

// Trustindex's standalone embed (see app/layout.tsx's <Script>) injects its
// live reviews widget as a bare <div class="ti-widget"> appended directly to
// <body> - wherever that happens to land in the DOM, not tied to any
// placeholder in our markup (confirmed: it still injects even on pages with
// no trace of the widget in the static HTML, so this is page-URL targeting
// configured in the Trustindex dashboard, not something driven by our DOM).
// That append point ends up after this page's whole wrapper div, i.e.
// visually below the footer. This watches for that element appearing and
// relocates it to right before <footer>, once, the first time it shows up.
export default function ReviewsWidgetPositioner() {
  useEffect(() => {
    let placed = false;

    function tryPlace(widget: Element) {
      if (placed) return;
      const footer = document.querySelector("footer");
      if (!footer?.parentNode) return;
      if (widget.nextElementSibling === footer) {
        placed = true;
        return;
      }
      footer.parentNode.insertBefore(widget, footer);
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

  return null;
}
