import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://dev.novashield.in/", changeFrequency: "monthly" },
    { url: "https://dev.novashield.in/privacy", changeFrequency: "yearly" },
    { url: "https://dev.novashield.in/terms", changeFrequency: "yearly" },
  ];
}
