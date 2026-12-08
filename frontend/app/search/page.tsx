import { site } from "@/lib/site";
import { Search } from "@/components/search";

export const metadata = site.meta({ title: "Search", path: "/search" });

export default function SearchPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Search</h1>
      <p className="mt-2 text-muted">Instant, keyless full-text search over your content.</p>
      <div className="mt-8"><Search /></div>
    </main>
  );
}
