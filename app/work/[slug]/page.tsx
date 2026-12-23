import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, projects } from "@/content/projects";
import { SITE } from "@/lib/site";
import MockupStage from "@/components/MockupStage";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: `${p.title} — ${SITE.name}`, description: p.summary } : {};
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return (
    <>
      <main className="cs wrap">
        <span className="lab">{CATEGORIES[p.cat]}</span>
        <h1>{p.title}</h1>
        <div className="facts">
          <div><small>Year</small>{p.year}</div>
          <div><small>Role</small>{p.role}</div>
          <div><small>Stack</small>{p.stack.join(", ")}</div>
          <div><small>Links</small>
            {p.live && <a href={p.live} target="_blank" rel="noopener" style={{ color: "var(--acc)" }}>Live site</a>}
            {p.live && p.github && " · "}
            {p.github && <a href={p.github} target="_blank" rel="noopener" style={{ color: "var(--acc)" }}>GitHub</a>}
          </div>
        </div>
        <MockupStage p={p} />
        <div className="body">
          <div><h3>Overview</h3><p>{p.summary}</p></div>
          <div>
            {p.problem && (<><h3>The problem</h3><p>{p.problem}</p></>)}
            {p.solution && (<><h3>The solution</h3><p>{p.solution}</p></>)}
            {p.features && (<><h3>Highlights</h3><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></>)}
            {!p.problem && <p style={{ color: "var(--mute)" }}>Full case study coming soon.</p>}
          </div>
        </div>
        <nav className="pn" aria-label="More projects">
          <Link href={`/work/${prev.slug}`}><small>Previous</small>{prev.title}</Link>
          <Link href={`/work/${next.slug}`} style={{ textAlign: "right" }}><small>Next</small>{next.title}</Link>
        </nav>
      </main>
      <footer className="ft"><Link href="/#work">All work</Link><span>© 2026 {SITE.name}</span></footer>
    </>
  );
}
