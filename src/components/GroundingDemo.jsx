import { useEffect, useState } from "react";
import { FiFileText, FiBookOpen, FiDatabase, FiCpu, FiActivity, FiMail } from "react-icons/fi";
import { ground } from "../ground";
import { now } from "../data";

// The hero's right side: a tiny "app" of Rozain's work, and a grounding model
// that reads an instruction and finds the right tile. MedSPOT in miniature.
const tiles = [
  { icon: FiFileText, label: "MedSPOT", meta: "ECCV 2026 · paper", target: "publications", tone: "coral" },
  { icon: FiBookOpen, label: "Models → Agents", meta: "survey · 2026", target: "publications", tone: "sky" },
  { icon: FiDatabase, label: "RepoMind AI", meta: "local RAG", target: "projects", tone: "mint" },
  { icon: FiCpu, label: "RISC-V sim", meta: "RV32I · C++", target: "projects", tone: "sun" },
  { icon: FiActivity, label: "GAASH Lab", meta: "working here now", target: "journey", tone: "mint" },
  { icon: FiMail, label: "Say hello", meta: "contact", target: "contact", tone: "coral" },
];

const script = [
  { q: "find the ECCV paper", t: 0 },
  { q: "what is Rozain building?", t: 2 },
  { q: "open the agents survey", t: 1 },
  { q: "where does Rozain work now?", t: 4 },
  { q: "show something low-level", t: 3 },
  { q: "get in touch", t: 5 },
];

// Center of a tile, in the demo's own coordinate space (for the status line).
function centerOf(el) {
  if (!el) return null;
  return { x: Math.round(el.offsetLeft + el.offsetWidth / 2), y: Math.round(el.offsetTop + el.offsetHeight / 2) };
}

export default function GroundingDemo() {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState({ typed: "", target: null, clicked: false, pt: null });
  const [hover, setHover] = useState(null);

  // Scripted loop: type → locate → click → hold → next. Paused while a visitor hovers.
  useEffect(() => {
    if (hover != null || still) return;
    const { q, t } = script[step];
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    at(0, () => setPhase({ typed: "", target: null, clicked: false, pt: null }));
    q.split("").forEach((_, i) => at(300 + i * 42, () => setPhase((p) => ({ ...p, typed: q.slice(0, i + 1) }))));
    const done = 300 + q.length * 42;
    at(done + 350, () => setPhase((p) => ({ ...p, target: t })));
    at(done + 1100, () =>
      setPhase((p) => ({ ...p, clicked: true, pt: centerOf(document.getElementById(`tile-${t}`)) }))
    );
    at(done + 3000, () => setStep((s) => (s + 1) % script.length));
    return () => timers.forEach(clearTimeout);
  }, [step, hover, still]);

  const typed = still ? script[0].q : phase.typed;
  const target = still ? script[0].t : phase.target;
  const active = hover ?? target;

  const status =
    hover != null ? `hovering · click to open ${tiles[hover].target}`
    : target == null ? "reading instruction…"
    : phase.clicked && phase.pt ? `click(${phase.pt.x}, ${phase.pt.y}) ✓   step ${step + 1}/${script.length}`
    : "locating…";

  return (
    <figure className="demo" aria-label="A grounding model finding things in a mini app of Rozain's work">
      <div className="demo__bar">
        <span className="demo__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="demo__title">grounding-demo</span>
        <span className="demo__live"><i /> live</span>
      </div>

      <div className="demo__prompt">
        <span className="demo__chev">›</span>
        <span className="demo__q">{hover != null ? `open ${tiles[hover].label}` : typed}</span>
        <span className="caret">_</span>
      </div>

      <div className="demo__grid" onMouseLeave={() => setHover(null)}>
        {tiles.map((t, i) => {
          const Icon = t.icon;
          return (
            <button
              key={t.label}
              id={`tile-${i}`}
              className={`tile tile--${t.tone} ${active === i ? "is-on" : ""}`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onClick={() => ground(t.target)}
            >
              <span className="tile__icon"><Icon /></span>
              <span className="tile__label">{t.label}</span>
              <span className="tile__meta">{t.meta}</span>
            </button>
          );
        })}

        {/* Positioned purely in CSS from the tile's column/row — no measuring. */}
        <span
          className={`demo__box ${active == null ? "is-hidden" : ""} ${phase.clicked && hover == null ? "is-clicked" : ""}`}
          style={{ "--col": (active ?? 0) % 2, "--row": Math.floor((active ?? 0) / 2) }}
          aria-hidden="true"
        >
          <i /><i /><i /><i />
          <span className="demo__tag">{hover != null ? "you" : "target"}</span>
          <span className="demo__ripple" key={`${step}-${phase.clicked}`} />
        </span>
      </div>

      <figcaption className="demo__foot">
        <span className="demo__status">{status}</span>
        <span className="demo__now">{now[0].v}</span>
      </figcaption>
    </figure>
  );
}
