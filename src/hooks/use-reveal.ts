import { useEffect, useRef } from "react";

/** Fades/slides in every [data-reveal] element inside the ref when it scrolls into view. */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    void (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        items.forEach((el) => {
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(el.dataset["reveal"] || 0) * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      }, root);
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);
  return ref;
}
