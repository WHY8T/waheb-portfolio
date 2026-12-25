import Hero from "@/components/Hero";
import Preloader from "@/components/Preloader";
import Stats from "@/components/Stats";
import Work from "@/components/Work";
import ScrubText from "@/components/ScrubText";
import Skills from "@/components/Skills";
import HProcess from "@/components/HProcess";
import { skillGroups } from "@/content/skills";
import ContactForm from "@/components/ContactForm";
import { projects } from "@/content/projects";
import { SITE } from "@/lib/site";

const words = "Websites / Platforms / Events / AI / ".repeat(4).split(" / ").filter(Boolean);

export default function Home() {
  const stats = [
    { n: SITE.projectsBuilt, prefix: "+", label: "Projects built" },
    { n: projects.filter((p) => p.cat === "biz").length, label: "Business websites" },
    { n: 3, label: "Languages in Nahda.Edu" },
    { n: 1, label: "Product built end to end" },
  ];
  return (
    <>
      <Preloader />
      <main id="top">
        <Hero />
        <div className="mq" aria-hidden="true">
          <div>{[...words, ...words].map((w, i) => (<span key={i}>{w}<em className="s"> / </em></span>))}</div>
        </div>

        <section className="wrap manifesto">
          <ScrubText big text="I turn ideas into fast, *beautiful* websites and platforms, from business sites to events to products people use every day." />
        </section>

        <section id="about" className="wrap">
          <span className="lab rv">01 — About</span>
          <h2 className="rv">I design and build the <em>whole</em> thing.</h2>
          <div className="about">
            <div>
              <ScrubText text="I’m a web developer and AI engineer from Algiers, studying at ENSSEA, the national school of statistics and applied economics." />
              <ScrubText text="I build business websites, event platforms and my own products. *Nahda.Edu*, a study platform with AI quizzes, XP and leaderboards in Arabic, French and English, is the one I’m proudest of." />
            </div>
            <Stats items={stats} />
          </div>
        </section>

        <Work />

        <section id="skills" className="wrap">
          <span className="lab rv">03 — Tools and frameworks</span>
          <h2 className="rv">What I <em>build</em> with</h2>
          <Skills groups={skillGroups} />
        </section>

        <HProcess />

        <section className="wrap manifesto">
          <ScrubText big text="Got a project in mind? *Let’s* make it fast, clear and unforgettable." />
        </section>

        <section id="contact" className="wrap cta">
          <span className="lab rv">05 — Contact</span>
          <h2 className="rv">Let’s build <em>something</em> great</h2>
          <ContactForm />
          <div className="links rv">
            <a href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={SITE.github} target="_blank" rel="noopener">GitHub</a>
            <a href={`mailto:${SITE.email}`}>Email</a>
          </div>
        </section>
      </main>
      <footer className="ft"><span>© 2026 {SITE.name}</span><a href="#top">Back to top</a></footer>
    </>
  );
}
