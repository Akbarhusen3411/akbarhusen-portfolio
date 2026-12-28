// Every public page, for search engines. public/robots.txt points here.
import { pages, more } from "../pages.js";
import { apps } from "../projects.js";
export const GET = ({ site }) => {
  const urls = [...pages, ...more, ...apps.map((p) => ({ href: `/projects/${p.slug}` })), { href: "/privacy" }].map((p) => `<url><loc>${new URL(p.href, site).href}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`);
};
