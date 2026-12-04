import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "photos.smugmug.com" }],
  },
  async redirects() {
    const r = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      // Old Showroom → Work
      r("/showroom", "/work"),
      r("/showroom/:trade", "/work/:trade"),
      r("/services/dirt-work", "/work/dirt-work"),
      r("/services/concrete", "/work/concrete"),
      r("/services/demo", "/work/demo"),
      r("/services/roofing", "/work/roofing"),
      r("/services/branding", "/services"),
      // Removed pages
      r("/pricing", "/contact"),
      r("/services/social-media/:platform", "/services/social-media"),
      r("/services/ai-integrations/architecture", "/services/ai-integrations"),
      r("/internal/:path*", "/"),
      r("/internal", "/"),
    ];
  },
};

export default nextConfig;
