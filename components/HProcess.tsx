"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const steps = [
  { t: "Discover", lines: ["START WITH", "THE RIGHT"], box: "QUESTIONS", d: "I learn who it’s for and what it must do before I touch a pixel.", c1: "#9cc8ff", c2: "#1c3bff", bin: "01 011\n00 11 0\n1 010 01" },
  { t: "Design", lines: ["SHAPE IT WITH", "CLEAR TYPE AND"], box: "MOTION", d: "Strong layouts and smooth animation that guide the eye.", c1: "#9ff3e6", c2: "#0b6fe0", bin: "10 01\n1 0110\n00 101" },
  { t: "Build", lines: ["WRITE FAST,", "ACCESSIBLE"], box: "CODE", d: "Clean, quick code that feels right on every phone and screen.", c1: "#cdbcff", c2: "#5a2bff", bin: "011 01\n1 00 11\n010 1" },
  { t: "Test", lines: ["CHECK EVERY", "DEVICE AND"], box: "DETAIL", d: "I try it everywhere, fix what feels off and polish until it’s smooth.", c1: "#d6efff", c2: "#1aa0ff", bin: "00 110\n1 011 0\n01 01" },
  { t: "Ship", lines: ["LAUNCH IT AND", "KEEP"], box: "IMPROVING", d: "It goes live, I watch how people use it, then I keep making it better.", c1: "#a9c6ff", c2: "#0a3fd8", bin: "1 0011\n01 1 01\n110 0" },
];

export default function HProcess() {
  const sec = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { sec.current!.classList.add("static"); return; }
    const ctx = gsap.context(() => {
      const el = track.current!, dist = () => Math.max(0, el.scrollWidth - innerWidth);
      const tween = gsap.to(el, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: sec.current, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true, end: () => "+=" + dist(),
          onUpdate: (s) => gsap.set(bar.current, { scaleX: s.progress }) } });
      el.querySelectorAll<HTMLElement>(".st").forEach((c) => {
        const st = { trigger: c, containerAnimation: tween };
        gsap.fromTo(c.querySelector(".st-nw"), { xPercent: 16 }, { xPercent: -12, ease: "none", scrollTrigger: { ...st, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(c.querySelector(".st-num.o"), { xPercent: -8 }, { xPercent: 10, ease: "none", scrollTrigger: { ...st, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(c.querySelector(".st-num.m"), { clipPath: "inset(100% 0 0 0)", yPercent: 14 }, { clipPath: "inset(0% 0 0 0)", yPercent: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { ...st, start: "left 92%", toggleActions: "play none none reverse" } });
        gsap.fromTo(c.querySelector(".st-num.g"), { opacity: 0 }, { opacity: 0.6, duration: 1.6, ease: "power2.out", scrollTrigger: { ...st, start: "left 92%", toggleActions: "play none none reverse" } });
        gsap.fromTo(c.querySelectorAll(".st-t > *, .st-c, .st-bin"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09, duration: 0.9, ease: "power3.out", scrollTrigger: { ...st, start: "left 70%", toggleActions: "play none none reverse" } });
      });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, sec);
    return () => ctx.revert();
  }, []);
  return (
    <section id="process" className="hw" ref={sec}>
      <div className="hw-top wrap"><span className="lab">04 — How I work</span></div>
      <div className="hw-track" ref={track}>
        <div className="panel intro"><h2>From idea to <em>live</em></h2><p>Five steps, every project. Keep scrolling <span className="arr">→</span></p></div>
        {steps.map((s, i) => (
          <div className="st" key={s.t} style={{ ["--n1" as string]: s.c1, ["--n2" as string]: s.c2 }}>
            <pre className="st-bin" aria-hidden="true">{s.bin}</pre>
            <div className="st-nw" aria-hidden="true">
              <span className="st-num g">{i + 1}</span>
              <span className="st-num o">{i + 1}</span>
              <span className="st-num m">{i + 1}</span>
            </div>
            <div className="st-t">
              <small>Step 0{i + 1} / 05 · {s.t}</small>
              <h3>{s.lines.map((l) => <span key={l}>{l}</span>)}<span className="bx">{s.box}</span></h3>
              <p>{s.d}</p>
            </div>
          </div>
        ))}
        <div className="panel end" style={{ width: "min(60vw,420px)" }}><a href="#contact"><span className="s">Let’s</span> talk ↓</a></div>
      </div>
      <div className="hw-bar"><i ref={bar as React.RefObject<HTMLElement>} /></div>
    </section>
  );
}
