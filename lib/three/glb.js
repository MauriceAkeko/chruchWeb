import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { glowPlane } from "./models";

/**
 * Charge un modèle .glb fourni par vous (voir site.config.js > models).
 * Le modèle est centré et mis à l'échelle automatiquement.
 */
export async function loadGLB(url) {
  const gltf = await new GLTFLoader().loadAsync(url);
  const group = new THREE.Group();
  const spin = new THREE.Group();
  group.add(spin);

  const model = gltf.scene;
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const k = 3.2 / Math.max(size.x, size.y, size.z || 1);
  model.position.sub(center);
  const holder = new THREE.Group();
  holder.add(model);
  holder.scale.setScalar(k);
  spin.add(holder);

  const glow = glowPlane("#F2A93B", 7, 0.25);
  glow.position.z = -1;
  group.add(glow);

  return { group, spin, update() {} };
}
