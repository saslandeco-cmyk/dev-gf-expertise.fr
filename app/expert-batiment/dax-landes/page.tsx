import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "Expert en Bâtiment Pau, Béarn et Dax / Mont de Marsan,Landes",
  description: "GF Expertise est votre expert indépendant. Il prendra en charge votre dossier dans les cas de sinistre (innondation, dégât des eaux, incendie, tempête,..;etc) , désaccord avec votre assureur, ou malfaçon lors de travaux, litige avec un artisan, étude des contrats et devis de travaux avant la signature, conseils techniques, résolution amiable des litiges.",
  alternates: { canonical: "https://gf-expertise.fr/expert-batiment/dax-landes/" },
  openGraph: {
    title: "Expert en Bâtiment Pau, Béarn et Dax / Mont de Marsan,Landes",
    description: "GF Expertise est votre expert indépendant. Il prendra en charge votre dossier dans les cas de sinistre (innondation, dégât des eaux, incendie, tempête,..;etc) , désaccord avec votre assureur, ou malfaçon lors de travaux, litige avec un artisan, étude des contrats et devis de travaux avant la signature, conseils techniques, résolution amiable des litiges.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/02/domolandes-gf-expertfise-2.jpg.png"],
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert en Bâtiment Pau, Béarn et Dax / Mont de Marsan,Landes",
    description: "GF Expertise est votre expert indépendant. Il prendra en charge votre dossier dans les cas de sinistre (innondation, dégât des eaux, incendie, tempête,..;etc) , désaccord avec votre assureur, ou malfaçon lors de travaux, litige avec un artisan, étude des contrats et devis de travaux avant la signature, conseils techniques, résolution amiable des litiges.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/02/domolandes-gf-expertfise-2.jpg.png"],
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "expert-batiment", "dax-landes");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "expert-batiment/dax-landes";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="wp-singular page-template page-template-elementor_header_footer page page-id-570 page-parent wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-template-full-width elementor-kit-919 elementor-page elementor-page-570 modula-best-grid-gallery" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="570" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
