/* ==========================================================================
   FOOTER.JS — shared footer markup, injected into #footer-mount
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const mount = document.getElementById("footer-mount");
  if (!mount) return;
  mount.innerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="tibeb" style="margin-bottom:50px;opacity:.5"></div>
      <div class="footer-grid">
        <div>
          <span class="footer-logo">Habesha<span>House</span></span>
          <p class="about">Handwoven Ethiopian traditional clothing, made by artisan cooperatives across Ethiopia and delivered to your door — heritage tailored for a modern wardrobe.</p>
          <div class="social-row">
            <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M15 8h2V5h-2a4 4 0 00-4 4v2H9v3h2v7h3v-7h2.5l.5-3H14V9a1 1 0 011-1z"/></svg></a>
            <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M14 3a5 5 0 005 5v3a8 8 0 01-5-1.7V15a5 5 0 11-5-5v3a2 2 0 102 2V3z"/></svg></a>
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="products.html?category=women-kemis">Women's Kemis</a></li>
            <li><a href="products.html?category=men-traditional">Men's Traditional</a></li>
            <li><a href="products.html?category=wedding">Wedding Collection</a></li>
            <li><a href="products.html?category=kids">Kids Collection</a></li>
            <li><a href="products.html">Sale Items</a></li>
          </ul>
        </div>
        <div>
          <h4>Customer Service</h4>
          <ul>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="contact.html">Shipping Info</a></li>
            <li><a href="contact.html">Returns & Exchanges</a></li>
            <li><a href="contact.html">FAQ</a></li>
            <li><a href="cart.html">Track Order</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">Our Story</a></li>
            <li><a href="about.html">Our Artisans</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4>Visit Us</h4>
          <ul>
            <li>Bole Road, Addis Ababa, Ethiopia</li>
            <li>+251 91 234 5678</li>
            <li>hello@habeshahouse.com</li>
            <li>Mon–Sat, 9:00–18:00 EAT</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Habesha House. All rights reserved.</span>
        <span>Handwoven with care in Ethiopia 🇪🇹</span>
      </div>
    </div>
  </footer>`;
});
