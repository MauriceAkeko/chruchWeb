import * as THREE from "three";

/**
 * OBJETS 3D (générés par le code, aucun fichier à charger).
 * Chaque fonction renvoie { group, spin, update }.
 *   group : position et taille (gérées par le moteur)
 *   spin  : rotation (gérée par le moteur)
 *   update({ t, dt, p, still }) : animation propre à l'objet
 *     t = temps, dt = pas de temps, p = progression du défilement (0 à 1),
 *     still = true si l'utilisateur a demandé moins d'animations
 */

const AMBER = "#F2A93B";
const SHADOW = "#1d1d1f";
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Halo doux (dégradé radial). Sur fond clair on utilise un mélange normal :
 * le mélange additif serait invisible sur du blanc.
 * Avec une couleur sombre et floor = true, on obtient une ombre de contact.
 */
export function glowPlane(color = AMBER, size = 6, opacity = 0.35, floor = false) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, color);
  grad.addColorStop(0.4, `${color}55`);
  grad.addColorStop(1, `${color}00`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({
      map,
      transparent: true,
      opacity,
      blending: THREE.NormalBlending,
      depthWrite: false,
    }),
  );
  if (floor) mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  CROIX  (accueil)                                                    */
/* ------------------------------------------------------------------ */

function crossShape(w = 0.56, h = 3.2, armW = 1.9, armY = 0.55) {
  const hw = w / 2;
  const H = h / 2;
  const aw = armW / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw, H);
  s.lineTo(hw, H);
  s.lineTo(hw, armY + hw);
  s.lineTo(aw, armY + hw);
  s.lineTo(aw, armY - hw);
  s.lineTo(hw, armY - hw);
  s.lineTo(hw, -H);
  s.lineTo(-hw, -H);
  s.lineTo(-hw, armY - hw);
  s.lineTo(-aw, armY - hw);
  s.lineTo(-aw, armY + hw);
  s.lineTo(-hw, armY + hw);
  s.closePath();
  return s;
}

export function createCross() {
  const group = new THREE.Group();
  const spin = new THREE.Group();
  group.add(spin);

  const geo = new THREE.ExtrudeGeometry(crossShape(), {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 4,
    curveSegments: 1,
  });
  geo.center();
  const body = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color: 0xf6b04a, metalness: 0.85, roughness: 0.32 }),
  );
  spin.add(body);

  const back = glowPlane(AMBER, 7, 0.2);
  back.position.z = -1;
  group.add(back);
  const floor = glowPlane(SHADOW, 5.5, 0.22, true); // ombre portée douce
  floor.position.y = -2.1;
  group.add(floor);

  return {
    group,
    spin,
    update({ t, still }) {
      body.position.y = still ? 0 : Math.sin(t * 0.9) * 0.07;
    },
  };
}

/* ------------------------------------------------------------------ */
/*  CHAÎNE  (à propos) : des maillons dispersés qui forment un cercle   */
/* ------------------------------------------------------------------ */

