import { NextResponse } from "next/server";
import { ALL_COMMITTEES } from "@/content/committees";

const BASE_URL = "https://amimun.in";

export function GET() {
  const staticUrls = [
    { path: "", changefreq: "weekly", priority: "1.0" },
    { path: "/about", changefreq: "monthly", priority: "0.8" },
    { path: "/beyond-amimun", changefreq: "monthly", priority: "0.8" },
    { path: "/committees", changefreq: "weekly", priority: "0.9" },
    { path: "/guiding-light", changefreq: "monthly", priority: "0.8" },
    { path: "/team", changefreq: "monthly", priority: "0.8" },
  ];

  const now = new Date().toISOString();

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  staticUrls.forEach(({ path, changefreq, priority }) => {
    xml += `  <url>\n    <loc>${BASE_URL}${path}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
  });

  ALL_COMMITTEES.forEach((committee) => {
    xml += `  <url>\n    <loc>${BASE_URL}/committees/${committee.slug}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  });

  xml += `</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
