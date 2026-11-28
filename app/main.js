// main.js — one job: wire the page together. It reads the shopper's
// controls (and the URL, so a filtered view can be shared), asks filters.js
// for the matching deals, and asks render.js to draw them.

import { deals } from "./deals.js";
import { applyFilters, categoriesOf, storesOf } from "./filters.js";
import { renderDeals, renderStats, renderResultsLine } from "./render.js";

const grid = document.getElementById("deal-grid");
const statsEl = document.getElementById("stats");
const lineEl = document.getElementById("results-line");
const emptyEl = document.getElementById("empty");
const searchInput = document.getElementById("search");
const chipsEl = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const resetButton = document.getElementById("reset");

const params = new URLSearchParams(location.search);
const state = {
  query: params.get("q") ?? "",
  category: params.get("cat") ?? "All",
  store: params.get("store") ?? "All stores",
  minDiscount: Number(params.get("min") ?? 0) || 0,
  sort: params.get("sort") ?? "discount",
};

function buildChips() {
  chipsEl.replaceChildren(
    ...categoriesOf(deals).map((category) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = category;
      chip.setAttribute("aria-pressed", String(state.category === category));
      chip.addEventListener("click", () => {
        state.category = category;
        refresh();
      });
      return chip;
    }),
  );
}

function buildStoreOptions() {
  storeSelect.replaceChildren(
    ...storesOf(deals).map((store) => {
      const option = document.createElement("option");
      option.value = store;
      option.textContent = store;
      return option;
    }),
  );
}

function syncControls() {
  searchInput.value = state.query;
  storeSelect.value = state.store;
  discountSelect.value = String(state.minDiscount);
  sortSelect.value = state.sort;
  for (const chip of chipsEl.children) {
    chip.setAttribute("aria-pressed", String(chip.textContent === state.category));
  }
}

function refresh() {
  const shown = applyFilters(deals, state);
  renderDeals(grid, shown);
  renderResultsLine(lineEl, shown.length, deals.length, state);
  emptyEl.hidden = shown.length > 0;
  syncControls();
  const next = new URLSearchParams();
  if (state.query) next.set("q", state.query);
  if (state.category !== "All") next.set("cat", state.category);
  if (state.store !== "All stores") next.set("store", state.store);
  if (state.minDiscount > 0) next.set("min", String(state.minDiscount));
  if (state.sort !== "discount") next.set("sort", state.sort);
  const query = next.toString();
  history.replaceState(null, "", query ? `?${query}` : location.pathname);
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  refresh();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  refresh();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  refresh();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  refresh();
});
resetButton.addEventListener("click", () => {
  state.query = "";
  state.category = "All";
  state.store = "All stores";
  state.minDiscount = 0;
  state.sort = "discount";
  refresh();
});

buildChips();
buildStoreOptions();
renderStats(statsEl, deals);
refresh();
