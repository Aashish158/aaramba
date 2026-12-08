/**
 * Laptop + phone dashboard mockup, drawn as SVG so it scales crisply at every
 * width. Purely decorative — the figures are sample data.
 */
const SIDEBAR = ["Dashboard", "Shipments", "Orders", "COD", "Reports", "Branches", "Users", "Settings"];
const CARDS = [["Total Shipments", "1,245"], ["In Transit", "842"], ["Delivered", "986"], ["COD Collected", "Rs. 245,600"]];
const SERIES = [8, 14, 11, 18, 15, 24, 20, 29, 26, 34, 38, 46];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ROWS = [["Kathmandu → Pokhara", "Delivered"], ["Butwal → Chitwan", "In transit"], ["Biratnagar → Hetauda", "Pending"], ["Nepalgunj → Dang", "Delivered"]];

export function DashboardMockup({ className = "" }: { className?: string }) {
  const cx = (i: number) => 214 + i * (212 / (SERIES.length - 1));
  const cy = (n: number) => 262 - n * 2.6;
  const line = SERIES.map((n, i) => `${i ? "L" : "M"}${cx(i).toFixed(1)} ${cy(n).toFixed(1)}`).join(" ");
  const area = `${line} L${cx(SERIES.length - 1)} 262 L${cx(0)} 262Z`;

  return (
    <svg viewBox="0 0 640 380" role="img" aria-label="Preview of the Aarambha vendor dashboard on a laptop and a phone" className={className}>
      <defs>
        <linearGradient id="dm-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBB601" stopOpacity=".38" /><stop offset="1" stopColor="#FBB601" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* laptop */}
      <rect x="40" y="12" width="440" height="288" rx="14" fill="#1D242B" />
      <rect x="50" y="22" width="420" height="268" rx="6" fill="#fff" />
      <rect x="50" y="22" width="92" height="268" fill="#F6F7F8" />
      <path d="M62 36 l7-14 7 14h-4l-3-6-3 6z" fill="#FBB601" />
      <text x="82" y="35" fontSize="8" fontWeight="800" fill="#111">AARAMBHA</text>
      {SIDEBAR.map((s, i) => (
        <g key={s}>
          {i === 0 ? <rect x="56" y={52 + i * 24} width="80" height="18" rx="4" fill="#FBB601" opacity=".28" /> : null}
          <rect x="63" y={57 + i * 24} width="8" height="8" rx="2" fill={i === 0 ? "#E5A600" : "#B9BFC6"} />
          <text x="78" y={64 + i * 24} fontSize="7.5" fill="#444">{s}</text>
        </g>
      ))}
      {CARDS.map(([k, val], i) => (
        <g key={k}>
          <rect x={152 + i * 79} y="34" width="72" height="42" rx="5" fill="#fff" stroke="#E6E8EB" />
          <text x={158 + i * 79} y="48" fontSize="6" fill="#777">{k}</text>
          <text x={158 + i * 79} y="66" fontSize={val.length > 6 ? 9.5 : 13} fontWeight="800" fill="#111">{val}</text>
        </g>
      ))}
      <text x="152" y="98" fontSize="8" fontWeight="700" fill="#222">Shipment Overview</text>
      <rect x="152" y="104" width="312" height="174" rx="5" fill="#fff" stroke="#E6E8EB" />
      {[0, 1, 2, 3, 4].map((g) => <line key={g} x1="190" x2="452" y1={130 + g * 33} y2={130 + g * 33} stroke="#EEF0F2" />)}
      <path d={area} fill="url(#dm-area)" />
      <path d={line} fill="none" stroke="#FBB601" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {MONTHS.map((m, i) => <text key={m} x={cx(i) + 10} y="272" fontSize="5.5" fill="#999" textAnchor="middle">{m}</text>)}
      <path d="M0 304 H520 L496 318 H24Z" fill="#B9C0C7" />
      <rect x="215" y="304" width="90" height="6" rx="3" fill="#99A1A9" />

      {/* phone */}
      <rect x="436" y="86" width="150" height="288" rx="22" fill="#10151B" />
      <rect x="443" y="94" width="136" height="272" rx="16" fill="#fff" />
      <rect x="494" y="98" width="34" height="8" rx="4" fill="#10151B" />
      <text x="456" y="124" fontSize="9" fontWeight="800" fill="#111">Dashboard</text>
      <text x="456" y="138" fontSize="6.5" fill="#777">Overview</text>
      {[["1,245", "Shipments"], ["842", "In Transit"], ["986", "Delivered"], ["Rs 2.4L", "COD"]].map(([n, l], i) => (
        <g key={l}>
          <rect x={456 + (i % 2) * 59} y={146 + Math.floor(i / 2) * 36} width="54" height="30" rx="4" fill="#FFF8E5" stroke="#F4DFA0" />
          <text x={462 + (i % 2) * 59} y={160 + Math.floor(i / 2) * 36} fontSize="9" fontWeight="800" fill="#111">{n}</text>
          <text x={462 + (i % 2) * 59} y={170 + Math.floor(i / 2) * 36} fontSize="5.5" fill="#777">{l}</text>
        </g>
      ))}
      <text x="456" y="232" fontSize="7.5" fontWeight="700" fill="#222">Recent Shipments</text>
      {ROWS.map(([route, st], i) => (
        <g key={route}>
          <rect x="456" y={240 + i * 30} width="112" height="26" rx="4" fill="#F6F7F8" />
          <rect x="461" y={246 + i * 30} width="14" height="14" rx="3" fill="#FBB601" opacity=".8" />
          <text x="481" y={252 + i * 30} fontSize="6" fontWeight="600" fill="#222">{route}</text>
          <text x="481" y={261 + i * 30} fontSize="5.5" fill={st === "Delivered" ? "#2E9B5B" : st === "Pending" ? "#D98A00" : "#2B73C9"}>{st}</text>
        </g>
      ))}
    </svg>
  );
}
