import type { NextConfig } from "next";

const frameAncestors = [
  "'self'",
  "https://teams.microsoft.com",
  "https://*.teams.microsoft.com",
  "https://*.skype.com",
  "https://*.office.com",
  "https://*.sharepoint.com",
];

const nextConfig: NextConfig = {
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        {
          key: "Content-Security-Policy",
          value: `frame-ancestors ${frameAncestors.join(" ")};`,
        },
        {
          key: "X-Frame-Options",
          value: "ALLOW-FROM https://teams.microsoft.com",
        },
      ],
    },
  ],
};

export default nextConfig;
