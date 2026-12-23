"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [["About", "/#about"], ["Work", "/#work"], ["Skills", "/#skills"], ["Process", "/#process"], ["Contact", "/#contact"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  return (
    <>
      <header className="nav">
        <Link href="/">A.G.</Link>
        <button aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>Menu</button>
      </header>
      <nav id="menu" className={open ? "open" : ""} aria-label="Main" aria-hidden={!open}>
        <button onClick={() => setOpen(false)}>Close</button>
        {links.map(([l, h]) => (
          <Link key={l} href={h} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l}</Link>
        ))}
      </nav>
    </>
  );
}
