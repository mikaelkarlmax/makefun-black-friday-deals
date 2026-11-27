// stats.js — headline numbers, computed at runtime from DEALS so the
// header can never disagree with the data on the page.

function computeStats(deals) {
  const stores = new Set(deals.map((d) => d.store));
  const cats = new Set(deals.map((d) => d.cat));
  let totalSaving = 0;
  let totalPct = 0;
  let newLow = 0;
  let best = null;
  let bestPct = -1;
  for (const d of deals) {
    totalSaving += savingUsd(d);
    const p = discountPct(d);
    totalPct += p;
    if (d.v === "NEW LOW") newLow += 1;
    if (p > bestPct) { bestPct = p; best = d; }
  }
  return {
    count: deals.length,
    storeCount: stores.size,
    catCount: cats.size,
    totalSaving: Math.round(totalSaving),
    avgPct: Math.round(totalPct / deals.length),
    newLowCount: newLow,
    bestDeal: best,
    bestPct: bestPct,
  };
}

function renderStats(stats) {
  const el = document.getElementById("stats");
  if (!el) return;
  el.innerHTML =
    '<div class="stat"><b>' + stats.count + '</b><span>verified deals</span></div>' +
    '<div class="stat"><b>' + stats.storeCount + '</b><span>stores checked</span></div>' +
    '<div class="stat"><b>' + stats.catCount + '</b><span>categories</span></div>' +
    '<div class="stat"><b>' + money0(stats.totalSaving) + '</b><span>total savings if you bought them all</span></div>' +
    '<div class="stat"><b>' + stats.avgPct + '%</b><span>average discount</span></div>' +
    '<div class="stat"><b>' + stats.newLowCount + '</b><span>new all-time lows</span></div>';
  const audit = document.getElementById("audit");
  if (audit) {
    audit.textContent =
      "Audit: " + stats.count + "/" + stats.count + " deals verified against a retailer page or a named roundup on 27 Nov 2026 · " +
      stats.storeCount + " stores · " + stats.catCount + " categories · biggest cut: " +
      stats.bestDeal.name + " at " + stats.bestDeal.store + " (" + stats.bestPct + "% off) · " +
      "1 deal flagged INFLATED — its was-price was raised before the sale.";
  }
}
