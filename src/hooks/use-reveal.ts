import { useEffect, useRef } from "react";

/** Fades/slides in every [data-reveal] element inside the ref when it scrolls into view. */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    let rafId = 0;
    void (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
        items.forEach((el) => {
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(el.dataset["reveal"] || 0) * 0.08,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
        });
      }, root);
      ScrollTrigger.refresh();
      rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    })();
    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, []);
  return ref;
}
