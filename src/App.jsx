import { useCallback, useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import ChatBot from "./components/ChatBot";
import Crosshair from "./components/Crosshair";
import ModelView from "./components/ModelView";
import anyaPeek from "./assets/stickers/anya-peek.webp";
import anyaFlower from "./assets/stickers/anya-flower.webp";
import mikasa from "./assets/stickers/mikasa.webp";
import anyaOk from "./assets/stickers/anya-im-ok.webp";
import maomaoPoint from "./assets/stickers/maomao-point.webp";
import maomaoStudy from "./assets/stickers/maomao-study.webp";
import { ground } from "./ground";
import { currentTheme, setTheme } from "./theme";
import { profile, journey, featured, systems, publications } from "./data";

const openBot = () => window.dispatchEvent(new Event("open-bot"));
const ext = { target: "_blank", rel: "noopener noreferrer" };
const ME = `${profile.first} ${profile.last}`;

// Which det-id the agent in model view can look for, per project.
const projectIds = { "Rules vs LLMs": "rules", "RepoMind AI": "repomind", "RISC-V (RV32IM) Simulator": "riscv" };

function useCopy() {
  const [copied, setCopied] = useState(null);
  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };
  return [copied, copy];
}

// The first visit in a session opens with a short agent episode over the hero.
function firstMode() {
  try {
    if (sessionStorage.getItem("rs-intro")) return "off";
  } catch {
    return "off";
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "intro";
}

/** A sticker dropped on the page, a little crooked. Model view detects it too. */
function Sticker({ src, w, h, at, tilt = 0 }) {
  return (
    <img
      className={`sticker sticker--${at}`}
      style={{ "--tilt": `${tilt}deg` }}
      src={src} alt="" aria-hidden="true" width={w} height={h}
      loading="lazy" draggable="false" data-det="sticker"
    />
  );
}

function ThemeToggle() {
  const [theme, set] = useState(currentTheme);
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button className="top__icon" onClick={() => { setTheme(next); set(next); }} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {theme === "dark" ? <FiSun /> : <FiMoon />}
    </button>
  );
}

const nav = [
  ["research", "publications"],
  ["projects", "projects"],
  ["path", "journey"],
  ["contact", "contact"],
];

