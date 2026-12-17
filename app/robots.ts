import type { MetadataRoute } from "next";
import { COMPANY } from "./company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${COMPANY.url}/sitemap.xml`,
  };
}
