/**
 * Stylised Nepal coverage map (CSS/SVG — no map asset exists in the project).
 * The outline follows Nepal's elongated NW→SE shape; yellow pins mark major hubs.
 */
const OUTLINE =
  "M12 150 L58 112 L128 86 L198 60 L268 72 L332 48 L402 70 L470 100 L540 94 L612 126 L690 150 L764 172 L772 202 L742 232 L716 252 L650 262 L572 256 L490 246 L410 240 L330 226 L250 216 L170 206 L108 200 L58 190 L28 178 Z";

const PINS: [number, number, string][] = [
  [92, 150, "Mahendranagar"], [182, 118, "Dipayal"], [250, 164, "Nepalgunj"], [336, 108, "Jumla"], [338, 200, "Surkhet"],
  [430, 150, "Pokhara"], [452, 214, "Butwal"], [540, 188, "Kathmandu"], [560, 232, "Birgunj"], [650, 186, "Biratnagar"], [706, 214, "Jhapa"],
];

export function NepalMap({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 300" role="img" aria-label="Stylised map of Nepal with Aarambha branch locations marked in yellow" className={className}>
      <defs>
        <clipPath id="np-clip"><path d={OUTLINE} /></clipPath>
      </defs>
      <path d={OUTLINE} fill="var(--panel)" stroke="var(--hairline)" strokeWidth="2" strokeLinejoin="round" />
      {/* district-style dividers */}
      <g clipPath="url(#np-clip)" fill="none" stroke="var(--hairline)" strokeWidth="1.2">
        <path d="M120 90 C140 140 130 180 150 215M200 62 C220 120 210 170 240 215M268 72 C300 120 280 170 330 226M332 48 C350 110 380 150 372 235M402 70 C420 130 450 170 440 244M470 100 C500 140 520 190 520 248M540 94 C560 140 600 180 590 258M612 126 C640 160 660 190 650 262M690 150 C700 190 716 210 716 252" />
        <path d="M30 150 C120 140 200 150 300 140 C420 130 520 150 640 140 M40 190 C160 180 260 190 380 180 C500 172 620 190 740 190" />
      </g>
      {PINS.map(([x, y, name]) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <title>{name}</title>
          <ellipse cx="0" cy="3" rx="8" ry="3" fill="#000" opacity=".12" />
          <path d="M0 -4 C-11 -4 -16 -15 -16 -22 a16 16 0 0 1 32 0 C16 -15 11 -4 0 -4Z" transform="translate(0 -4) scale(.78)" fill="#FBB601" stroke="#E29E00" strokeWidth="1.5" />
          <circle cx="0" cy="-21" r="4" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}
