import Link from "next/link";

/** Courier-style mark: a bold "A" whose crossbar is a speed arrow. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M24 3 5 43h9l3.2-7.5h13.6L34 43h9L24 3z" fill="#FBB601" />
      <path d="M24 16.5 19.7 28h8.6L24 16.5z" fill="#080D12" />
      <path d="M2 31h14M4 36h9" stroke="#FBB601" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({
  onDark = true,
  compact = false,
  className = "",
}: {
  onDark?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Aarambha Courier — home"
      className={"inline-flex shrink-0 items-center " + (compact ? "gap-2 " : "gap-2.5 ") + className}
    >
      <LogoMark size={compact ? 32 : 44} />
      <span className={"flex flex-col leading-none " + (onDark ? "text-white" : "text-fg")}>
        <span className={(compact ? "text-[0.96rem] " : "text-[1.15rem] ") + "font-extrabold tracking-wide"}>
          AARAMBHA
        </span>
        <span
          className={
            (compact ? "mt-0.5 text-[0.64rem] " : "mt-1 text-[0.8rem] ") +
            "font-semibold tracking-[0.14em] " +
            (onDark ? "text-white/80" : "text-muted")
          }
        >
          COURIER
        </span>
      </span>
    </Link>
  );
}
