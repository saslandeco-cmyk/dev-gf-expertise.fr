import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site-url";
import { sanitizePostHtml } from "@/lib/sanitize-post-html";
import { stripHtmlToExcerpt } from "@/lib/text-excerpt";

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = await prisma.post.findUnique({ where: { slug }, include: { author: true } }).catch(() => null);
  if (!post || !post.published) notFound();

  const description = post.excerpt ?? stripHtmlToExcerpt(post.bodyHtml);
  const authorName = post.author?.name ?? "Frédéric Gauthier";
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description,
    ...(post.coverImageUrl ? { image: post.coverImageUrl } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt.toISOString() } : {}),
    dateModified: post.updatedAt.toISOString(),
    author: { "@type": "Person", name: authorName },
    publisher: { "@type": "Organization", name: "GF Expertise" },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}/`,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <h1>{post.title}</h1>
      {post.publishedAt ? (
        <p className="blog-meta">
          {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      ) : null}
      {post.coverImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverImageUrl} alt={post.title} className="blog-cover" />
      ) : null}
      <div className="blog-body" dangerouslySetInnerHTML={{ __html: sanitizePostHtml(post.bodyHtml) }} />
    </article>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } }).catch(() => null);
  if (!post) return { title: "Article" };

  const description = post.excerpt ?? stripHtmlToExcerpt(post.bodyHtml);
  const title = `${post.title} - GF Expertise`;
  const images = post.coverImageUrl ? [post.coverImageUrl] : undefined;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/blog/${slug}/` },
    openGraph: {
      title,
      description,
      images,
      siteName: "GF Expertise",
      locale: "fr_FR",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
