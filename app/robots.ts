import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://bbdbar.com/sitemap.xml",
    host: "https://bbdbar.com",
  };
}
