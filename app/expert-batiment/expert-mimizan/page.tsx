import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "Expert bâtiment à Dax – Expertise indépendante rapide - GF Expertise",
  description: "Expert bâtiment indépendant à Dax et dans le sud des Landes : fissures, humidité, malfaçons, réception de travaux. Intervention rapide.",
  alternates: { canonical: "https://gf-expertise.fr/expert-batiment/expert-mimizan/" },
  openGraph: {
    title: "Expert bâtiment à Dax – Expertise indépendante rapide - GF Expertise",
    description: "Expert bâtiment indépendant à Dax et dans le sud des Landes : fissures, humidité, malfaçons, réception de travaux. Intervention rapide.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/12/Capture-decran-2020-12-16-133704.png"],
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert bâtiment à Dax – Expertise indépendante rapide - GF Expertise",
    description: "Expert bâtiment indépendant à Dax et dans le sud des Landes : fissures, humidité, malfaçons, réception de travaux. Intervention rapide.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/12/Capture-decran-2020-12-16-133704.png"],
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "expert-batiment", "expert-mimizan");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "expert-batiment/expert-mimizan";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="wp-singular page-template-default page page-id-718 page-child parent-pageid-570 wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-kit-919 elementor-page elementor-page-718 modula-best-grid-gallery ct-elementor-default-template" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="718" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
