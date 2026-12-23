"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
type Item = { name: string; path: string; hex: string; level: number };
type Group = { title: string; items: Item[] };

export default function Skills({ groups }: { groups: Group[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      root.current!.querySelectorAll<HTMLElement>(".sk-c").forEach((c, i) => {
        const bar = c.querySelector<HTMLElement>(".bar i")!, pct = c.querySelector<HTMLElement>(".pct")!, ico = c.querySelector("svg")!;
        const lvl = +c.dataset.level!;
        if (reduce) { gsap.set(bar, { scaleX: lvl / 100 }); pct.textContent = lvl + "%"; return; }
        gsap.set(c, { opacity: 0, y: 40 });
        const o = { v: 0 };
        const tl = gsap.timeline({ paused: true, delay: (i % 4) * 0.08 })
          .to(c, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
          .from(ico, { scale: 0, rotate: -30, duration: 0.8, ease: "back.out(2)" }, 0.1)
          .to(bar, { scaleX: lvl / 100, duration: 1.8, ease: "power3.inOut" }, 0.2)
          .to(o, { v: lvl, duration: 1.8, ease: "power3.inOut", onUpdate: () => (pct.textContent = Math.round(o.v) + "%") }, 0.2);
        ScrollTrigger.create({ trigger: c, start: "top 90%", once: true, onEnter: () => tl.play() });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={root} className="skg">
      {groups.map((g) => (
        <div key={g.title}>
          <h4 className="rv">{g.title}</h4>
          <div className="skl">
            {g.items.map((s) => (
              <div className="sk-c" key={s.name} data-level={s.level}>
                <svg viewBox="0 0 24 24" role="img" aria-label={s.name}><path d={s.path} fill={`#${s.hex}`} /></svg>
                <b>{s.name}</b>
                <span className="pct">0%</span>
                <div className="bar"><i /></div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
