import sanitizeHtml from "sanitize-html";

// Allowlist matched exactly to what components/admin/RichTextEditor.tsx
// (Tiptap: StarterKit + Image + Link) can actually produce, so sanitizing
// legitimate editor output is a no-op - this only strips something when the
// stored bodyHtml contains more than the editor itself ever would (a script
// tag, an event handler attribute, a javascript: URL, hand-edited markup,
// an older row from before this existed, etc).
const ALLOWED_TAGS = [
  "p", "br", "hr",
  "h1", "h2", "h3", "h4", "h5", "h6",
  "strong", "em", "s", "code", "pre",
  "ul", "ol", "li",
  "blockquote",
  "a", "img",
];

const ALLOWED_ATTRIBUTES: sanitizeHtml.IOptions["allowedAttributes"] = {
  a: ["href", "target", "rel"],
  img: ["src", "alt", "width", "height"],
};

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ["http", "https", "mailto"],
    // Belt and suspenders beyond the scheme allowlist above.
    disallowedTagsMode: "discard",
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
    },
  });
}
