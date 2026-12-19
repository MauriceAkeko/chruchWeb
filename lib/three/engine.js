import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { builders } from "./models";

/**
 * MOTEUR 3D PARTAGÉ
 * - un seul rendu léger (pas de post-traitement)
 * - s'arrête quand la scène n'est pas visible ou l'onglet est caché
 * - respecte « réduire les animations »
 * - lit la progression du défilement dans progress.current (0 à 1)
 */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const KEYS = ["x", "y", "z", "rx", "ry", "rz", "s"];
const BASE = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 };

/** Pose de l'objet à la progression p, en interpolant entre les chapitres. */
function samplePose(poses, p) {
  const n = poses.length;
  if (n === 1) return { ...BASE, ...poses[0] };
  const f = clamp(p * n - 0.5, 0, n - 1);
  const i = Math.min(Math.floor(f), n - 2);
  const k = smooth(f - i);
  const a = { ...BASE, ...poses[i] };
  const b = { ...BASE, ...poses[i + 1] };
  const out = {};
  for (const key of KEYS) out[key] = lerp(a[key], b[key], k);
  return out;
}

function disposeObject(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
    }
  });
}

async function createModel(name, urls) {
  const url = urls?.[name];
  if (url) {
    try {
      const { loadGLB } = await import("./glb");
      return await loadGLB(url);
    } catch (err) {
      console.warn(`Modèle 3D « ${url} » introuvable, objet par défaut utilisé.`, err);
    }
  }
  return builders[name]();
}

export function mountScene({ canvas, host, model, poses, progress, modelUrls, shiftOnNarrow }) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;
  const lowEnd = (navigator.hardwareConcurrency || 4) <= 4;
  const dpr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1.25 : 1.75);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 1.1; // fond clair : un peu plus de reflets

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.z = 8;

  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 4, 5);
  const rim = new THREE.DirectionalLight(0xffd9a0, 1.6); // reflet chaud, plus doux sur fond clair
  rim.position.set(-4, 2, -3);
  const fill = new THREE.DirectionalLight(0xffffff, 0.8);
  fill.position.set(-3, 1, 6);
  scene.add(key, rim, fill);

  // Fines particules (discrètes sur fond clair)
  const COUNT = lowEnd ? 50 : 90;
  const pos = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const r1 = Math.sin(i * 12.9898) * 43758.5453;
    const r2 = Math.sin(i * 78.233) * 12345.6789;
    const r3 = Math.sin(i * 39.346) * 98765.4321;
    pos[i * 3] = ((r1 - Math.floor(r1)) - 0.5) * 14;
    pos[i * 3 + 1] = ((r2 - Math.floor(r2)) - 0.5) * 8;
    pos[i * 3 + 2] = ((r3 - Math.floor(r3)) - 0.5) * 6 - 1;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      color: 0xe3a64a,
      size: 0.045,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    }),
  );
  scene.add(dust);

  /* ---------- état ---------- */
  let alive = true;
  let visible = false;
  let raf = 0;
  let last = 0;
  let time = 0;
  let aspect = 1;
  let dirty = true;
  let lastP = -1;
  let targetPoses = poses;
  let shift = !!shiftOnNarrow;
  let cur = null;
  let active = null; // { name, api }
  let pending = model;
  let building = false;
  let phase = "out";
  let swap = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    aspect = w / h;
    dirty = true;
  };

  const onPointer = (e) => {
    const r = host.getBoundingClientRect();
    pointer.tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    pointer.ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
  };
  if (canHover && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });

  function tick(dt) {
    // Changement d'objet : fondu sortant, construction, fondu entrant
    if (phase === "out") {
      if (active && pending === active.name) phase = "in";
      else {
        swap = reduce ? 0 : Math.max(0, swap - dt * 5);
        if (swap <= 0 && !building) {
          building = true;
          const name = pending;
          createModel(name, modelUrls).then((api) => {
            if (!alive) {
              disposeObject(api.group);
              return;
            }
            if (active) {
              scene.remove(active.api.group);
              disposeObject(active.api.group);
            }
            active = { name, api };
            scene.add(api.group);
            building = false;
            phase = "in";
            dirty = true;
          });
        }
      }
    } else {
      swap = reduce ? 1 : Math.min(1, swap + dt * 3.5);
      if (active && pending !== active.name) phase = "out";
    }

    const p = clamp(progress?.current ?? 0, 0, 1);
    const target = samplePose(targetPoses, p);
    const a = reduce ? 1 : 1 - Math.exp(-dt * 5);
    if (!cur) cur = { ...target };
    else for (const k of KEYS) cur[k] += (target[k] - cur[k]) * a;

    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);

    const narrow = aspect < 0.85;
    const fit = clamp(aspect / 1.15, 0.55, 1);
    const moved = Math.abs(p - lastP) > 1e-4;
    lastP = p;

    if (active) {
      const { group, spin } = active.api;
      const x = shift && narrow ? cur.x * 0.12 : cur.x * fit;
      const y = shift && narrow ? 0.9 + Math.min(cur.y, 0.25) : cur.y;
      const sz = shift && narrow ? Math.max(cur.s, 0.85) : cur.s;
      group.position.set(x, y, cur.z);
      group.scale.setScalar(sz * fit * (shift && narrow ? 0.85 : 1) * smooth(swap) + 1e-4);
      spin.rotation.set(cur.rx + pointer.y * 0.1, cur.ry + pointer.x * 0.3, cur.rz);
      active.api.update({ t: time, dt, p, still: reduce, narrow });
    }

    dust.rotation.y += reduce ? 0 : dt * 0.02;
    dust.position.y = p * 1.2;

    return moved;
  }

  function frame(now) {
    raf = 0;
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    time += dt;
    const moved = tick(dt);
    const animating = !reduce || phase === "out" || swap < 1;
    if (animating || moved || dirty) {
      renderer.render(scene, camera);
      dirty = false;
    }
    schedule();
  }

  function schedule() {
    if (!raf && alive && visible && !document.hidden) {
      raf = requestAnimationFrame(frame);
    }
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        last = performance.now();
        schedule();
      }
    },
    { rootMargin: "100px" },
  );
  io.observe(host);

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const onVisibility = () => {
    last = performance.now();
    schedule();
  };
  document.addEventListener("visibilitychange", onVisibility);

  return {
    setModel(name) {
      pending = name;
      dirty = true;
      schedule();
    },
    setPoses(next, shiftNarrow) {
      targetPoses = next;
      shift = !!shiftNarrow;
      dirty = true;
      schedule();
    },
    dispose() {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      if (active) disposeObject(active.api.group);
      dustGeo.dispose();
      dust.material.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
