"use client";

import { useEffect, useRef, useState } from "react";
import SceneCanvas from "@/components/SceneCanvas";
import CountUp from "@/components/CountUp";
import Button from "@/components/Button";
import styles from "./Pinned.module.css";

/**
 * Scène épinglée : l'objet 3D reste à l'écran pendant que l'on fait défiler
 * les chapitres de texte. Chaque chapitre déplace et fait tourner l'objet.
 *
 * model    : "cross" | "chain" | ...
 * poses    : une pose par chapitre
 * chapters : voir content/home.js
 */
export default function Pinned({ model, poses, chapters }) {
  const trackRef = useRef(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const count = chapters.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    let raf = 0;

    const compute = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      progress.current = p;
      setActive(Math.min(count - 1, Math.floor(p * count)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  return (
    <section ref={trackRef} className={styles.track} style={{ "--n": count }}>
      <div className={styles.stage}>
        <SceneCanvas model={model} poses={poses} progress={progress} shiftOnNarrow />

        <div className={styles.panels}>
          {chapters.map((c, i) => {
            const on = i === active;
            const Heading = c.level === 1 ? "h1" : "h2";
            return (
              <article
                key={i}
                className={`${styles.panel} ${styles[c.side || "left"]}`}
                data-active={on}
                inert={!on}
              >
                {c.figure && (
                  <p className={styles.figure} aria-label={c.caption}>
                    {c.figure.type === "count" && (
                      <CountUp key={on ? "on" : "off"} to={c.figure.to} animate={on} />
                    )}
                    {c.figure.type === "time" && (
                      <>
                        <CountUp key={on ? "h-on" : "h-off"} to={c.figure.h} pad={2} animate={on} />
                        <span className={styles.sep}>h</span>
                        <CountUp key={on ? "m-on" : "m-off"} to={c.figure.m} pad={2} animate={on} />
                      </>
                    )}
                  </p>
                )}
                {c.title && <Heading className={styles.title}>{c.title}</Heading>}
                {c.caption && <p className={styles.caption}>{c.caption}</p>}
                {c.text && <p className={styles.text}>{c.text}</p>}
                {c.actions && (
                  <div className={styles.actions}>
                    {c.actions.map((a) => (
                      <Button key={a.href + a.label} href={a.href} variant={a.primary ? "primary" : "ghost"}>
                        {a.label}
                      </Button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <ol className={styles.dots} aria-hidden="true">
          {chapters.map((_, i) => (
            <li key={i} data-on={i === active} />
          ))}
        </ol>
      </div>
    </section>
  );
}
