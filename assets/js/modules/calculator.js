/**
 * Moving cost estimator — gives an instant price range from home size,
 * distance and add-ons. Rates are indicative; tune them in RATES below.
 */
(function () {
  const RATES = {
    // size: [base charge, per-km charge]
    "1rk":    [4500, 14],
    "1bhk":   [7500, 18],
    "2bhk":   [11500, 24],
    "3bhk":   [16500, 30],
    "4bhk":   [23000, 38],
    "office": [28000, 42]
  };
  const ADDONS = {
    insurance: { label: "Transit insurance", calc: sub => Math.max(1500, sub * 0.03) },
    car:       { label: "Car transportation", calc: (_, km) => 6000 + km * 7 },
    bike:      { label: "Bike transportation", calc: (_, km) => 2500 + km * 2.5 },
    unpack:    { label: "Unpacking", calc: () => 2500 }
  };

  const inr = n => "₹" + (Math.round(n / 100) * 100).toLocaleString("en-IN");

  KM.calculator = {
    init() {
      const form = document.querySelector("[data-calculator]");
      if (!form) return;
      const out = {
        price: form.querySelector("[data-calc-price]"),
        list: form.querySelector("[data-calc-breakdown]"),
        km: form.querySelector("[data-calc-km]")
      };

      const update = () => {
        const data = new FormData(form);
        const size = data.get("size") || "2bhk";
        const km = Number(data.get("distance")) || 0;
        const [base, perKm] = RATES[size];
        // Short local moves are charged mostly on base; long moves taper per-km.
        // (taper applies only to km beyond 500, so the price never drops as distance grows)
        const transport = km <= 30 ? km * perKm * 0.5
          : 15 * perKm + (Math.min(km, 500) - 30) * perKm + Math.max(km - 500, 0) * perKm * 0.75;
        const subtotal = base + transport;
        const rows = [["Labour & packing", base], ["Transportation", transport]];

        data.getAll("addons").forEach(key => {
          const a = ADDONS[key];
          if (a) rows.push([a.label, a.calc(subtotal, km)]);
        });

        const total = rows.reduce((s, r) => s + r[1], 0);
        out.km.textContent = km.toLocaleString("en-IN") + " km";
        out.price.innerHTML = `${inr(total * 0.9)} – ${inr(total * 1.1)}<small>Estimated all-inclusive range · GST extra</small>`;
        out.list.innerHTML = rows.map(([l, v]) => `<li><span>${l}</span><span>${inr(v)}</span></li>`).join("");
      };

      form.addEventListener("input", update);
      form.addEventListener("change", update);
      form.addEventListener("submit", e => e.preventDefault());
      update();
    }
  };
})();
