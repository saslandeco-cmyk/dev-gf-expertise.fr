import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import OrganizationJsonLd from "@/components/OrganizationJsonLd";
import OffcanvasPanelController from "@/components/OffcanvasPanelController";
import CookieConsentBanner from "@/components/CookieConsentBanner";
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
        {/* Powers the Google-reviews carousel (markup already in
            content/{__home__,contact,expert-en-batiment,expert-en-batiment-landes-pays-basque-bordeaux-sud}/body.html
            as a <pre class="ti-widget">) - this official Trustindex loader
            was present on the live site but got stripped along with every
            other script during migration, leaving the widget's container
            collapsed/invisible. It's a no-op on pages without a .ti-widget
            element, so loading it site-wide is harmless. */}
        <Script src="https://cdn.trustindex.io/loader.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
