import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://akhiltj.in",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://akhiltj.in/portfolio",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://akhiltj.in/jobs",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
