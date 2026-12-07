/**
 * Visual effects — preloader, headline word animation, scroll reveal,
 * animated counters, 3D tilt cards and the scroll-driven process truck.
 */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Preloader: hide once the page has loaded (with a safety timeout). */
  function preloader() {
    const el = document.querySelector(".preloader");
    if (!el) return;
    const hide = () => el.classList.add("is-hidden");
    window.addEventListener("load", () => setTimeout(hide, 350));
    setTimeout(hide, 3500);
  }

  /* Split [data-split] headings into words that rise in one by one. */
  function splitText() {
    document.querySelectorAll("[data-split]").forEach(el => {
      let i = 0;
      el.querySelectorAll(".line").forEach(line => {
        const nodes = Array.from(line.childNodes);
        line.textContent = "";
        nodes.forEach(node => {
          const isText = node.nodeType === Node.TEXT_NODE;
          const words = isText ? node.textContent.trim().split(/\s+/) : [node.textContent.trim()];
          words.filter(Boolean).forEach(word => {
            const outer = document.createElement("span");
            outer.className = "split-word";
            const inner = document.createElement("span");
            inner.textContent = word;
            if (!isText) inner.className = node.className;
            inner.style.setProperty("--d", (0.35 + i++ * 0.08) + "s");
            outer.appendChild(inner);
            line.appendChild(outer);
            line.appendChild(document.createTextNode(" "));
          });
        });
      });
    });
  }

  /* Reveal elements with [data-reveal] when they enter the viewport. */
  function reveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(el => el.classList.add("is-revealed"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => io.observe(el));
  }

  /* Count up numbers: <span data-count="12500" data-suffix="+"> */
  function counters() {
    const els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    const run = el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const decimals = (el.dataset.count.split(".")[1] || "").length;
      const duration = 2000;
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = (target * eased).toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    els.forEach(el => io.observe(el));
  }

  /* 3D tilt that follows the pointer (desktop only). */
  function tilt() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll("[data-tilt]").forEach(card => {
      const max = parseFloat(card.dataset.tilt) || 10;
      card.classList.add("tilt");
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transition = "transform .6s cubic-bezier(.22,.61,.36,1)";
        card.style.transform = "";
        setTimeout(() => (card.style.transition = ""), 600);
      });
    });
  }

  /* Truck that drives along the "How it works" path as you scroll. */
  function processTruck() {
    const section = document.querySelector("[data-process]");
    if (!section) return;
    const fill = section.querySelector(".process__path-fill");
    const truck = section.querySelector(".process__truck");
    const steps = section.querySelectorAll(".step");
    const update = () => {
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.75 - r.top) / (r.height + vh * 0.25), 0), 1);
      if (fill) fill.style.width = p * 100 + "%";
      if (truck) truck.style.left = p * 100 + "%";
      steps.forEach((s, i) => s.classList.toggle("is-active", p >= i / (steps.length - 1) - 0.02));
    };
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  }

  /* Small toast notification. */
  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.querySelector("span").textContent = message;
    el.classList.add("is-visible");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-visible"), 4000);
  }

  KM.effects = {
    init() { preloader(); splitText(); reveal(); counters(); tilt(); processTruck(); },
    toast
  };
})();
