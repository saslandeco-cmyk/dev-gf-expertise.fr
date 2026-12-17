import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "Malfaçons : faut-il contacter un huissier, un expert d’assurance ou un indépendant ? - GF Expertise",
  description: "Malfaçons : huissier, expert d'assurance ou expert indépendant ? Comprendre qui contacter pour défendre réellement vos intérêts.",
  alternates: { canonical: "https://gf-expertise.fr/malfacons-huissier-expert-assurance-independant/" },
  openGraph: {
    title: "Malfaçons : faut-il contacter un huissier, un expert d’assurance ou un indépendant ? - GF Expertise",
    description: "Malfaçons : huissier, expert d'assurance ou expert indépendant ? Comprendre qui contacter pour défendre réellement vos intérêts.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/02/GF-exertise.png"],
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Malfaçons : faut-il contacter un huissier, un expert d’assurance ou un indépendant ? - GF Expertise",
    description: "Malfaçons : huissier, expert d'assurance ou expert indépendant ? Comprendre qui contacter pour défendre réellement vos intérêts.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/02/GF-exertise.png"],
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "malfacons-huissier-expert-assurance-independant");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "malfacons-huissier-expert-assurance-independant";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="wp-singular page-template page-template-elementor_header_footer page page-id-649 wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-template-full-width elementor-kit-919 elementor-page elementor-page-649 modula-best-grid-gallery" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="649" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
