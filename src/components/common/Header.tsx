import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { services } from "@/data/services";
import { courses } from "@/data/courses";
import { cn } from "@/lib/utils";

const linkCls = "rounded-full px-4 py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-foreground";
const activeCls = { className: "!text-primary" };

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setMobile(false), [pathname]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "py-3" : "py-5")}>
      <div className="container-x">
        <div className={cn("flex items-center justify-between rounded-full px-4 py-2 transition-all duration-500 md:px-6", scrolled ? "glass shadow-soft" : "bg-transparent")}>
          <Logo />
          <nav className="hidden items-center xl:flex" aria-label="Main">
            <Link to="/" className={linkCls} activeProps={activeCls} activeOptions={{ exact: true }}>Home</Link>
            <Dropdown label="Services" to="/services">
              {services.map((s) => (
                <Link key={s.id} to="/services" hash={s.id} className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><s.icon className="size-4" /></span>
                  <span><span className="block text-sm font-medium">{s.title}</span><span className="text-xs text-muted-foreground">{s.short}</span></span>
                </Link>
              ))}
            </Dropdown>
            <Link to="/projects" className={linkCls} activeProps={activeCls}>Projects</Link>
            <Dropdown label="Courses" to="/courses" wide>
              <div className="grid grid-cols-2 gap-1">
                {courses.map((c) => (
                  <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted">
                    <c.icon className="size-4 text-primary" /> {c.title}
                  </Link>
                ))}
              </div>
            </Dropdown>
            <Link to="/about" className={linkCls} activeProps={activeCls}>About</Link>
            <Link to="/contact" className={linkCls} activeProps={activeCls}>Contact</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact" className="hidden items-center gap-1.5 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-6 py-3 text-base font-bold text-white transition-all duration-300 hover:border-[var(--dark)] hover:bg-[var(--dark)] sm:inline-flex">
              Let's Talk <ArrowUpRight className="size-4" />
            </Link>
            <button type="button" className="grid size-10 place-items-center rounded-full border border-border bg-card xl:hidden" onClick={() => setMobile(true)} aria-label="Open menu">
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn("fixed inset-0 z-50 bg-navy text-navy-foreground transition-all duration-500 xl:hidden", mobile ? "visible opacity-100" : "invisible opacity-0")}>
        <div className="container-x flex items-center justify-between py-6">
          <Logo light />
          <button type="button" onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-10 place-items-center rounded-full border border-white/20"><X className="size-5" /></button>
        </div>
        <nav className="container-x mt-6 flex flex-col gap-1" aria-label="Mobile">
          {([["/", "Home"], ["/services", "Services"], ["/projects", "Projects"], ["/courses", "Courses"], ["/about", "About"], ["/contact", "Contact"]] as const).map(([to, label], i) => (
            <Link key={to} to={to} className={cn("border-b border-white/10 py-4 text-3xl font-semibold transition-all duration-500", mobile ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")} style={{ transitionDelay: `${i * 50}ms` }} activeProps={{ className: "text-accent" }} activeOptions={{ exact: to === "/" }}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Dropdown({ label, to, wide, children }: { label: string; to: "/services" | "/courses"; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <Link to={to} className={cn(linkCls, "inline-flex items-center gap-1")} activeProps={activeCls}>
        {label} <ChevronDown className="size-3.5 transition-transform duration-300 group-hover:rotate-180" />
      </Link>
      <div className="invisible absolute left-1/2 top-full pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100" style={{ transform: "translateX(-50%)" }}>
        <div className={cn("rounded-2xl border border-border bg-popover p-2 shadow-soft", wide ? "w-[460px]" : "w-[340px]")}>{children}</div>
      </div>
    </div>
  );
}
