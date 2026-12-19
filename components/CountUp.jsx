"use client";

import { useEffect, useState } from "react";

/**
 * Nombre qui s'incrémente de 0 à « to ».
 * animate=false : affiche directement la valeur finale.
 * Utiliser une `key` différente pour relancer l'animation.
 */
export default function CountUp({ to, pad = 0, animate = true, duration = 1100 }) {
  const [value, setValue] = useState(animate ? 0 : to);

  useEffect(() => {
    if (!animate) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    if (reduce) {
      raf = requestAnimationFrame(() => setValue(to));
      return () => cancelAnimationFrame(raf);
    }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setValue(Math.round(to * eased));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, animate, duration]);

  return <>{String(value).padStart(pad, "0")}</>;
}
