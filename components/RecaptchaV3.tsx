"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

// Fills in the contact form's existing (but empty) WPForms
// `wpforms[recaptcha]` hidden field - a leftover from the migrated
// WordPress markup, which already had a v3 integration wired up - with a
// fresh token right before the plain HTML POST goes out. The form has no
// onSubmit handler of its own (static migrated markup, no client JS
// originally), so this intercepts the native submit once, fetches the
// token, then re-submits programmatically.
export default function RecaptchaV3() {
  useEffect(() => {
    if (!SITE_KEY) return;
    const form = document.querySelector<HTMLFormElement>("form.wpforms-form");
    if (!form) return;
    const tokenField = form.querySelector<HTMLInputElement>('input[name="wpforms[recaptcha]"]');
    if (!tokenField) return;

    function handleSubmit(e: SubmitEvent) {
      if (tokenField!.value) return; // token already attached, let it through
      e.preventDefault();
      window.grecaptcha?.ready(() => {
        window
          .grecaptcha!.execute(SITE_KEY!, { action: "contact" })
          .then((token) => {
            tokenField!.value = token;
            form!.requestSubmit();
          })
          .catch(() => form!.requestSubmit()); // reCAPTCHA failed client-side - let the server decide
      });
    }

    form.addEventListener("submit", handleSubmit);
    return () => form.removeEventListener("submit", handleSubmit);
  }, []);

  if (!SITE_KEY) return null;

  return <Script src={`https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`} strategy="afterInteractive" />;
}
