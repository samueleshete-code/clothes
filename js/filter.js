/* ==========================================================================
   FILTER.JS — products.html sidebar filters, sorting, pagination
   ========================================================================== */

const PAGE_SIZE = 12;
let currentPage = 1;

function initProductsPage() {
  const grid = document.querySelector("[data-grid]");
  if (!grid) return;

  const params = new URLSearchParams(location.search);
  const state = {
    category: params.get("category") ? [params.get("category")] : [],
    brands: [],
    colors: [],
    sizes: [],
    minRating: 0,
    maxPrice: 600,
    availability: "all",
    sort: "popular",
    query: params.get("q") || "",
  };

  const sidebar = document.querySelector("[data-filters]");
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="filter-block">
        <h4>Category</h4>
        ${CATEGORIES.map((c) => `
          <label class="filter-check"><input type="checkbox" value="${c.slug}" data-filter="category" ${state.category.includes(c.slug) ? "checked" : ""}> ${c.label}</label>`).join("")}
      </div>
      <div class="filter-block">
        <h4>Brand</h4>
        ${BRANDS.map((b) => `<label class="filter-check"><input type="checkbox" value="${b}" data-filter="brands"> ${b}</label>`).join("")}
      </div>
      <div class="filter-block">
        <h4>Price up to <span data-price-label>$${state.maxPrice}</span></h4>
        <input type="range" min="40" max="600" step="10" value="${state.maxPrice}" data-filter="maxPrice" class="range-slider">
      </div>
      <div class="filter-block">
        <h4>Color</h4>
        <div class="swatch-row">${COLORS.map((c) => `<span class="swatch" style="background:${c}" data-filter="colors" data-value="${c}" title="${COLOR_NAMES[c]}"></span>`).join("")}</div>
      </div>
      <div class="filter-block">
        <h4>Size</h4>
        <div class="size-row">${SIZES.map((s) => `<span class="size-pill" data-filter="sizes" data-value="${s}">${s}</span>`).join("")}</div>
      </div>
      <div class="filter-block">
        <h4>Rating</h4>
        ${[4, 3, 2].map((r) => `<label class="filter-check"><input type="radio" name="rating" value="${r}" data-filter="minRating"> ${starString(r)} & up</label>`).join("")}
        <label class="filter-check"><input type="radio" name="rating" value="0" data-filter="minRating" checked> Any rating</label>
      </div>
      <div class="filter-block">
        <h4>Availability</h4>
        <label class="filter-check"><input type="radio" name="avail" value="all" data-filter="availability" checked> All</label>
        <label class="filter-check"><input type="radio" name="avail" value="in" data-filter="availability"> In stock only</label>
      </div>
      <button class="btn btn--outline btn--block" data-clear-filters>Clear Filters</button>
    `;
  }

  function apply() {
    let list = PRODUCTS.slice();

    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.includes(q) || p.brand.toLowerCase().includes(q));
    }
    if (state.category.length) list = list.filter((p) => state.category.includes(p.category));
    if (state.brands.length) list = list.filter((p) => state.brands.includes(p.brand));
    if (state.colors.length) list = list.filter((p) => p.colors.some((c) => state.colors.includes(c)));
    if (state.sizes.length) list = list.filter((p) => p.sizes.some((s) => state.sizes.includes(s)));
    if (state.minRating) list = list.filter((p) => p.rating >= state.minRating);
    if (state.availability === "in") list = list.filter((p) => p.stock > 0);
    list = list.filter((p) => p.price <= state.maxPrice);

    switch (state.sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "newest": list.sort((a, b) => b.id - a.id); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "discount": list.sort((a, b) => b.discount - a.discount); break;
      default: list.sort((a, b) => b.reviews - a.reviews);
    }

    document.querySelector("[data-result-count]")?.replaceChildren(document.createTextNode(`${list.length} products`));

    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    currentPage = Math.min(currentPage, totalPages);
    const pageItems = list.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
    renderGrid(grid, pageItems);
    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    const el = document.querySelector("[data-pagination]");
    if (!el) return;
    if (totalPages <= 1) { el.innerHTML = ""; return; }
    let html = `<button data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>‹</button>`;
    for (let i = 1; i <= totalPages; i++) {
      html += `<button data-page="${i}" class="${i === currentPage ? "is-active" : ""}">${i}</button>`;
    }
    html += `<button data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>›</button>`;
    el.innerHTML = html;
    el.querySelectorAll("button").forEach((btn) => btn.addEventListener("click", () => {
      currentPage = Number(btn.dataset.page);
      apply();
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }

  sidebar?.addEventListener("input", (e) => {
    const f = e.target.dataset.filter;
    if (!f) return;
    if (f === "category" || f === "brands") {
      const box = e.target;
      const arr = state[f];
      if (box.checked) arr.push(box.value); else state[f] = arr.filter((v) => v !== box.value);
    } else if (f === "maxPrice") {
      state.maxPrice = Number(e.target.value);
      sidebar.querySelector("[data-price-label]").textContent = `$${state.maxPrice}`;
    } else if (f === "minRating") {
      state.minRating = Number(e.target.value);
    } else if (f === "availability") {
      state.availability = e.target.value;
    }
    currentPage = 1;
    apply();
  });

  sidebar?.addEventListener("click", (e) => {
    const swatch = e.target.closest("[data-filter='colors']");
    if (swatch) {
      swatch.classList.toggle("is-selected");
      const v = swatch.dataset.value;
      state.colors = state.colors.includes(v) ? state.colors.filter((c) => c !== v) : [...state.colors, v];
      currentPage = 1; apply();
    }
    const size = e.target.closest("[data-filter='sizes']");
    if (size) {
      size.classList.toggle("is-selected");
      const v = size.dataset.value;
      state.sizes = state.sizes.includes(v) ? state.sizes.filter((s) => s !== v) : [...state.sizes, v];
      currentPage = 1; apply();
    }
    if (e.target.matches("[data-clear-filters]")) {
      state.category = []; state.brands = []; state.colors = []; state.sizes = [];
      state.minRating = 0; state.maxPrice = 600; state.availability = "all";
      currentPage = 1;
      sidebar.querySelectorAll("input[type=checkbox]").forEach((i) => (i.checked = false));
      sidebar.querySelectorAll("input[type=radio][value='0'], input[type=radio][value='all']").forEach((i) => (i.checked = true));
      sidebar.querySelectorAll(".swatch, .size-pill").forEach((i) => i.classList.remove("is-selected"));
      sidebar.querySelector("[data-filter='maxPrice']").value = 600;
      sidebar.querySelector("[data-price-label]").textContent = "$600";
      apply();
    }
  });

  document.querySelectorAll("[data-sort]").forEach((sel) => sel.addEventListener("change", (e) => { state.sort = e.target.value; currentPage = 1; apply(); }));

  const topSearch = document.querySelector("[data-listing-search]");
  if (topSearch) {
    topSearch.value = state.query;
    topSearch.addEventListener("input", (e) => { state.query = e.target.value; currentPage = 1; apply(); });
  }

  apply();
}

document.addEventListener("DOMContentLoaded", initProductsPage);
