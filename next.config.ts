import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  trailingSlash: true,
  async headers() {
    return [
      {
        // Baseline hardening headers, site-wide. No report-only CSP here
        // yet - this migrated site still relies on a fair amount of inline
        // <script>/<style> content (GTM, cookie consent, LiteSpeed leftovers)
        // that a real CSP would need nonces/hashes for; that's a separate,
        // more involved pass.
        source: "/:path*",
        headers: [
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
    ];
  },
};

export default nextConfig;
