// compare.js — same product, different stores. Groups deals by product
// name and keeps only products sold at 2+ stores, so shoppers can see
// who actually wins instead of trusting one store's badge.

function compareGroups(deals) {
  const byName = new Map();
  for (const d of deals) {
    if (!byName.has(d.name)) byName.set(d.name, []);
    byName.get(d.name).push(d);
  }
  const groups = [];
  for (const [name, list] of byName) {
    if (list.length < 2) continue;
    const sorted = list.slice().sort((a, b) => a.sale - b.sale);
    const cheapest = sorted[0].sale;
    const dearest = sorted[sorted.length - 1].sale;
    groups.push({
      name: name,
      cat: list[0].cat,
      rows: sorted,
      cheapest: cheapest,
      spread: Math.round((dearest - cheapest) * 100) / 100,
    });
  }
  groups.sort((a, b) => b.spread - a.spread);
  return groups;
}

function renderCompare(groups, query) {
  const wrap = document.getElementById("compare-list");
  if (!wrap) return;
  const q = (query || "").trim().toLowerCase();
  const shown = q
    ? groups.filter((g) => g.name.toLowerCase().includes(q) || g.cat.toLowerCase().includes(q))
    : groups;
  if (shown.length === 0) {
    wrap.innerHTML = '<p class="empty">No product sold at 2+ stores matches "' + escapeHtml(query) + '". Try "AirPods", "Dyson" or "Kindle".</p>';
    return;
  }
  wrap.innerHTML = shown.map((g) => {
    const rows = g.rows.map((d, i) => {
      const tag = i === 0
        ? '<span class="win">CHEAPEST</span>'
        : '<span class="lose">+' + money(d.sale - g.cheapest) + '</span>';
      return '<tr><td>' + escapeHtml(d.store) + '</td><td class="price">' + money(d.sale) + '</td>' +
        '<td class="was">' + money(d.usual) + '</td><td>' + discountPct(d) + '% off</td><td>' + tag + '</td>' +
        '<td><a href="' + d.url + '" target="_blank" rel="noopener">View at ' + escapeHtml(d.store) + ' &nearr;</a></td></tr>';
    }).join("");
    return '<section class="cmp"><h3>' + escapeHtml(g.name) + '</h3>' +
      '<p class="cmp-sub">' + escapeHtml(g.cat) + ' · ' + g.rows.length + ' stores · spread ' + money(g.spread) +
      ' between cheapest and dearest</p>' +
      '<table><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Discount</th><th></th><th></th></tr></thead><tbody>' +
      rows + '</tbody></table></section>';
  }).join("");
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
