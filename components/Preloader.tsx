"use client";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [n, setN] = useState(0);
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(100); setGo(true); document.body.classList.add("ready"); return; }
    let c = 0;
    const t = setInterval(() => {
      c = Math.min(100, c + Math.ceil(Math.random() * 9));
      setN(c);
      if (c >= 100) { clearInterval(t); setTimeout(() => { setGo(true); document.body.classList.add("ready"); }, 250); }
    }, 45);
    return () => clearInterval(t);
  }, []);
  return (
    <div id="pre" className={go ? "go" : ""} aria-hidden="true">
      <b>{n}</b><span>Abdelwaheb Ghoubali</span>
    </div>
  );
}
