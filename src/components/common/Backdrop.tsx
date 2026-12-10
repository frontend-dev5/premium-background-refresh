import { cn } from "@/lib/utils";

/** Soft drifting colour fields — replaces grid backgrounds. */
export function Aurora({ dim = false, className }: { dim?: boolean; className?: string }) {
  return (
    <div className={cn("aurora", dim && "dim", className)} aria-hidden>
      <span className="a1" />
      <span className="a2" />
      <span className="a3" />
    </div>
  );
}

/** Flowing contour lines that slowly travel across the section. */
export function Waves({ className, light = false }: { className?: string; light?: boolean }) {
  const lines = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg className={cn("waves", className)} viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={light ? "wl" : "wd"} x1="0" x2="1">
          <stop offset="0%" stopColor="var(--color-primary-blue)" stopOpacity="0" />
          <stop offset="35%" stopColor="var(--color-light-cyan)" stopOpacity={light ? 0.5 : 0.35} />
          <stop offset="72%" stopColor="var(--color-accent-orange)" stopOpacity={light ? 0.45 : 0.3} />
          <stop offset="100%" stopColor="var(--color-bright-orange)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((i) => (
        <path
          key={i}
          stroke={`url(#${light ? "wl" : "wd"})`}
          style={{ animationDelay: `${-i * 3}s` }}
          d={`M-50 ${420 + i * 26} C 300 ${220 + i * 30}, 620 ${720 - i * 18}, 960 ${430 + i * 12} S 1380 ${260 + i * 28}, 1500 ${380 + i * 20}`}
        />
      ))}
    </svg>
  );
}
