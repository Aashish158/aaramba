import Link from "next/link";
import { site } from "@/lib/site";
import { getAllPosts } from "@/lib/content";

export const metadata = site.meta({ title: "Updates", path: "/updates" });

export default function UpdatesPage() {
  const posts = getAllPosts();
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold">Updates</h1>
      <p className="mt-2 text-muted">News, notes and posts. <a href="/feed.xml" className="underline">RSS</a></p>
      {posts.length === 0 && (
        <p className="mt-8 text-muted">No posts yet — add a markdown file in <code>content/updates/</code>.</p>
      )}
      <ul className="mt-8 space-y-6">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-hairline pb-6">
            <Link href={`/updates/${p.slug}`} className="text-xl font-semibold hover:underline">{p.title}</Link>
            {p.date && <p className="mt-1 text-sm text-muted">{p.date}</p>}
            <p className="mt-2 text-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
