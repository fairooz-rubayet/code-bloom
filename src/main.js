import './style.css';
import { SceneManager } from './scene/Scene.js';
import { Tulip } from './flower/Tulip.js';
import { Atmosphere } from './effects/Atmosphere.js';
import { Particles } from './effects/Particles.js';
import { BloomAnimation } from './flower/BloomAnimation.js';
import { UI } from './controls/UI.js';

const canvas = document.getElementById('scene-canvas');
const loading = document.getElementById('loading');

const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersReducedMotion = reduceMotionQuery.matches;

const sceneManager = new SceneManager(canvas, { reducedMotion: prefersReducedMotion });

// Build the world
const atmosphere = new Atmosphere(sceneManager.scene);
const tulip = new Tulip(sceneManager.scene);
const particles = new Particles(sceneManager.scene, tulip);
const bloom = new BloomAnimation(tulip, { reducedMotion: prefersReducedMotion });

// Frame the flower nicely
sceneManager.setFocusTarget(tulip.getFocusPoint());

// Wire UI
const ui = new UI({
  onBloomAgain: () => {
    bloom.replay();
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
  bloom.jumpToFullBloom();
  ui.setStatus('IN FULL BLOOM');
  sceneManager.setAutoRotate(false);
} else {
  bloom.play();
}

// Bloom completion callback
bloom.onComplete(() => {
  ui.setStatus('IN FULL BLOOM');
});

// Frame loop
sceneManager.onTick((delta, elapsed) => {
  bloom.update(delta, elapsed);
  tulip.update(elapsed, sceneManager.camera.position);
  particles.update(delta, elapsed);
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

// Kick off
sceneManager.start();

// Expose for debugging (handy during development)
window.__codeBloom = { sceneManager, tulip, bloom, VERSION: '1.0.0' };
