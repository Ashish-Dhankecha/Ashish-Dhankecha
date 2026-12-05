import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const LAB_URL = process.env.NEXT_PUBLIC_LAB_URL || "https://lab.ashishdhankecha.com";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Content-Security-Policy",
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-inline' 'unsafe-eval';
      style-src 'self' 'unsafe-inline' https:;
      img-src 'self' data: blob: https:;
      font-src 'self' data: https:;
      connect-src 'self' ws: wss: https://api.web3forms.com https:;
      frame-src 'self' https:;
      object-src 'none';
      base-uri 'self';
      form-action 'self';
      frame-ancestors 'none';
      ${isProd ? "block-all-mixed-content; upgrade-insecure-requests;" : ""}
    `.replace(/\s{2,}/g, " ").trim(),
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  devIndicators: false,
  allowedDevOrigins: ["*.trycloudflare.com", "localhost", "127.0.0.1"],
  experimental: {
    optimizePackageImports: ["lucide-react", "clsx", "tailwind-merge"],
  },
  async redirects() {
    return [
      {
        source: "/projects/ashi",
        destination: "/projects/aeon",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/#work",
        permanent: false,
      },
      {
        source: "/aeon",
        destination: "/projects/aeon",
        permanent: false,
      },
      {
        source: "/sih",
        destination: "/projects/sih",
        permanent: false,
      },
      {
        source: "/lab/ashi",
        destination: `${LAB_URL}?project=aeon`,
        permanent: true,
      },
      {
        source: "/lab/:project/:slug([a-z0-9-]+)-ashi",
        destination: "/blog/:slug-aeon",
        permanent: true,
      },
      {
        source: "/lab/:project/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/blog/:project/:slug([a-z0-9-]+)-ashi",
        destination: "/blog/:slug-aeon",
        permanent: true,
      },
      {
        source: "/blog/:project/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/blog/:slug([a-z0-9-]+)-ashi",
        destination: "/blog/:slug-aeon",
        permanent: true,
      },
      {
        source: "/lab",
        destination: LAB_URL,
        permanent: true,
      },
      {
        source: "/lab/:project",
        destination: `${LAB_URL}/lab/:project`,
        permanent: true,
      },
      {
        source: "/labs",
        destination: LAB_URL,
        permanent: true,
      },
      {
        source: "/labs/:path*",
        destination: `${LAB_URL}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      ...(isProd
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
          ]
        : []),
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
