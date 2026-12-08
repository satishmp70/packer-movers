/**
 * Quote forms
 *  - Multi-step quote form on contact.html ([data-quote-form]) with validation,
 *    progress bar, prefill from URL (?from=&to=&type=&date=) and submission.
 *  - Quick quote bar on the home page just links here via GET params.
 */
(function () {
  const digits = v => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  // All same digit (9999999999), or a straight run (9876543210 / 6789012345)
  const fakeNumber = n => /^(\d)\1{9}$/.test(n) || "01234567890123456789".includes(n) || "98765432109876543210".includes(n);
  const RULES = {
    required: v => v.trim() !== "" || "This field is required",
    name: v => /^[A-Za-z\u0900-\u097F .'-]{2,60}$/.test(v.trim()) || "Enter your name (letters only)",
    phone: v => {
      const n = digits(v);
      if (!n) return "Enter your mobile number";
      if (/^0/.test(v.trim()) && n.length !== 10) return "Enter a 10-digit mobile number";
      if (n.length < 10) return `Mobile number must be 10 digits (${n.length} entered)`;
      if (n.length > 10) return "Mobile number must be 10 digits";
      if (!/^[6-9]/.test(n)) return "Mobile number must start with 6, 7, 8 or 9";
      if (fakeNumber(n)) return "Please enter your real mobile number";
      return true;
    },
    email: v => v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email address",
    place: v => v.trim().length >= 3 || "Enter at least 3 letters",
    differs: (v, f) => v.trim().toLowerCase() !== (f.form.from?.value || "").trim().toLowerCase() || "Moving to can't be the same as moving from",
    future: v => !v || v >= today() || "Choose today or a future date",
    soon: v => !v || v <= inDays(365) || "Choose a date within the next year",
    km: v => v === "" || (/^\d+$/.test(v) && +v >= 1 && +v <= 3000) || "Enter a distance between 1 and 3000 km",
    max500: v => v.length <= 500 || `Keep it under 500 characters (${v.length} now)`
  };
  const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().split("T")[0]; };

  // Local (not UTC) YYYY-MM-DD, so "today" is correct in IST before 5:30 am
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().split("T")[0]; };

  function validateField(field) {
    const rules = (field.dataset.validate || "").split(" ").filter(Boolean);
    const errorEl = field.closest(".form-group")?.querySelector(".form-error");
    for (const r of rules) {
      const res = RULES[r](field.value, field);
      if (res !== true) {
        field.classList.add("is-invalid");
        field.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = res;
        return false;
      }
    }
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
    return true;
  }

  function validateScope(scope) {
    let ok = true, first;
    scope.querySelectorAll("[data-validate]").forEach(f => {
      if (!validateField(f)) { ok = false; first = first || f; }
    });
    if (first) first.focus();
    return ok;
  }

  async function submit(form) {
    const endpoint = KM.config.formEndpoint;
    const data = Object.fromEntries(new FormData(form).entries());
    data.services = new FormData(form).getAll("services").join(", ");
    data.estimate = estimateFor(form)?.text || "";
    form._lead = data;
    if (!endpoint) {
      // Demo mode — no backend configured yet.
      console.info("[Konnect] Quote request (demo mode):", data);
      return new Promise(r => setTimeout(r, 900));
    }
    data.page = location.href;                      // branch id is sent as-is; the server maps it to an inbox
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.ok) throw new Error(out.error || "Submission failed");
  }

  const ADDON_FOR = { "Bike transportation": "bike", "Car transportation": "car" };
  function estimateFor(form) {
    const fd = new FormData(form);
    const addons = fd.getAll("services").map(s => ADDON_FOR[s]).filter(Boolean);
    return KM.estimate ? KM.estimate(fd.get("size"), Number(fd.get("distance")) || 15, addons) : null;
  }

  // Enquiry goes to the chosen branch's WhatsApp; no WhatsApp set / unknown branch → head office (leadWhatsapp)
  function waNumber(branchId) {
    const b = (KM.config.branches || []).find(x => x.id === branchId);
    const num = (b?.whatsapp || "").replace(/\D/g, "").slice(-10);
    return num.length === 10 ? "91" + num : (KM.config.leadWhatsapp || KM.config.whatsapp);
  }

  function waLink(d) {
    const lines = [
      "*New shifting enquiry (website)*",
      `Name: ${d.name}`, `Phone: ${d.phone}`, d.email && `Email: ${d.email}`,
      d.type && `Move type: ${d.type}`, `From: ${d.from}`, `To: ${d.to}`, `Date: ${d.date}`,
      `Property size: ${(d.size || "").toUpperCase()}`, d.distance && `Distance: ${d.distance} km`,
      d.services && `Services: ${d.services}`, d.branch && `Branch: ${(KM.config.branches || []).find(x => x.id === d.branch)?.name || d.branch}`,
      d.estimate && `Estimated budget: ${d.estimate} (final after site visit)`,
      d.message && `Message: ${d.message}`
    ].filter(Boolean);
    return `https://wa.me/${waNumber(d.branch)}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function multiStep(form) {
    const steps = Array.from(form.querySelectorAll(".form-step"));
    const barItems = form.querySelectorAll(".steps-bar__item");
    const fill = form.querySelector(".steps-bar__fill");
    const prevBtn = form.querySelector("[data-prev]");
    const nextBtn = form.querySelector("[data-next]");
    const submitBtn = form.querySelector("[data-submit]");
    const success = form.parentElement.querySelector(".form-success");
    if (!steps.length || !nextBtn || !prevBtn || !submitBtn || !success) return;
    let current = 0;

    const show = i => {
      current = i;
      steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
      barItems.forEach((b, k) => {
        b.classList.toggle("is-active", k === i);
        b.classList.toggle("is-done", k < i);
      });
      fill.style.width = (i / (steps.length - 1)) * 100 + "%";
      prevBtn.style.visibility = i === 0 ? "hidden" : "visible";
      nextBtn.hidden = i === steps.length - 1;
      submitBtn.hidden = i !== steps.length - 1;
    };

    nextBtn.addEventListener("click", () => { if (validateScope(steps[current])) show(current + 1); });
    prevBtn.addEventListener("click", () => show(current - 1));

    form.addEventListener("input", e => { if (e.target.matches(".is-invalid")) validateField(e.target); });

    const estOut = form.querySelector("[data-quote-estimate]");
    const showEstimate = () => {
      if (!estOut) return;
      const est = estimateFor(form);
      estOut.textContent = est ? `${est.text} (approx.)` : "Select property size";
    };
    form.addEventListener("input", showEstimate);
    form.addEventListener("change", showEstimate);
    form.addEventListener("focusout", e => { if (e.target.matches("[data-validate]") && e.target.value) validateField(e.target); });

    // Enquiry goes to the chosen branch on WhatsApp AND by email (api/quote.js).
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!validateScope(steps[current])) return;
      const fd = new FormData(form);
      const data = Object.fromEntries(fd.entries());
      data.services = fd.getAll("services").join(", ");
      data.estimate = estimateFor(form)?.text || "";
      const link = waLink(data);
      window.open(link, "_blank", "noopener");
      KM.track?.("quote_submit", { branch: data.branch || "", size: data.size || "" });
      KM.track?.("whatsapp_open", { number: link.split("wa.me/")[1].split("?")[0], page: location.pathname, source: "quote_form" });
      // Email in the background; keepalive lets it finish even if the page is left
      if (KM.config.formEndpoint) fetch(KM.config.formEndpoint, {
        method: "POST", keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: location.href })
      }).catch(() => {});
      form.hidden = true;
      success.classList.add("is-visible");
      success.querySelector("[data-name]").textContent = data.name.split(" ")[0];
      const wa = success.querySelector("[data-wa-send]");
      if (wa) { wa.href = link; wa.hidden = false; success.querySelector("[data-wa-note]").hidden = false; }
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    // Prefill from quick-quote params
    const params = new URLSearchParams(location.search);
    ["from", "to", "date", "size", "branch"].forEach(k => {
      const el = form.querySelector(`[name="${k}"]`);
      if (el && params.get(k)) el.value = params.get(k);
    });
    if (params.get("type")) {
      const radio = form.querySelector(`[name="type"][value="${CSS.escape(params.get("type"))}"]`);
      if (radio) radio.checked = true;
    }

    // Date picker can't go into the past
    const date = form.querySelector('[name="date"]');
    if (date) date.min = today();

    if (success) success.querySelector("[data-reset]")?.addEventListener("click", () => {
      form.reset(); showEstimate(); form.hidden = false; success.classList.remove("is-visible"); show(0);
    });

    show(0);
  }

  function simple(form) {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!validateScope(form)) return;
      try {
        await submit(form);
        form.reset();
        KM.effects.toast("Thanks! Our team will call you back within 30 minutes.");
      } catch (err) {
        KM.effects.toast("Sorry, something went wrong. Please call us instead.");
      }
    });
  }

  // Block wrong characters as the user types or pastes:
  //   data-only="phone"  → digits, + (only at start), spaces; max 10 digits after +91/0
  //   data-only="digits" → digits only
  //   data-only="name"   → letters (English/Hindi), space, . ' -
  const FILTERS = {
    phone: v => {
      let out = v.replace(/[^\d+ ]/g, "").replace(/(?!^)\+/g, "");
      const prefix = out.match(/^(\+91|91(?=\d{11})|0)\s*/)?.[0] || "";
      const rest = out.slice(prefix.length).replace(/\D/g, "").slice(0, 10);
      return prefix + rest;
    },
    digits: v => v.replace(/\D/g, "").slice(0, 4),
    name: v => v.replace(/[^A-Za-z\u0900-\u097F .'-]/g, "")
  };
  function restrictInputs(root) {
    root.querySelectorAll("[data-only]").forEach(el => {
      const f = FILTERS[el.dataset.only];
      if (!f) return;
      el.addEventListener("input", () => {
        const clean = f(el.value);
        if (el.dataset.only === "phone" && digits(clean).length === 10) setTimeout(() => validateField(el));
        if (clean !== el.value) {
          el.value = clean;
          const err = el.closest(".form-group")?.querySelector(".form-error");
          if (err && !el.classList.contains("is-invalid")) {
            err.textContent = el.dataset.only === "name" ? "Only letters allowed" : "Only numbers allowed";
            clearTimeout(el._t); el._t = setTimeout(() => { if (!el.classList.contains("is-invalid")) err.textContent = ""; }, 2000);
          }
        }
      });
    });
  }

  KM.quoteForm = {
    init() {
      document.querySelectorAll("[data-quote-form], [data-simple-form]").forEach(restrictInputs);
      document.querySelectorAll("[data-quote-form]").forEach(multiStep);
      document.querySelectorAll("[data-simple-form]").forEach(simple);
      const quick = document.querySelector("[data-quick-quote] [name='date']");
      if (quick) quick.min = today();
    }
  };
})();
