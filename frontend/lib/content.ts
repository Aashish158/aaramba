import fs from "node:fs";
import path from "node:path";
import { parseFrontmatter, markdownToHtml, excerpt } from "@lacspace/markdown";

// how this works: every .md file in content/updates/ becomes a post. Frontmatter
// (title/date/description) is read with @lacspace/markdown; the body is rendered to
// safe HTML (raw HTML in the source is escaped, so this is XSS-safe by construction).
const DIR = path.join(process.cwd(), "content/updates");

export interface PostMeta { slug: string; title: string; date: string; description: string; }
export interface Post extends PostMeta { html: string; }

function read(slug: string): Post | null {
  const file = path.join(DIR, slug + ".md");
  if (!fs.existsSync(file)) return null;
  const { data, content } = parseFrontmatter(fs.readFileSync(file, "utf8"));
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    description: String(data.description ?? excerpt(content, { length: 160 })),
    html: markdownToHtml(content, { headingIds: true, openLinksInNewTab: true }),
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => read(f.replace(/\.md$/, ""))!)
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | null {
  return read(slug);
}
