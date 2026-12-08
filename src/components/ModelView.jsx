import { useEffect, useRef, useState } from "react";
import cringe from "../assets/stickers/anya-cringe.webp";

/**
 * "Model view": the page as a vision-language model sees it.
 * Every element marked with data-det="label" gets a detection box, a class
 * label and a confidence score, and a little agent follows instructions
 * around the page (and sometimes clicks the wrong thing).
 *
 * mode: "off" | "on" | "intro" (the hero-only episode on first visit).
 */

// Class colours, like a detector's output.
const TONE = {
  person: "#ff4d6d",
  heading: "#ff9f1c",
  text: "#3a86ff",
  link: "#00b894",
  email: "#00b894",
  title: "#9b5de5",
  button: "#f15bb5",
  event: "#00a6d6",
  sticker: "#e0b800",
};
const toneOf = (l) => TONE[l] || "#3a86ff";

// A stable fake confidence per element, between 0.71 and 0.98.
function score(s) {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return (0.71 + (h % 28) / 100).toFixed(2);
}

function measure() {
  const sx = window.scrollX, sy = window.scrollY;
  return [...document.querySelectorAll("[data-det]")]
    .map((el, i) => {
      const r = el.getBoundingClientRect();
      return {
        i, el,
        id: el.dataset.detId,
        label: el.dataset.det,
        x: Math.round(r.left + sx), y: Math.round(r.top + sy),
        w: Math.round(r.width), h: Math.round(r.height),
        score: score(el.dataset.det + el.textContent.slice(0, 60)),
      };
    })
    .filter((b) => b.w > 0 && b.h > 0);
}

// Instructions the agent tries, in order. It only picks targets that are on screen.
const TASKS = [
  { q: "find the ECCV paper", t: "medspot" },
  { q: "where is her code?", t: "github" },
  { q: "say hello to her", t: "email" },
  { q: "what is she doing now?", t: "now" },
  { q: "when is an LLM worth it?", t: "rules" },
  { q: "find something low-level", t: "riscv" },
  { q: "open the agents survey", t: "survey" },
  { q: "who is this?", t: "name" },
  { q: "where did she intern?", t: "mbzuai" },
  { q: "how do I reach her?", t: "contact-email" },
];

const onScreen = (b) => {
  const mid = b.y + Math.min(b.h, 80) / 2;
  return mid > window.scrollY + 70 && mid < window.scrollY + window.innerHeight - 90;
};
const aim = (b) => ({ x: Math.round(b.x + Math.min(b.w / 2, 120)), y: Math.round(b.y + Math.min(b.h / 2, 28)) });

function pick(mode, step, all) {
  if (mode === "intro") {
    const hit = all.find((b) => b.id === "name");
    return hit && { q: "find Rozain", hit };
  }
  const vis = all.filter(onScreen);
  // Every fourth instruction, the model grabs a sticker instead. Research is hard.
  const miss = step % 4 === 2 ? vis.find((b) => b.label === "sticker") : null;
  for (let k = 0; k < TASKS.length; k++) {
    const task = TASKS[(step + k) % TASKS.length];
    const hit = vis.find((b) => b.id === task.t);
    if (hit) return { q: task.q, hit, miss };
  }
  const pool = vis.filter((b) => b.label !== "sticker");
  if (!pool.length) return null;
  const hit = pool[step % pool.length];
  return { q: `what is this ${hit.label}?`, hit, miss };
}

