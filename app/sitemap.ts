import type { MetadataRoute } from "next";

const BASE = "https://natal-oikumenepknstan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/rundown", "/liturgi", "/faq"].map((path) => ({ url: `${BASE}${path}` }));
}