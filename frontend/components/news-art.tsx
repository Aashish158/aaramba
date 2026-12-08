import type { NewsItem } from "@/lib/courier";

/** Vector thumbnails for the news cards (no photo assets exist in the project). */
export function NewsArt({ kind, className = "" }: { kind: NewsItem["art"]; className?: string }) {
  const box = (x: number, y: number, w: number, h: number, c = "#C99A63") => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} fill={c} />
      <rect x={x + w * 0.4} y={y} width={w * 0.2} height={h} fill="#E8D2A8" opacity=".85" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className={className}>
      {kind === "warehouse" && (
        <>
          <rect width="400" height="190" fill="#3B3328" />
          {[0, 1, 2].map((r) => <rect key={r} x="0" y={44 + r * 48} width="400" height="5" fill="#7A6A52" />)}
          {[0, 1, 2].flatMap((r) => [14, 80, 150, 230, 300, 350].map((x, i) => box(x, 20 + r * 48, 40 + (i % 2) * 14, 24, i % 2 ? "#B98A55" : "#D2A56A")))}
          <circle cx="205" cy="92" r="19" fill="#E2B48C" /><path d="M170 190 Q172 124 205 118 Q240 124 242 190Z" fill="#26323E" />
        </>
      )}
      {kind === "boxes" && (
        <>
          <rect width="400" height="190" fill="#D9B684" />
          {[[20, 90, 120, 90], [150, 70, 130, 110], [290, 96, 100, 84], [60, 20, 100, 70], [190, 10, 110, 60]].map(([x, y, w, h], i) => box(x, y, w, h, i % 2 ? "#BE8E57" : "#CFA264"))}
        </>
      )}
      {kind === "meeting" && (
        <>
          <rect width="400" height="190" fill="#2E3A44" />
          {[0, 1, 2].map((r) => <rect key={r} x="260" y={30 + r * 44} width="140" height="5" fill="#6E7C88" />)}
          {[270, 320, 350].map((x, i) => box(x, 8 + i * 4, 36, 20, "#A98457"))}
          <circle cx="120" cy="80" r="22" fill="#D9A77D" /><path d="M72 190 Q74 116 120 108 Q166 116 168 190Z" fill="#1E2A38" />
          <circle cx="215" cy="86" r="21" fill="#C98F66" /><path d="M170 190 Q172 124 215 114 Q258 124 260 190Z" fill="#3B4C5C" />
        </>
      )}
      {kind === "truck" && (
        <>
          <rect width="400" height="190" fill="#B8C7D3" />
          <path d="M0 110 L70 60 L130 96 L200 40 L270 96 L340 56 L400 100 L400 190 L0 190Z" fill="#8FA5B5" />
          <rect y="150" width="400" height="40" fill="#464C52" />
          <rect x="60" y="62" width="200" height="86" rx="4" fill="#E9EDF0" />
          <path d="M262 148 L262 84 L318 84 L340 112 L340 148Z" fill="#F4F6F8" />
          <path d="M272 92 H312 L328 112 H272Z" fill="#33414D" />
          {[110, 190, 300].map((cx) => <g key={cx}><circle cx={cx} cy="152" r="17" fill="#14181D" /><circle cx={cx} cy="152" r="8" fill="#A8B0B8" /></g>)}
          <rect x="60" y="130" width="200" height="8" fill="#FBB601" />
        </>
      )}
    </svg>
  );
}
