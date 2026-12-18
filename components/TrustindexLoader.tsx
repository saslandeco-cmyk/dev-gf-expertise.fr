"use client";

import { useEffect } from "react";

const TRUSTINDEX_LOADER_SRC = "https://cdn.trustindex.io/loader.js";

// Loads Trustindex's loader script on mount (immediately, not deferred to
// browser idle time like next/script's "lazyOnload") so it can scan the page
// for its <div data-src="...loader.js?<hash>"> placeholder as early as
// possible - an experiment to rule out load timing as the reason the widget
// fetches its data successfully but never renders on this page.
export default function TrustindexLoader() {
  useEffect(() => {
    if (document.querySelector(`script[src="${TRUSTINDEX_LOADER_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = TRUSTINDEX_LOADER_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
}
