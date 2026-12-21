import { SITE_URL } from "@/lib/site-url";

// Site-wide ProfessionalService structured data (schema.org), built from the
// business details on content/mentions-legales (address, SIRET) and the
// site header (phone, Instagram) - helps Google understand GF Expertise as
// a real local business rather than just a stack of unrelated pages.
//
// Uses the exact same "@id" ("#organization") as the Organization node that
// the migrated WordPress pages' own RankMath-generated JSON-LD graph already
// references (their WebPage.about / WebSite.publisher point at it) - this
// node, not a second one, is what those references now resolve to, since
// the thinner duplicate was removed from every page's own graph. sameAs
// carries both social links the two versions had split across them.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "GF Expertise",
  image: `${SITE_URL}/wp-content/uploads/2021/12/Logo-gf-expertise.png`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/wp-content/uploads/2021/12/Logo-gf-expertise.png`,
    width: 828,
    height: 776,
  },
  url: SITE_URL,
  telephone: "+33662433684",
  email: "gauthier.gfexpertise@gmail.com",
  founder: {
    "@type": "Person",
    name: "Frédéric Gauthier",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "4 Rue des Morilles",
    postalCode: "40260",
    addressLocality: "Linxe",
    addressCountry: "FR",
  },
  // Commune-center coordinates for Linxe (40260) - precise enough for a
  // local-business map listing, not meant to pin the exact building.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.9217,
    longitude: -1.2456,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "19:00",
  },
  areaServed: ["Landes", "Pays Basque", "Pyrénées-Atlantiques", "Béarn", "Bordeaux"],
  sameAs: ["https://www.instagram.com/gf.expertise/", "https://www.youtube.com/@fredericgauthier7992"],
};

export default function OrganizationJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
