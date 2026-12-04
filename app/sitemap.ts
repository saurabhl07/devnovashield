import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: "https://dev.novashield.in", lastModified, changeFrequency: "monthly", priority: 1 },
    { url: "https://dev.novashield.in/privacy", lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: "https://dev.novashield.in/terms", lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
