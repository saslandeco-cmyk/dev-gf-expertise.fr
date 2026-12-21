// Fallback meta description for a post/page that has no excerpt filled in -
// strips tags from the body and truncates to Google's effective display
// length, so there's always something better than no description at all.
export function stripHtmlToExcerpt(html: string, maxLen = 155): string {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen - 1).replace(/\s+\S*$/, "") + "…";
}
