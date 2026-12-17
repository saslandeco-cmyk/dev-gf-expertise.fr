import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "Protection des données personnelles - GF Expertise",
  description: "Politique de protection des données de GF Expertise : collecte, traitement et droits des utilisateurs conformément à la réglementation en vigueur.",
  alternates: { canonical: "https://gf-expertise.fr/politique-de-confidentialite/" },
  openGraph: {
    title: "Protection des données personnelles - GF Expertise",
    description: "Politique de protection des données de GF Expertise : collecte, traitement et droits des utilisateurs conformément à la réglementation en vigueur.",
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Protection des données personnelles - GF Expertise",
    description: "Politique de protection des données de GF Expertise : collecte, traitement et droits des utilisateurs conformément à la réglementation en vigueur.",
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "politique-de-confidentialite");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "politique-de-confidentialite";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="privacy-policy wp-singular page-template page-template-elementor_header_footer page page-id-3 wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-template-full-width elementor-kit-919 elementor-page elementor-page-3 modula-best-grid-gallery" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="3" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
