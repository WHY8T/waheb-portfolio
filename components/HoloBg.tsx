"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Fixed holographic background. Hidden on the hero (the photo), fades in right after it.
export default function HoloBg() {
  const root = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLElement>(null);
  const path = usePathname();

  useEffect(() => {
    const el = root.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.querySelector(".hero");
    gsap.set(el, { opacity: hero ? 0 : 1 });
    let st: ScrollTrigger | undefined;
    if (hero && !reduce) {
      st = ScrollTrigger.create({ trigger: hero, start: "bottom 90%", end: "bottom 20%", scrub: true, animation: gsap.fromTo(el, { opacity: 0 }, { opacity: 1, ease: "none" }) });
    } else if (hero) {
      st = ScrollTrigger.create({ trigger: hero, start: "bottom 60%", onEnter: () => gsap.set(el, { opacity: 1 }), onLeaveBack: () => gsap.set(el, { opacity: 0 }) });
    }
    let off = () => {};
    if (!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches) {
      const x = gsap.quickTo(spot.current, "x", { duration: 2.2, ease: "power3" });
      const y = gsap.quickTo(spot.current, "y", { duration: 2.2, ease: "power3" });
      const mv = (e: PointerEvent) => { x(e.clientX); y(e.clientY); };
      addEventListener("pointermove", mv);
      off = () => removeEventListener("pointermove", mv);
    }
    return () => { off(); st?.animation?.kill(); st?.kill(); };
  }, [path]);

  return (
    <div className="holo" ref={root} aria-hidden="true">
      <i className="hb h1" /><i className="hb h2" /><i className="hb h3" /><i className="hb h4" />
      <i className="sheen" />
      <i className="spot" ref={spot as React.RefObject<HTMLElement>} />
    </div>
  );
}
