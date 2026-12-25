"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const ph = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    let m: ((e: PointerEvent) => void) | undefined;
    if (fine && !reduce) {
      const x = gsap.quickTo(ph.current, "x", { duration: 1.2, ease: "power3" });
      const y = gsap.quickTo(ph.current, "y", { duration: 1.2, ease: "power3" });
      m = (e) => { x((e.clientX / innerWidth - 0.5) * -22); y((e.clientY / innerHeight - 0.5) * -14); };
      addEventListener("pointermove", m);
    }
    const ctx = gsap.context(() => {
      if (reduce) return;
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("img.me", { yPercent: 10, scale: 1.1, ease: "none", scrollTrigger: st });
      gsap.to(".hero h1 span:nth-child(1)", { xPercent: -14, ease: "none", scrollTrigger: st });
      gsap.to(".hero h1 span:nth-child(2)", { xPercent: 10, ease: "none", scrollTrigger: st });
      gsap.to(".hero .meta", { opacity: 0, y: -40, ease: "none", scrollTrigger: st });
    }, root);
    return () => { if (m) removeEventListener("pointermove", m); ctx.revert(); };
  }, []);
  return (
    <div className="hero" ref={root}>
      <div className="meta"><b>Based in Algiers, Algeria</b>ENSSEA student. Web developer and AI engineer. Open to new projects.</div>
      <div className="ph" ref={ph}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <picture>
          <source media="(max-width: 780px), (max-aspect-ratio: 1/1)" srcSet="/images/hero-mobile.jpg" />
          <img className="me" src="/images/hero.jpg" alt="Portrait of Abdelwaheb Ghoubali" width={2200} height={1228} fetchPriority="high" />
        </picture>
        <div className="shade" />
      </div>
      <h1 className="wrap"><span><i>Abdel</i></span><span><i>waheb <em className="s">builds</em></i></span></h1>
    </div>
  );
}