function linkGeometry(len = 1.25, wid = 0.62, tube = 0.11) {
  const r = wid / 2;
  const straight = (len - wid) / 2;
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI;
    pts.push(new THREE.Vector3(Math.cos(a) * r, straight + Math.sin(a) * r, 0));
  }
  for (let i = 0; i < 16; i++) {
    const a = Math.PI + (i / 16) * Math.PI;
    pts.push(new THREE.Vector3(Math.cos(a) * r, -straight + Math.sin(a) * r, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.5);
  return new THREE.TubeGeometry(curve, 96, tube, 12, true);
}

export function createChain() {
  const N = 12;
  const LEN = 1.25;
  const TUBE = 0.11;
  const pitch = LEN - 3 * TUBE;
  const R = (N * pitch) / (2 * Math.PI);

  const group = new THREE.Group();
  const spin = new THREE.Group();
  group.add(spin);
  const ring = new THREE.Group();
  spin.add(ring);
  ring.scale.setScalar(0.62);

  const geo = linkGeometry(LEN, 0.62, TUBE);
  const chrome = new THREE.MeshStandardMaterial({ color: 0x8e98ab, metalness: 1, roughness: 0.2 });
  const gold = new THREE.MeshStandardMaterial({ color: AMBER, metalness: 1, roughness: 0.22 });

  // Dispersion déterministe (pas de Math.random : rendu identique à chaque visite)
  const rnd = (i, k) => {
    const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  const links = [];
  for (let i = 0; i < N; i++) {
    const holder = new THREE.Group();
    const mesh = new THREE.Mesh(geo, i === 0 ? gold : chrome);
    mesh.rotation.y = i % 2 ? Math.PI / 2 : 0;
    holder.add(mesh);
    ring.add(holder);
    const theta = (i / N) * Math.PI * 2;
    links.push({
      holder,
      end: new THREE.Vector3(Math.cos(theta) * R, Math.sin(theta) * R, 0),
      endRz: theta,
      from: new THREE.Vector3((rnd(i, 1) - 0.5) * 13, (rnd(i, 2) - 0.5) * 8, (rnd(i, 3) - 0.5) * 6),
      fromRot: new THREE.Vector3(rnd(i, 4) * 6, rnd(i, 5) * 6, rnd(i, 6) * 6),
    });
  }

  const back = glowPlane("#5B86FF", 8, 0.12);
  back.position.z = -1.5;
  group.add(back);

  return {
    group,
    spin,
    update({ t, p, still }) {
      const assemble = still ? 1 : smooth(clamp(p * 3.2, 0, 1));
      links.forEach((l, i) => {
        const e = smooth(clamp(assemble * 1.7 - (i / N) * 0.7, 0, 1));
        l.holder.position.lerpVectors(l.from, l.end, e);
        l.holder.rotation.set(
          lerp(l.fromRot.x, 0, e),
          lerp(l.fromRot.y, 0, e),
          lerp(l.fromRot.z, l.endRz, e),
        );
      });
      ring.rotation.z = still ? 0 : t * 0.12 * assemble;
    },
  };
}

/* ------------------------------------------------------------------ */
/*  LIVRE  (prendre rendez-vous) : s'ouvre à l'arrivée                  */
/* ------------------------------------------------------------------ */

export function createBook() {
  const W = 1.5;
  const H = 2.1;
  const T = 0.07;
  const P = 0.24;

  const group = new THREE.Group();
  const spin = new THREE.Group();
  group.add(spin);
  const body = new THREE.Group();
  spin.add(body);

  const leather = new THREE.MeshStandardMaterial({ color: 0x1b2c5e, roughness: 0.55, metalness: 0.15 });
  const paper = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.9 });
  const gold = new THREE.MeshStandardMaterial({ color: AMBER, metalness: 1, roughness: 0.3 });

  const box = (w, h, d, mat, x, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, 0, z);
    return m;
  };

  const back = new THREE.Group();
  back.add(box(W, H, T, leather, W / 2, -(P + T / 2)));
  back.add(box(W - 0.08, H - 0.08, P, paper, W / 2 - 0.02, -P / 2));

  const front = new THREE.Group();
  front.add(box(W, H, T, leather, W / 2, P + T / 2));
  front.add(box(W - 0.08, H - 0.08, P, paper, W / 2 - 0.02, P / 2));

  const cross = new THREE.Mesh(
    new THREE.ExtrudeGeometry(crossShape(0.14, 0.8, 0.5, 0.15), { depth: 0.02, bevelEnabled: false }),
    gold,
  );
  cross.position.set(W / 2, 0.2, P + T + 0.001);
  front.add(cross);

  const spine = box(0.08, H, 2 * (P + T), leather, -0.02, 0);

  body.add(back, front, spine);

  const glow = glowPlane("#5B86FF", 7, 0.1);
  glow.position.z = -1.2;
  group.add(glow);
  const floor = glowPlane(SHADOW, 5, 0.2, true); // ombre portée douce
  floor.position.y = -1.6;
  group.add(floor);

  let age = 0;
  return {
    group,
    spin,
    update({ dt, still }) {
      age += dt;
      const open = still ? 1 : smooth(clamp((age - 0.5) / 1.8, 0, 1));
      front.rotation.y = -open * Math.PI * 0.97;
      body.position.x = -(W / 2) * (1 - open);
      spine.visible = open < 0.3;
    },
  };
}

/* ------------------------------------------------------------------ */
/*  BOUGIE  (demande de prière)                                         */
/* ------------------------------------------------------------------ */

export function createCandle() {
  const group = new THREE.Group();
  const spin = new THREE.Group();
  group.add(spin);

  const wax = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.46, 1.9, 48),
    new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: 0.55 }),
  );
  wax.position.y = -0.3;
  const dish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.9, 1, 0.14, 48),
    new THREE.MeshStandardMaterial({ color: 0xb98a3e, metalness: 0.9, roughness: 0.35 }),
  );
  dish.position.y = -1.3;
  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.18, 8),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1a }),
  );
  wick.position.y = 0.74;

  const pts = [];
  for (let i = 0; i <= 14; i++) {
    const k = i / 14;
    pts.push(new THREE.Vector2(Math.sin(Math.PI * Math.pow(k, 0.7)) * 0.17 * (1 - k * 0.3), k * 0.62));
  }
  const flameGeo = new THREE.LatheGeometry(pts, 24);
  const flame = new THREE.Mesh(
    flameGeo,
    new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.95 }),
  );
  const halo = new THREE.Mesh(
    flameGeo,
    new THREE.MeshBasicMaterial({
      color: 0xf2a93b,
      transparent: true,
      opacity: 0.35,
      blending: THREE.NormalBlending,
      depthWrite: false,
    }),
  );
  halo.scale.set(1.7, 1.25, 1.7);
  const flameGroup = new THREE.Group();
  flameGroup.position.y = 0.82;
  flameGroup.add(flame, halo);

  const light = new THREE.PointLight(0xffb347, 8, 9, 2);
  light.position.y = 1.2;

  spin.add(wax, dish, wick, flameGroup, light);

  const glow = glowPlane(AMBER, 6.5, 0.3);
  glow.position.set(0, 1.1, -0.6);
  const shadow = glowPlane(SHADOW, 4.2, 0.2, true); // ombre sous le plat
  shadow.position.y = -1.4;
  group.add(shadow);
  group.add(glow);

  return {
    group,
    spin,
    update({ t, still }) {
      const n = still ? 0 : Math.sin(t * 9) * Math.sin(t * 5.3) * 0.5 + Math.sin(t * 13) * 0.2;
      flameGroup.scale.set(1 + n * 0.06, 1 + n * 0.12, 1 + n * 0.06);
      light.intensity = 8 + n * 2;
    },
  };
}

export const builders = {
  cross: createCross,
  chain: createChain,
  book: createBook,
  candle: createCandle,
};
