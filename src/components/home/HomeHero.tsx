import { Sparkles, Zap, TrendingUp } from "lucide-react";
import { CtaLink } from "@/components/common/Button";
import { Aurora, Waves } from "@/components/common/Backdrop";
import { Counter } from "@/components/common/Counter";

export function HomeHero() {
  return (
    <section className="grain relative overflow-hidden pb-20 pt-36 md:pt-44">
      <Aurora />
      <Waves light />
      <div className="container-x relative z-10 grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="hero-badge" data-reveal><span className="dot" /> Digital agency & technology studio</span>
          <h1 data-reveal="1" className="mt-7 text-6xl font-semibold leading-[0.95] md:text-8xl xl:text-[7.5rem]">
            Build Your <span className="text-gradient">Digital</span> Future.
          </h1>
          <p data-reveal="2" className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            We transform ideas into powerful digital experiences through web development, creative design, and intelligent technology.
          </p>
          <div data-reveal="3" className="mt-10 flex flex-wrap gap-3">
            <CtaLink to="/services">Explore Our Services</CtaLink>
            <CtaLink to="/contact" variant="outline">Let's Talk</CtaLink>
          </div>
          <div data-reveal="4" className="mt-14 flex gap-12">
            <div><p className="text-4xl font-semibold md:text-5xl"><Counter to={497} suffix="+" /></p><p className="mt-1 text-sm text-muted-foreground">Projects Completed</p></div>
            <div className="h-auto w-px bg-border" />
            <div><p className="text-4xl font-semibold md:text-5xl"><Counter to={34} suffix="K" /></p><p className="mt-1 text-sm text-muted-foreground">Worldwide Clients</p></div>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden>
          <div className="ring-3d spin-slow absolute inset-[4%] opacity-80" />
          <div className="orb float-y absolute inset-[18%]" />
          <div className="orb-orange orb float-y d2 absolute right-[6%] top-[8%] size-[18%]" />
          <div className="orb float-y d3 absolute bottom-[10%] left-[4%] size-[11%]" />
          <div className="glass float-y d2 absolute -left-2 top-[22%] flex items-center gap-3 rounded-2xl p-3 pr-5 shadow-soft md:-left-8">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Zap className="size-5" /></span>
            <span><span className="block text-sm font-semibold">AI Automation</span><span className="text-xs text-muted-foreground">Smarter workflows</span></span>
          </div>
          <div className="glass float-y absolute -right-2 bottom-[24%] flex items-center gap-3 rounded-2xl p-3 pr-5 shadow-soft md:-right-6">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground"><TrendingUp className="size-5" /></span>
            <span><span className="block text-sm font-semibold">Growth-focused</span><span className="text-xs text-muted-foreground">Design + marketing</span></span>
          </div>
          <div className="glass float-y d3 absolute bottom-[2%] left-[30%] flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-soft">
            <Sparkles className="size-4 text-accent" /> Crafted with care
          </div>
        </div>
      </div>
    </section>
  );
}
