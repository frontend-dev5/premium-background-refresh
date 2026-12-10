import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "accent";
const styles: Record<Variant, string> = {
  primary: "bg-navy text-navy-foreground hover:bg-primary shadow-soft",
  accent: "bg-accent text-accent-foreground hover:brightness-105 shadow-soft",
  outline: "border border-foreground/15 bg-card/60 text-foreground hover:border-primary hover:text-primary backdrop-blur",
  light: "bg-card text-foreground hover:bg-accent",
};

export function CtaLink({ variant = "primary", className, children, ...props }: LinkProps & { variant?: Variant; className?: string; children: React.ReactNode }) {
  return (
    <Link
      {...props}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full py-3 pl-6 pr-3 text-sm font-medium transition-all duration-300",
        styles[variant],
        className,
      )}
    >
      {children}
      <span className="grid size-8 place-items-center rounded-full bg-current/10 transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
