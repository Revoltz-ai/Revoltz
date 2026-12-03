# Revoltz.cc — Kage port (Part 1)

A five-chapter cinematic company site for Revoltz AI: hero, DineTap, ClinicTap, websites, and pricing/contact. The scroll, WebGL camera, compositing and chapter layout began as a port of the MIT-licensed Kage landing page from ThreeUI. The illustrated temple world was replaced with a procedurally lit Revoltz headquarters and its cafe, clinic, studio and rooftop.

Open `index.html` on a static host. No build step, package manager or external CDN is required. The Three.js distribution and font subsets are local in `secret-pathways-assets/`. `WHATSAPP_NUMBER` is the single contact constant at the start of the inline page script.

The WebGL scene caps its device pixel ratio at 2, stops when hidden or offscreen, and uses local SVG city poster frames when reduced motion is requested or WebGL fails. No remote assets are fetched.

Licenses: the original ThreeUI/Kage code and illustrations are MIT (see `LICENSE` and `ASSET-LICENSES.md`); bundled Three.js is MIT (license header in `three.min.js`); bundled font subsets are SIL OFL 1.1 (see `FONT-LICENSES.md`). Changes to the original page are documented by this README and remain under MIT.
