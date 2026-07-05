/* ==========================================================================
   PRODUCTS.JS — product data + shared rendering helpers
   Images use Picsum placeholder photography (seeded, so each product keeps
   a stable set of images). Swap these src values for real studio photography
   before launch — see README note in the delivery message.
   ========================================================================== */

const CATEGORIES = [
  { slug: "women-kemis",     label: "Women's Habesha Kemis" },
  { slug: "men-traditional", label: "Men's Traditional Wear" },
  { slug: "wedding",         label: "Wedding Collection" },
  { slug: "modern-habesha",  label: "Modern Habesha Fashion" },
  { slug: "kids",            label: "Children's Collection" },
  { slug: "scarves",         label: "Netela & Scarves" },
  { slug: "jewelry",         label: "Jewelry" },
  { slug: "shoes",           label: "Shoes" },
  { slug: "handmade",        label: "Handmade Products" },
  { slug: "accessories",     label: "Accessories" },
];

const BRANDS = ["Habesha House", "Zema Couture", "Tibeb Studio", "Adwa & Co.", "Netela Atelier", "Shega Luxe"];
const COLORS = ["#FFFFFF", "#C9A227", "#111111", "#7A1F2B", "#0F5132", "#D4AF7A"];
const COLOR_NAMES = { "#FFFFFF": "Ivory", "#C9A227": "Gold", "#111111": "Onyx", "#7A1F2B": "Wine", "#0F5132": "Emerald", "#D4AF7A": "Sand" };
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function img(seed, i) {
  return `https://picsum.photos/seed/${seed}-${i}/900/1150`;
}

function makeImages(seed, count) {
  return Array.from({ length: count }, (_, i) => img(seed, i + 1));
}

function pick(arr, n) {
  return arr.slice(0, n);
}

const RAW = [
  ["Habesha Kemis Royal Gold", "women-kemis", "A ceremonial kemis in handwoven cotton with a wide tibeb border woven in warm gold.", 189, 249],
  ["Modern White Habesha Dress", "modern-habesha", "A minimalist reinterpretation of the classic kemis with a slim tibeb trim at the hem.", 129, 159],
  ["Traditional Men's Gabi Set", "men-traditional", "Heavyweight handwoven gabi and matching trouser set for formal occasions.", 175, 210],
  ["Wedding Kemis Deluxe", "wedding", "Full-length bridal kemis with hand-embroidered tibeb panels and cape.", 340, 420],
  ["Cultural Embroidered Dress", "women-kemis", "Cotton kemis finished with dense cross-stitch embroidery across the yoke.", 165, 199],
  ["Premium Netela Collection", "scarves", "Sheer handwoven netela in fine cotton gauze with a woven tibeb edge.", 65, 85],
  ["Luxury Habesha Couple Set", "wedding", "Matching his-and-hers set for engagement ceremonies, hand-finished trims.", 410, 520],
  ["Traditional Children's Dress", "kids", "Scaled-down kemis for little ones, soft cotton with a delicate gold trim.", 55, 70],
  ["Handmade Ethiopian Shawl", "scarves", "Densely woven wool shawl with a bold geometric tibeb border.", 95, 120],
  ["Traditional Wedding Gown", "wedding", "Layered bridal gown in raw silk cotton with a beaded tibeb bodice.", 480, 590],
  ["Habesha Kemis Emerald Line", "women-kemis", "Kemis with an emerald-green tibeb border on natural cotton ground.", 175, 215],
  ["Men's Formal Kuta Suit", "men-traditional", "Tailored kuta jacket and trouser set for weddings and holidays.", 210, 260],
  ["Bridal Netela Veil", "wedding", "Fine gauze veil with hand-tied fringe and gold thread accents.", 88, 110],
  ["Kids Festival Kemis", "kids", "Bright, lightweight kemis for holidays like Timket and Meskel.", 60, 78],
  ["Habesha Kemis Wine Border", "women-kemis", "A deep wine tibeb border sets off this natural cotton kemis.", 180, 220],
  ["Men's Traditional Shirt", "men-traditional", "Handwoven cotton shirt with a narrow tibeb collar trim.", 95, 120],
  ["Cultural Two-Piece Set", "modern-habesha", "Cropped top and wrap skirt set with a modern silhouette.", 140, 170],
  ["Kids Traditional Suit", "kids", "Little boy's kuta-style suit for special occasions.", 68, 85],
  ["Habesha Kemis Sand Weave", "women-kemis", "Understated sand-toned tibeb on soft handwoven cotton.", 170, 205],
  ["Handwoven Table Runner Scarf Set", "handmade", "A netela-weave scarf gifted with a matching handwoven table runner.", 75, 95],
  ["Gold Filigree Cross Necklace", "jewelry", "Handcrafted silver necklace finished in gold, traditional Ethiopian filigree.", 85, 105],
  ["Habesha Silver Drop Earrings", "jewelry", "Fine filigree drop earrings in sterling silver.", 45, 60],
  ["Handwoven Leather Sandals", "shoes", "Soft leather sandals with a woven tibeb strap.", 70, 90],
  ["Men's Leather Cultural Shoes", "shoes", "Classic leather slip-ons finished with a tibeb-embossed insole.", 110, 135],
  ["Tibeb Pattern Clutch Bag", "accessories", "Structured clutch woven with a miniature tibeb motif.", 60, 75],
  ["Coffee Ceremony Gift Set", "handmade", "Handmade jebena, cups, and a woven mat for the traditional coffee ceremony.", 120, 150],
  ["Habesha Kemis Onyx Trim", "women-kemis", "Striking black tibeb border on bright white cotton.", 185, 225],
  ["Men's Wedding Gabi Cape", "wedding", "Ceremonial cape for grooms, hand-finished tibeb border on wool-cotton blend.", 230, 280],
  ["Modern Habesha Jumpsuit", "modern-habesha", "A contemporary jumpsuit silhouette with a tibeb waist panel.", 150, 185],
  ["Festival Netela Wrap", "scarves", "Lightweight wrap for Timket and Genna celebrations, fringed edge.", 58, 72],
];

