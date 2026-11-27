// verdict.js — deal math and verdict logic. One job: turn a deal's two
// prices into a discount percentage, a dollar saving, and a verdict label.

function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

function savingUsd(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function money0(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

// Verdicts are stored on the deal (researched by hand); this only maps
// a verdict to its display class and short explanation for the card.
const VERDICT_INFO = {
  "NEW LOW": { cls: "v-newlow", note: "Lowest price tracked" },
  "STRONG": { cls: "v-strong", note: "Genuine big cut" },
  "ROUTINE": { cls: "v-routine", note: "Small or matched cut" },
  "INFLATED": { cls: "v-inflated", note: "Was-price looks raised" },
};

function verdictInfo(v) {
  return VERDICT_INFO[v] || VERDICT_INFO["ROUTINE"];
}
