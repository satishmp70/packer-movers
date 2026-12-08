/**
 * App entry point — renders shared layout and data-driven blocks first,
 * then boots every module. Each module guards itself, so it is safe to call
 * all of them on every page.
 */
(function () {
  /**
   * Analytics (GA4). Off until KM.config.ga4Id is set (e.g. "G-XXXXXXXXXX").
   * Tracks lead actions as events: call_click, whatsapp_open, quote_submit, calculator_use.
   */
  function analytics() {
    const id = KM.config.ga4Id;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { dataLayer.push(arguments); };
    KM.track = (name, params = {}) => { if (id) gtag("event", name, params); };
    if (!id) return;
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    gtag("js", new Date()); gtag("config", id);
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (href.startsWith("tel:")) KM.track("call_click", { number: href.slice(4), page: location.pathname });
      else if (/wa\.me\//.test(href)) KM.track("whatsapp_open", { number: href.split("wa.me/")[1].split("?")[0], page: location.pathname });
    });
    let calcSent = false;
    document.querySelector("[data-calculator]")?.addEventListener("change", () => { if (!calcSent) { calcSent = true; KM.track("calculator_use"); } });
  }

  // Click-to-load Google Map (keeps ~400 KiB of map scripts off the initial page load)
  function mapFacades() {
    document.addEventListener("click", e => {
      const btn = e.target.closest("[data-map-src]");
      if (!btn) return;
      const f = document.createElement("iframe");
      f.src = btn.dataset.mapSrc; f.title = btn.dataset.mapTitle || "Map";
      f.width = "100%"; f.height = "240"; f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.style.cssText = "border:0;border-radius:12px";
      btn.replaceWith(f);
    });
  }

  function boot() {
    analytics();
    mapFacades();
    KM.layout.render();
    if (KM.branches) KM.branches.init();   // before effects so its cards get scroll-reveal
    KM.navigation.init();
    KM.effects.init();
    KM.widgets.init();
    KM.calculator.init();
    KM.quoteForm.init();
    if (KM.hero3d) KM.hero3d.init();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
