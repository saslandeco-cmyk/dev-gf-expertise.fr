import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import OrganizationJsonLd from "@/components/OrganizationJsonLd";
import OffcanvasPanelController from "@/components/OffcanvasPanelController";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import ReviewsWidgetPositioner from "@/components/ReviewsWidgetPositioner";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Site-wide kill switch while the migration isn't ready to go live.
  // Every page inherits this unless it sets its own `robots` - remove once
  // ready to be indexed for real (and restore the sitemap link in robots.ts).
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        <OrganizationJsonLd />
        <OffcanvasPanelController />
        <CookieConsentBanner />
        {children}
        {/* Powers the Google-reviews carousel on home/contact/expert-en-
            batiment/expert-en-batiment-landes-pays-basque-bordeaux-sud (per
            Trustindex's own dashboard page-targeting, not a placeholder in
            our markup - the static <pre class="ti-widget"> that used to be
            here was a dead November snapshot from the WordPress migration
            and has been removed). This is Trustindex's standalone
            "universal" embed (account dashboard > Widgets > Embed code),
            not the WordPress-plugin loader - it fetches live review data
            itself via its own hash-identified API rather than depending on
            WordPress to keep a cached copy fresh, which matters since this
            site is meant to replace WordPress entirely, not run alongside
            it. ReviewsWidgetPositioner relocates the widget it injects
            (appended to <body>, landing after the page) to just above the
            footer. */}
        <Script src="https://cdn.trustindex.io/loader.js?65ef23687a63957d9906eeb8168" strategy="lazyOnload" />
        <ReviewsWidgetPositioner />
      </body>
    </html>
  );
}
