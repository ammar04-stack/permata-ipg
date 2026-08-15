import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/login",
      ],
    },

    sitemap:
      "https://permata-ipg.vercel.app/sitemap.xml",
  };
}