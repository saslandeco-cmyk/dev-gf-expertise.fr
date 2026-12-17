import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

export const metadata: Metadata = {
  title: "Contact - GF Expertise",
  description: "Besoin de conseils ou d'un accompagnement ? Malfaçons, vices cachés, litiges travaux : contactez Frédéric Gauthier, expert en bâtiment indépendant.",
  alternates: { canonical: "https://gf-expertise.fr/contact/" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Contact - GF Expertise",
    description: "Besoin de conseils ou d'un accompagnement ? Malfaçons, vices cachés, litiges travaux : contactez Frédéric Gauthier, expert en bâtiment indépendant.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2026/02/expertbatimentlandespaysbasque.png"],
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact - GF Expertise",
    description: "Besoin de conseils ou d'un accompagnement ? Malfaçons, vices cachés, litiges travaux : contactez Frédéric Gauthier, expert en bâtiment indépendant.",
    images: ["https://gf-expertise.fr/wp-content/uploads/2026/02/expertbatimentlandespaysbasque.png"],
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "contact");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "contact";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ "form-error"?: string }>;
}) {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  const { "form-error": formError } = await searchParams;
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      {formError ? (
        <p
          style={{
            background: "#fdecea",
            color: "#c0392b",
            padding: "16px 24px",
            margin: 0,
            textAlign: "center",
          }}
        >
          Merci de renseigner tous les champs obligatoires du formulaire avant de l&apos;envoyer.
        </p>
      ) : null}
      <div className="wp-singular page-template page-template-elementor_header_footer page page-id-206 wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-template-full-width elementor-kit-919 elementor-page elementor-page-206 modula-best-grid-gallery" data-link="type-2" data-prefix="single_page" data-header="type-1" data-footer="type-1" data-burst_id="206" data-burst_type="page" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
      <GoogleReviewsWidget />
    </>
  );
}
