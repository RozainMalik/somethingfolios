import { useEffect, useMemo, useRef, useState } from "react";
import { instructions } from "../data";
import { ground } from "../ground";
import { currentTheme, setTheme } from "../theme";
import { FiMoon, FiSun } from "react-icons/fi";

function ThemeToggle() {
  const [theme, set] = useState(currentTheme);
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="bar__theme"
      onClick={() => { setTheme(next); set(next); }}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      {theme === "dark" ? <FiSun /> : <FiMoon />}
    </button>
  );
}

/** The site's navigation: a grounding-model instruction prompt. */
export default function CommandBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [log, setLog] = useState(null);
  const [placeholder, setPlaceholder] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? instructions[3].text : ""
  );
  const input = useRef();
  const logTimer = useRef();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return instructions;
    const words = q.split(/\s+/);
    return instructions.filter((i) => words.every((w) => (i.text + " " + i.label).includes(w)));
  }, [query]);

  // Typewriter placeholder cycling through example instructions.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, c = 0, dir = 1, t;
    const tick = () => {
      const s = instructions[i].text;
      c += dir;
      setPlaceholder(s.slice(0, c));
      let wait = dir > 0 ? 55 : 25;
      if (c === s.length) { dir = -1; wait = 1800; }
      if (c === 0) { dir = 1; i = (i + 1) % instructions.length; wait = 400; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 800);
    return () => clearTimeout(t);
  }, []);

  // "/" focuses the prompt from anywhere.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement !== input.current) {
        e.preventDefault();
        input.current.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = (ins) => {
    if (!ins) return;
    const pt = ground(ins.target);
    setQuery("");
    setOpen(false);
    input.current.blur();
    if (pt) {
      setLog({ text: ins.text, ...pt });
      clearTimeout(logTimer.current);
      logTimer.current = setTimeout(() => setLog(null), 3200);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, matches.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); run(matches[active]); }
    else if (e.key === "Escape") { setOpen(false); input.current.blur(); }
  };

  return (
    <header className="bar">
      <div className="bar__inner">
        <div className="prompt">
          <label className="prompt__field">
            <span className="prompt__chev" aria-hidden="true">›</span>
            <span className="prompt__key">instruction:</span>
            <input
              ref={input}
              value={query}
              placeholder={placeholder}
              onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 120)}
              onKeyDown={onKeyDown}
              aria-label="Where do you want to go? Type an instruction"
              role="combobox"
              aria-expanded={open}
              aria-controls="prompt-list"
              autoComplete="off"
              spellCheck="false"
            />
            <kbd className="prompt__kbd">/</kbd>
          </label>

          {open && (
            <ul id="prompt-list" className="prompt__list" role="listbox">
              {matches.length ? matches.map((m, i) => (
                <li key={m.target} role="option" aria-selected={i === active}>
                  <button
                    className={i === active ? "is-active" : ""}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => { e.preventDefault(); run(m); }}
                  >
                    <span>{m.text}</span>
                    <span className="prompt__lbl">#{m.target}</span>
                  </button>
                </li>
              )) : (
                <li className="prompt__none">couldn't find that. Try “projects” or “paper”.</li>
              )}
            </ul>
          )}
        </div>

        <nav className="bar__links" aria-label="Sections">
          {instructions.slice(1).map((m) => (
            <button key={m.target} onClick={() => run(m)}>{m.label}</button>
          ))}
        </nav>
        <ThemeToggle />
      </div>

      <div className={`groundlog ${log ? "is-on" : ""}`} role="status" aria-live="polite">
        {log && <>pred: <b>click({log.x}, {log.y})</b> ← “{log.text}”</>}
      </div>
    </header>
  );
}