export default function ModelView({ mode, onIntroDone }) {
  const active = mode !== "off";
  const [boxes, setBoxes] = useState([]);
  const boxesRef = useRef([]);
  const [hover, setHover] = useState(null);
  const [lock, setLock] = useState(null);
  const [ep, setEp] = useState(null);
  const [cursor, setCursor] = useState(null);
  const [step, setStep] = useState(0);

  // Measure every detectable element (again whenever the layout changes).
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        boxesRef.current = measure();
        setBoxes(boxesRef.current);
      });
    };
    run();
    const ro = new ResizeObserver(run);
    ro.observe(document.body);
    window.addEventListener("resize", run);
    document.addEventListener("toggle", run, true);
    document.fonts?.ready.then(run);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", run);
      document.removeEventListener("toggle", run, true);
    };
  }, [active]);

  // Hovering an element in model view shows its box coordinates.
  useEffect(() => {
    if (mode !== "on") return;
    const move = (e) => {
      const el = e.target.closest?.("[data-det]");
      const b = el && boxesRef.current.find((x) => x.el === el);
      setHover(b ? b.i : null);
    };
    window.addEventListener("pointerover", move, { passive: true });
    return () => window.removeEventListener("pointerover", move);
  }, [mode]);

  // The agent: read an instruction, move, click. Sometimes click a sticker first.
  useEffect(() => {
    if (!active) return;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    at(mode === "intro" ? 700 : 900, () => {
      const task = pick(mode, step, boxesRef.current);
      if (!task) {
        setEp({ typed: "", state: "idle" });
        at(1800, () => setStep((s) => s + 1));
        return;
      }
      setEp({ typed: "", state: "read" });
      setCursor((c) => c ?? { x: Math.round(window.innerWidth / 2), y: Math.round(window.scrollY + window.innerHeight / 2) });
      const { q } = task;
      [...q].forEach((_, i) => at(i * 38, () => setEp((e) => ({ ...e, typed: q.slice(0, i + 1) }))));
      let t = q.length * 38 + 350;
      if (task.miss) {
        at(t, () => { setCursor(aim(task.miss)); setEp((e) => ({ ...e, state: "locating", box: null })); });
        t += 800;
        at(t, () => setEp((e) => ({ ...e, state: "miss", box: task.miss.i, pt: aim(task.miss), want: task.hit.label })));
        t += 2800;
      }
      at(t, () => { setCursor(aim(task.hit)); setEp((e) => ({ ...e, state: task.miss ? "retry" : "locating", box: null })); });
      t += 800;
      at(t, () => setEp((e) => ({ ...e, state: "hit", box: task.hit.i, pt: aim(task.hit) })));
      t += mode === "intro" ? 1500 : 2300;
      at(t, () => (mode === "intro" ? onIntroDone() : setStep((s) => s + 1)));
    });
    return () => timers.forEach(clearTimeout);
  }, [active, mode, step, onIntroDone]);

  // The bot and the nav "ground" a section: box its heading wherever it is.
  useEffect(() => {
    let t;
    const on = (e) => {
      const sec = document.getElementById(e.detail?.target);
      if (!sec) return;
      const el = sec.querySelector("h1, h2") || sec;
      const r = el.getBoundingClientRect();
      setLock({ x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height, key: Date.now() });
      clearTimeout(t);
      t = setTimeout(() => setLock(null), 2800);
    };
    window.addEventListener("ground", on);
    return () => { window.removeEventListener("ground", on); clearTimeout(t); };
  }, []);

  const shown = mode === "intro" ? boxes.filter((b) => b.el.closest("#top")) : boxes;

  const status =
    !ep ? "loading detections…"
    : ep.state === "idle" ? "nothing to look at here. scroll a little"
    : ep.state === "read" ? "reading instruction…"
    : ep.state === "locating" ? "locating…"
    : ep.state === "retry" ? "retrying…"
    : ep.state === "miss" ? `✗ click(${ep.pt.x}, ${ep.pt.y}) hit a sticker, not the ${ep.want}`
    : `✓ click(${ep.pt.x}, ${ep.pt.y})`;

  return (
    <>
      <div className="mvl" aria-hidden="true">
        {active && shown.map((b, n) => {
          const state = ep?.box === b.i ? (ep.state === "miss" ? " is-miss" : " is-hit") : "";
          return (
            <span
              key={b.i}
              className={`mvb mvb--${b.label}${state}${hover === b.i ? " is-hover" : ""}`}
              style={{ left: b.x, top: b.y, width: b.w, height: b.h, "--c": toneOf(b.label), "--d": `${Math.min(n * 16, 640)}ms` }}
            >
              <b>{b.label} {b.score}</b>
              {hover === b.i && <em>[{b.x}, {b.y}, {b.x + b.w}, {b.y + b.h}]</em>}
            </span>
          );
        })}

        {active && cursor && (
          <span className={`agent is-${ep?.state}`} style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}>
            <svg viewBox="0 0 16 20" width="16" height="20"><path d="M1 1l13 10.5-6 .7 3.6 6.4-2.4 1.3-3.6-6.4L1 17.5z" /></svg>
            {(ep?.state === "hit" || ep?.state === "miss") && <i key={`${step}-${ep.state}`} />}
          </span>
        )}

        {lock && (
          <span key={lock.key} className="mvb mvb--lock" style={{ left: lock.x - 6, top: lock.y - 4, width: lock.w + 12, height: lock.h + 8 }}>
            <b>found it · 0.98</b>
          </span>
        )}
      </div>

      {active && (
        <div className={`hud ${mode === "intro" ? "hud--intro" : ""}`} role="status" aria-live="polite">
          <p className="hud__meta">
            <span className="hud__dot" /> rozain-vl · {shown.length} detections
            {mode === "on" && <> · step {step + 1}</>}
          </p>
          <p className="hud__q">› {ep?.typed}<span className="caret">_</span></p>
          <p className={`hud__s is-${ep?.state}`}>{status}</p>
          {ep?.state === "miss" && (
            <p className="hud__oops">
              <img src={cringe} alt="" width={240} height={257} />
              <span>ya Allah, iss baar bacha lena</span>
            </p>
          )}
        </div>
      )}
    </>
  );
}
