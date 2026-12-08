import { rssResponse } from "@lacspace/rss";
import { getAllPosts } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const items = getAllPosts().map((p) => ({
    title: p.title,
    link: base + "/updates/" + p.slug,
    description: p.description,
    // Only pass a date the feed can parse (rfc822Date throws on bad input).
    date: p.date && !Number.isNaN(Date.parse(p.date)) ? p.date : undefined,
  }));
  return rssResponse(
    { title: "Updates", link: base, description: "The latest posts and updates.", feedUrl: base + "/feed.xml" },
    items,
  );
}
