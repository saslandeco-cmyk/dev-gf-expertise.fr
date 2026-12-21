import type { Metadata } from "next";
import "./globals.css";
import OrganizationJsonLd from "@/components/OrganizationJsonLd";
import OffcanvasPanelController from "@/components/OffcanvasPanelController";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "uOhxChapr9EiJ7qzFANgd8V7nGkF20OmJQPpgnZ5YVg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        <OrganizationJsonLd />
        <OffcanvasPanelController />
        <CookieConsentBanner />
        {children}
      </body>
    </html>
  );
}
