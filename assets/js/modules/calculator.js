/**
 * Moving cost estimator — gives an instant price range from home size,
 * distance and add-ons. Rates are indicative; tune them in BANDS below.
 */
(function () {
  // Local move (within ~30 km) price band per size, from the owner's real rates.
  // Final price is confirmed only after a free site visit.
  const BANDS = {
    "1rk":    [4000, 5000],
    "1bhk":   [6000, 9000],
    "2bhk":   [9000, 18000],
    "3bhk":   [15000, 25000],   // TODO: confirm with owner
    "4bhk":   [20000, 35000],   // TODO: confirm with owner
    "office": [25000, 45000]    // TODO: confirm with owner
  };
  // Extra per-km charge beyond the local 30 km
  const PER_KM = { "1rk": 14, "1bhk": 18, "2bhk": 24, "3bhk": 30, "4bhk": 38, "office": 42 };
  const ADDONS = {
    insurance: { label: "Transit insurance", calc: sub => Math.max(1500, sub * 0.03) },
    car:       { label: "Car transportation", calc: (_, km) => 6000 + km * 7 },
    bike:      { label: "Bike transportation", calc: (_, km) => 2500 + km * 2.5 },
    unpack:    { label: "Unpacking", calc: () => 2500 }
  };

  const inr = n => "₹" + (Math.round(n / 100) * 100).toLocaleString("en-IN");
  const range = (lo, hi) => Math.round(lo) === Math.round(hi) ? inr(lo) : `${inr(lo)} – ${inr(hi)}`;

  /** Price range for a move; shared by the calculator and the quote form. */
  function estimate(size, km, addons = []) {
    const [lo, hi] = BANDS[size] || BANDS["2bhk"];
    const perKm = PER_KM[size] || PER_KM["2bhk"];
    const extraKm = Math.max(km - 30, 0);
    const transport = Math.min(extraKm, 470) * perKm + Math.max(km - 500, 0) * perKm * 0.75;
    const rows = [["Packing, loading & local move", lo, hi]];
    if (transport) rows.push(["Extra distance (beyond 30 km)", transport, transport]);
    addons.forEach(key => {
      const a = ADDONS[key];
      if (a) rows.push([a.label, a.calc(lo + transport, km), a.calc(hi + transport, km)]);
    });
    const low = rows.reduce((s, r) => s + r[1], 0), high = rows.reduce((s, r) => s + r[2], 0);
    return { rows, low, high, text: range(low, high) };
  }
  KM.estimate = (size, km, addons) => BANDS[size] ? estimate(size, km, addons) : null;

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
        const km = Number(data.get("distance")) || 0;
        const { rows, low, high } = estimate(data.get("size") || "2bhk", km, data.getAll("addons"));
        out.km.textContent = km.toLocaleString("en-IN") + " km";
        out.price.innerHTML = `${inr(low)} – ${inr(high)}<small>Estimate only · final price after free site visit · GST extra</small>`;
        out.list.innerHTML = rows.map(([l, a, b]) => `<li><span>${l}</span><span>${range(a, b)}</span></li>`).join("");
      };

      form.addEventListener("input", update);
      form.addEventListener("change", update);
      form.addEventListener("submit", e => e.preventDefault());
      update();
    }
  };
})();
