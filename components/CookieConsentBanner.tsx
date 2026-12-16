"use client";

import { useEffect, useState } from "react";

const GTM_ID = "GTM-KLDBZ25M";
const CONSENT_COOKIE = "cookies_consent";
// Matches the original Blocksy "forever" period (~27 years) so a visitor's
// choice doesn't get silently forgotten.
const CONSENT_MAX_AGE_SECONDS = 864_000_000;

function readConsentCookie(): "granted" | "denied" | null {
  const match = document.cookie.match(/(?:^|;\s*)cookies_consent=(granted|denied)/);
  return (match?.[1] as "granted" | "denied" | undefined) ?? null;
}

function writeConsentCookie(value: "granted" | "denied") {
  document.cookie = `${CONSENT_COOKIE}=${value}; max-age=${CONSENT_MAX_AGE_SECONDS}; path=/; SameSite=Lax`;
}

function loadGtm() {
  if (document.getElementById("gtm-script")) return;
  (window as unknown as { dataLayer: unknown[] }).dataLayer = (window as unknown as { dataLayer?: unknown[] }).dataLayer || [];
  (window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });
  const script = document.createElement("script");
  script.id = "gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

// Reimplements the Blocksy "cookies consent" plugin, which gated Google Tag
// Manager behind an accept/decline banner (cookie `blocksy_cookies_consent_accepted`
// + a WordPress AJAX call that injected the gated scripts). That plugin's
// client-side JS and its backend endpoint never shipped on these migrated
// pages, but the raw, unconditional GTM loader script was still present in
// every page's <head> (captured from a browser session that had already
// consented) - meaning GTM ran and could set tracking cookies for every
// visitor with no consent asked at all, unlike the real WordPress site.
// generate.mjs now strips that loader at the source; this component is what
// actually asks for consent and only then loads GTM, same end behaviour as
// the original plugin for a visitor who never answered the WordPress site
// before.
export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = readConsentCookie();
    if (consent === "granted") {
      loadGtm();
    } else if (consent === null) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  function respond(value: "granted" | "denied") {
    writeConsentCookie(value);
    if (value === "granted") loadGtm();
    setVisible(false);
  }

  return (
    <div className="cookie-notification" data-period="forever" data-type="type-1">
      <div className="container">
        <div className="ct-cookies-content">
          <p>
            Pour offrir les meilleures expériences, nous utilisons des technologies telles que les cookies pour
            stocker et/ou accéder aux informations des appareils. Le fait de consentir à ces technologies nous
            permettra de traiter des données telles que le comportement de navigation ou les ID uniques sur ce
            site. Le fait de ne pas consentir ou de retirer son consentement peut avoir un effet négatif sur
            certaines caractéristiques et fonctions.
          </p>
        </div>
        <div className="ct-button-group">
          <button type="button" className="ct-button ct-cookies-accept-button" onClick={() => respond("granted")}>
            Accepter
          </button>
          <button type="button" className="ct-button ct-cookies-decline-button" onClick={() => respond("denied")}>
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}
