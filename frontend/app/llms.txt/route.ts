import { llmsTxtFromPages } from "@lacspace/llms-txt";
import { getAllPosts } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const txt = llmsTxtFromPages(
    getAllPosts().map((p) => ({ title: p.title, url: base + "/updates/" + p.slug, content: p.description, section: "Updates" })),
    { title: "Updates", summary: "A content index for large language models." },
  );
  return new Response(txt, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
