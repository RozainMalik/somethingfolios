import { useEffect, useRef } from "react";

/** Faint crosshair with live page coordinates. Fine pointers (mouse/trackpad) only. */
export default function Crosshair() {
  const x = useRef(), y = useRef(), read = useRef();

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0, px = 0, py = 0;
    const draw = () => {
      raf = 0;
      x.current.style.transform = `translateX(${px}px)`;
      y.current.style.transform = `translateY(${py}px)`;
      read.current.style.transform = `translate(${px + 14}px, ${py + 16}px)`;
      read.current.textContent = `${Math.round(px)}, ${Math.round(py + window.scrollY)}`;
    };
    const move = (e) => {
      px = e.clientX; py = e.clientY;
      document.documentElement.classList.add("has-cross");
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const leave = () => document.documentElement.classList.remove("has-cross");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
      leave();
    };
  }, []);

  return (
    <div className="cross" aria-hidden="true">
      <span ref={x} className="cross__x" />
      <span ref={y} className="cross__y" />
      <span ref={read} className="cross__read" />
    </div>
  );
}
