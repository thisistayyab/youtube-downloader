const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
]

// Private deployments are not indexed unless explicitly opted in at build time.
const indexingAllowed = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
const robotsHeaders = indexingAllowed
  ? [{ source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
  : [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ]

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "*.ytimg.com" },
      { protocol: "https", hostname: "*.googlevideo.com" },
      { protocol: "https", hostname: "*.ggpht.com" },
    ],
  },
  experimental: {
    isrFlushToDisk: false,
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      ...robotsHeaders,
    ]
  },
}

export default nextConfig
