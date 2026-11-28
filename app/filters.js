// filters.js — one job: turn a list of deals plus the shopper's choices
// into the list that should be shown, in the order they asked for.

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingsOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function applyFilters(allDeals, state) {
  const query = state.query.trim().toLowerCase();
  const kept = allDeals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All stores" && deal.store !== state.store) return false;
    if (discountOf(deal) < state.minDiscount) return false;
    if (query) {
      const haystack = `${deal.title} ${deal.store} ${deal.category} ${deal.verdict}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
  return sortDeals(kept, state.sort);
}

export function sortDeals(list, sort) {
  const copy = [...list];
  switch (sort) {
    case "savings":
      return copy.sort((a, b) => savingsOf(b) - savingsOf(a));
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "name":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "discount":
    default:
      return copy.sort((a, b) => discountOf(b) - discountOf(a));
  }
}

export function categoriesOf(allDeals) {
  return ["All", ...new Set(allDeals.map((d) => d.category))];
}

export function storesOf(allDeals) {
  return ["All stores", ...new Set(allDeals.map((d) => d.store))];
}
