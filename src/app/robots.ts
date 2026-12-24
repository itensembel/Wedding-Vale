import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

/** Open to every search engine and AI assistant (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot and others). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: abs("/sitemap.xml"),
  };
}
