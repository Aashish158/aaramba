"use client";
import { useState, useEffect, useRef } from "react";

interface Result { title: string; url: string; snippet: string; }

export function Search() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    if (!q.trim()) { setResults([]); return; }
    timer.current = setTimeout(async () => {
      const res = await fetch("/api/search?q=" + encodeURIComponent(q));
      setResults(await res.json());
      setOpen(true);
    }, 200);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [q]);

  return (
    <div className="relative w-full max-w-md">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => { if (results.length) setOpen(true); }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Search…"
        className="w-full rounded-xl border border-hairline bg-surface px-4 py-2 outline-none"
      />
      {open && results.length > 0 && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-hairline bg-app shadow-lg">
          {results.map((r) => (
            <li key={r.url}>
              <a href={r.url} className="block px-4 py-3 transition hover:bg-surface">
                <p className="font-medium">{r.title}</p>
                <p className="mt-0.5 text-sm text-muted">{r.snippet}</p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
