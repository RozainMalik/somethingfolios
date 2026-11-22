export function ground(target) {
  const el = document.getElementById(target);
  if (!el) return null;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.dispatchEvent(new CustomEvent("ground", { detail: { target } }));
  const r = el.getBoundingClientRect();
  return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + window.scrollY + r.height / 2) };
}
