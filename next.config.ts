import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";
import { withBotId } from "botid/next/config";

// Where the site is allowed to load things from (see the CSP header below)
const csp = [
  "default-src 'self'",
  // Next.js adds small inline scripts, so 'unsafe-inline' is needed without nonces
  // vercel.live is the comment toolbar Vercel shows on preview deployments
  "script-src 'self' 'unsafe-inline' https://vercel.live",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self' https://*.apicdn.sanity.io https://*.api.sanity.io https://vercel.live",
  "frame-src https://vercel.live",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  // Don't advertise which framework the site runs on (the "X-Powered-By" header)
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "**",
      },
    ],
  },
  // Transpile Sanity packages that use modern JavaScript features
  transpilePackages: ["@sanity"],
  // Old legal pages were merged into two. Send old links to the right place.
  async redirects() {
    return [
      { source: '/cookie-policy', destination: '/privacy-policy', permanent: true },
      { source: '/disclaimer', destination: '/terms', permanent: true },
    ];
  },
  // Security headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Browsers must always use HTTPS for this site and its subdomains
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        ],
      },
      {
        // Content Security Policy: a list of where the site may load things from,
        // which blunts many kinds of attack. It's in "report only" mode for now:
        // browsers log anything that breaks the rules (in the dev tools console)
        // but don't block it. Once a few weeks pass with no surprises, rename the
        // key to 'Content-Security-Policy' to enforce it. Before you do, open
        // /contact on a preview and check the console: one script there uses
        // eval, and if it's the bot check, script-src needs 'unsafe-eval'.
        // The Sanity Studio (/studio) is skipped because it loads from many places.
        source: '/((?!studio).*)',
        headers: [{ key: 'Content-Security-Policy-Report-Only', value: csp }],
      },
    ];
  },
};

// Run `ANALYZE=true pnpm build` to see what makes up the JavaScript bundles
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// withBotId wires up the contact form spam check (see src/instrumentation-client.ts)
export default withBotId(withBundleAnalyzer(nextConfig));
