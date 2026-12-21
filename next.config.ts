import type { NextConfig } from "next";

// Content-Security-Policy, Report-Only for now (see comment below). Origins
// were inventoried from what this site actually loads as resources (not
// plain <a href> links to news articles etc, which CSP doesn't govern):
// GTM/Ads, Trustindex's live reviews widget (homepage only), Google Maps,
// YouTube embeds, Google Fonts, and Vercel Blob (admin-uploaded images).
// Verified against real browser reports (Playwright, securitypolicyviolation
// events) on "/", "/contact/", and "/foire-aux-questions/" - not just guessed
// from reading the markup. 'unsafe-eval' is dev-only: React's dev-mode error
// reconstruction needs it, production doesn't (same as Next's own CSP guide).
const isDev = process.env.NODE_ENV === "development";
const cspReportOnlyHeader = [
  "default-src 'self'",
  // 'unsafe-inline' here (not nonces) is deliberate: nonces require every
  // page to be dynamically rendered (Next's own CSP guide is explicit about
  // this), which would drop the static prerendering all 44 migrated pages
  // currently get. This still meaningfully narrows which *origins* can run,
  // even though it can't stop an inline-script-based XSS on its own.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google.com https://www.gstatic.com https://cdn.trustindex.io https://maps.googleapis.com https://googleads.g.doubleclick.net https://static.doubleclick.net`,
  // cdn.trustindex.io: the reviews widget loads a preset stylesheet from
  // its own CDN rather than inlining it.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.trustindex.io",
  "img-src 'self' data: blob: https://cdn.trustindex.io https://lh3.googleusercontent.com https://maps.gstatic.com https://maps.googleapis.com https://i.ytimg.com https://*.public.blob.vercel-storage.com",
  // cdn.trustindex.io: the widget also serves its own webfonts (Poppins)
  // rather than going through Google Fonts.
  "font-src 'self' https://fonts.gstatic.com https://cdn.trustindex.io",
  "frame-src https://www.youtube.com https://www.google.com https://maps.google.com",
  // https://www.google.com: reCAPTCHA v3's background scoring requests.
  "connect-src 'self' https://cdn.trustindex.io https://www.google.com https://maps.googleapis.com https://www.google-analytics.com https://*.analytics.google.com https://googleads.g.doubleclick.net",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  /* config options here */
  trailingSlash: true,
  async headers() {
    return [
      {
        // Baseline hardening headers, site-wide.
        source: "/:path*",
        headers: [
          // Report-only: the browser evaluates this policy and sends
          // violation reports (visible in devtools' console/network tab)
          // without ever actually blocking anything - safe to ship, meant
          // to surface any origin missing from the allowlist above before
          // this is ever switched to the enforcing `Content-Security-Policy`
          // header.
          { key: "Content-Security-Policy-Report-Only", value: cspReportOnlyHeader },
          // Stops the site being framed by other origins (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Blocks MIME-sniffing a response into an unintended content type.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Sends the full referrer only to our own origin; cross-origin
          // requests (e.g. clicking an outbound link) get just the origin.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Nothing on this site needs camera/mic/geolocation/payment.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          // HSTS: this domain is HTTPS-only on Vercel - tells browsers to
          // never try plain HTTP again, including subdomains.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // Everything under /public/wp-content (migrated WordPress images,
        // CSS, JS, fonts) was served with Cache-Control: max-age=0, so
        // browsers and Vercel's edge cache both refetched it on every
        // request. No max-age=31536000 + immutable here, deliberately:
        // these filenames aren't content-hashed (we've already overwritten
        // some in place, e.g. the image compression pass), so a visitor's
        // cache could go stale for a year if we ever edit one again.
        // 30 days + stale-while-revalidate gets most of the benefit
        // (repeat visits, edge caching) while bounding that risk, and lets
        // a hard refresh still pick up a changed file reasonably soon.
        source: "/wp-content/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // /honoraires/ was a duplicate of /foire-aux-questions/ on the live
      // site (identical H1, content, and metadata) - consolidating onto
      // one URL instead of leaving both indexed.
      {
        source: "/honoraires",
        destination: "/foire-aux-questions/",
        permanent: true,
      },
      // /expert-batiment/dax-landes/ was a byte-for-byte duplicate of
      // /expert-batiment/ despite its URL suggesting Dax/Landes-specific
      // content - consolidating its SEO value onto the page that's
      // actually optimized for Dax instead of leaving two identical pages
      // indexed.
      {
        source: "/expert-batiment/dax-landes",
        destination: "/gf-expertise-expert-technicien-en-batiment/expert-batiment-a-dax-expertise-independante-rapide/",
        permanent: true,
      },
      // /assistance-a-maitre-douvrage/ was another byte-for-byte duplicate,
      // this time of /maitrise-oeuvre/ - same consolidation as the two
      // redirects above.
      {
        source: "/assistance-a-maitre-douvrage",
        destination: "/maitrise-oeuvre/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
