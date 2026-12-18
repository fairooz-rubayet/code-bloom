import * as THREE from 'three';

export function createLights(scene) {
  const ambient = new THREE.AmbientLight(0xdcc8ff, 0.32);
  scene.add(ambient);

  // Main key light (soft magenta-pink from front-right)
  const key = new THREE.DirectionalLight(0xffc2dd, 1.1);
  key.position.set(3.5, 5.5, 4.5);
  scene.add(key);

  // Fill light (cool violet from left)
  const fill = new THREE.DirectionalLight(0xb09dff, 0.65);
  fill.position.set(-4.5, 3.0, 2.5);
  scene.add(fill);

  // Rim/back light (cyan-magenta) to make edges glow
  const rim = new THREE.DirectionalLight(0x8ff5ea, 0.7);
  rim.position.set(-2.0, 4.5, -4.0);
  scene.add(rim);

  // Under-glow to lift the stem/base subtly
  const under = new THREE.PointLight(0x5a8a4a, 0.4, 10);
  under.position.set(0, -0.5, 1.5);
  scene.add(under);

  // A soft pink point near the bloom for inner glow
  const bloomGlow = new THREE.PointLight(0xff6fb0, 0.9, 8);
  bloomGlow.position.set(0.2, 2.2, 1.2);
  scene.add(bloomGlow);

  return { ambient, key, fill, rim, under, bloomGlow };
}
