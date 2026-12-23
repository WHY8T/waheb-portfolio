"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { CATEGORIES, projects, type Category } from "@/content/projects";
import Mockup from "./Mockup";

const ORDER: Category[] = ["own", "biz", "event"]; // first card = Personal projects
const ART: Record<Category, [string, string, string]> = {
  own: ["#8B6CFF", "#2B1A9A", "#3EE0D0"],
  biz: ["#4F8CFF", "#143BA8", "#7FD0FF"],
  event: ["#FF7A4D", "#A81F2A", "#FFC76B"],
};

function Modal({ cat, onDone }: { cat: Category; onDone: () => void }) {
  const ov = useRef<HTMLDivElement>(null), pan = useRef<HTMLDivElement>(null), tl = useRef<gsap.core.Timeline>();
  const list = projects.filter((p) => p.cat === cat);
  const close = () => (tl.current ? tl.current.timeScale(1.5).reverse() : onDone());

  useLayoutEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.__lenis?.stop();
    if (reduce) return;
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ onReverseComplete: onDone })
        .fromTo(ov.current, { opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(26px)", duration: 0.7, ease: "power2.out" })
        .fromTo(pan.current, { y: 90, scale: 0.88, opacity: 0, rotateX: 10, transformPerspective: 1200 }, { y: 0, scale: 1, opacity: 1, rotateX: 0, duration: 1, ease: "expo.out" }, 0.05)
        .from(".pc", { y: 60, opacity: 0, scale: 0.93, duration: 0.8, stagger: 0.09, ease: "power3.out" }, 0.35)
        .from(".pan-h > *", { y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0.25);
    }, ov);
    return () => { ctx.revert(); window.__lenis?.start(); };
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  return createPortal(
    <div className="ov" ref={ov} onClick={(e) => e.target === e.currentTarget && close()} style={{ ["--c" as string]: ART[cat][0] }}>
      <div className="pan" ref={pan} role="dialog" aria-modal="true" aria-label={CATEGORIES[cat]} data-lenis-prevent>
        <div className="pan-h">
          <span className="lab">{String(list.length).padStart(2, "0")} {list.length === 1 ? "project" : "projects"}</span>
          <h3>{CATEGORIES[cat]}</h3>
          <button className="x" onClick={close} aria-label="Close" autoFocus>✕</button>
        </div>
        <div className="pgrid">
          {list.map((p) => (
            <div className="pc" key={p.slug}>
              <Mockup p={p} />
              <small>{p.year} · {p.role}</small>
              <h4>{p.title}</h4>
              <p>{p.summary}</p>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              <div className="pl">
                <Link href={`/work/${p.slug}`}>Case study →</Link>
                {p.live && <a href={p.live} target="_blank" rel="noopener">Live ↗</a>}
                {p.github && <a href={p.github} target="_blank" rel="noopener">GitHub ↗</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Work() {
  const [open, setOpen] = useState<Category | null>(null);
  return (
    <section id="work" className="wrap">
      <span className="lab rv">02 — Selected work</span>
      <h2 className="rv">Work by <em>category</em></h2>
      <p className="hint rv">A selection of my projects, not all of them. Hover a folder to peek inside, click to open it. <a href="https://github.com/WHY8T" target="_blank" rel="noopener">More on GitHub ↗</a></p>
      <div className="fgrid">
        {ORDER.map((c, k) => {
          const list = projects.filter((p) => p.cat === c);
          const [c1, c2, c3] = ART[c];
          return (
            <div className="fw rv" key={c} style={{ ["--n" as string]: Math.min(list.length, 5) }}>
              <button className="folder" onClick={() => setOpen(c)} aria-haspopup="dialog" style={{ ["--c1" as string]: c1, ["--c2" as string]: c2, ["--c3" as string]: c3 }}>
                <span className="f-tab" />
                <span className="f-back"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></span>
                {list.slice(0, 5).map((p, i) => (
                  <span className="sheet" key={p.slug} style={{ ["--i" as string]: i }}><b>{p.title}</b><em>{p.year}</em></span>
                ))}
                <span className="f-front">
                  <span className="f-lab"><small>0{k + 1}</small>{CATEGORIES[c]}<em>{list.length} {list.length === 1 ? "project" : "projects"}</em></span>
                  <span className="f-btn" aria-hidden="true">+</span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
      {open && <Modal cat={open} onDone={() => setOpen(null)} />}
    </section>
  );
}