export default function App() {
  const [copied, copy] = useCopy();
  const [mode, setMode] = useState(firstMode);
  const [nudge, setNudge] = useState(false);
  const model = mode === "on";

  const endIntro = useCallback(() => {
    try { sessionStorage.setItem("rs-intro", "1"); } catch { /* ignore */ }
    setMode((m) => (m === "intro" ? "off" : m));
    setNudge(true);
    setTimeout(() => setNudge(false), 4200);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("mv", mode === "on");
    root.classList.toggle("mv-intro", mode === "intro");
  }, [mode]);

  // M toggles model view (unless you're typing somewhere).
  useEffect(() => {
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "m") {
        setMode((m) => (m === "on" ? "off" : "on"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scrolling or pressing a key during the intro ends it.
  useEffect(() => {
    if (mode !== "intro") return;
    const stop = () => endIntro();
    const opts = { once: true, passive: true };
    const events = ["wheel", "touchmove", "keydown"];
    events.forEach((t) => window.addEventListener(t, stop, opts));
    return () => events.forEach((t) => window.removeEventListener(t, stop));
  }, [mode, endIntro]);

  const allProjects = [...featured, ...systems];

  return (
    <>
      <a href="#top" className="skip">Skip to content</a>
      <Crosshair />
      <ModelView mode={mode} onIntroDone={endIntro} />
      <ChatBot />

      <header className="top">
        <nav className="top__nav" aria-label="Sections">
          {nav.map(([label, id]) => (
            <button key={id} onClick={() => ground(id)}>{label}</button>
          ))}
        </nav>
        <div className="top__right">
          <div className={`view ${nudge ? "is-nudge" : ""}`} role="group" aria-label="How to see this page">
            <button aria-pressed={!model} onClick={() => setMode("off")}>human</button>
            <button aria-pressed={model} onClick={() => setMode("on")}>model</button>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="page">
        {/* ── Hero ── */}
        <section id="top" className="hero">
          <Sticker src={anyaPeek} w={420} h={351} at="peek" tilt={-4} />
          <h1 className="hero__name" data-det="person" data-det-id="name">{ME}</h1>
          <p className="lede" data-det="text">
            AI researcher and software developer. I'm a B.Tech student in Information Technology at{" "}
            <a href="https://en.wikipedia.org/wiki/National_Institute_of_Technology,_Srinagar" {...ext}>NIT Srinagar</a>,
            and I study how vision-language models see and act inside software.
          </p>
          <p data-det="text">
            {profile.tagline}{" "}
            <i title={profile.taglineAside.translation}>{profile.taglineAside.text}</i>.
          </p>
          <p className="hero__links">
            <a href={`mailto:${profile.email}`} data-det="link" data-det-id="email">email</a>
            <a href={profile.github} {...ext} data-det="link" data-det-id="github">github</a>
            <a href={profile.linkedin} {...ext} data-det="link">linkedin</a>
            <button className="linkish" onClick={openBot} data-det="link">ask the bot</button>
          </p>
          <p className="hero__try">
            This page has a second view. Press <kbd>M</kbd> or flip the switch at the top to see it the way
            a model does: every element found, labelled and scored.
          </p>
        </section>

        {/* ── Now ── */}
        <section id="about" className="sec">
          <h2 data-det="heading">Now</h2>
          <ul className="now">
            <li data-det="text" data-det-id="now">Research assistant and software developer at the GAASH Research Group in Kashmir, on agentic AI, GUI grounding and backend systems.</li>
            <li data-det="text">Just published MedSPOT at ECCV 2026, and co-wrote a survey on agentic AI.</li>
            <li data-det="text">Building RepoMind AI, a local tool for asking questions about unfamiliar codebases.</li>
          </ul>
          <p className="aside">
            I started out curious about how systems work at a low level, which pulled me into operating systems and
            computer architecture. That foundation turned into research: at MBZUAI I tested how vision-language models
            read and click through clinical software.
          </p>
        </section>

        {/* ── Research ── */}
        <section id="publications" className="sec">
          <Sticker src={maomaoStudy} w={339} h={322} at="margin" tilt={5} />
          <h2 data-det="heading">Research</h2>
          {publications.map((p) => (
            <article key={p.key} className="pub">
              <h3 data-det="title" data-det-id={p.key}><a href={p.links[0].href} {...ext}>{p.title}: {p.subtitle}</a></h3>
              <p className="meta" data-det="text">{p.venue}</p>
              <p className="pub__authors" data-det="text">
                {p.authors.map((a, j) => (
                  <span key={a}>{a === ME ? <b>{a}</b> : a}{j < p.authors.length - 1 && ", "}</span>
                ))}
              </p>
              <p data-det="text">{p.desc}</p>
              {p.stats && <p className="meta">{p.stats.map((s) => `${s.n} ${s.l}`).join(" · ")}</p>}
              <p className="pub__links" data-det="button">
                {p.links.map((l) => <a key={l.href} href={l.href} {...ext}>{l.label.toLowerCase()}</a>)}
                <button className="linkish" onClick={() => copy(p.key, p.bibtex)}>{copied === p.key ? "copied ✓" : "cite"}</button>
              </p>
              <details className="bib">
                <summary>bibtex</summary>
                <pre>{p.bibtex}</pre>
              </details>
            </article>
          ))}
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="sec">
          <Sticker src={maomaoPoint} w={380} h={506} at="margin" tilt={-3} />
          <h2 data-det="heading">Things I've built</h2>
          <ul className="projects">
            {allProjects.map((p) => (
              <li key={p.title}>
                <h3 data-det="title" data-det-id={projectIds[p.title]}><a href={p.link} {...ext}>{p.title}</a></h3>
                <p data-det="text">{p.desc}</p>
                <p className="meta" data-det="text">
                  {p.tech.join(" · ")}
                  {p.demo && <> · <a href={p.demo} {...ext} aria-label={`${p.title} live demo`}>live demo</a></>}
                </p>
              </li>
            ))}
          </ul>
          <p className="aside">More on <a href={profile.github} {...ext}>GitHub</a>.</p>
        </section>

        {/* ── Path ── */}
        <section id="journey" className="sec">
          <Sticker src={mikasa} w={360} h={373} at="margin" tilt={4} />
          <h2 data-det="heading">Path</h2>
          <ol className="path">
            {[...journey].reverse().map((s) => (
              <li key={s.title} className={s.current ? "is-now" : ""} data-det="event" data-det-id={s.place.startsWith("MBZUAI") ? "mbzuai" : undefined}>
                <span className="meta">{s.when}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p className="path__place">{s.place}</p>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="sec">
          <Sticker src={anyaFlower} w={360} h={402} at="margin" tilt={-5} />
          <h2 data-det="heading">Say hi</h2>
          <p>Working on agents, grounding or anything end to end? I'd love to hear about it. Email is best:</p>
          <p className="contact">
            <a href={`mailto:${profile.email}`} data-det="email" data-det-id="contact-email">{profile.email}</a>
            <button className="linkish" onClick={() => copy("mail", profile.email)}>{copied === "mail" ? "copied ✓" : "copy"}</button>
          </p>
          <p className="aside">
            Or find me on <a href={profile.github} {...ext}>GitHub</a> and <a href={profile.linkedin} {...ext}>LinkedIn</a>,
            or <button className="linkish" onClick={openBot}>ask the bot</button> a quick question.
          </p>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} {ME}</span>
        <span className="foot__note">
          <img className="foot__ok" src={anyaOk} alt="" aria-hidden="true" width={420} height={372} loading="lazy" draggable="false" />
          Khodayas hawalè :)
        </span>
      </footer>
    </>
  );
}
