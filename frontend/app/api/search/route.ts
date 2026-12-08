import fs from "node:fs";
import path from "node:path";
import { parseFrontmatter, toPlainText, excerpt } from "@lacspace/markdown";
import { rerank } from "@lacspace/rerank";

// how this works: full-text search with BM25 ranking — no external service, no API
// key, no Ollama. It scans your markdown at request time and ranks matches. (For a
// big site, precompute the corpus at build time and cache it instead.)
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ROOT = path.join(process.cwd(), "content");
// Map a content/<dir>/ to the route it renders under.
const SECTION: Record<string, string> = { updates: "/updates", posts: "/blog", docs: "/docs" };

interface Entry { id: string; title: string; url: string; text: string; }

function corpus(): Entry[] {
  if (!fs.existsSync(ROOT)) return [];
  const out: Entry[] = [];
  for (const dir of fs.readdirSync(ROOT)) {
    const full = path.join(ROOT, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    const base = SECTION[dir] ?? "/" + dir;
    for (const file of fs.readdirSync(full)) {
      if (!file.endsWith(".md")) continue;
      const slug = file.replace(/\.md$/, "");
      const { data, content } = parseFrontmatter(fs.readFileSync(path.join(full, file), "utf8"));
      out.push({ id: dir + "/" + slug, title: String(data.title ?? slug), url: base + "/" + slug, text: toPlainText(content) });
    }
  }
  return out;
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  if (!q) return Response.json([]);
  const docs = corpus().map((e) => ({ id: e.id, text: e.title + "\n" + e.text, metadata: { title: e.title, url: e.url } }));
  const hits = await rerank(q, docs, { method: "bm25", k: 8 });
  return Response.json(hits.map((h) => ({
    title: String(h.metadata?.title ?? ""),
    url: String(h.metadata?.url ?? "#"),
    snippet: excerpt(h.text.split("\n").slice(1).join(" "), { length: 140 }),
  })));
}
