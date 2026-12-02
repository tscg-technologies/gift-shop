/* ==========================================================================
   Gifts Shop — Shared UI Components (Header, Footer, Cards, Modals, WhatsApp)
   ========================================================================== */

(function (global) {
  'use strict';

  const Store = global.GiftsShopStore;
  const esc = Store.escapeHTML;

  const ICONS = {
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartFilled: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    whatsapp: '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C8.82 3 3 8.82 3 16c0 2.31.61 4.56 1.77 6.55L3 29l6.63-1.74A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.06 0-4.08-.56-5.84-1.61l-.42-.25-3.93 1.03 1.05-3.83-.27-.44A10.6 10.6 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62zm5.82-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.53 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>'
  };

  function renderMediaFrame(src, alt, className = '', eager = false) {
    const loadingAttr = eager ? 'eager' : 'lazy';
    return `
      <div class="media-frame ${esc(className)}">
        <img src="${esc(src)}" alt="${esc(alt)}" loading="${loadingAttr}" onerror="this.closest('.media-frame').classList.add('is-broken')">
        <div class="media-frame__fallback" aria-hidden="true">
          ${ICONS.gift}
          <span>${esc(alt)}</span>
        </div>
      </div>
    `;
  }

  function renderProductCard(product) {
    const discount = Store.getDiscountPercent(product.price, product.mrp);
    const wishlisted = Store.isWishlisted(product.id);
    return `
      <article class="product-card" data-product-id="${esc(product.id)}">
        <div class="product-card__media media-frame">
          <a href="product.html?id=${encodeURIComponent(product.id)}" style="display:block;width:100%;height:100%;">
            <img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy" onerror="this.closest('.media-frame').classList.add('is-broken')">
          </a>
          <div class="media-frame__fallback" aria-hidden="true">
            ${ICONS.gift}
            <span>${esc(product.name)}</span>
          </div>
        </div>
        <div class="product-card__body">
          <div class="product-card__meta-row">
            <span class="product-card__cat">${esc(product.categoryLabel)}</span>
            <div class="product-card__inline-badges">
              ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
              ${product.personalizable ? `<span class="tag-badge">Personalizable</span>` : ''}
            </div>
          </div>
          <h3 class="product-card__title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${esc(product.name)}</a>
          </h3>
          <div class="product-card__rating">
            <span class="stars" aria-label="Rated ${product.rating} out of 5">★★★★★</span>
            <span>${product.rating.toFixed(1)} (${product.reviews})</span>
          </div>
          <div class="product-card__price-row">
            <span class="price-current">${Store.formatINR(product.price)}</span>
            ${product.mrp > product.price ? `<span class="price-mrp">${Store.formatINR(product.mrp)}</span>` : ''}
          </div>
          <div class="product-card__footer">
            <button type="button" class="btn btn--primary btn--sm btn--full js-add-to-cart" data-id="${esc(product.id)}">
              Add to Cart
            </button>
            <button type="button" class="card-circle-btn js-wishlist-toggle ${wishlisted ? 'is-wishlisted' : ''}" data-id="${esc(product.id)}" aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}" title="Wishlist">
              ${wishlisted ? ICONS.heartFilled : ICONS.heart}
            </button>
            <button type="button" class="card-circle-btn js-quick-view" data-id="${esc(product.id)}" aria-label="Quick view ${esc(product.name)}" title="Quick View">
              ${ICONS.eye}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderHeader(activePage) {
    const isActive = (name) => (activePage === name ? 'is-active' : '');
    return `
      <div class="demo-strip">
        Demo Storefront Notice: <strong>Gifts Shop</strong> — Complimentary Signature Gift Wrapping &amp; Free Demo Delivery above ₹1,499 across India · Code <strong>PLUM10</strong> for 10% Demo Privilege
      </div>
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="Gifts Shop Home">
            <span class="brand-logo__mark">${ICONS.gift}</span>
            <span class="brand-logo__text">
              <span class="brand-logo__name">Gifts Shop</span>
              <span class="brand-logo__tag">Curated Gifting India</span>
            </span>
          </a>

          <nav class="primary-nav" aria-label="Main Navigation">
            <div class="nav-item">
              <a href="index.html" class="nav-link ${isActive('home')}">Home</a>
            </div>
            <div class="nav-item">
              <a href="shop.html" class="nav-link ${isActive('shop')} ${isActive('product')}">
                Shop ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown" role="menu">
                <a href="shop.html" role="menuitem">Shop All Gifts</a>
                <a href="shop.html?filter=bestseller" role="menuitem">Bestselling Gifts</a>
                <a href="shop.html?category=personalized" role="menuitem">Personalized Collection</a>
                <a href="shop.html?category=gift-hampers" role="menuitem">Special Gift Hampers</a>
                <div class="nav-dropdown__divider"></div>
                <a href="cart.html" role="menuitem">Shopping Cart</a>
                <a href="checkout.html" role="menuitem">Checkout Demo</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="categories.html" class="nav-link ${isActive('categories')}">
                Categories ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown" role="menu">
                <a href="categories.html" role="menuitem">All Gift Categories</a>
                <a href="shop.html?occasion=birthday" role="menuitem">Birthday Gifts</a>
                <a href="shop.html?occasion=anniversary" role="menuitem">Anniversary Gifts</a>
                <a href="shop.html?occasion=wedding" role="menuitem">Wedding Gifts</a>
                <a href="shop.html?occasion=festival" role="menuitem">Festival Gifts</a>
                <a href="shop.html?occasion=corporate" role="menuitem">Corporate Gifts</a>
                <div class="nav-dropdown__divider"></div>
                <a href="wishlist.html" role="menuitem">My Wishlist</a>
                <a href="faq.html" role="menuitem">Gifting FAQ</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="about.html" class="nav-link ${isActive('about')}">About</a>
            </div>
            <div class="nav-item">
              <a href="contact.html" class="nav-link ${isActive('contact')}">Contact</a>
            </div>
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search gifts" title="Search">
              ${ICONS.search}
            </button>
            <a href="wishlist.html" class="icon-btn" aria-label="Wishlist" title="Wishlist">
              ${ICONS.heart}
              <span class="badge-count is-empty" id="header-wishlist-count">0</span>
            </a>
            <a href="cart.html" class="icon-btn" aria-label="Shopping Cart" title="Shopping Cart">
              ${ICONS.cart}
              <span class="badge-count is-empty" id="header-cart-count">0</span>
            </a>
            <button type="button" class="hamburger-btn" id="mobile-menu-open" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-backdrop" id="mobile-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-hidden="true" aria-label="Mobile Navigation">
        <div class="mobile-drawer__head">
          <span class="brand-logo__name" style="font-size:1.35rem;">Gifts Shop</span>
          <button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close menu">
            ${ICONS.close}
          </button>
        </div>
        <nav class="mobile-drawer__nav">
          <a href="index.html" class="mobile-nav-link ${isActive('home')}">Home</a>
          <a href="shop.html" class="mobile-nav-link ${isActive('shop')}">Shop All Gifts</a>
          <div class="mobile-sublinks">
            <a href="shop.html?filter=bestseller">Bestselling Gifts</a>
            <a href="shop.html?category=personalized">Personalized Collection</a>
            <a href="shop.html?category=gift-hampers">Special Gift Hampers</a>
          </div>
          <a href="categories.html" class="mobile-nav-link ${isActive('categories')}">Gift Categories</a>
          <div class="mobile-sublinks">
            <a href="shop.html?occasion=birthday">Birthday Gifts</a>
            <a href="shop.html?occasion=anniversary">Anniversary Gifts</a>
            <a href="shop.html?occasion=wedding">Wedding Gifts</a>
            <a href="shop.html?occasion=festival">Festival Gifts</a>
          </div>
          <a href="about.html" class="mobile-nav-link ${isActive('about')}">About Us</a>
          <a href="contact.html" class="mobile-nav-link ${isActive('contact')}">Contact Us</a>
          <a href="faq.html" class="mobile-nav-link ${isActive('faq')}">FAQ</a>
          <div class="mobile-drawer__quick">
            <a href="wishlist.html" class="btn btn--outline btn--sm">Wishlist (<span class="js-mobile-wish">0</span>)</a>
            <a href="cart.html" class="btn btn--primary btn--sm">Cart (<span class="js-mobile-cart">0</span>)</a>
          </div>
        </nav>
      </aside>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand-name">Gifts Shop</div>
              <p style="font-size:0.93rem;max-width:34ch;color:rgba(251,248,243,0.78);">
                An India-based fictional e-commerce gift studio crafting thoughtful hampers, personalized keepsakes, and celebratory moments wrapped in Royal Plum &amp; Champagne Gold.
              </p>
              <div class="social-row" aria-label="Demo Social Media Links">
                <a href="#social-instagram" class="social-link js-demo-social" data-network="Instagram" aria-label="Instagram (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
                </a>
                <a href="#social-facebook" class="social-link js-demo-social" data-network="Facebook" aria-label="Facebook (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="#social-pinterest" class="social-link js-demo-social" data-network="Pinterest" aria-label="Pinterest (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 17.5 11 11.5m0 0a2.5 2.5 0 1 1 4 2c-1.1.9-2.7.5-3.2-.7"/></svg>
                </a>
                <a href="#social-youtube" class="social-link js-demo-social" data-network="YouTube" aria-label="YouTube (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h3 class="footer-heading">Shop &amp; Occasions</h3>
              <ul class="footer-links">
                <li><a href="shop.html">Shop All Gifts</a></li>
                <li><a href="categories.html">Gift Categories</a></li>
                <li><a href="shop.html?occasion=birthday">Birthday Gifts</a></li>
                <li><a href="shop.html?occasion=anniversary">Anniversary Gifts</a></li>
                <li><a href="shop.html?occasion=wedding">Wedding Gifts</a></li>
                <li><a href="shop.html?occasion=festival">Festival Gifts</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Customer Care</h3>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="wishlist.html">My Wishlist</a></li>
                <li><a href="cart.html">Shopping Cart</a></li>
                <li><a href="checkout.html">Checkout Demo</a></li>
                <li><a href="faq.html">FAQ &amp; Delivery Info</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Demo Studio Details</h3>
              <ul class="footer-contact-list">
                <li><strong>Address:</strong> 42 Champagne Arcade, 100 Feet Road, Indiranagar, Bengaluru 560038, India (Demo)</li>
                <li><strong>Phone:</strong> +91 98765 00000 (Demo)</li>
                <li><strong>Email:</strong> hello@giftsshop-demo.in</li>
                <li><strong>Hours:</strong> Mon – Sat, 10:00 AM – 7:00 PM IST</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; 2026 Gifts Shop. All rights reserved. Fictional E-commerce Demo Website.</p>
            <p>Crafted with Royal Plum &amp; Champagne Gold · Demo Content Only</p>
          </div>
        </div>
      </footer>
    `;
  }

  function renderGlobalOverlays() {
    return `
      <!-- Search Modal -->
      <div class="modal-overlay" id="search-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="search-modal-title">
        <div class="modal-dialog">
          <button type="button" class="modal-close" id="close-search-modal" aria-label="Close search">${ICONS.close}</button>
          <span class="eyebrow">Quick Search</span>
          <h2 id="search-modal-title" style="font-size:1.8rem;margin-bottom:0.85rem;">Find a Thoughtful Gift</h2>
          <div class="shop-search-wrap">
            ${ICONS.search}
            <input type="search" id="global-search-input" placeholder="Search mugs, hampers, birthday, watches, engraved..." autocomplete="off">
          </div>
          <div class="search-results-list" id="global-search-results"></div>
        </div>
      </div>

      <!-- Product Quick View Modal -->
      <div class="modal-overlay" id="quickview-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="qv-title">
        <div class="modal-dialog">
          <button type="button" class="modal-close" id="close-qv-modal" aria-label="Close quick view">${ICONS.close}</button>
          <div id="quickview-body"></div>
        </div>
      </div>

      <!-- Toast Container -->
      <div class="toast-stack" id="toast-stack" aria-live="polite" aria-atomic="true"></div>

      <!-- Mandatory Floating WhatsApp Button -->
      <div class="whatsapp-float">
        <span class="whatsapp-float__tooltip">Chat with us</span>
        <a
          href="https://wa.me/919876500000?text=Hello%20Gifts%20Shop%2C%20I%20would%20like%20assistance%20with%20a%20demo%20gift%20selection."
          target="_blank"
          rel="noopener noreferrer"
          class="whatsapp-float__btn"
          aria-label="Chat with us on WhatsApp (Demo)"
          title="Chat with us"
        >
          ${ICONS.whatsapp}
        </a>
      </div>
    `;
  }

  function mountShell(activePage) {
    const headerHost = document.getElementById('app-header');
    const footerHost = document.getElementById('app-footer');
    if (headerHost) headerHost.innerHTML = renderHeader(activePage);
    if (footerHost) footerHost.innerHTML = renderFooter();

    if (!document.getElementById('search-modal')) {
      document.body.insertAdjacentHTML('beforeend', renderGlobalOverlays());
    }
  }

  global.GiftsShopUI = {
    ICONS,
    renderMediaFrame,
    renderProductCard,
    mountShell
  };
})(window);
