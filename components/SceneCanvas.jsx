"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";
import styles from "./SceneCanvas.module.css";

/**
 * Affiche un objet 3D. Three.js n'est téléchargé que lorsque la scène
 * approche de l'écran, donc les pages restent légères.
 *
 * model    : "cross" | "chain" | "book" | "candle"
 * poses    : positions de l'objet (voir content/*.js)
 * progress : ref { current: 0..1 } du défilement (facultatif)
 * shiftOnNarrow : remonte l'objet sur mobile pour laisser place au texte
 */
export default function SceneCanvas({ model, poses, progress, shiftOnNarrow = false }) {
  const hostRef = useRef(null);
  const ctrlRef = useRef(null);
  const latest = useRef({ model, poses, shiftOnNarrow });
  const [status, setStatus] = useState("loading"); // loading | ready | failed

  useEffect(() => {
    latest.current = { model, poses, shiftOnNarrow };
    const ctrl = ctrlRef.current;
    if (ctrl) {
      ctrl.setModel(model);
      ctrl.setPoses(poses, shiftOnNarrow);
    }
  }, [model, poses, shiftOnNarrow]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    // Canvas neuf à chaque montage : un canvas dont le contexte WebGL a été
    // libéré ne peut pas être réutilisé (cas du double montage de React en dev).
    const canvas = document.createElement("canvas");
    canvas.className = styles.canvas;
    host.appendChild(canvas);

    let cancelled = false;
    let started = false;

    const start = async () => {
      if (started) return;
      started = true;
      try {
        const { mountScene } = await import("@/lib/three/engine");
        if (cancelled) return;
        const l = latest.current;
        const ctrl = mountScene({
          canvas,
          host,
          model: l.model,
          poses: l.poses,
          progress,
          modelUrls: site.models,
          shiftOnNarrow: l.shiftOnNarrow,
        });
        if (cancelled) {
          ctrl.dispose();
          return;
        }
        ctrlRef.current = ctrl;
        setStatus("ready");
      } catch (err) {
        console.warn("Animation 3D indisponible :", err);
        if (!cancelled) setStatus("failed");
      }
    };

    // On ne charge la 3D que lorsque la zone approche de l'écran
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
      ctrlRef.current?.dispose();
      ctrlRef.current = null;
      canvas.remove();
    };
  }, [progress]);

  return (
    <div ref={hostRef} className={styles.host} data-status={status} aria-hidden="true">
      <div className={styles.glow} />
    </div>
  );
}
