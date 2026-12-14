/**
 * Branches — renders branch chips / cards from KM.config.branches and drives
 * the interactive 3D map (MapLibre GL + OpenFreeMap tiles with 3D buildings).
 *
 *   [data-branch-chips]  → small pill links (home page)
 *   [data-branch-list]   → full branch cards (branches + contact pages)
 *   [data-branch-map]    → the 3D map (branches page; needs maplibregl global)
 */
(function () {
  const c = () => KM.config;
  const gmaps = b => b.cid ? `https://maps.google.com/?cid=${b.cid}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c().brand + ", " + b.address)}`;
  const tel = p => `tel:+91${p.replace(/\D/g, "").slice(-10)}`;
  const fmtPhone = p => p.replace(/(\d{5})(\d{5})/, "$1 $2");

  function chips() {
    document.querySelectorAll("[data-branch-chips]").forEach(el => {
      el.innerHTML = c().branches.map(b =>
        `<a href="/packers-and-movers-${b.id}" class="branch-chip${b.head ? " is-head" : ""}"><i class="fa-solid fa-location-dot"></i>${b.name}${b.head ? " <small>HQ</small>" : ""}</a>`
      ).join("");
    });
  }

  function cards() {
    document.querySelectorAll("[data-branch-list]").forEach(el => {
      const withMap = el.hasAttribute("data-map-links");
      el.innerHTML = c().branches.map((b, i) => `
        <article class="branch-card${b.head ? " branch-card--head" : ""}" id="${b.id}" data-branch="${b.id}" data-reveal="up" style="--delay:${(i % 4) * 0.06}s">
          <div class="branch-card__top">
            <span class="branch-card__icon"><i class="fa-solid ${b.head ? "fa-building-flag" : "fa-location-dot"}"></i></span>
            <div><h3><a href="/packers-and-movers-${b.id}">Packers and Movers ${b.name}</a></h3><span class="badge">${b.label}</span></div>
          </div>
          <p>${b.address}</p>
          <ul class="branch-card__meta">
            <li><i class="fa-solid fa-phone"></i><a href="${tel(b.phone)}">${fmtPhone(b.phone)}</a></li>
            <li><i class="fa-solid fa-envelope"></i><a href="mailto:${b.email || c().email}">${b.email || c().email}</a></li>
          </ul>
          <div class="branch-card__actions">
            ${withMap && b.lat ? `<button type="button" class="btn btn--dark btn--sm" data-fly="${b.id}"><i class="fa-solid fa-cube"></i> View in 3D</button>` : ""}
            <a class="btn btn--outline btn--sm" href="${gmaps(b)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i> Directions</a>
          </div>
        </article>`).join("");
    });
  }

  /* ---------- 3D map ---------- */
  function map3d() {
    const el = document.querySelector("[data-branch-map]");
    if (!el) return;
    const branches = c().branches.filter(b => b.lat && b.lng);   // offices without coordinates get no pin

    if (!window.maplibregl || !supportsWebGL()) return fallback(el);

    const bounds = new maplibregl.LngLatBounds();
    branches.forEach(b => bounds.extend([b.lng, b.lat]));

    let map;
    try {
      map = new maplibregl.Map({
        container: el,
        style: "https://tiles.openfreemap.org/styles/liberty",
        center: bounds.getCenter(),
        zoom: 10,
        pitch: 55,
        bearing: -18,
        maxPitch: 80,
        antialias: true,
        attributionControl: { compact: true },
        cooperativeGestures: window.innerWidth < 900
      });
    } catch (e) { return fallback(el); }

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    map.addControl(new maplibregl.FullscreenControl(), "top-right");

    // Overview: frame every branch, then tilt for the 3D look
    const fitAll = (animate = true) => {
      const cam = map.cameraForBounds(bounds, { padding: { top: 110, bottom: 50, left: 50, right: 50 }, bearing: -18 });
      if (!cam) return;
      // A tilted camera stretches the near (southern) edge, so aim a little south and pull back
      const span = bounds.getNorth() - bounds.getSouth();
      const center = maplibregl.LngLat.convert(cam.center);
      const view = { center: [center.lng, center.lat - span * 0.06], zoom: cam.zoom + 0.2, bearing: -18, pitch: 58 };
      animate ? map.flyTo({ ...view, duration: 2200, essential: true }) : map.jumpTo(view);
    };

    const popups = {};
    const markers = {};

    // Branches are close together, so hide name tags when zoomed far out (hover still shows them)
    const syncLabels = () => el.classList.toggle("is-far", map.getZoom() < (window.innerWidth < 640 ? 11 : 10.4));
    map.on("zoom", syncLabels);

    map.on("load", () => {
      // Extruded 3D buildings (added only if the style doesn't already show them)
      if (!map.getLayer("building-3d") && map.getSource("openmaptiles")) {
        map.addLayer({
          id: "konnect-3d-buildings",
          source: "openmaptiles",
          "source-layer": "building",
          type: "fill-extrusion",
          minzoom: 13,
          paint: {
            "fill-extrusion-color": ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 0], 0, "#dfe6f0", 60, "#b9c6da", 150, "#8fa3c2"],
            "fill-extrusion-height": ["coalesce", ["get", "render_height"], 8],
            "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
            "fill-extrusion-opacity": 0.85
          }
        });
      }

      // Route line linking all branches north → south
      map.addSource("konnect-route", {
        type: "geojson",
        data: { type: "Feature", geometry: { type: "LineString", coordinates: [...branches].sort((a, b) => b.lat - a.lat).map(b => [b.lng, b.lat]) } }
      });
      map.addLayer({ id: "konnect-route-glow", type: "line", source: "konnect-route", paint: { "line-color": "#ff7a1a", "line-width": 10, "line-opacity": 0.18, "line-blur": 6 } });
      map.addLayer({ id: "konnect-route", type: "line", source: "konnect-route", paint: { "line-color": "#ff7a1a", "line-width": 2.5, "line-dasharray": [2, 1.5] } });

      branches.forEach(b => {
        const pin = document.createElement("button");
        pin.type = "button";
        pin.className = "map-pin" + (b.head ? " map-pin--head" : "");
        pin.setAttribute("aria-label", `${b.name} ${b.label}`);
        pin.innerHTML = `<span class="map-pin__head"><i class="fa-solid ${b.head ? "fa-building-flag" : "fa-truck-fast"}"></i></span><span class="map-pin__label">${b.name}</span><span class="map-pin__shadow"></span>`;

        popups[b.id] = new maplibregl.Popup({ offset: 46, maxWidth: "290px", className: "map-popup" }).setHTML(`
          <strong>${b.name} <small>${b.label}</small></strong>
          <p>${b.address}</p>
          <div class="map-popup__actions">
            <a href="${tel(b.phone)}"><i class="fa-solid fa-phone"></i> ${fmtPhone(b.phone)}</a>
            <a href="${gmaps(b)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i> Directions</a>
          </div>`);

        markers[b.id] = new maplibregl.Marker({ element: pin, anchor: "bottom", pitchAlignment: "viewport", rotationAlignment: "viewport" })
          .setLngLat([b.lng, b.lat]).setPopup(popups[b.id]).addTo(map);

        pin.addEventListener("click", e => { e.stopPropagation(); fly(b.id, false); });
      });

      fitAll(false);
      syncLabels();
      setTimeout(() => startOrbit(), 2500);

      // Open a branch from the URL hash (e.g. branches.html#andheri)
      const hashId = location.hash.slice(1);
      if (branches.some(b => b.id === hashId)) setTimeout(() => fly(hashId), 900);
    });

    /* Gentle cinematic orbit while idle; stops on any user interaction */
    let orbiting = false, orbitRaf;
    function startOrbit() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      orbiting = true;
      const step = () => {
        if (!orbiting) return;
        map.setBearing(map.getBearing() + 0.04);
        orbitRaf = requestAnimationFrame(step);
      };
      step();
    }
    const stopOrbit = () => { orbiting = false; cancelAnimationFrame(orbitRaf); };
    ["mousedown", "touchstart", "wheel", "dragstart"].forEach(ev => map.on(ev, stopOrbit));

    function fly(id, scroll = true) {
      const b = branches.find(x => x.id === id);
      if (!b) return;
      stopOrbit();
      Object.values(popups).forEach(p => p.remove());
      document.querySelectorAll(".map-pin.is-active").forEach(p => p.classList.remove("is-active"));
      markers[id] && markers[id].getElement().classList.add("is-active");
      document.querySelectorAll("[data-branch].is-active").forEach(p => p.classList.remove("is-active"));
      document.querySelector(`[data-branch="${id}"]`)?.classList.add("is-active");
      if (scroll) el.scrollIntoView({ behavior: "smooth", block: "center" });
      map.flyTo({ center: [b.lng, b.lat], zoom: 16.3, pitch: 68, bearing: map.getBearing() + 40, speed: 0.9, curve: 1.5, essential: true });
      map.once("moveend", () => popups[id].setLngLat([b.lng, b.lat]).addTo(map));
    }

    document.addEventListener("click", e => {
      const btn = e.target.closest("[data-fly]");
      if (btn) fly(btn.dataset.fly);
      if (e.target.closest("[data-map-all]")) { stopOrbit(); Object.values(popups).forEach(p => p.remove()); fitAll(); }
    });
  }

  function fallback(el) {
    el.classList.add("is-fallback");
    el.innerHTML = `<iframe src="https://www.google.com/maps?q=${encodeURIComponent("Konnect Packers And Movers Mumbai")}&output=embed" title="Konnect Packers And Movers branches on Google Maps" loading="lazy"></iframe>`;
  }

  function supportsWebGL() {
    try { const cv = document.createElement("canvas"); return !!(cv.getContext("webgl2") || cv.getContext("webgl")); }
    catch (e) { return false; }
  }

  KM.branches = {
    init() { chips(); cards(); map3d(); }
  };
})();
