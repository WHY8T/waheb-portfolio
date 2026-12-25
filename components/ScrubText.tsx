"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Words start dark and light up one by one as you scroll. Wrap a word in *stars* for the italic serif accent.
export default function ScrubText({ text, className = "", big = false }: { text: string; className?: string; big?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current!.querySelectorAll<HTMLElement>(".w").forEach((w) => (w.style.color = "var(--ink)"));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current!.querySelectorAll(".w"), { color: "#3b3b43" }, {
        color: "#EDEDEA", ease: "none", stagger: 0.25,
        scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 38%", scrub: 0.6 },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={`scrub ${big ? "big" : ""} ${className}`}>
      {text.split(" ").map((t, i) => {
        const m = t.match(/^\*(.+)\*([.,;:!?]*)$/);
        return (<span key={i}><span className={`w ${m ? "s" : ""}`}>{m ? m[1] : t}</span>{m && m[2] ? <span className="w">{m[2]}</span> : null}{" "}</span>);
      })}
    </p>
  );
}
