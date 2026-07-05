/* ==========================================================================
   APP.JS — shared behavior across every page
   ========================================================================== */

/* ---------- page transition curtain ---------- */
(function pageTransition() {
  const curtain = document.createElement("div");
  curtain.className = "page-transition entering";
  document.body.prepend(curtain);
  window.addEventListener("DOMContentLoaded", () => {
    requestAnimationFrame(() => curtain.classList.add("entering"));
    setTimeout(() => curtain.remove(), 550);
  });
  document.querySelectorAll('a[href$=".html"], a[href*=".html?"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      if (a.target === "_blank" || e.metaKey || e.ctrlKey) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("http")) return;
      e.preventDefault();
      const leave = document.createElement("div");
      leave.className = "page-transition leaving";
      document.body.appendChild(leave);
      setTimeout(() => { window.location.href = href; }, 420);
    });
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");

  /* ---------- sticky nav shadow ---------- */
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 10);
    }, { passive: true });
  }

  /* ---------- mobile menu ---------- */
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const overlay = document.querySelector(".overlay");
  const closeMenu = () => { mobileMenu?.classList.remove("is-open"); overlay?.classList.remove("is-open"); };
  hamburger?.addEventListener("click", () => { mobileMenu?.classList.add("is-open"); overlay?.classList.add("is-open"); });
  document.querySelector(".mobile-menu__close")?.addEventListener("click", closeMenu);
  overlay?.addEventListener("click", closeMenu);

  /* ---------- dark mode ---------- */
  const darkToggle = document.querySelector(".dark-toggle");
  const applyTheme = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("eth_theme", t);
  };
  applyTheme(localStorage.getItem("eth_theme") || "light");
  darkToggle?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* ---------- live search ---------- */
  const searchInput = document.querySelector("[data-search-input]");
  const searchResults = document.querySelector("[data-search-results]");
  if (searchInput && searchResults) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) { searchResults.classList.remove("is-open"); return; }
      const matches = PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
      ).slice(0, 6);
      searchResults.innerHTML = matches.length
        ? matches.map((p) => `
          <a href="product.html?id=${p.id}">
            <img src="${p.images[0]}" alt="">
            <span>${p.name}<br><small class="muted">${formatPrice(p.price)}</small></span>
          </a>`).join("")
        : `<div class="none">No products found for "${q}"</div>`;
      searchResults.classList.add("is-open");
    });
    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove("is-open");
      }
    });
  }

  /* ---------- back to top ---------- */
  const backTop = document.querySelector(".back-top");
  if (backTop) {
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("is-visible", window.scrollY > 500);
    }, { passive: true });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- button ripple ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });

  /* ---------- delegated add-to-cart / wishlist / quickview ---------- */
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-addcart]");
    if (addBtn) { addToCart(Number(addBtn.dataset.addcart)); }

    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wish);
      wishBtn.classList.toggle("is-active");
      wishBtn.classList.add("pop");
      setTimeout(() => wishBtn.classList.remove("pop"), 350);
    }

    const qvBtn = e.target.closest("[data-quickview]");
    if (qvBtn) openQuickView(Number(qvBtn.dataset.quickview));
  });

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".card, .fade-section").forEach((el) => io.observe(el));
  const observeNew = new MutationObserver(() => {
    document.querySelectorAll(".card:not(.in-view)").forEach((el) => io.observe(el));
  });
  const gridHost = document.querySelector("[data-grid]");
  if (gridHost) observeNew.observe(gridHost, { childList: true });

  /* ---------- newsletter form ---------- */
  document.querySelectorAll(".newsletter form, .footer form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      if (input && /\S+@\S+\.\S+/.test(input.value)) {
        showToast("You're subscribed! Welcome to the family.", "success");
        input.value = "";
      } else {
        showToast("Please enter a valid email address.", "error");
      }
    });
  });

  /* ---------- generic contact/review forms validation ---------- */
  document.querySelectorAll("form[data-validate]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const required = [...form.querySelectorAll("[required]")];
      const missing = required.some((f) => !f.value.trim());
      if (missing) { showToast("Please fill in all required fields.", "error"); return; }
      showToast(form.dataset.successMsg || "Submitted successfully.", "success");
      form.reset();
    });
  });

  updateNavBadges();
});

