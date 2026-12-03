# Revoltz.cc — Kage port (Part 1)

A five-chapter cinematic company site for Revoltz AI: hero, DineTap, ClinicTap, websites, and pricing/contact. This is a direct content and brand port of the Kage landing page from the MIT-licensed ThreeUI project, not a new site template. Part 2 will add the website style portfolio.

Open `index.html` on a static host. No build step, package manager or external CDN is required. The Three.js distribution and font subsets are local in `secret-pathways-assets/`. `WHATSAPP_NUMBER` is the single contact constant at the start of the inline page script.

The WebGL scene caps its device pixel ratio at 2, stops when the tab is hidden, and uses the supplied poster images when reduced motion is requested or WebGL fails. Foreground and poster WebP images were recompressed for this port.

Licenses: the original ThreeUI/Kage code and illustrations are MIT (see `LICENSE` and `ASSET-LICENSES.md`); bundled Three.js is MIT (license header in `three.min.js`); bundled font subsets are SIL OFL 1.1 (see `FONT-LICENSES.md`). Changes to the original page are documented by this README and remain under MIT.
