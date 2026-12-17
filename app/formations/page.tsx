import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "Formation Aux Techniques du Bâtiment pour les Agents Immobiliers - GF Expertise",
  description: "Formation aux techniques du bâtiment pour les agents immobiliers : vocabulaire technique, réglementation thermique et garantie décennale.",
  alternates: { canonical: "https://gf-expertise.fr/formations/" },
  openGraph: {
    title: "Formation Aux Techniques du Bâtiment pour les Agents Immobiliers - GF Expertise",
    description: "Formation aux techniques du bâtiment pour les agents immobiliers : vocabulaire technique, réglementation thermique et garantie décennale.",
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Formation Aux Techniques du Bâtiment pour les Agents Immobiliers - GF Expertise",
    description: "Formation aux techniques du bâtiment pour les agents immobiliers : vocabulaire technique, réglementation thermique et garantie décennale.",
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "formations");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "formations";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="wp-singular page-template-default page page-id-837 wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-kit-919 elementor-page elementor-page-837 modula-best-grid-gallery ct-elementor-default-template" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="837" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
