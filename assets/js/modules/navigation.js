/**
 * Navigation — sticky header state, mobile off-canvas menu, scroll progress,
 * back-to-top button.
 */
(function () {
  KM.navigation = {
    init() {
      const header = document.getElementById("header");
      const nav = document.getElementById("nav");
      const toggle = document.getElementById("navToggle");
      const overlay = document.getElementById("navOverlay");
      const progress = document.querySelector(".scroll-progress");
      const toTop = document.getElementById("backToTop");
      if (!header || !nav || !toggle) return;

      const setMenu = open => {
        nav.classList.toggle("is-open", open);
        overlay.classList.toggle("is-visible", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        document.body.classList.toggle("no-scroll", open);
      };

      toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
      overlay.addEventListener("click", () => setMenu(false));
      nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
      document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
      window.matchMedia("(min-width: 901px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

      let ticking = false;
      const onScroll = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        header.classList.toggle("is-scrolled", y > 20);
        if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
        if (toTop) toTop.classList.toggle("is-visible", y > 600);
        ticking = false;
      };
      window.addEventListener("scroll", () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
      }, { passive: true });
      onScroll();

      if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  };
})();
