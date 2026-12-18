# CODE BLOOM

**A digital flower, written in code.**

CODE BLOOM is an interactive, animated 3D tulip built entirely from ASCII characters and programming symbols. The flower is procedurally generated with Three.js/WebGL — no flower photos, no image textures for petals, no pre-made 3D models. Every petal, leaf, and stem is geometry shaded with living code.

![CODE BLOOM](https://img.shields.io/badge/status-in%20full%20bloom-ff5fa2?style=flat-square) ![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=flat-square) ![Vite](https://img.shields.io/badge/built%20with-Vite-7c6cff?style=flat-square)

## What it does

- **Procedural 3D tulip** — Petals, stem, and leaves are built from custom BufferGeometry (curved, cupped petal surfaces) and assembled into a tulip.
- **ASCII-as-material** — A custom shader maps a live ASCII/code texture onto the 3D surfaces, so characters follow the curves of the flower. The glyphs shimmer, scroll, and glow over time.
- **Blooming animation** — On load the tulip grows from a closed bud: stem rises, outer petals unfold, inner petals follow, then the flower settles into a gentle breathing motion.
- **Interactive camera** — Orbit (drag), zoom (scroll/pinch), smooth damping, auto-rotate when idle, and a reset button.
- **Living atmosphere** — A dark cinematic background with subtle stars, floating dust, a soft ground glow, and tiny code particles rising along the stem.
- **Controls** — Bloom again, toggle auto-rotate, reset camera, pause/resume.
- **Accessible & responsive** — Works on desktop and mobile, respects `prefers-reduced-motion`, and shows a graceful fallback when WebGL is unavailable.

## Tech

- [Three.js](https://threejs.org/) (WebGL)
- [Vite](https://vitejs.dev/)
- Vanilla HTML / CSS / JavaScript (ES modules)

No unnecessary dependencies.

## Project structure

```text
code-bloom/
  .github/
    workflows/
      deploy.yml          # GitHub Pages deployment
  index.html
  package.json
  vite.config.js
  README.md
  src/
    main.js               # App entry point
    style.css             # UI styling
    scene/
      Scene.js            # Renderer, loop, resize, auto-rotate
      Camera.js           # Perspective camera setup
      Lighting.js         # Scene lights
    flower/
      Tulip.js            # Assembles the full flower
      Petal.js            # Procedural petal geometry
      Stem.js             # Procedural curved stem
      Leaf.js             # Procedural leaf geometry
      ASCIITexture.js     # Canvas-based ASCII/code texture generator
      ASCIIMaterial.js    # Custom shader that renders ASCII on surfaces
      BloomAnimation.js   # Bloom timeline & easing
    effects/
      Particles.js        # Rising code particles
      Atmosphere.js       # Stars, dust, ground glow
    controls/
      UI.js               # UI wiring and status updates
```

## Run locally

**Prerequisites:** Node.js 18+ (20 recommended) and npm.

```bash
# install dependencies
npm install

# start the dev server (with hot reload)
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

The production build is output to `dist/`.

To preview the production build locally:

```bash
npm run preview
```

## Deploy to GitHub Pages

This project is preconfigured for GitHub Pages.

### 1. Base path (already handled)

`vite.config.js` uses `base: './'`, which makes the built assets load correctly on GitHub Pages **regardless of the repository name** (project pages, user/org pages, or a custom domain). You don't need to change it.

If you prefer an absolute base path instead, set:

```js
export default defineConfig({
  base: '/<your-repo-name>/',
});
```

### 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: CODE BLOOM"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) will build and deploy automatically on every push to `main`.

You can also trigger it manually from the **Actions** tab ("Deploy to GitHub Pages" → "Run workflow").

Once the workflow finishes, your site will be live at:

```text
https://<your-username>.github.io/<your-repo-name>/
```

## Controls

| Control | Action |
|---|---|
| Drag (mouse / touch) | Orbit around the tulip |
| Scroll / pinch | Zoom |
| `BLOOM AGAIN` | Replay the blooming animation |
| `AUTO ROTATE` | Toggle idle auto-rotation |
| `RESET CAMERA` | Smoothly return to the default view |
| `PAUSE` | Pause / resume the animation |

## Notes

- The flower is fully procedural: geometry is generated in code and the ASCII look comes from a custom shader + canvas-generated code texture.
- Auto-rotation pauses while you interact and resumes after.
- If `prefers-reduced-motion` is enabled, the flower starts fully bloomed and auto-rotation is off (you can still replay the bloom manually).
- If WebGL is unavailable, the page shows a friendly fallback message.

## License

MIT — make something beautiful with it.
