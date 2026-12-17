import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "GF Expertise : Expert en Batiment Bayonne, Pays Basque, Landes",
  description: "Expert en Contruction Bayonne, Pays Basque - Landes et Pau, Béarn. GF EXPERTISE, représenté par M. GAUTHIER Frédéric est un expert d'assuré indépendant, impartial et objectif. GF EXPERTISE c’est plus de 25 ans d’expériences dans le bâtiment et plus particulièrement dans les disciplines suivantes : Expertise technique bâtiment, Audit technique immobilier, Assistance au maître d’ouvrage (client), l’économie de la construction et la maîtrise d’œuvre d’exécution.Expert en sinistres, malfaçons, fissures, litige, conseils avant achat ou travaux.",
  alternates: { canonical: "https://gf-expertise.fr/gf-expertise-expert-technicien-en-batiment/" },
  openGraph: {
    title: "GF Expertise : Expert en Batiment Bayonne, Pays Basque, Landes",
    description: "Expert en Contruction Bayonne, Pays Basque - Landes et Pau, Béarn. GF EXPERTISE, représenté par M. GAUTHIER Frédéric est un expert d'assuré indépendant, impartial et objectif. GF EXPERTISE c’est plus de 25 ans d’expériences dans le bâtiment et plus particulièrement dans les disciplines suivantes : Expertise technique bâtiment, Audit technique immobilier, Assistance au maître d’ouvrage (client), l’économie de la construction et la maîtrise d’œuvre d’exécution.Expert en sinistres, malfaçons, fissures, litige, conseils avant achat ou travaux.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/03/avis-page-jaune-gf-expertise-.jpg"],
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GF Expertise : Expert en Batiment Bayonne, Pays Basque, Landes",
    description: "Expert en Contruction Bayonne, Pays Basque - Landes et Pau, Béarn. GF EXPERTISE, représenté par M. GAUTHIER Frédéric est un expert d'assuré indépendant, impartial et objectif. GF EXPERTISE c’est plus de 25 ans d’expériences dans le bâtiment et plus particulièrement dans les disciplines suivantes : Expertise technique bâtiment, Audit technique immobilier, Assistance au maître d’ouvrage (client), l’économie de la construction et la maîtrise d’œuvre d’exécution.Expert en sinistres, malfaçons, fissures, litige, conseils avant achat ou travaux.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2020/03/avis-page-jaune-gf-expertise-.jpg"],
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "gf-expertise-expert-technicien-en-batiment");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "gf-expertise-expert-technicien-en-batiment";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="wp-singular page-template-default page page-id-454 page-parent wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-kit-919 elementor-page elementor-page-454 modula-best-grid-gallery ct-elementor-default-template" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="454" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
