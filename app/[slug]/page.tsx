import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site-url";
import { sanitizePostHtml } from "@/lib/sanitize-post-html";
import { stripHtmlToExcerpt } from "@/lib/text-excerpt";

// Catches any single-segment URL that isn't already a static route folder -
// Next.js always matches a literal folder (e.g. app/contact/) before this
// dynamic one, so existing pages can never be shadowed by a custom Page.
export default async function CustomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const page = await prisma.page.findUnique({ where: { slug } }).catch(() => null);
  if (!page || !page.published) notFound();

  return (
    <article>
      <h1>{page.title}</h1>
      {page.coverImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={page.coverImageUrl} alt={page.title} className="blog-cover" />
      ) : null}
      <div className="blog-body" dangerouslySetInnerHTML={{ __html: sanitizePostHtml(page.bodyHtml) }} />
    </article>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await prisma.page.findUnique({ where: { slug } }).catch(() => null);
  if (!page) return {};

  const description = page.metaDescription ?? page.excerpt ?? stripHtmlToExcerpt(page.bodyHtml);
  const title = `${page.title} - GF Expertise`;
  const images = page.coverImageUrl ? [page.coverImageUrl] : undefined;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${slug}/` },
    openGraph: {
      title,
      description,
      images,
      siteName: "GF Expertise",
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
