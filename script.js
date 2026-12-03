// WhatsApp number placeholder: replace with the business number in international digits, without + or spaces.
const WHATSAPP_NUMBER = "REPLACE_WITH_WHATSAPP_NUMBER";

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const numberIsReady = /^\d{10,15}$/.test(WHATSAPP_NUMBER);
  const status = document.querySelector("#contact-status");

  document.querySelectorAll("[data-wa]").forEach((link) => {
    if (numberIsReady) {
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(link.dataset.wa)}`;
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        status.hidden = false;
        document.querySelector("#contact").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      });
    }
  });

  document.querySelector("#year").textContent = new Date().getFullYear();

  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const answer = document.getElementById(button.getAttribute("aria-controls"));
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      answer.hidden = open;
    });
  });

  const headings = Array.from(document.querySelectorAll("[data-word-reveal]"));
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (reducedMotion || !("IntersectionObserver" in window)) return;

  headings.forEach((heading) => {
    const original = heading.innerHTML;
    const label = original.replace(/<br\s*\/?\s*>/gi, " ").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    const lines = original.split(/<br\s*\/?\s*>/i).map((line) => {
      const fragment = document.createElement("span");
      fragment.innerHTML = line;
      return fragment.textContent;
    });
    let index = 0;
    heading.textContent = "";
    heading.setAttribute("aria-label", label);
    lines.forEach((line, lineIndex) => {
      if (lineIndex) heading.append(document.createElement("br"));
      const parts = line.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part.trim()) {
          heading.append(document.createTextNode(part));
          return;
        }
        const span = document.createElement("span");
        span.className = "word";
        span.style.setProperty("--i", index++);
        span.setAttribute("aria-hidden", "true");
        span.textContent = part;
        heading.append(span);
      });
    });
    heading.classList.add("is-ready");
  });

  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });

  headings.forEach((heading) => observer.observe(heading));
  reveals.forEach((element) => observer.observe(element));
  document.documentElement.classList.add("motion-ready");
  // The hero must be readable on the first frame, even before the observer fires.
  document.querySelector("#hero-title").classList.add("is-visible");
  window.addEventListener("pagehide", () => observer.disconnect(), { once: true });
})();

