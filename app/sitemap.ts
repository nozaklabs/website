import type { MetadataRoute } from "next";
import { COMPANY } from "./company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: COMPANY.url, changeFrequency: "monthly", priority: 1 }];
}
