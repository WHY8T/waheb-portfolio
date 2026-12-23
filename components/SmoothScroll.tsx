"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
declare global { interface Window { __lenis?: Lenis } }

export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.085 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      const [p, hash] = href.split("#");
      if (hash !== undefined && (p === "" || p === "/") && location.pathname === "/") {
        e.preventDefault();
        lenis.scrollTo(hash ? `#${hash}` : 0, { duration: 1.4 });
      }
    };
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("click", onClick); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    if (path !== "/") document.body.classList.add("ready");
    const ctx = gsap.context(() => {
      ScrollTrigger.batch(".rv", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12 }),
      });
    });
    return () => ctx.revert();
  }, [path]);

  return null;
}
