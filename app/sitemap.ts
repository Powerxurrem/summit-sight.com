import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL || "https://summit-sight.com";
  return ["/", "/vestaryn", "/projects", "/work", "/about", "/contact", "/services", "/how-it-works"].map(
    (route) => ({ url: new URL(route, origin).href }),
  );
}