/* ---------- toast notifications ---------- */
function showToast(message, type = "") {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  wrap.appendChild(toast);
  setTimeout(() => { toast.style.opacity = "0"; toast.style.transition = ".3s"; setTimeout(() => toast.remove(), 300); }, 2600);
}

/* ---------- quick view modal ---------- */
function openQuickView(id) {
  const p = getProduct(id);
  if (!p) return;
  let overlay = document.querySelector(".modal-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) closeQuickView(); });
  }
  overlay.innerHTML = `
    <div class="quickview">
      <button class="icon-btn quickview__close" aria-label="Close">
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="quickview__img"><img src="${p.images[0]}" alt="${p.name}"></div>
      <div class="quickview__body">
        <p class="card__brand">${p.brand}</p>
        <h3 style="font-size:26px;margin:8px 0">${p.name}</h3>
        <p class="card__rating"><span class="stars">${starString(p.rating)}</span> <span class="muted">(${p.reviews} reviews)</span></p>
        <p class="card__price" style="margin:14px 0"><span class="price" style="font-size:22px">${formatPrice(p.price)}</span> ${p.oldPrice ? `<span class="price price--old">${formatPrice(p.oldPrice)}</span>` : ""}</p>
        <p class="muted" style="font-size:14px;line-height:1.7;margin-bottom:16px">${p.description}</p>
        <p class="eyebrow" style="margin-bottom:8px">Color</p>
        <div class="swatch-row">${p.colors.map((c, i) => `<span class="swatch ${i === 0 ? "is-selected" : ""}" style="background:${c}" data-swatch="${c}"></span>`).join("")}</div>
        <p class="eyebrow" style="margin-bottom:8px">Size</p>
        <div class="size-row">${p.sizes.map((s, i) => `<span class="size-pill ${i === 0 ? "is-selected" : ""}" data-size="${s}">${s}</span>`).join("")}</div>
        <div style="display:flex;gap:12px;margin-top:20px;align-items:center">
          <div class="qty-selector"><button data-qv-minus>−</button><input type="text" value="1" data-qv-qty readonly><button data-qv-plus>+</button></div>
          <button class="btn btn--primary" style="flex:1" data-qv-add>Add to Cart</button>
        </div>
        <a href="product.html?id=${p.id}" class="btn btn--outline btn--block" style="margin-top:12px">View Full Details</a>
      </div>
    </div>`;
  overlay.classList.add("is-open");
  document.body.style.overflow = "hidden";

  overlay.querySelector(".quickview__close").addEventListener("click", closeQuickView);
  let qty = 1, color = p.colors[0], size = p.sizes[0];
  overlay.querySelectorAll("[data-swatch]").forEach((el) => el.addEventListener("click", () => {
    overlay.querySelectorAll("[data-swatch]").forEach((s) => s.classList.remove("is-selected"));
    el.classList.add("is-selected"); color = el.dataset.swatch;
  }));
  overlay.querySelectorAll("[data-size]").forEach((el) => el.addEventListener("click", () => {
    overlay.querySelectorAll("[data-size]").forEach((s) => s.classList.remove("is-selected"));
    el.classList.add("is-selected"); size = el.dataset.size;
  }));
  const qtyInput = overlay.querySelector("[data-qv-qty]");
  overlay.querySelector("[data-qv-plus]").addEventListener("click", () => { qty++; qtyInput.value = qty; });
  overlay.querySelector("[data-qv-minus]").addEventListener("click", () => { qty = Math.max(1, qty - 1); qtyInput.value = qty; });
  overlay.querySelector("[data-qv-add]").addEventListener("click", () => { addToCart(p.id, { qty, color, size }); closeQuickView(); });
}
function closeQuickView() {
  document.querySelector(".modal-overlay")?.classList.remove("is-open");
  document.body.style.overflow = "";
}

/* ---------- flash sale countdown ---------- */
function startCountdown(el, hours = 30) {
  const end = Date.now() + hours * 3600 * 1000;
  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.querySelector("[data-h]").textContent = String(h).padStart(2, "0");
    el.querySelector("[data-m]").textContent = String(m).padStart(2, "0");
    el.querySelector("[data-s]").textContent = String(s).padStart(2, "0");
    if (diff > 0) requestAnimationFrame(() => setTimeout(tick, 1000));
  }
  tick();
}
