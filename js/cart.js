/* ==========================================================================
   CART.JS — cart + wishlist state, persisted to localStorage
   ========================================================================== */

const LS_CART = "eth_cart";
const LS_WISH = "eth_wishlist";
const LS_RECENT = "eth_recent";
const SHIPPING_FLAT = 12;
const TAX_RATE = 0.0;
const COUPONS = { "HABESHA10": 0.10, "WELCOME15": 0.15, "TIBEB20": 0.20 };

function readLS(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeLS(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

function getCart() { return readLS(LS_CART, []); }
function saveCart(cart) { writeLS(LS_CART, cart); updateNavBadges(); }

function addToCart(productId, opts = {}) {
  const product = getProduct(productId);
  if (!product) return;
  const color = opts.color || product.colors[0];
  const size = opts.size || product.sizes[0];
  const qty = opts.qty || 1;
  const cart = getCart();
  const lineId = `${productId}-${color}-${size}`;
  const existing = cart.find((l) => l.lineId === lineId);
  if (existing) existing.qty += qty;
  else cart.push({ lineId, productId, color, size, qty, savedForLater: false });
  saveCart(cart);
  bumpCartIcon();
  showToast(`${product.name} added to cart`, "success");
}

function removeFromCart(lineId) {
  saveCart(getCart().filter((l) => l.lineId !== lineId));
}

function updateCartQty(lineId, qty) {
  const cart = getCart();
  const line = cart.find((l) => l.lineId === lineId);
  if (!line) return;
  line.qty = Math.max(1, qty);
  saveCart(cart);
}

function toggleSaveForLater(lineId) {
  const cart = getCart();
  const line = cart.find((l) => l.lineId === lineId);
  if (!line) return;
  line.savedForLater = !line.savedForLater;
  saveCart(cart);
}

function cartLines() { return getCart().filter((l) => !l.savedForLater); }
function savedLines() { return getCart().filter((l) => l.savedForLater); }

function cartCount() {
  return cartLines().reduce((sum, l) => sum + l.qty, 0);
}

function cartSubtotal() {
  return cartLines().reduce((sum, l) => {
    const p = getProduct(l.productId);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
}

function getWishlist() { return readLS(LS_WISH, []); }
function isWishlisted(id) { return getWishlist().includes(Number(id)); }
function toggleWishlist(id) {
  id = Number(id);
  let wish = getWishlist();
  const has = wish.includes(id);
  wish = has ? wish.filter((x) => x !== id) : [...wish, id];
  writeLS(LS_WISH, wish);
  updateNavBadges();
  showToast(has ? "Removed from wishlist" : "Added to wishlist", has ? "" : "success");
  return !has;
}

function addRecentlyViewed(id) {
  let recent = readLS(LS_RECENT, []).filter((x) => x !== id);
  recent.unshift(id);
  writeLS(LS_RECENT, recent.slice(0, 8));
}
function getRecentlyViewed(excludeId) {
  return readLS(LS_RECENT, []).filter((x) => x !== excludeId).map(getProduct).filter(Boolean);
}

function updateNavBadges() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    const n = cartCount();
    el.textContent = n;
    el.style.display = n > 0 ? "flex" : "none";
  });
  document.querySelectorAll("[data-wish-count]").forEach((el) => {
    const n = getWishlist().length;
    el.textContent = n;
    el.style.display = n > 0 ? "flex" : "none";
  });
}

function bumpCartIcon() {
  const badge = document.querySelector("[data-cart-count]");
  if (!badge) return;
  badge.classList.remove("bump");
  requestAnimationFrame(() => badge.classList.add("bump"));
}

document.addEventListener("DOMContentLoaded", updateNavBadges);
