/**
 * Widgets — testimonial slider (autoplay, swipe, dots) and FAQ accordion.
 */
(function () {
  function slider(root) {
    const track = root.querySelector(".slider__track");
    const slides = Array.from(track.children);
    const dotsWrap = root.parentElement.querySelector(".slider__dots");
    const prev = root.parentElement.querySelector("[data-slider-prev]");
    const next = root.parentElement.querySelector("[data-slider-next]");
    let index = 0, timer;

    const perView = () => (window.innerWidth <= 640 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
    const maxIndex = () => Math.max(slides.length - perView(), 0);

    const buildDots = () => {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      for (let i = 0; i <= maxIndex(); i++) {
        const b = document.createElement("button");
        b.className = "slider__dot";
        b.setAttribute("aria-label", `Go to slide ${i + 1}`);
        b.addEventListener("click", () => { go(i); restart(); });
        dotsWrap.appendChild(b);
      }
    };

    const go = i => {
      const max = maxIndex();
      index = i > max ? 0 : i < 0 ? max : i;
      track.style.transform = `translateX(-${index * (100 / perView())}%)`;
      dotsWrap && dotsWrap.querySelectorAll(".slider__dot").forEach((d, k) => d.classList.toggle("is-active", k === index));
    };

    const restart = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 5000); };

    prev && prev.addEventListener("click", () => { go(index - 1); restart(); });
    next && next.addEventListener("click", () => { go(index + 1); restart(); });

    // Touch swipe
    let startX = 0;
    track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) { go(index + (dx < 0 ? 1 : -1)); restart(); }
    });

    root.addEventListener("mouseenter", () => clearInterval(timer));
    root.addEventListener("mouseleave", restart);

    let lastPer = perView();
    window.addEventListener("resize", () => {
      if (perView() !== lastPer) { lastPer = perView(); buildDots(); go(0); }
    });

    buildDots(); go(0); restart();
  }

  function accordion(root) {
    root.querySelectorAll(".accordion__item").forEach(item => {
      const btn = item.querySelector(".accordion__btn");
      btn.addEventListener("click", () => {
        const open = item.classList.contains("is-open");
        root.querySelectorAll(".accordion__item.is-open").forEach(o => {
          o.classList.remove("is-open");
          o.querySelector(".accordion__btn").setAttribute("aria-expanded", "false");
        });
        if (!open) { item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
      });
    });
  }

  KM.widgets = {
    init() {
      document.querySelectorAll("[data-slider]").forEach(slider);
      document.querySelectorAll("[data-accordion]").forEach(accordion);
    }
  };
})();
