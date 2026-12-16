/**
 * Shared layout components — top bar, header, footer and floating buttons.
 * Rendered once here so every page stays in sync. Each page marks its slot:
 *   <div data-component="header"></div>
 *   <div data-component="footer"></div>
 * and sets <body data-page="home|about|services|pricing|branches|contact">.
 */
(function () {
  const c = KM.config;

  KM.ALL_INDIA = "/packers-and-movers-mumbai-to-all-over-india";

  const NAV = [
    { id: "home", label: "Home", href: "/" },
    { id: "about", label: "About Us", href: "/about" },
    { id: "services", label: "Services", href: "/services" },
    { id: "all-india", label: "All India", href: KM.ALL_INDIA },
    { id: "pricing", label: "Pricing", href: "/pricing" },
    { id: "branches", label: "Branches", href: "/branches" },
    { id: "contact", label: "Contact", href: "/contact" }
  ];

  KM.SERVICES = [
    ["Home Shifting", "/home-shifting-mumbai"],
    ["Packing & Unpacking", "/packing-and-unpacking-mumbai"],
    ["Loading & Unloading", "/loading-and-unloading-mumbai"],
    ["Office Shifting", "/office-shifting-mumbai"],
    ["Bike Transportation", "/bike-transportation-mumbai"],
    ["Car Transportation", "/car-transportation-mumbai"]
  ];

  const SOCIAL_ICONS = {
    facebook: ["fa-facebook-f", "Facebook"],
    instagram: ["fa-instagram", "Instagram"],
    twitter: ["fa-x-twitter", "X (Twitter)"],
    linkedin: ["fa-linkedin-in", "LinkedIn"],
    youtube: ["fa-youtube", "YouTube"]
  };

  const logo = `
    <a href="/" class="logo" aria-label="${c.brand} — home">
      <img src="${c.logo}" alt="${c.brand}" width="142" height="50">
    </a>`;

  /** Only renders profiles that have a real URL in config.js */
  KM.socialLinks = () => Object.entries(c.social)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${SOCIAL_ICONS[k][1]}"><i class="fa-brands ${SOCIAL_ICONS[k][0]}"></i></a>`)
    .join("");

  function header(active) {
    const links = NAV.map(n => `
      <li><a href="${n.href}" class="nav__link${n.id === active ? " is-active" : ""}"${n.id === active ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");
    const social = KM.socialLinks();

    return `
    <div class="scroll-progress" aria-hidden="true"></div>
    <div class="topbar">
      <div class="container topbar__inner">
        <ul class="topbar__list">
          <li><a href="mailto:${c.email}"><i class="fa-solid fa-envelope"></i>${c.email}</a></li>
          <li><span><i class="fa-solid fa-clock"></i>${c.hours}</span></li>
          <li><span><i class="fa-solid fa-location-dot"></i>Mumbai to All Over India</span></li>
        </ul>
        ${social ? `<div class="topbar__social">${social}</div>` : `<a class="topbar__call" href="${c.phoneHref}"><i class="fa-solid fa-phone"></i> ${c.phone}</a>`}
      </div>
    </div>
    <header class="header" id="header">
      <div class="container header__inner">
        ${logo}
        <nav class="nav" id="nav" aria-label="Main navigation">
          <ul class="nav__list">${links}</ul>
          <div class="nav__cta">
            <a href="${c.phoneHref}" class="nav__phone">
              <span class="nav__phone-icon"><i class="fa-solid fa-phone"></i></span>
              <span><small>Call us 24 hours</small>${c.phone}</span>
            </a>
            <a href="/contact#quote" class="btn btn--primary btn--sm">Free Quote <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </nav>
        <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-controls="nav" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
    <div class="nav-overlay" id="navOverlay"></div>`;
  }

  function footer() {
    const year = new Date().getFullYear();
    const social = KM.socialLinks();
    return `
    <footer class="footer">
      <div class="container footer__top">
        <div class="footer__about">
          <span class="footer__logo">${logo}</span>
          <p>Konnect Packers And Movers: safe, on-time and affordable shifting in Mumbai, Thane and Navi Mumbai, and from Mumbai to all over India, door to door.</p>
          ${social ? `<div class="social">${social}</div>` : ""}
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul class="footer__links">
            ${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}
            <li><a href="/guides">Moving Guides</a></li>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li>
          </ul>
        </div>
        <div>
          <h3>Our Services</h3>
          <ul class="footer__links">
            ${KM.SERVICES.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <h3>Head Office</h3>
          <ul class="footer__contact">
            <li><i class="fa-solid fa-location-dot"></i><span>${c.address}</span></li>
            <li><i class="fa-solid fa-phone"></i><a href="${c.phoneHref}">${c.phone}</a></li>
            <li><i class="fa-solid fa-envelope"></i><a href="mailto:${c.email}">${c.email}</a></li>
            <li><i class="fa-solid fa-clock"></i><span>${c.hours}</span></li>
          </ul>
        </div>
      </div>
      <div class="footer__branches container">
        <span><i class="fa-solid fa-map-location-dot"></i> Our branches:</span>
        ${c.branches.map(b => `<a href="/packers-and-movers-${b.id}" title="Packers and movers in ${b.name}">${b.name}</a>`).join("")}
      </div>
      <div class="footer__branches container">
        <span><i class="fa-solid fa-route"></i> Mumbai to:</span>
        ${c.routes.slice(0, c.footerRoutes).map(([id, n]) => `<a href="/packers-and-movers-mumbai-to-${id}" title="Packers and movers from Mumbai to ${n}">${n}</a>`).join("")}
        <a href="${KM.ALL_INDIA}">All over India</a>
      </div>
      <div class="footer__bottom">
        <div class="container">
          <span>&copy; ${year} ${c.brand}. All rights reserved.</span>
          <span>${c.website}</span>
          <a class="footer__credit" href="https://thinkvistar.com/" target="_blank" rel="noopener" aria-label="Built by Thinkvistar">Built by <img src="/thinkvistar-logo.webp" alt="Thinkvistar" width="97" height="24" loading="lazy"></a>
        </div>
      </div>
    </footer>
    <a class="fab fab--whatsapp" href="https://wa.me/${c.whatsapp}?text=${encodeURIComponent("Hi Konnect Packers And Movers, I need a quote for shifting.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
    <button class="fab fab--top" id="backToTop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>
    <div class="toast" id="toast" role="status" aria-live="polite"><i class="fa-solid fa-circle-check"></i><span></span></div>`;
  }

  KM.layout = {
    render() {
      const active = document.body.dataset.page || "";
      const h = document.querySelector('[data-component="header"]');
      const f = document.querySelector('[data-component="footer"]');
      if (h) h.outerHTML = header(active);
      if (f) f.outerHTML = footer();
      document.querySelectorAll("[data-social]").forEach(el => {
        const html = KM.socialLinks();
        if (html) el.innerHTML = html; else el.remove();
      });
    }
  };
})();
