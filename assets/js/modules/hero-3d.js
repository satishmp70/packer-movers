/**
 * Hero 3D scene (Three.js) — a parked Konnect truck with its rear doors open
 * and a ramp down to the ground. Two movers pick boxes from a stack, walk up
 * the ramp and load them into the truck, which fills up slot by slot.
 * Follows the mouse, pauses when off-screen, and falls back to an SVG
 * illustration if WebGL is unavailable.
 *
 * Requires the global THREE (loaded from CDN on the home page).
 */
(function () {
  const ORANGE = 0xff7a1a;
  const NAVY = 0x0b1f3a;
  const FLOOR_Y = 1.07;          // cargo floor height (stage space)
  const GROUND_Y = 0.16;         // platform top

  /* ---------- Canvas textures ---------- */
  function toTexture(canvas) {
    const t = new THREE.CanvasTexture(canvas);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  }

  function truckSideTexture() {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 600;
    const g = c.getContext("2d");
    const grad = g.createLinearGradient(0, 0, 0, 600);
    grad.addColorStop(0, "#ff9a3c"); grad.addColorStop(1, "#e65c00");
    g.fillStyle = grad; g.fillRect(0, 0, 1024, 600);
    g.fillStyle = "rgba(0,0,0,.06)";
    for (let x = 0; x < 1024; x += 128) g.fillRect(x, 0, 6, 600);
    g.fillStyle = "#0b1f3a"; g.fillRect(0, 505, 1024, 45);
    g.fillStyle = "#ffc857"; g.fillRect(0, 495, 1024, 10);
    // white panel with the wordmark
    g.fillStyle = "rgba(255,255,255,.95)";
    g.beginPath(); g.roundRect ? g.roundRect(90, 120, 844, 300, 30) : g.rect(90, 120, 844, 300); g.fill();
    const word = "konnect", colors = ["#1fb5e9", "#1fb5e9", "#ff7a1a", "#ff7a1a", "#e8303a", "#8b2fc9", "#8b2fc9"];
    g.font = "800 150px Outfit, Arial, sans-serif";
    let x = 150;
    [...word].forEach((ch, i) => { g.fillStyle = colors[i]; g.fillText(ch, x, 290); x += g.measureText(ch).width; });
    g.fillStyle = "#0b1f3a"; g.font = "700 54px Arial, sans-serif";
    g.fillText("Packers And Movers", 160, 370);
    g.fillStyle = "#fff"; g.font = "700 36px Arial, sans-serif";
    g.fillText("24 HOURS · 87796 71701", 300, 538);
    return toTexture(c);
  }

  function cardboardTexture(label) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    const grad = g.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, "#e0ab72"); grad.addColorStop(1, "#b07a45");
    g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "rgba(0,0,0,.04)";
    for (let y = 0; y < 256; y += 6) g.fillRect(0, y, 256, 1);
    g.fillStyle = "#ffc857"; g.fillRect(108, 0, 40, 256);
    if (label) {
      g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(22, 176, 78, 44);
      g.fillStyle = "#0b1f3a"; g.font = "bold 17px Arial"; g.fillText(label, 28, 205);
    }
    g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 6; g.strokeRect(0, 0, 256, 256);
    return toTexture(c);
  }

  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.1, ...extra });
  let boxMats;
  const boxMesh = (s) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.85, s), boxMats[Math.floor(Math.random() * boxMats.length)]);
    m.castShadow = m.receiveShadow = true;
    return m;
  };

  /* ---------- Truck (cargo is hollow with an open rear) ---------- */
  function buildTruck() {
    const truck = new THREE.Group();
    const side = std(0xffffff, { map: truckSideTexture() });
    const orange = std(ORANGE);
    const inner = std(0xd9c7ae, { roughness: 0.9 });

    // Cargo walls: spans x [-2.5, 1.1], y [0.85, 2.95], z [-1, 1]
    const addPanel = (w, h, d, x, y, z, mats) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
      p.position.set(x, y, z); truck.add(p); return p;
    };
    // face order: +x, -x, +y, -y, +z, -z
    addPanel(3.6, 2.1, 0.06, -0.7, 1.9, 0.97, [orange, orange, orange, orange, side, inner]);   // +z wall
    addPanel(3.6, 2.1, 0.06, -0.7, 1.9, -0.97, [orange, orange, orange, orange, inner, side]);  // -z wall
    addPanel(3.6, 0.06, 2, -0.7, 2.92, 0, [orange, orange, std(0xff8c33), inner, orange, orange]); // roof
    addPanel(3.6, 0.06, 2, -0.7, 0.88, 0, std(0x8a6a48, { roughness: 0.95 }));               // floor
    addPanel(0.06, 2.1, 2, 1.07, 1.9, 0, [orange, inner, orange, orange, orange, orange]);    // front wall
    // rear frame
    const frame = std(0xd95400);
    addPanel(0.1, 2.1, 0.08, -2.5, 1.9, 0.98, frame);
    addPanel(0.1, 2.1, 0.08, -2.5, 1.9, -0.98, frame);
    addPanel(0.1, 0.1, 2.04, -2.5, 2.92, 0, frame);

    // Open rear doors, hinged at the rear corners
    [1, -1].forEach(s => {
      const hinge = new THREE.Group();
      hinge.position.set(-2.52, 1.9, s * 1.0);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.0, 0.98), std(0xf07a20));
      door.position.z = -s * 0.49;
      hinge.add(door);
      hinge.rotation.y = s * 1.9;
      truck.add(hinge);
    });

    // Pre-loaded furniture at the front of the cargo (wrapped in stretch film)
    const wrap = std(0xe8eef6, { roughness: 0.25, metalness: 0.05, transparent: true, opacity: 0.92 });
    const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.4, 0.6), wrap);
    fridge.position.set(0.7, 0.91 + 0.7, -0.55);
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.9), std(0x5b6b8a, { roughness: 0.8 }));
    sofa.position.set(0.7, 0.91 + 0.3, 0.4);
    truck.add(fridge, sofa);

    // Cab
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.55, 1.9), std(0xf5f7fb));
    cab.position.set(1.85, 1.3, 0);
    truck.add(cab);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.25, 1.86), std(NAVY));
    roof.position.set(1.7, 2.18, 0);
    truck.add(roof);
    const glass = std(0x1b3a66, { roughness: 0.1, metalness: 0.6 });
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 1.6), glass);
    windshield.position.set(2.56, 1.68, 0);
    truck.add(windshield);
    [-1, 1].forEach(s => {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.05), glass);
      w.position.set(1.95, 1.7, s * 0.96);
      truck.add(w);
    });

    // Chassis, bumper, lights
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.3, 1.7), std(NAVY));
    chassis.position.set(0, 0.62, 0);
    truck.add(chassis);
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.3, 1.9), std(0x94a3b8, { metalness: 0.6 }));
    bumper.position.set(2.6, 0.62, 0);
    truck.add(bumper);
    [-0.7, 0.7].forEach(z => {
      const light = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.3), new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xffc857, emissiveIntensity: 1.2 }));
      light.position.set(2.59, 0.98, z);
      truck.add(light);
    });

    // Wheels
    const tyreGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.35, 28);
    const hubGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.37, 16);
    const tyreMat = std(0x1d2433, { roughness: 0.9 });
    const hubMat = std(0xc7cfdf, { metalness: 0.7, roughness: 0.3 });
    [[-1.8, 1], [-1.8, -1], [-0.8, 1], [-0.8, -1], [1.85, 1], [1.85, -1]].forEach(([x, z]) => {
      const wheel = new THREE.Group();
      wheel.add(new THREE.Mesh(tyreGeo, tyreMat), new THREE.Mesh(hubGeo, hubMat));
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(x, 0.42, z * 0.88);
      truck.add(wheel);
    });

    // Warm light inside the cargo so the loading is visible
    const lamp = new THREE.PointLight(0xffd7a0, 0.9, 4.5);
    lamp.position.set(-0.6, 2.6, 0);
    truck.add(lamp);

    truck.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

    // Cargo slots that fill up as boxes are loaded (truck space)
    const slotPos = [
      [0.05, -0.5, 0], [0.05, 0.45, 0], [-0.45, -0.5, 0], [-0.45, 0.45, 0],
      [0.05, -0.5, 1], [0.05, 0.45, 1], [-0.45, -0.5, 1], [-0.45, 0.45, 1]
    ];
    const slots = slotPos.map(([x, z, layer]) => {
      const b = boxMesh(0.42);
      b.position.set(x, 0.91 + 0.18 + layer * 0.37, z);
      b.rotation.y = (Math.random() - 0.5) * 0.2;
      b.visible = false;
      truck.add(b);
      return b;
    });

    return { truck, slots };
  }

  /* ---------- Low-poly mover ---------- */
  function buildWorker(shirt, cap) {
    const w = new THREE.Group();
    const skin = std(0xc68642, { roughness: 0.7 });
    const pants = std(0x1b2a44, { roughness: 0.8 });
    const shirtMat = std(shirt, { roughness: 0.7 });

    const legs = [-1, 1].map(s => {
      const hip = new THREE.Group();
      hip.position.set(0, 0.47, s * 0.08);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.47, 0.12), pants);
      leg.position.y = -0.235;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.12), std(0x111827));
      shoe.position.set(0.03, -0.46, 0);
      hip.add(leg, shoe);
      w.add(hip);
      return hip;
    });

    const upper = new THREE.Group();
    upper.position.y = 0.47;
    w.add(upper);
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.34), shirtMat);
    torso.position.y = 0.22;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.225, 0.05, 0.345), std(0xffc857, { emissive: 0x332200 }));
    stripe.position.y = 0.2;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skin);
    head.position.y = 0.55;
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.06, 16), std(cap));
    capTop.position.y = 0.63;
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.18), std(cap));
    brim.position.set(0.1, 0.61, 0);
    upper.add(torso, stripe, head, capTop, brim);

    const arms = [-1, 1].map(s => {
      const shoulder = new THREE.Group();
      shoulder.position.set(0, 0.4, s * 0.2);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.4, 0.09), shirtMat);
      arm.position.y = -0.2;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), skin);
      hand.position.y = -0.42;
      shoulder.add(arm, hand);
      upper.add(shoulder);
      return shoulder;
    });

    const carried = boxMesh(0.38);
    carried.position.set(0.34, 0.3, 0);
    upper.add(carried);

    w.traverse(o => { if (o.isMesh) o.castShadow = true; });
    w.scale.setScalar(1.3);
    return { group: w, legs, arms, upper, carried };
  }

  /* Waypoint loop: pick at stack → ramp foot → ramp top → drop in truck → back */
  function makeRoute(lane) {
    const A = new THREE.Vector3(-3.55, GROUND_Y, 1.55);
    const B = new THREE.Vector3(-4.5, GROUND_Y, lane);
    const C = new THREE.Vector3(-2.35, FLOOR_Y, lane);
    const D = new THREE.Vector3(-1.05, FLOOR_Y, lane);
    const speed = 1.35;
    const legs = [
      { from: A, to: B, carry: true },
      { from: B, to: C, carry: true },
      { from: C, to: D, carry: true },
      { wait: 0.7, at: D, carry: true, action: "drop", face: 0 },
      { from: D, to: C, carry: false },
      { from: C, to: B, carry: false },
      { from: B, to: A, carry: false },
      { wait: 0.8, at: A, carry: false, action: "pick", face: -Math.PI / 2 }
    ];
    let t = 0;
    legs.forEach(l => {
      l.start = t;
      l.dur = l.wait || l.from.distanceTo(l.to) / speed;
      t += l.dur;
    });
    return { legs, total: t };
  }

  function animateWorker(wk, route, time, onDrop) {
    const tt = time % route.total;
    const leg = route.legs.find(l => tt >= l.start && tt < l.start + l.dur) || route.legs[0];
    const p = (tt - leg.start) / leg.dur;
    const g = wk.group;

    if (leg.wait) {
      g.position.copy(leg.at);
      g.rotation.y = leg.face;
      const bend = Math.sin(p * Math.PI);
      wk.upper.rotation.z = -bend * 0.55;                 // bend forward to pick / place
      wk.legs.forEach(l => (l.rotation.z = 0));
      wk.arms.forEach(a => (a.rotation.z = 1.2 + bend * 0.3));
      // box leaves the hands halfway through the drop, appears halfway through the pick
      wk.carried.visible = leg.action === "drop" ? p < 0.5 : p > 0.5;
      if (leg.action === "drop" && p >= 0.5 && !wk.dropped) { wk.dropped = true; onDrop(); }
      if (leg.action === "pick") wk.dropped = false;
    } else {
      g.position.lerpVectors(leg.from, leg.to, p);
      const dx = leg.to.x - leg.from.x, dz = leg.to.z - leg.from.z;
      g.rotation.y = Math.atan2(-dz, dx);
      const stride = Math.sin(time * 9) * 0.55;
      wk.legs[0].rotation.z = stride;
      wk.legs[1].rotation.z = -stride;
      wk.upper.rotation.z = leg.carry ? -0.08 : 0;
      g.position.y += Math.abs(Math.sin(time * 9)) * 0.03;
      if (leg.carry) wk.arms.forEach(a => (a.rotation.z = 1.25));
      else { wk.arms[0].rotation.z = -stride * 0.8; wk.arms[1].rotation.z = stride * 0.8; }
      wk.carried.visible = leg.carry;
    }
  }

  function buildPlatform() {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(4.9, 5.2, 0.3, 64), std(0x12294b, { roughness: 0.6, metalness: 0.3 }));
    base.receiveShadow = true;
    g.add(base);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.05, 0.05, 12, 120), new THREE.MeshBasicMaterial({ color: ORANGE }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.16;
    g.add(ring);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 2.8), std(0x0a1628, { roughness: 0.9 }));
    road.rotation.x = -Math.PI / 2;
    road.position.set(0.3, 0.155, 0);
    road.receiveShadow = true;
    g.add(road);
    for (let x = 0.2; x <= 4.4; x += 1.2) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.08), new THREE.MeshBasicMaterial({ color: 0xffc857 }));
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(x, 0.16, 1.25);
      g.add(dash);
    }
    return g;
  }

  function buildRamp() {
    const top = new THREE.Vector3(-2.5, FLOOR_Y - 0.03, 0);
    const foot = new THREE.Vector3(-4.45, GROUND_Y, 0);
    const len = top.distanceTo(foot);
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, 1.5), std(0x94a3b8, { metalness: 0.5, roughness: 0.4 }));
    ramp.position.copy(top).add(foot).multiplyScalar(0.5);
    ramp.rotation.z = Math.atan2(top.y - foot.y, top.x - foot.x);
    ramp.castShadow = ramp.receiveShadow = true;
    // grip strips
    for (let i = 1; i < 8; i++) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 1.45), std(0x64748b));
      strip.position.set(-len / 2 + (i * len) / 8, 0.04, 0);
      ramp.add(strip);
    }
    return ramp;
  }

  function buildStack() {
    const g = new THREE.Group();
    const spots = [[0, 0, 0, 0.5], [0.55, 0, 0.05, 0.45], [0.05, 1, 0.02, 0.42], [-0.5, 0, -0.05, 0.4], [0.5, 1, 0.08, 0.36]];
    spots.forEach(([x, layer, z, s]) => {
      const b = boxMesh(s);
      b.position.set(x, GROUND_Y + s * 0.425 + layer * 0.43, z);
      b.rotation.y = (Math.random() - 0.5) * 0.5;
      g.add(b);
    });
    // hand trolley
    const trolley = new THREE.Group();
    const bar = std(0x334155, { metalness: 0.7 });
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.05), bar);
    pole.position.y = 0.55;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.4), bar);
    plate.position.set(0.12, 0.03, 0);
    trolley.add(pole, plate);
    trolley.position.set(1.15, GROUND_Y, 0.1);
    trolley.rotation.z = -0.15;
    g.add(trolley);
    g.position.set(-3.55, 0, 2.2);
    return g;
  }

  /* ---------- Scene ---------- */
  /* Three.js (~600 KB) is not loaded upfront: the SVG illustration shows first,
     and the library is fetched once the page has loaded and the browser is idle,
     so it never delays the first render (LCP) or early interactions (INP). */
  const THREE_SRC = "https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js";

  function init() {
    const wrap = document.querySelector("[data-hero-3d]");
    if (!wrap) return;
    // Phones, data-saver and low-memory devices keep the light SVG illustration:
    // the 3D scene costs ~600 KB and main-thread time that hurts INP there.
    const conn = navigator.connection || {};
    const lowEnd = window.matchMedia("(max-width: 768px)").matches || conn.saveData ||
      /(^|-)2g$/.test(conn.effectiveType || "") || (navigator.deviceMemory && navigator.deviceMemory < 4);
    if (lowEnd || !hasWebGL()) { wrap.classList.add("no-webgl"); return; }
    if (window.THREE) { start(wrap); return; }
    wrap.classList.add("is-loading-3d");
    const fail = () => { wrap.classList.remove("is-loading-3d"); wrap.classList.add("no-webgl"); };
    const load = () => {
      const s = document.createElement("script");
      s.src = THREE_SRC;
      s.async = true;
      s.onload = () => { try { start(wrap); } catch (e) { fail(); } };
      s.onerror = fail;
      document.head.appendChild(s);
    };
    const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(load, { timeout: 2500 }) : setTimeout(load, 300));
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
  }

  function start(wrap) {
    const canvas = wrap.querySelector("canvas");
    if (!window.THREE) { wrap.classList.add("no-webgl"); return; }
    requestAnimationFrame(() => wrap.classList.remove("is-loading-3d"));

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.innerWidth < 640;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.5 : 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    const lookAt = new THREE.Vector3(0, 1.3, 0);

    boxMats = ["FRAGILE", "KITCHEN", "", "BOOKS", ""].map(l => new THREE.MeshStandardMaterial({ map: cardboardTexture(l), roughness: 0.85 }));

    scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x0b1f3a, 0.95));
    const sun = new THREE.DirectionalLight(0xffffff, 1.25);
    sun.position.set(4, 10, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(isSmall ? 512 : 1024, isSmall ? 512 : 1024);
    sun.shadow.camera.left = sun.shadow.camera.bottom = -7;
    sun.shadow.camera.right = sun.shadow.camera.top = 7;
    scene.add(sun);
    const rim = new THREE.PointLight(ORANGE, 1.2, 20);
    rim.position.set(-6, 4, -4);
    scene.add(rim);

    const stage = new THREE.Group();
    scene.add(stage);
    stage.add(buildPlatform(), buildRamp(), buildStack());
    const { truck, slots } = buildTruck();
    truck.position.y = GROUND_Y;
    stage.add(truck);

    const workers = [
      { wk: buildWorker(ORANGE, NAVY), route: makeRoute(0.3), offset: 0 },
      { wk: buildWorker(0x1fb5e9, ORANGE), route: makeRoute(-0.3), offset: 0 }
    ];
    workers[1].offset = workers[1].route.total / 2;   // second mover is half a trip behind
    workers.forEach(w => stage.add(w.wk.group));

    // Loading progress: fill slots, then the truck is "dispatched" and resets
    let filled = 0, resetAt = 0;
    const onDrop = () => {
      if (filled < slots.length) { slots[filled].visible = true; slots[filled].scale.setScalar(1); filled++; }
      if (filled === slots.length && !resetAt) resetAt = clock.getElapsedTime() + 1.5;
    };

    const resize = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const dist = camera.aspect < 1 ? 19 : camera.aspect < 1.3 ? 15.5 : 16;
      camera.position.set(dist * 0.62, dist * 0.45, dist * 0.66);
      camera.lookAt(lookAt);
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(wrap);
    resize();

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener("pointermove", e => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(wrap);

    const clock = new THREE.Clock();
    let raf = null;

    function frame(t) {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      // Rear of the truck faces the viewer so the loading is always visible
      stage.rotation.y = 1.85 + Math.sin(t * 0.2) * 0.18 + mouse.x * 0.3;
      stage.rotation.x = mouse.y * 0.05;

      workers.forEach(w => animateWorker(w.wk, w.route, t + w.offset, onDrop));

      if (resetAt) {
        const k = Math.max(0, 1 - (t - resetAt) / 0.6);           // shrink loaded boxes away
        slots.forEach(s => s.scale.setScalar(Math.max(k, 0.001)));
        if (k === 0) { slots.forEach(s => (s.visible = false)); filled = 0; resetAt = 0; }
      }
      renderer.render(scene, camera);
    }

    function loop() {
      if (raf) return;
      const tick = () => {
        if (!visible || document.hidden) { raf = null; return; }
        frame(clock.getElapsedTime());
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden && visible) loop(); });

    if (reduceMotion) { slots.slice(0, 4).forEach(s => (s.visible = true)); frame(2.2); }
    else loop();
  }

  function hasWebGL() {
    try {
      const c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch (e) { return false; }
  }

  KM.hero3d = { init };
})();
