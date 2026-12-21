import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getEffectiveBodyHtml } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Archives des Non classé - GF Expertise",
  description: "",
  alternates: { canonical: "https://gf-expertise.fr/category/non-classe/" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Archives des Non classé - GF Expertise",
    siteName: "GF Expertise",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Archives des Non classé - GF Expertise",
  },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "category", "non-classe");
const headHtml = fs.readFileSync(path.join(CONTENT_DIR, "head.html"), "utf8");
const bodyHtml = fs.readFileSync(path.join(CONTENT_DIR, "body.html"), "utf8");
const SLUG = "category/non-classe";

export default async function Page() {
  const effectiveBodyHtml = await getEffectiveBodyHtml(SLUG, bodyHtml);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      <div className="archive category category-non-classe category-1 wp-custom-logo wp-embed-responsive wp-theme-blocksy wp-child-theme-gf-expertise-child elementor-default elementor-kit-919 modula-best-grid-gallery ct-elementor-default-template" data-link="type-2" data-prefix="categories" data-header="type-1" data-footer="type-1" data-burst_id="0" data-burst_type="category" dangerouslySetInnerHTML={{ __html: effectiveBodyHtml }} />
    </>
  );
}
