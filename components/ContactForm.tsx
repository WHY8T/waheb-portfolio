"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";
import Magnetic from "./Magnetic";

export default function ContactForm() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(SITE.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  // Opens the visitor's email app with the message filled in. To send directly
  // from the site instead, swap onSubmit for a Formspree/Resend endpoint (see README).
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`);
    location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };
  return (
    <>
      <div className="rv">
        <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>{" "}
        <Magnetic><button className="btn" onClick={copy} style={{ marginLeft: 16 }}>{copied ? "Copied" : "Copy email"}</button></Magnetic>
      </div>
      <form className="form rv" onSubmit={submit}>
        <input name="name" placeholder="Your name" required aria-label="Your name" />
        <input name="email" type="email" placeholder="Your email" required aria-label="Your email" />
        <textarea name="message" rows={4} placeholder="Tell me about your project" required aria-label="Message" />
        <Magnetic><button className="btn" type="submit">Send message</button></Magnetic>
      </form>
    </>
  );
}
