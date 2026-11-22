import { useEffect, useRef, useState } from "react";

/**
 * A grounding annotation: wraps any element and draws a detection box
 * (corner brackets + label) on hover, permanently with `show`,
 * or as a "lock-on" flash when the command bar targets this box's `id`.
 */
export default function Box({ id, label, show = false, as = "div", className = "", children, ...rest }) {
  const Tag = as;
  const [locked, setLocked] = useState(false);
  const timer = useRef();

  useEffect(() => {
    if (!id) return;
    const onGround = (e) => {
      if (e.detail?.target !== id) return;
      clearTimeout(timer.current);
      setLocked(false);
      requestAnimationFrame(() => setLocked(true));
      timer.current = setTimeout(() => setLocked(false), 2600);
    };
    window.addEventListener("ground", onGround);
    return () => {
      window.removeEventListener("ground", onGround);
      clearTimeout(timer.current);
    };
  }, [id]);

  const cls = ["bbox", show && "bbox--show", locked && "bbox--locked", className].filter(Boolean).join(" ");

  return (
    <Tag className={cls} {...rest}>
      {children}
      <span className="bbox__frame" aria-hidden="true">
        <i /><i /><i /><i />
        <span className="bbox__tag">
          {locked ? "found it" : label}
        </span>
      </span>
    </Tag>
  );
}
