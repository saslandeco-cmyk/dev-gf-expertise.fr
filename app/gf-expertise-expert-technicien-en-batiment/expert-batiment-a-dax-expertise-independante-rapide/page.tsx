import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "Expert bâtiment à Mont-de-Marsan – Expertise indépendante rapide - GF Expertise",
  description: "Expert bâtiment indépendant à Mont-de-Marsan : fissures, humidité, malfaçons, réception de travaux. Expertise technique fiable et rapide.",
  alternates: { canonical: "https://gf-expertise.fr/gf-expertise-expert-technicien-en-batiment/expert-batiment-a-dax-expertise-independante-rapide/" },
  openGraph: {
    title: "Expert bâtiment à Mont-de-Marsan – Expertise indépendante rapide - GF Expertise",
    description: "Expert bâtiment indépendant à Mont-de-Marsan : fissures, humidité, malfaçons, réception de travaux. Expertise technique fiable et rapide.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2021/11/Fissure.png"],
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert bâtiment à Mont-de-Marsan – Expertise indépendante rapide - GF Expertise",
    description: "Expert bâtiment indépendant à Mont-de-Marsan : fissures, humidité, malfaçons, réception de travaux. Expertise technique fiable et rapide.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2021/11/Fissure.png"],
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "gf-expertise-expert-technicien-en-batiment", "expert-batiment-a-dax-expertise-independante-rapide");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "gf-expertise-expert-technicien-en-batiment/expert-batiment-a-dax-expertise-independante-rapide";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="wp-singular page-template-default page page-id-5086 page-child parent-pageid-454 wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-kit-919 modula-best-grid-gallery ct-elementor-default-template" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="5086" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
