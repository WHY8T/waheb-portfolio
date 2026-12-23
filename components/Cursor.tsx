"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const el = ref.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3" });
    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); };
    const over = (e: PointerEvent) =>
      document.body.classList.toggle("big", !!(e.target as HTMLElement).closest("a,button"));
    addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); };
  }, []);
  return <div id="cur" ref={ref} aria-hidden="true" />;
}
