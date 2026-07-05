/* ==========================================================================
   SLIDER.JS — hero slider, testimonial track, product gallery + 360 viewer
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initHeroSlider();
  initTestimonialTrack();
  initProductGallery();
});

/* ---------- hero slider ---------- */
function initHeroSlider() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const slides = [...hero.querySelectorAll(".hero__slide")];
  const dotsWrap = hero.querySelector(".hero__dots");
  if (!slides.length) return;
  let index = 0;
  dotsWrap.innerHTML = slides.map((_, i) => `<button data-dot="${i}" class="${i === 0 ? "is-active" : ""}"></button>`).join("");
  const dots = [...dotsWrap.querySelectorAll("button")];

  function show(i) {
    slides.forEach((s, idx) => s.classList.toggle("is-active", idx === i));
    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === i));
    index = i;
  }
  dots.forEach((d) => d.addEventListener("click", () => show(Number(d.dataset.dot))));
  setInterval(() => show((index + 1) % slides.length), 5500);
}

/* ---------- testimonials horizontal track ---------- */
function initTestimonialTrack() {
  const track = document.querySelector(".t-track");
  if (!track) return;
  const cards = [...track.children];
  let i = 0;
  const visible = () => (window.innerWidth <= 760 ? 1 : window.innerWidth <= 980 ? 2 : 3);
  document.querySelector("[data-t-next]")?.addEventListener("click", () => {
    i = Math.min(i + 1, cards.length - visible());
    scrollTrack();
  });
  document.querySelector("[data-t-prev]")?.addEventListener("click", () => {
    i = Math.max(i - 1, 0);
    scrollTrack();
  });
  function scrollTrack() {
    const cardWidth = cards[0].getBoundingClientRect().width + 26;
    track.style.transform = `translateX(-${i * cardWidth}px)`;
    track.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
  }
}

/* ---------- product gallery: thumbnails, hover zoom, 360 simulation ---------- */
function initProductGallery() {
  const gallery = document.querySelector("[data-gallery]");
  if (!gallery) return;
  const mainImg = gallery.querySelector("[data-gallery-main]");
  const thumbs = [...gallery.querySelectorAll("[data-gallery-thumb]")];
  const zoomLens = gallery.querySelector("[data-zoom-lens]");
  const view360Btn = document.querySelector("[data-view-360]");

  thumbs.forEach((t) => t.addEventListener("click", () => {
    thumbs.forEach((x) => x.classList.remove("is-active"));
    t.classList.add("is-active");
    mainImg.src = t.dataset.full;
  }));

  const stage = gallery.querySelector("[data-gallery-stage]");
  stage?.addEventListener("mousemove", (e) => {
    const rect = stage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    mainImg.style.transformOrigin = `${x}% ${y}%`;
    mainImg.style.transform = "scale(1.9)";
  });
  stage?.addEventListener("mouseleave", () => { mainImg.style.transform = "scale(1)"; });

  /* 360 simulation: drag left/right cycles through the product's image set */
  if (view360Btn) {
    let active = false, startX = 0, frame = 0;
    const frames = thumbs.map((t) => t.dataset.full);
    view360Btn.addEventListener("click", () => {
      active = !active;
      view360Btn.classList.toggle("is-active", active);
      showToast(active ? "360° view enabled — drag the image to rotate" : "360° view disabled", "success");
    });
    stage?.addEventListener("mousedown", (e) => { if (!active) return; startX = e.clientX; });
    stage?.addEventListener("mousemove", (e) => {
      if (!active || e.buttons !== 1) return;
      const delta = e.clientX - startX;
      if (Math.abs(delta) > 40) {
        frame = (frame + (delta > 0 ? 1 : -1) + frames.length) % frames.length;
        mainImg.src = frames[frame];
        startX = e.clientX;
      }
    });
  }
}
