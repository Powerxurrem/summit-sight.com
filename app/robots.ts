import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const origin = process.env.SITE_URL || "https://summit-sight.com";
  return { rules: { userAgent: "*", allow: "/", disallow: "/review/" }, sitemap: new URL("/sitemap.xml", origin).href };
}
