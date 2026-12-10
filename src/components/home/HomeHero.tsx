import { Code2, Rocket, Sparkles } from "lucide-react";
import { CtaLink } from "@/components/common/Button";
import { Aurora, Waves } from "@/components/common/Backdrop";
import { Counter } from "@/components/common/Counter";
import { TypingGradient } from "@/components/common/TypingGradient";

export function HomeHero() {
  return (
    <section className="grain relative overflow-hidden pb-20 pt-36 md:pt-44">
      {/* Continuous theme-matched background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-55"
      >
        <source src="https://assets.mixkit.co/videos/47282/47282-720.mp4" type="video/mp4" />
        <source src="https://assets.mixkit.co/videos/31771/31771-720.mp4" type="video/mp4" />
      </video>

      {/* Brand gradient + frosted light overlay over video */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 z-0 backdrop-blur-[2px]"
        style={{
          backgroundImage:
            "linear-gradient(115deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 52%, color-mix(in oklab, var(--color-light-cyan) 28%, rgba(255,255,255,0.72)) 100%), linear-gradient(to right, color-mix(in oklab, var(--color-primary-blue) 7%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--color-primary-blue) 7%, transparent) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 56px 56px, 56px 56px",
        }}
      />
      {/* <Aurora /> */}
      {/* <Waves light /> */}

      <div className="container-x relative z-10 grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="hero-badge" data-reveal><span className="dot" /> Digital agency & technology studio</span>
          <h1 data-reveal="1" className="mt-7">
            Build Your <TypingGradient text="Digital" /> Future.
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

        {/* Right visual: hero-img-ovel + floating squircles & cards */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden>
          {/* Central hero-img-ovel visual */}
          <div className="absolute inset-[19%] z-20 flex items-center justify-center">
            <img
              src="/images/hero-img-ovel.avif"
              alt="Breep Sofbiz digital emblem"
              className="h-full w-full object-contain drop-shadow-[0_28px_48px_rgba(240,90,40,0.28)]"
            />
          </div>

          {/* Floating geometric squircles matching reference */}
          <div className="squircle-orange float-y d2 absolute right-[6%] top-[4%] z-10 size-[15%] rotate-[14deg]" />
          <div className="squircle-cyan float-y d3 absolute bottom-[12%] left-[4%] z-10 size-[11%] -rotate-[16deg]" />

          {/* Floating service cards */}
          <div className="glass float-y d2 absolute -left-2 top-[8%] z-40 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-soft md:-left-8">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Code2 className="size-5" /></span>
            <span><span className="block text-sm font-bold text-foreground">Web Development</span><span className="text-xs text-muted-foreground">Fast, scalable builds</span></span>
          </div>
          <div className="glass float-y absolute -right-2 bottom-[22%] z-40 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-soft md:-right-6">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-white"><Sparkles className="size-5" /></span>
            <span><span className="block text-sm font-bold text-foreground">AI Automation</span><span className="text-xs text-muted-foreground">Smarter workflows</span></span>
          </div>
          <div className="glass float-y d3 absolute -bottom-2 left-[18%] z-40 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-soft">
            <span className="grid size-10 place-items-center rounded-xl bg-navy text-white"><Rocket className="size-5" /></span>
            <span><span className="block text-sm font-bold text-foreground">Launch &amp; Grow</span><span className="text-xs text-muted-foreground">Marketing that scales</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}
