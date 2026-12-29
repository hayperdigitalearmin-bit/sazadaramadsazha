import type { MetadataRoute } from "next";

// Use the verified Vercel project hostname until the custom domain is verified.
const siteUrl = "https://daramadsazha.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
