// finder.js — rendering, filtering, sorting and hash routing.
// One job: turn DEALS into the three pages and keep every control live.

const state = { q: "", store: "All stores", cat: "All categories", mindisc: 0, sort: "pct", onlyNew: false };

function cardHtml(d) {
  const p = discountPct(d);
  const vi = verdictInfo(d.v);
  return '<article class="card">' +
    '<h3>' + escapeHtml(d.name) + '</h3>' +
    '<div class="store">' + escapeHtml(d.store) + ' · ' + escapeHtml(d.cat) + '</div>' +
    '<div class="prices"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="was">' + money(d.usual) + '</span></div>' +
    '<div class="badges"><span class="badge b-off">' + p + '% OFF</span>' +
    '<span class="badge b-save">Save ' + money(savingUsd(d)) + '</span>' +
    '<span class="badge ' + vi.cls + '">' + d.v + '</span></div>' +
    '<p class="ev">' + escapeHtml(d.ev) + '</p>' +
    '<p class="meta">Checked ' + CHECKED_LABEL + ' · Source: ' + escapeHtml(d.src) + '</p>' +
    '<a class="buy" href="' + d.url + '" target="_blank" rel="noopener">View at ' + escapeHtml(d.store) + ' &nearr;</a>' +
    '</article>';
}

function sortDeals(list, mode) {
  const arr = list.slice();
  if (mode === "pct") arr.sort((a, b) => discountPct(b) - discountPct(a) || savingUsd(b) - savingUsd(a));
  else if (mode === "save") arr.sort((a, b) => savingUsd(b) - savingUsd(a));
  else if (mode === "price") arr.sort((a, b) => a.sale - b.sale);
  else if (mode === "newlow") arr.sort((a, b) => (b.v === "NEW LOW") - (a.v === "NEW LOW") || discountPct(b) - discountPct(a));
  return arr;
}

function filteredDeals() {
  const q = state.q.trim().toLowerCase();
  return DEALS.filter((d) => {
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q))) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (state.cat !== "All categories" && d.cat !== state.cat) return false;
    if (discountPct(d) < state.mindisc) return false;
    if (state.onlyNew && d.v !== "NEW LOW") return false;
    return true;
  });
}

function renderHome() {
  const list = sortDeals(filteredDeals(), state.sort);
  document.getElementById("grid").innerHTML = list.length
    ? list.map(cardHtml).join("")
    : '<p class="empty">No deals match those filters. Loosen the discount or clear the search.</p>';
  document.getElementById("count").textContent =
    "Showing " + list.length + " of " + DEALS.length + " verified deals" +
    (state.store !== "All stores" ? " · " + state.store : "") +
    (state.cat !== "All categories" ? " · " + state.cat : "") +
    (state.mindisc ? " · " + state.mindisc + "% off or more" : "") +
    (state.onlyNew ? " · NEW LOW only" : "");
}

function renderBest() {
  const min = parseInt(document.getElementById("best-mindisc").value, 10) || 0;
  const list = sortDeals(DEALS.filter((d) => discountPct(d) >= min), "newlow");
  document.getElementById("best-grid").innerHTML = list.map(cardHtml).join("");
  document.getElementById("best-count").textContent = list.length + " deals at " + min + "% off or more";
}

function renderComparePage() {
  renderCompare(compareGroups(DEALS), document.getElementById("cmp-q").value);
}

function showRoute(route) {
  const pages = { home: "page-home", best: "page-best", compare: "page-compare", method: "page-method" };
  for (const key in pages) {
    document.getElementById(pages[key]).hidden = key !== route;
  }
  document.querySelectorAll("nav.tabs a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
  if (route === "best") renderBest();
  if (route === "compare") renderComparePage();
}

function routeFromHash() {
  const h = location.hash.replace(/^#\/?/, "");
  if (h === "best") return "best";
  if (h === "compare") return "compare";
  if (h === "method") return "method";
  return "home";
}

function buildControls() {
  const storeSel = document.getElementById("store");
  const stores = ["All stores"].concat(Array.from(new Set(DEALS.map((d) => d.store))).sort());
  storeSel.innerHTML = stores.map((s) => '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + '</option>').join("");
  const chips = document.getElementById("chips");
  const cats = ["All categories"].concat(Array.from(new Set(DEALS.map((d) => d.cat))).sort());
  chips.innerHTML = cats.map((c) => '<button data-cat="' + escapeHtml(c) + '"' + (c === "All categories" ? ' class="on"' : "") + '>' + escapeHtml(c) + '</button>').join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    chips.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    renderHome();
  });
  document.getElementById("q").addEventListener("input", (e) => { state.q = e.target.value; renderHome(); });
  storeSel.addEventListener("change", (e) => { state.store = e.target.value; renderHome(); });
  document.getElementById("mindisc").addEventListener("change", (e) => { state.mindisc = parseInt(e.target.value, 10); renderHome(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderHome(); });
  document.getElementById("onlynew").addEventListener("change", (e) => { state.onlyNew = e.target.checked; renderHome(); });
  document.getElementById("best-mindisc").addEventListener("change", renderBest);
  document.getElementById("cmp-q").addEventListener("input", renderComparePage);
  window.addEventListener("hashchange", () => showRoute(routeFromHash()));
}

renderStats(computeStats(DEALS));
buildControls();
renderHome();
showRoute(routeFromHash());
