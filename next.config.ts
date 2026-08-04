import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },

  /**
   * The previous site labelled the tab "Services" but served it at /pricing.
   * The tab keeps its name and the URL is now /services, so anything already
   * linking to /pricing — search results, Instagram bio, old messages — is
   * redirected rather than landing on a 404.
   */
  async redirects() {
    return [{ source: "/pricing", destination: "/services", permanent: true }];
  },
};

export default nextConfig;
