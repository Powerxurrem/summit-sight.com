import type { MetadataRoute } from "next";
import { artists, releases } from "./lib/studios";
import { categories, products, productHref } from "./lib/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL || "https://summit-sight.com";
  const routes = [
    "/", "/research", "/vestaryn", "/projects", "/work", "/about", "/contact",
    "/services", "/how-it-works", "/crown-of-ashes", "/studios",
    "/studios/soundtracks", "/studios/experimental",
    ...artists.map(artist => `/studios/artists/${artist.slug}`),
    ...releases.map(release => `/studios/releases/${release.slug}`),
    "/catalogue", ...categories.map(category => `/catalogue/${category.id}`),
    ...products.map(productHref),
  ];
  return [...new Set(routes)].map(route => ({ url: new URL(route, origin).href }));
}
