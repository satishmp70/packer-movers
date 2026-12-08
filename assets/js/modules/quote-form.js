/**
 * Quote forms
 *  - Multi-step quote form on contact.html ([data-quote-form]) with validation,
 *    progress bar, prefill from URL (?from=&to=&type=&date=) and submission.
 *  - Quick quote bar on the home page just links here via GET params.
 */
(function () {
  const RULES = {
    required: v => v.trim() !== "" || "This field is required",
    phone: v => /^[+]?[\d\s-]{10,15}$/.test(v.trim()) || "Enter a valid phone number",
    email: v => v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email address",
    future: v => !v || v >= today() || "Choose today or a future date"
  };

  // Local (not UTC) YYYY-MM-DD, so "today" is correct in IST before 5:30 am
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().split("T")[0]; };

  function validateField(field) {
    const rules = (field.dataset.validate || "").split(" ").filter(Boolean);
    const errorEl = field.closest(".form-group")?.querySelector(".form-error");
    for (const r of rules) {
      const res = RULES[r](field.value);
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
    form.addEventListener("focusout", e => { if (e.target.matches("[data-validate]") && e.target.value) validateField(e.target); });

    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!validateScope(steps[current])) return;
      const original = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
      try {
        await submit(form);
        form.hidden = true;
        success.classList.add("is-visible");
        const name = form.querySelector('[name="name"]').value.split(" ")[0];
        success.querySelector("[data-name]").textContent = name;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (err) {
        KM.effects.toast("Sorry, something went wrong. Please call us instead.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = original;
      }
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
      form.reset(); form.hidden = false; success.classList.remove("is-visible"); show(0);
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

  KM.quoteForm = {
    init() {
      document.querySelectorAll("[data-quote-form]").forEach(multiStep);
      document.querySelectorAll("[data-simple-form]").forEach(simple);
      const quick = document.querySelector("[data-quick-quote] [name='date']");
      if (quick) quick.min = today();
    }
  };
})();
