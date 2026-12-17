import type { MetadataRoute } from "next";
import { COMPANY } from "./company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: COMPANY.url, changeFrequency: "monthly", priority: 1 },
    { url: `${COMPANY.url}/lurnialp`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
