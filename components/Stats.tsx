"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Stats({ items }: { items: { n: number; label: string; prefix?: string }[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      root.current!.querySelectorAll<HTMLElement>("[data-n]").forEach((el) => {
        const end = +el.dataset.n!, pre = el.dataset.p ?? "";
        if (reduce) { el.textContent = pre + String(end); return; }
        const o = { v: 0 };
        ScrollTrigger.create({ trigger: el, start: "top 90%", once: true,
          onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = pre + String(Math.round(o.v))) }) });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div className="stats rv" ref={root}>
      {items.map((s) => (<div key={s.label}><b data-n={s.n} data-p={s.prefix ?? ""}>{s.prefix ?? ""}0</b><span>{s.label}</span></div>))}
    </div>
  );
}
