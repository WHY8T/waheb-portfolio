"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Mockup from "./Mockup";
import type { Project } from "@/content/projects";

const POS = [{ left: "-3%", top: "20%" }, { right: "-2%", top: "9%" }, { left: "6%", bottom: "6%" }];

export default function MockupStage({ p }: { p: Project }) {
  const root = useRef<HTMLDivElement>(null);
  const tags = (p.callouts ?? p.stack).slice(0, 3);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo(".mk-b", { y: 140, rotateX: 28, opacity: 0, transformPerspective: 1400 }, { y: 0, rotateX: 0, opacity: 1, duration: 1.5, ease: "expo.out", delay: 0.2 });
      gsap.fromTo(".mk-pw .mk-p, .mk > .mk-p", { y: 180, rotate: 6, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.4, ease: "expo.out", delay: 0.55 });
      gsap.fromTo(".co", { scale: 0.6, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, stagger: 0.15, duration: 0.9, ease: "back.out(2)", delay: 1.1 });
    }, el);
    let off = () => {};
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
      const ry = gsap.quickTo(el.querySelector(".tilt"), "rotateY", { duration: 0.8, ease: "power3" });
      const rx = gsap.quickTo(el.querySelector(".tilt"), "rotateX", { duration: 0.8, ease: "power3" });
      const px = gsap.quickTo(el.querySelector(".mk > .mk-p, .mk-pw.b .mk-p"), "x", { duration: 1, ease: "power3" });
      const mv = (e: PointerEvent) => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        ry(x * 10); rx(-y * 8); px(x * -26);
      };
      el.addEventListener("pointermove", mv);
      off = () => el.removeEventListener("pointermove", mv);
    }
    return () => { off(); ctx.revert(); };
  }, []);
  return (
    <div className="stage" ref={root}>
      <div className="tilt"><Mockup p={p} big /></div>
      {tags.map((t, i) => (<span key={t} className="co" style={{ ...POS[i], animationDelay: `${i * 0.7}s` }}>{t}</span>))}
    </div>
  );
}
