/**
 * App entry point — renders shared layout and data-driven blocks first,
 * then boots every module. Each module guards itself, so it is safe to call
 * all of them on every page.
 */
(function () {
  function boot() {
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
