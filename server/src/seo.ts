import { metaFor, pages } from "../../shared/seo";
import { CHECKOUT_PATH, site } from "../../shared/site";
import { env } from "./env";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const clean = (pathname: string) => (pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname);

export function robotsTxt(): string {
  return ["User-agent: *", "Allow: /", "Disallow: /api/", "", `Sitemap: ${env.siteUrl}/sitemap.xml`, ""].join("\n");
}

export function sitemapXml(): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.entries(pages)
    .filter(([, m]) => !m.noindex)
    .map(([path]) => {
      const priority = path === "/" ? "1.0" : path.startsWith("/legal") ? "0.3" : "0.8";
      return `  <url><loc>${env.siteUrl}${path}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

function productJsonLd(): string {
  const { plan } = site;
  // No ratings or reviews: we only publish real, verifiable data.
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: site.brand.name,
    description:
      "MetaTrader 5 Expert Advisor for XAUUSD (gold) with two engines — Unlimited and Low Risk — and an on-chart dashboard.",
    brand: { "@type": "Brand", name: site.brand.name },
    category: "Trading software",
    image: `${env.siteUrl}/og.png?v=${site.brand.version}`,
    url: env.siteUrl,
    ...(plan.price !== null
      ? {
          offers: {
            "@type": "Offer",
            name: `${plan.name} license`,
            price: plan.price,
            priceCurrency: plan.currency,
            url: `${env.siteUrl}${CHECKOUT_PATH}`,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

/** <head> tags for a path, injected at the `<!--seo-->` marker in index.html. */
export function headTags(pathname: string): string {
  const path = clean(pathname);
  const meta = metaFor(path);
  const url = `${env.siteUrl}${path}`;
  const image = `${env.siteUrl}/og.png?v=${site.brand.version}`;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.brand.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
  ];
  if (path === "/") tags.push(productJsonLd());
  return tags.join("\n    ");
}

export const isKnownPage = (pathname: string) => clean(pathname) in pages;
