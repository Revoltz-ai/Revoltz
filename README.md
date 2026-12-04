# Revoltz marketing site

Serve this directory on a static host. GitHub Pages serves the public site from `main`. The opening paints a static local poster and wordmark first, then loads the bundled Three.js runtime and the cinematic scene. The original scene's lighting, interiors and chapter animation are adapted for an exterior tower shot and a scroll-driven camera.

On mobile the renderer caps pixel ratio at 1.5 and uses fewer buildings, windows and atmosphere effects. Reduced motion, unavailable WebGL, script failure or context loss leaves the static page and all sections readable. Append `?nogl=1` to exercise the static path.

The contact form and WhatsApp configuration live in `index.html`. There is no build step or external CDN.

Licenses: the original ThreeUI/Kage code and illustrations are MIT (see `LICENSE` and `ASSET-LICENSES.md`); bundled Three.js is MIT (license header in `revoltz-assets/three.min.js`); bundled font subsets are SIL OFL 1.1 (see `FONT-LICENSES.md`).
