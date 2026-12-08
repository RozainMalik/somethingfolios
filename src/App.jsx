import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaArrowRight } from "react-icons/fa";
import Box from "./components/Box";
import CommandBar from "./components/CommandBar";
import Crosshair from "./components/Crosshair";
import ChatBot from "./components/ChatBot";
import GroundingDemo from "./components/GroundingDemo";
import anyaPeek from "./assets/stickers/anya-peek.webp";
import anyaFlower from "./assets/stickers/anya-flower.webp";
import mikasa from "./assets/stickers/mikasa.webp";
import anyaOk from "./assets/stickers/anya-im-ok.webp";
import anyaCringe from "./assets/stickers/anya-cringe.webp";
import maomaoPoint from "./assets/stickers/maomao-point.webp";
import maomaoStudy from "./assets/stickers/maomao-study.webp";
import Figure from "./components/Figures";
import { ground } from "./ground";
import { profile, interests, journey, featured, systems, publications } from "./data";

// Decorative twinkles around the hero: position, colour, size, timing.
const SPARKLES = [
  { ch: "✦", left: "2%", top: "14%", "--c": "var(--accent)", "--s": "20px", "--d": "2.8s" },
  { ch: "✧", left: "46%", top: "6%", "--c": "var(--sky)", "--s": "16px", "--d": "3.4s", "--dl": ".6s" },
  { ch: "✦", left: "52%", top: "58%", "--c": "var(--lav)", "--s": "14px", "--d": "2.4s", "--dl": "1.1s" },
  { ch: "♡", left: "38%", top: "88%", "--c": "var(--accent)", "--s": "15px", "--d": "3s", "--dl": ".3s" },
  { ch: "✧", left: "96%", top: "22%", "--c": "var(--sun)", "--s": "18px", "--d": "2.6s", "--dl": "1.4s" },
  { ch: "✦", left: "92%", top: "86%", "--c": "var(--mint)", "--s": "13px", "--d": "3.2s", "--dl": ".9s" },
  // Manga sound effects
  { ch: "POW!", sfx: true, left: "40%", top: "17%", "--c": "var(--sun-fill)", "--r": "-12deg", "--d": "3.6s" },
  { ch: "ZOOM", sfx: true, left: "43%", top: "84%", "--c": "var(--sky)", "--r": "8deg", "--d": "4.2s", "--dl": "1.2s" },
];

const openBot = () => window.dispatchEvent(new Event("open-bot"));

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

// Fade sections in as they enter the viewport.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function Sticker({ src, kind, w, h }) {
  return <img className={`sticker sticker--${kind}`} src={src} alt="" aria-hidden="true" width={w} height={h} loading="lazy" draggable="false" />;
}

function SectionHead({ n, title, note, sticker }) {
  return (
    <div className="shead reveal">
      <span className="shead__n">§{n}</span>
      <h2 className="shead__t">{title}</h2>
      {note && <span className="shead__note">{note}</span>}
      {sticker && <span className="shead__sticker"><Sticker {...sticker} /></span>}
    </div>
  );
}

function Tags({ list }) {
  return <span className="tags">{list.map((t) => <span key={t}>{t}</span>)}</span>;
}

