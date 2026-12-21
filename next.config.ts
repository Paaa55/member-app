import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const isReportOnly = process.env.CSP_REPORT_ONLY === "true";

function getSafeOrigin(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

function buildContentSecurityPolicy(): string {
  const apiOrigin = getSafeOrigin(process.env.NEXT_PUBLIC_API_BASE_URL);

  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    "https://static.line-scdn.net",
  ];

  const styleSrc = ["'self'", "'unsafe-inline'"];

  const imgSrc = [
    "'self'",
    "data:",
    "blob:",
    "https://*.public.blob.vercel-storage.com",
    "https://profile.line-scdn.net",
    "https://sprofile.line-scdn.net",
    "https://obs.line-scdn.net",
    "https://*.tiles.mapbox.com",
    "https://api.mapbox.com",
    ...(apiOrigin ? [apiOrigin] : []),
    ...(isDev ? ["http://localhost:3001", "http://127.0.0.1:3001"] : []),
  ];

  const connectSrc = [
    "'self'",
    "https://api.line.me",
    "https://access.line.me",
    "https://liff.line.me",
    "https://liff-subwindow.line.me",
    "https://liffsdk.line-scdn.net",
    "https://static.line-scdn.net",
    "https://*.tiles.mapbox.com",
    "https://api.mapbox.com",
    "https://events.mapbox.com",
    ...(apiOrigin ? [apiOrigin] : []),
    ...(isDev ? ["ws:", "wss:", "http://localhost:*", "http://127.0.0.1:*"] : []),
  ];

  const frameSrc = [
    "'self'",
    "https://access.line.me",
    "https://liff.line.me",
    "https://liff-subwindow.line.me",
  ];

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc.join(" ")}`,
    `style-src ${styleSrc.join(" ")}`,
    `img-src ${imgSrc.join(" ")}`,
    "font-src 'self'",
    `connect-src ${connectSrc.join(" ")}`,
    "worker-src 'self' blob:",
    "child-src 'self' blob:",
    `frame-src ${frameSrc.join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://access.line.me",
    "frame-ancestors 'none'",
    "report-uri /api/csp-report",
    ...(!isDev ? ["upgrade-insecure-requests"] : []),
  ];

  return directives.join("; ");
}

const cspValue = buildContentSecurityPolicy();

const securityHeaders = [
  {
    key: isReportOnly
      ? "Content-Security-Policy-Report-Only"
      : "Content-Security-Policy",
    value: cspValue,
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self)",
  },
  ...(!isDev
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
