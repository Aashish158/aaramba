import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { getAllPosts, getPost } from "@/lib/content";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return site.meta({ title: post?.title ?? "Updates", path: `/updates/${slug}` });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/updates" className="text-sm text-muted hover:underline">← Updates</Link>
      <h1 className="mt-4 text-3xl font-bold">{post.title}</h1>
      {post.date && <p className="mt-1 text-sm text-muted">{post.date}</p>}
      <article
        className="mt-8 leading-7 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mt-4 [&_p]:text-muted [&_a]:underline [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1 [&_pre]:mt-4 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-surface [&_pre]:p-4 [&_pre]:text-sm [&_code]:text-sm"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </main>
  );
}
