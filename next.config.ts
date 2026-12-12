import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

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
        ],
      },
    ];
  },
};

// Run `ANALYZE=true pnpm build` to see what makes up the JavaScript bundles
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer(nextConfig);
