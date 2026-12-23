"use client";
import { useRef } from "react";
import gsap from "gsap";

export default function Magnetic({ children }: { children: React.ReactElement }) {
  const w = useRef<HTMLSpanElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = w.current!.getBoundingClientRect();
    gsap.to(w.current, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.5, duration: 0.4, ease: "power3" });
  };
  const leave = () => gsap.to(w.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.4)" });
  return <span ref={w} style={{ display: "inline-block" }} onPointerMove={move} onPointerLeave={leave}>{children}</span>;
}
