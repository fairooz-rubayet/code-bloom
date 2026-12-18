import './style.css';
import * as THREE from 'three';
import { SceneManager } from './scene/Scene.js';
import { Tulip } from './flower/Tulip.js';
import { Atmosphere } from './effects/Atmosphere.js';
import { Particles } from './effects/Particles.js';
import { BloomAnimation } from './flower/BloomAnimation.js';
import { UI } from './controls/UI.js';
import { FLOWERS, GARDEN_LAYOUT } from './flowers.js';

const canvas = document.getElementById('scene-canvas');
const loading = document.getElementById('loading');

const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersReducedMotion = reduceMotionQuery.matches;

const page = window.__PAGE__ || { mode: 'single', flower: 'rose' };
const isGarden = page.mode === 'garden';

const sceneManager = new SceneManager(canvas, { reducedMotion: prefersReducedMotion });

// Adjust camera for mode
if (!isGarden) {
  sceneManager.defaultCameraPos.set(0, 1.2, 5.4);
  sceneManager.defaultTarget.set(0, 1.0, 0);
  sceneManager.camera.position.copy(sceneManager.defaultCameraPos);
  sceneManager.camera.lookAt(sceneManager.defaultTarget);
  sceneManager.controls.target.copy(sceneManager.defaultTarget);
  sceneManager.controls.minDistance = 2.6;
  sceneManager.controls.maxDistance = 9.5;
  if (sceneManager.scene.fog) sceneManager.scene.fog.density = 0.035;
} else {
  sceneManager.defaultCameraPos.set(0, 1.8, 8.5);
  sceneManager.defaultTarget.set(0, 1.0, 0);
  sceneManager.camera.position.copy(sceneManager.defaultCameraPos);
  sceneManager.camera.lookAt(sceneManager.defaultTarget);
  sceneManager.controls.target.copy(sceneManager.defaultTarget);
  sceneManager.controls.minDistance = 3.5;
  sceneManager.controls.maxDistance = 14.0;
  if (sceneManager.scene.fog) sceneManager.scene.fog.density = 0.028;
}

// Build the world
const atmosphere = new Atmosphere(sceneManager.scene);

function getSingleFlower() {
  const id = page.flower || 'rose';
  return FLOWERS.find(f => f.id === id) || FLOWERS[0];
}

function buildConfigs() {
  if (isGarden) {
    return FLOWERS.map((f, i) => {
      const g = GARDEN_LAYOUT[i] || GARDEN_LAYOUT[0];
      return {
        ...f,
        position: g.position || { x: g.x, y: g.y, z: g.z },
        scale: g.scale,
        rotationY: g.rotationY,
        stemHeight: g.stemHeight,
        delay: g.delay
      };
    });
  }
  const f = getSingleFlower();
  return [{
    ...f,
    position: { x: 0, y: -1.35, z: 0 },
    scale: 1.0,
    rotationY: f.rotationY ?? 0,
    stemHeight: f.stemHeight ?? 2.35,
    delay: 0
  }];
}

const configs = buildConfigs();
const tulips = [];
const blooms = [];
const particlesList = [];

for (const cfg of configs) {
  const tulip = new Tulip(sceneManager.scene, {
    name: cfg.name,
    position: cfg.position,
    scale: cfg.scale,
    rotationY: cfg.rotationY,
    stemHeight: cfg.stemHeight,
    swayPhase: Math.random() * Math.PI * 2,
    swayAmount: 0.85 + Math.random() * 0.3,
    seed: Math.floor(Math.random() * 10000),
    palette: cfg.palette
  });
  tulips.push(tulip);

  const bloom = new BloomAnimation(tulip, { reducedMotion: prefersReducedMotion, delay: cfg.delay || 0 });
  blooms.push(bloom);

  const count = isGarden ? 34 : 90;
  const spread = isGarden ? 0.28 * (cfg.scale || 1) : 0.35;
  const p = new Particles(sceneManager.scene, tulip, {
    count,
    origin: new THREE.Vector3(cfg.position.x, 0, cfg.position.z),
    spread,
    yMin: -1.35,
    yMax: cfg.position.y + (cfg.stemHeight || 2.2) * (cfg.scale || 1) + 0.25,
    palette: [cfg.palette.outerGlow[0], cfg.palette.innerGlow[0], cfg.palette.accent, '#ffd9ef']
  });
  particlesList.push(p);
}

