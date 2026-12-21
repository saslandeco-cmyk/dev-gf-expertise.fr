import * as cheerio from "cheerio";

/**
 * Extracts the question/answer pairs from the FAQ page's accordion markup
 * (Elementor's `.e-n-accordion-item`) and builds the matching FAQPage
 * JSON-LD object, so Google can show expandable FAQ rich results and AI
 * assistants get the Q&A pre-structured instead of having to parse the
 * migrated WordPress markup themselves. Reads from the already-rendered
 * HTML (post admin-override) rather than the static file, so an edit made
 * through the admin page editor stays in sync with the schema.
 */
export function buildFaqPageJsonLd(effectiveBodyHtml: string): object | null {
  const $ = cheerio.load(effectiveBodyHtml);
  const items = $(".e-n-accordion-item")
    .map((_, el) => {
      const $el = $(el);
      const question = $el.find(".e-n-accordion-item-title-text").first().text().trim();
      const answer = $el.find(".elementor-widget-text-editor .elementor-widget-container").first().text().trim();
      return question && answer ? { question, answer } : null;
    })
    .get()
    .filter((item): item is { question: string; answer: string } => item !== null);

  if (items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
