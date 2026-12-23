import type { MetadataRoute } from "next";
import { artists, releases } from "./lib/studios";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL || "https://summit-sight.com";
  return ["/", "/research", "/vestaryn", "/projects", "/work", "/about", "/contact", "/services", "/how-it-works", "/crown-of-ashes", "/studios", "/studios/soundtracks", "/studios/experimental", ...artists.map(artist => `/studios/artists/${artist.slug}`), ...releases.map(release => `/studios/releases/${release.slug}`)].map(
    (route) => ({ url: new URL(route, origin).href }),
  );
}
