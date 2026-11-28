// render.js — one job: turn deals into DOM. Nothing here fetches anything;
// every card is built from the data in deals.js.

import { discountOf, savingsOf } from "./filters.js";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function verdictLabel(verdict) {
  switch (verdict) {
    case "all-time low":
      return "★ All-time low";
    case "strong price":
      return "Strong price";
    case "solid deal":
      return "Solid deal";
    case "routine sale":
      return "Routine sale";
    default:
      return verdict;
  }
}

function checkedLabel(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
}

export function dealCard(deal) {
  const card = document.createElement("article");
  card.className = "card";

  const top = document.createElement("div");
  top.className = "card-top";
  const store = document.createElement("span");
  store.className = "store";
  store.textContent = deal.store;
  const category = document.createElement("span");
  category.className = "category";
  category.textContent = deal.category;
  top.append(store, category);

  const title = document.createElement("h2");
  title.textContent = deal.title;

  const prices = document.createElement("div");
  prices.className = "price-row";
  const now = document.createElement("span");
  now.className = "now";
  now.textContent = money.format(deal.price);
  const was = document.createElement("span");
  was.className = "was";
  was.textContent = money.format(deal.was);
  const off = document.createElement("span");
  off.className = "off";
  off.textContent = `-${discountOf(deal)}%`;
  const save = document.createElement("span");
  save.className = "save";
  save.textContent = `Save ${money.format(savingsOf(deal))}`;
  prices.append(now, was, off, save);

  const verdict = document.createElement("span");
  verdict.className = `verdict ${deal.verdict.replace(/ /g, "-")}`;
  verdict.textContent = verdictLabel(deal.verdict);

  const evidence = document.createElement("p");
  evidence.className = "evidence";
  evidence.textContent = deal.evidence;

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = `Checked ${checkedLabel(deal.checked)} · Source: ${deal.source}`;

  const link = document.createElement("a");
  link.className = "store-link";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = `View at ${deal.store} ↗`;

  card.append(top, title, prices, verdict, evidence, meta, link);
  return card;
}

export function renderDeals(grid, shownDeals) {
  grid.replaceChildren(...shownDeals.map(dealCard));
}

export function renderStats(statsEl, allDeals) {
  const totalSaved = allDeals.reduce((sum, d) => sum + savingsOf(d), 0);
  const avgOff = Math.round(
    allDeals.reduce((sum, d) => sum + discountOf(d), 0) / allDeals.length,
  );
  const lows = allDeals.filter((d) => d.verdict === "all-time low").length;
  const items = [
    [`${allDeals.length}`, "deals checked"],
    [`${avgOff}%`, "avg. discount"],
    [money.format(totalSaved), "total savings"],
    [`${lows}`, "all-time lows"],
  ];
  statsEl.replaceChildren(
    ...items.map(([value, label]) => {
      const wrap = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      wrap.append(dt, dd);
      return wrap;
    }),
  );
}

export function renderResultsLine(lineEl, shown, total, state) {
  const parts = [`Showing ${shown} of ${total} deals`];
  if (state.query) parts.push(`for “${state.query}”`);
  if (state.category !== "All") parts.push(`in ${state.category}`);
  if (state.store !== "All stores") parts.push(`at ${state.store}`);
  if (state.minDiscount > 0) parts.push(`at least ${state.minDiscount}% off`);
  lineEl.textContent = parts.join(" ") + ".";
}
