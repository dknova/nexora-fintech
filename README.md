# NEXORA fintech site

Vite + Three.js + GSAP ScrollTrigger. Procedural 3D (no GLB assets).

```
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

Modules: CORE (src/js/core), SCENE (src/js/scene), SCROLL (src/js/scroll), CAM (src/js/core/camera.js), MOTION (src/js/animations), UI (src/js/ui).
All figures, prices and compliance wording are placeholders.

## Structure

```
index.html                  page markup
src/css/                    style, layout, dashboard, pricing, hover (mouse-hover effects), responsive, spacing (shared gutter + mobile tweaks)
src/js/core/                renderer, scene, camera, lifecycle
src/js/scene/               dashboard panels, materials, geometry (loads public/models/nexora-hero.glb),
                            platform-scenes.js (Connect / Understand / Predict card scenes),
                            analytics-scene.js (interactive 3D year chart; the section pins on desktop and scroll steps
                            Revenue > Expenses > Net cash flow > Runway, KPI cards still clickable)
src/js/scroll/              GSAP ScrollTrigger engine + pinned five-stage timeline
src/js/animations/          reveal transitions
src/js/ui/                  hover.js (card spotlight, movement), pricing.js (plan cards, sliding billing toggle), navigation, modal,
                            security.js (Security section: pinned scroll stepping through Encryption > Access > Audit > Compliance,
                            progress arc, live panel; auto-cycles on small screens)
public/models/              nexora-hero.glb (in use), nexora-dashboard-textured.glb (not yet used)
preview/index.html          standalone single-file build, opens without npm
```
