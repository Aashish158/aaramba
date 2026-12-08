import { defineSite } from "@lacspace/seo";

/** Your site's SEO configuration — set once, used everywhere. */
export const site = defineSite({
  name: "Aarambha Courier",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description: "Fast, secure and reliable courier and logistics across Nepal — domestic, COD, pickup, documents and international delivery.",
  // twitter: "yourhandle",
  ogImage: "/og", // ✨ auto social-share images — see app/og/route.tsx
});
