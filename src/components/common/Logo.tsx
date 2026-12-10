import { Link } from "@tanstack/react-router";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Breep Sofbiz home">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5BC9DF" />
            <stop offset=".55" stopColor="#389EC2" />
            <stop offset="1" stopColor="#F79C23" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#lg)" />
        <path d="M22 16h13a9 9 0 0 1 3.5 17.3A9.5 9.5 0 0 1 35.5 48H22z" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        <path d="M22 32h12" stroke="#fff" strokeWidth="5" />
      </svg>
      <span className={`text-lg font-semibold tracking-tight ${light ? "text-navy-foreground" : "text-foreground"}`}>
        Breep<span className="text-primary">Sofbiz</span>
      </span>
    </Link>
  );
}