export default function App() {
  const [copied, copy] = useCopy();
  useReveal();

  return (
    <>
      <a href="#about" className="skip">Skip to content</a>
      <Crosshair />
      <CommandBar />
      <ChatBot />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section id="top" className="hero wrap">
          <span className="sparkles" aria-hidden="true">
            {SPARKLES.map(({ ch, sfx, ...style }, i) => <i key={i} className={sfx ? "sfx" : undefined} style={style}>{ch}</i>)}
          </span>
          <div className="hero__grid">
            <div>
              <p className="hero__meta">{profile.meta.join("  ·  ")}</p>
              <Box id="top" label="person" show as="h1" className="hero__name">
                {profile.first}<br /><em>{profile.last}</em>
              </Box>
              <p className="hero__role">{profile.role}</p>
              <p className="hero__tag">{profile.tagline}{" "}
<em title={profile.taglineAside.translation}>{profile.taglineAside.text}</em>.</p>

              <div className="hero__cta">
                <button className="btn btn--ink" onClick={() => ground("projects")}>
                  See my work <FaArrowRight />
                </button>
                <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </a>
                <a className="btn btn--icon" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
              </div>
              <p className="hero__hint">
                Press <kbd>/</kbd> to navigate by typing, or{" "}
                <button className="linkish" onClick={openBot}>ask the bot</button> anything about me.
              </p>
            </div>

            <div className="demo-wrap">
              <span className="demo-peek"><Sticker src={anyaPeek} kind="peek" w={420} h={351} /></span>
              <GroundingDemo />
            </div>
          </div>
        </section>

        {/* ── §1 Abstract ─────────────────────────────────── */}
        <section id="about" className="wrap sec">
          <SectionHead n="1" title="Abstract" sticker={{ src: anyaCringe, kind: "cringe", w: 240, h: 257 }} />
          <Box id="about" label="about" className="abstract reveal">
            <p className="abstract__lead">
              I'm a B.Tech student in Information Technology at the{" "}
              <a href="https://en.wikipedia.org/wiki/National_Institute_of_Technology,_Srinagar" target="_blank" rel="noopener noreferrer">
                National Institute of Technology, Srinagar
              </a>. I work on how machines <em>see</em> and <em>act</em>.
            </p>
            <div className="abstract__cols">
              <p>
                I started out curious about how systems work at a low level, which led me into operating systems
                and computer architecture. Over time, that systems foundation turned into research.
              </p>
              <p>
                At MBZUAI I was a Computer Vision Research Intern working on medical GUI visual grounding. We tested how
                multimodal vision-language models interpret and localize instructions inside clinical software. I'm
                also a member of the GAASH Research Lab at NIT Srinagar.
              </p>
            </div>
            <p className="kw">
              <b>Keywords:</b> {interests.join(" · ")}
            </p>
          </Box>
        </section>

        {/* ── §2 Trajectory ───────────────────────────────── */}
        <section id="journey" className="wrap sec">
          <SectionHead n="2" title="Trajectory" sticker={{ src: mikasa, kind: "mikasa", w: 360, h: 373 }} />
          <Box id="journey" label="journey" as="ol" className="traj">
            {journey.map((s, i) => (
              <li key={i} className={`traj__step reveal ${s.current ? "is-current" : ""}`}>
                <div className="traj__t">t={i}</div>
                <div className="traj__node" aria-hidden="true" />
                <div className="traj__body">
                  <div className="traj__head">
                    <code className="traj__act">{s.action}</code>
                    <span className="traj__when">{s.when}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p className="traj__place">{s.place}</p>
                  <p className="traj__desc">{s.desc}</p>
                </div>
              </li>
            ))}
            <li className="traj__step traj__next reveal">
              <div className="traj__t">t={journey.length}</div>
              <div className="traj__node" aria-hidden="true" />
              <div className="traj__body"><code>next step loading<span className="caret">_</span></code></div>
            </li>
          </Box>
        </section>

        {/* ── §3 Projects ─────────────────────────────────── */}
        <section id="projects" className="wrap sec">
          <SectionHead n="3" title="Projects" sticker={{ src: maomaoPoint, kind: "point", w: 380, h: 506 }} />

          <h3 className="sub reveal">Applied AI &amp; infrastructure</h3>
          <div className="feat">
            {featured.map((p, i) => (
              <Box key={p.title} id={i === 0 ? "projects" : undefined} label="project" as="article" className="card reveal">
                <p className="card__kind">{p.kind}</p>
                <h4 className="card__t">{p.title}</h4>
                <p className="card__d">{p.desc}</p>
                <ol className="flow" aria-label="Pipeline">
                  {p.flow.map((f) => <li key={f}>{f}</li>)}
                </ol>
                <div className="card__foot">
                  <Tags list={p.tech} />
                  <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
                    <FaGithub /> code
                  </a>
                </div>
              </Box>
            ))}
          </div>

          <h3 className="sub reveal">Systems, low level first</h3>
          <div className="figs">
            {systems.map((p, i) => (
              <Box key={p.title} label="system" as="article" className="figc reveal">
                <div className="figc__art"><Figure kind={p.fig} /></div>
                <div className="figc__body">
                  <p className="figc__n">Figure {i + 1}</p>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                  <div className="card__foot">
                    <Tags list={p.tech} />
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
                        <FaGithub /> code
                      </a>
                    )}
                  </div>
                </div>
              </Box>
            ))}
          </div>

          <p className="more reveal">
            More experiments live on <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </p>
        </section>

        {/* ── §4 Publications ─────────────────────────────── */}
        <section id="publications" className="wrap sec">
          <SectionHead n="4" title="Publications" sticker={{ src: maomaoStudy, kind: "study", w: 339, h: 322 }} />
          <div className="papers">
            {publications.map((p, i) => (
              <Box key={p.key} id={i === 0 ? "publications" : undefined} label="paper" as="article" className="paper reveal">
                <p className="paper__venue">{p.venue}</p>
                <h3 className="paper__title">
                  <span>{p.title}:</span> {p.subtitle}
                </h3>
                <p className="paper__authors">
                  {p.authors.map((a, j) => (
                    <span key={a}>
                      {a === `${profile.first} ${profile.last}` ? <b>{a}</b> : a}
                      {j < p.authors.length - 1 && ", "}
                    </span>
                  ))}
                </p>
                <p className="paper__desc">{p.desc}</p>
                {p.stats && (
                  <dl className="stats">
                    {p.stats.map((s) => (
                      <div key={s.l}>
                        <dt>{s.n}</dt>
                        <dd>{s.l}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {p.topics && <Tags list={p.topics} />}
                <div className="paper__links">
                  {p.links.map((l) => (
                    <a key={l.href} className={`btn ${l.primary ? "btn--ink" : ""}`} href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.gh && <FaGithub />} {l.label} ↗
                    </a>
                  ))}
                  <button className="btn" onClick={() => copy(p.key, p.bibtex)}>
                    {copied === p.key ? "Copied ✓" : "Cite"}
                  </button>
                </div>
                <details className="bib">
                  <summary>BibTeX</summary>
                  <pre>{p.bibtex}</pre>
                </details>
              </Box>
            ))}
          </div>
        </section>

        {/* ── §5 Correspondence ───────────────────────────── */}
        <section id="contact" className="wrap sec">
          <SectionHead n="5" title="Correspondence" sticker={{ src: anyaFlower, kind: "flower", w: 360, h: 402 }} />
          <Box id="contact" label="contact" className="contact reveal">
            <div className="contact__intro">
              <p className="contact__lead">Let's build something.</p>
              <p className="contact__text">
                Working on agents, grounding or anything end to end? I'd love to hear about it.
              </p>
            </div>
            <ul className="contact__list">
              <li>
                <span className="contact__k">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button className="contact__copy" onClick={() => copy("mail", profile.email)}>
                  {copied === "mail" ? "copied ✓" : "copy"}
                </button>
              </li>
              <li>
                <span className="contact__k">GitHub</span>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">RozainMalik</a>
                <span className="contact__arrow">↗</span>
              </li>
              <li>
                <span className="contact__k">LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Rozain Shakeel</a>
                <span className="contact__arrow">↗</span>
              </li>
              <li>
                <span className="contact__k">Quick question</span>
                <button className="contact__bot" onClick={openBot}>Ask the bot</button>
                <span className="contact__arrow">→</span>
              </li>
            </ul>
          </Box>
        </section>
      </main>

      <footer className="foot wrap">
        <span>© {new Date().getFullYear()} {profile.first} {profile.last}</span>
        <span className="foot__note"><span className="foot__ok"><Sticker src={anyaOk} kind="ok" w={420} h={372} /></span><sup>†</sup> Khodayas hawalè :)</span>
      </footer>
    </>
  );
}
