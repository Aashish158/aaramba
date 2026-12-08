export function HeroArt() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm select-none">
      {/* ambient accent glow behind the whole piece */}
      <div aria-hidden className="absolute inset-6 rounded-full opacity-30 blur-3xl gradient-bg animate-drift-slow" />
      {/* orbiting rings */}
      <div className="absolute inset-0 rounded-full border border-hairline animate-spin-slow" />
      <div className="absolute inset-10 rounded-full border border-dashed border-hairline animate-spin-slow" style={{ animationDirection: "reverse" }} />
      {/* orbit node */}
      <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full gradient-bg animate-spin-slow" style={{ transformOrigin: "50% 190px" }} />
      {/* center badge with the platform initials */}
      <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.75rem] gradient-bg text-4xl font-black on-accent shadow-lg accent-glow animate-floaty" style={{ animationDuration: "7s" }}>
        "L"
      </div>
      {/* floating glass chips */}
      <div className="glass absolute left-0 top-10 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold shadow-lg animate-floaty">
        <span className="text-sm">🏢</span> "Strategy"
      </div>
      <div className="glass absolute right-0 top-28 flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-semibold shadow-lg animate-floaty-slow">
        <span className="h-1.5 w-1.5 rounded-full gradient-bg" /> "Design"
      </div>
      <div className="glass absolute bottom-8 left-6 rounded-2xl px-3.5 py-2 text-xs font-semibold shadow-lg animate-floaty" style={{ animationDelay: "1.2s" }}>
        "Launch"
      </div>
    </div>
  );
}