// Frame the scene
sceneManager.setFocusTarget(new THREE.Vector3(0, 1.0, 0));

// Page-specific labels
const subtitleEl = document.querySelector('.subtitle');
const statusLabelEl = document.querySelector('.status-label');
const titleEl = document.querySelector('title');
if (isGarden) {
  if (subtitleEl) subtitleEl.textContent = 'A DIGITAL GARDEN, WRITTEN IN CODE';
  if (statusLabelEl) statusLabelEl.textContent = 'GARDEN STATUS';
  if (titleEl) titleEl.textContent = 'CODE BLOOM — A Digital Garden, Written in Code';
} else {
  const f = getSingleFlower();
  if (subtitleEl) subtitleEl.textContent = f.name.toUpperCase() + ' — A DIGITAL FLOWER, WRITTEN IN CODE';
  if (statusLabelEl) statusLabelEl.textContent = 'FLOWER STATUS';
  if (titleEl) titleEl.textContent = 'CODE BLOOM — ' + f.name + ' (A Digital Flower)';
}

// Track bloom completion across all flowers
let bloomedCount = 0;
const total = blooms.length;

function markBloomed() {
  bloomedCount += 1;
  if (bloomedCount >= total) {
    ui.setStatus('IN FULL BLOOM');
  }
}

const ui = new UI({
  onBloomAgain: () => {
    bloomedCount = 0;
    blooms.forEach(b => b.replay());
    ui.setStatus('BLOOMING');
  },
  onToggleRotate: (enabled) => {
    sceneManager.setAutoRotate(enabled);
  },
  onResetCamera: () => {
    sceneManager.resetCamera();
  },
  onTogglePause: (paused) => {
    sceneManager.setPaused(paused);
  },
  initialAutoRotate: !prefersReducedMotion
});

// If user prefers reduced motion, start in a gentle fully-bloomed state but still allow replay
if (prefersReducedMotion) {
  blooms.forEach(b => b.jumpToFullBloom());
  bloomedCount = total;
  ui.setStatus('IN FULL BLOOM');
  sceneManager.setAutoRotate(false);
} else {
  blooms.forEach(b => b.play());
}

// Bloom completion callbacks
blooms.forEach(b => b.onComplete(markBloomed));

// Frame loop
sceneManager.onTick((delta, elapsed) => {
  for (let i = 0; i < tulips.length; i++) {
    blooms[i].update(delta, elapsed);
    tulips[i].update(elapsed, sceneManager.camera.position);
    particlesList[i].update(delta, elapsed);
  }
  atmosphere.update(elapsed);
  sceneManager.update(delta);
});

// Handle resize
window.addEventListener('resize', () => sceneManager.resize());

// Reveal loading screen
requestAnimationFrame(() => {
  setTimeout(() => {
    loading.classList.add('hidden');
  }, 900);
});

// Build navigation
buildNav();

// Kick off
sceneManager.start();

// Expose for debugging (handy during development)
window.__codeBloom = { sceneManager, tulips, blooms, VERSION: '1.2.0-pages' };

function buildNav() {
  const nav = document.createElement('nav');
  nav.className = 'flower-nav';
  nav.setAttribute('aria-label', 'Flower pages');

  const currentId = isGarden ? 'garden' : (getSingleFlower().id);

  const makeLink = (href, label, id, accent) => {
    const a = document.createElement('a');
    a.className = 'flower-nav-link' + (id === currentId ? ' active' : '') + (accent ? ' accent' : '');
    a.href = href;
    a.textContent = label;
    if (id === currentId) a.setAttribute('aria-current', 'page');
    return a;
  };

  // Label
  const label = document.createElement('span');
  label.className = 'flower-nav-label';
  label.textContent = isGarden ? 'GARDEN' : 'FLOWERS';
  nav.appendChild(label);

  const links = document.createElement('div');
  links.className = 'flower-nav-links';

  // Single flower pages
  for (const f of FLOWERS) {
    links.appendChild(makeLink(`./${f.page}`, f.name, f.id, false));
  }
  // Garden page
  links.appendChild(makeLink('./garden.html', 'Garden', 'garden', true));

  nav.appendChild(links);
  document.getElementById('app').appendChild(nav);
}
