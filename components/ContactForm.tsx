"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";
import Magnetic from "./Magnetic";

type State = "idle" | "sending" | "ok" | "err";

export default function ContactForm() {
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<State>("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(SITE.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (!SITE.formEndpoint) {
      // fallback: open the visitor's email app
      const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
      const body = encodeURIComponent(`${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`);
      location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      return;
    }
    setState("sending");
    try {
      const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: f });
      if (r.ok) { setState("ok"); form.reset(); } else setState("err");
    } catch { setState("err"); }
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
        <input name="_gotcha" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true" />
        <Magnetic><button className="btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button></Magnetic>
        <p className={`form-msg ${state}`} role="status" aria-live="polite">
          {state === "ok" && "Thank you! Your message was sent. I’ll get back to you soon."}
          {state === "err" && "Something went wrong. Please try again or email me directly."}
        </p>
      </form>
    </>
  );
}
