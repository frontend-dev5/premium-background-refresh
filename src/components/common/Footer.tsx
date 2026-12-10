import { Link } from "@tanstack/react-router";
import { ArrowUp, Mail, MapPin, Phone, Linkedin, Instagram, Facebook, Twitter } from "lucide-react";
import { Logo } from "./Logo";
import { Aurora } from "./Backdrop";
import { services } from "@/data/services";
import { courses } from "@/data/courses";

export function Footer() {
  return (
    <footer className="section-dark grain">
      <Aurora dim />
      <div className="container-x relative z-10 pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm leading-relaxed text-navy-foreground/65">
              Breep Sofbiz is a digital agency and technology company crafting websites, intelligent software and growth campaigns — and teaching the skills behind them.
            </p>
            <div className="mt-6 flex gap-2">
              {[Linkedin, Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social profile (link to be added)" className="glass-dark grid size-10 place-items-center rounded-full transition-colors hover:bg-primary">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          <FooterCol title="Company">
            <Link to="/">Home</Link><Link to="/about">About</Link><Link to="/projects">Projects</Link><Link to="/contact">Contact</Link>
          </FooterCol>
          <FooterCol title="Services">
            {services.map((s) => <Link key={s.id} to="/services" hash={s.id}>{s.title}</Link>)}
          </FooterCol>
          <FooterCol title="Courses">
            {courses.slice(0, 6).map((c) => <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }}>{c.title}</Link>)}
          </FooterCol>
        </div>
        <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 text-sm text-navy-foreground/70 md:grid-cols-3">
          <span className="flex items-center gap-2"><Mail className="size-4 text-cyan" /> info@breepsobiz.com</span>
          <span className="flex items-center gap-2"><Phone className="size-4 text-cyan" /> +91 00000 00000</span>
          <span className="flex items-center gap-2"><MapPin className="size-4 text-cyan" /> India</span>
        </div>
        <div className="mt-10 flex items-center justify-between gap-4 text-sm text-navy-foreground/50">
          <p>© {new Date().getFullYear()} Breep Sofbiz. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-navy-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
            Back to top <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
      <div className="pointer-events-none relative z-0 select-none overflow-hidden text-center text-[18vw] font-semibold leading-[0.8] tracking-tighter text-white/[0.04]" aria-hidden>
        BREEP
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-navy-foreground/45">{title}</h3>
      <div className="flex flex-col gap-3 text-navy-foreground/80 [&_a]:transition-colors [&_a:hover]:text-accent">{children}</div>
    </div>
  );
}
