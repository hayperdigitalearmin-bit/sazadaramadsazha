import type { MetadataRoute } from "next";

const siteUrl = "https://daramadsazha.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/order", "/pay", "/api/"]
    },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