const PRODUCTS = RAW.map((r, i) => {
  const [name, category, description, price, oldPrice] = r;
  const id = i + 1;
  const seed = `eth${id}`;
  const discount = Math.round(((oldPrice - price) / oldPrice) * 100);
  const rating = +(3.8 + ((id * 7) % 12) / 10).toFixed(1);
  const reviews = 8 + ((id * 17) % 180);
  const stock = (id * 13) % 40;
  return {
    id,
    sku: `ETH-${1000 + id}`,
    name,
    category,
    brand: BRANDS[id % BRANDS.length],
    description,
    material: id % 2 === 0 ? "100% handwoven cotton" : "Cotton-wool blend, hand-finished tibeb",
    price,
    oldPrice,
    discount,
    rating: Math.min(rating, 5),
    reviews,
    stock,
    isNew: id % 4 === 0,
    colors: pick(COLORS, 3 + (id % 3)),
    sizes: category === "shoes" || category === "jewelry" || category === "accessories" || category === "scarves" || category === "handmade"
      ? ["One Size"] : pick(SIZES, 4 + (id % 3)),
    images: makeImages(seed, 6),
    tags: [category, "ethiopian", "handmade", "traditional"],
    shipping: "Ships within 2–4 business days. Free shipping on orders over $150.",
    returns: "30-day returns on unworn items with tags attached.",
    care: "Hand wash cold, lay flat to dry, do not bleach.",
  };
});

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

function getRelated(product, count = 4) {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, count);
}

function formatPrice(n) {
  return `$${n.toFixed(2)}`;
}

function starString(rating) {
  const full = Math.round(rating);
  return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
}

function badgeHTML(p) {
  let out = "";
  if (p.discount > 0) out += `<span class="badge badge--sale">-${p.discount}%</span>`;
  if (p.isNew) out += `<span class="badge badge--new">New</span>`;
  return out;
}

function productCardHTML(p) {
  const wished = isWishlisted(p.id);
  return `
  <article class="card" data-id="${p.id}">
    <div class="card__media">
      ${badgeHTML(p)}
      <button class="icon-btn card__wish ${wished ? "is-active" : ""}" data-wish="${p.id}" aria-label="Toggle wishlist">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.2 2 4.5 5.7 4.1c2-.2 3.7.9 4.9 2.6C11.8 5 13.6 3.9 15.6 4.1c3.7.4 5.3 4.1 3.7 7.6C19.5 16.4 12 21 12 21z"/></svg>
      </button>
      <a href="product.html?id=${p.id}" class="card__imgwrap">
        <img class="card__img card__img--main" src="${p.images[0]}" alt="${p.name}" loading="lazy">
        <img class="card__img card__img--hover" src="${p.images[1]}" alt="${p.name}" loading="lazy">
      </a>
      <div class="card__quick">
        <button class="btn btn--ghost-light" data-quickview="${p.id}">Quick View</button>
      </div>
    </div>
    <div class="card__body">
      <p class="card__brand">${p.brand}</p>
      <h3 class="card__name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <p class="card__rating"><span class="stars">${starString(p.rating)}</span> <span class="muted">(${p.reviews})</span></p>
      <p class="card__price">
        <span class="price">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="price price--old">${formatPrice(p.oldPrice)}</span>` : ""}
      </p>
      <p class="card__stock ${p.stock === 0 ? "out" : ""}">${p.stock === 0 ? "Out of stock" : p.stock < 6 ? `Only ${p.stock} left` : "In stock"}</p>
      <button class="btn btn--primary card__add" data-addcart="${p.id}" ${p.stock === 0 ? "disabled" : ""}>Add to Cart</button>
    </div>
  </article>`;
}

function renderGrid(container, list) {
  if (!container) return;
  container.innerHTML = list.length
    ? list.map(productCardHTML).join("")
    : `<div class="empty-state"><p>No products match your filters.</p></div>`;
}
