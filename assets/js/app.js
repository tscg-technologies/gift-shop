/* ==========================================================================
   Gifts Shop — Application Logic & Page Controllers
   ========================================================================== */

(function (global) {
  'use strict';

  const Data = global.GiftsShopData;
  const Store = global.GiftsShopStore;
  const UI = global.GiftsShopUI;
  const esc = Store.escapeHTML;

  function showToast(message) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span style="color:var(--color-accent);display:inline-flex;">${UI.ICONS.gift}</span><span>${esc(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 200ms ease, transform 200ms ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function syncBadges() {
    const cartCount = Store.getCartCount();
    const wishCount = Store.getWishlistCount();

    const cartBadge = document.getElementById('header-cart-count');
    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.classList.toggle('is-empty', cartCount === 0);
    }

    const wishBadge = document.getElementById('header-wishlist-count');
    if (wishBadge) {
      wishBadge.textContent = wishCount;
      wishBadge.classList.toggle('is-empty', wishCount === 0);
    }

    document.querySelectorAll('.js-mobile-cart').forEach((el) => (el.textContent = cartCount));
    document.querySelectorAll('.js-mobile-wish').forEach((el) => (el.textContent = wishCount));

    // Sync wishlist heart buttons across cards
    document.querySelectorAll('.js-wishlist-toggle').forEach((btn) => {
      const id = btn.dataset.id;
      const active = Store.isWishlisted(id);
      btn.classList.toggle('is-wishlisted', active);
      btn.setAttribute('aria-label', active ? 'Remove from wishlist' : 'Add to wishlist');
      btn.innerHTML = active ? UI.ICONS.heartFilled : UI.ICONS.heart;
    });
  }

  /* ---------- Sticky Header Scroll State & Mobile Menu ---------- */
  function initHeaderBehaviors() {
    const header = document.getElementById('site-header');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawer(false);
        closeModal('search-modal');
        closeModal('quickview-modal');
      }
    });
  }

  /* ---------- Modals (Search & Quick View) ---------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-overlay.is-open') && !document.querySelector('.mobile-drawer.is-open')) {
      document.body.style.overflow = '';
    }
  }

  function initSearchModal() {
    const openBtn = document.getElementById('open-search-btn');
    const closeBtn = document.getElementById('close-search-modal');
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('global-search-input');
    const resultsBox = document.getElementById('global-search-results');

    function renderSearchResults(query) {
      if (!resultsBox) return;
      const q = query.trim().toLowerCase();
      const matches = q
        ? Data.PRODUCTS.filter((p) =>
            [p.name, p.categoryLabel, p.shortDesc, p.occasions.join(' ')].join(' ').toLowerCase().includes(q)
          )
        : Data.PRODUCTS.slice(0, 5);

      if (matches.length === 0) {
        resultsBox.innerHTML = `<p style="padding:1rem;color:var(--color-text-muted);text-align:center;">No gifts matched "${esc(query)}". Try "mug", "hamper", "watch", or "birthday".</p>`;
        return;
      }

      resultsBox.innerHTML = matches
        .slice(0, 7)
        .map(
          (p) => `
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="search-result-row">
            ${UI.renderMediaFrame(p.image, p.name)}
            <div style="flex:1;min-width:0;">
              <div style="font-weight:700;color:var(--color-primary);">${esc(p.name)}</div>
              <div style="font-size:0.82rem;color:var(--color-text-muted);">${esc(p.categoryLabel)}</div>
            </div>
            <div style="font-weight:700;color:var(--color-primary);">${Store.formatINR(p.price)}</div>
          </a>
        `
        )
        .join('');

      if (q) {
        resultsBox.innerHTML += `<a href="shop.html?q=${encodeURIComponent(query.trim())}" class="btn btn--outline btn--sm" style="margin-top:0.5rem;">View all results in Shop</a>`;
      }
    }

    if (openBtn) {
      openBtn.addEventListener('click', () => {
        renderSearchResults(input ? input.value : '');
        openModal('search-modal');
        setTimeout(() => input && input.focus(), 80);
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal('search-modal'));
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal('search-modal');
      });
    }
    if (input) {
      input.addEventListener('input', () => renderSearchResults(input.value));
    }
  }

  function openQuickView(productId) {
    const product = Store.getProductById(productId);
    const body = document.getElementById('quickview-body');
    if (!product || !body) return;
    const discount = Store.getDiscountPercent(product.price, product.mrp);
    const wishlisted = Store.isWishlisted(product.id);

    body.innerHTML = `
      <div class="quickview-grid">
        ${UI.renderMediaFrame(product.image, product.name, 'product-gallery__main')}
        <div>
          <span class="eyebrow">${esc(product.categoryLabel)}</span>
          <h2 id="qv-title" style="font-size:1.85rem;margin-bottom:0.45rem;">${esc(product.name)}</h2>
          <div class="product-card__rating" style="margin-bottom:0.7rem;">
            <span class="stars">★★★★★</span>
            <span>${product.rating.toFixed(1)} (${product.reviews} demo reviews)</span>
          </div>
          <div class="product-card__price-row" style="margin-bottom:0.85rem;">
            <span class="price-current" style="font-size:1.45rem;">${Store.formatINR(product.price)}</span>
            ${product.mrp > product.price ? `<span class="price-mrp">${Store.formatINR(product.mrp)}</span>` : ''}
            ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
          </div>
          <p style="color:var(--color-text-muted);font-size:0.95rem;margin-bottom:1.1rem;">${esc(product.description)}</p>
          <p style="font-size:0.85rem;color:var(--color-primary);background:var(--color-primary-soft);padding:0.6rem 0.85rem;border-radius:8px;margin-bottom:1.15rem;">
            <strong>Packaging:</strong> ${esc(product.packaging)}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <button type="button" class="btn btn--primary js-add-to-cart" data-id="${esc(product.id)}">Add to Cart</button>
            <button type="button" class="btn btn--outline js-wishlist-toggle ${wishlisted ? 'is-wishlisted' : ''}" data-id="${esc(product.id)}">
              ${wishlisted ? 'Wishlisted' : 'Save to Wishlist'}
            </button>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn--soft">Full Details</a>
          </div>
        </div>
      </div>
    `;
    openModal('quickview-modal');
  }

  function initQuickViewModal() {
    const closeBtn = document.getElementById('close-qv-modal');
    const modal = document.getElementById('quickview-modal');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal('quickview-modal'));
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal('quickview-modal');
      });
    }
  }

  /* ---------- Global Click Delegation ---------- */
  function initGlobalDelegation() {
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.js-add-to-cart');
      if (addBtn) {
        const id = addBtn.dataset.id;
        const qty = parseInt(addBtn.dataset.qty || '1', 10) || 1;
        const noteInput = document.getElementById('product-custom-note');
        const note = noteInput && addBtn.dataset.useNote === 'true' ? noteInput.value : '';
        if (Store.addToCart(id, qty, note)) {
          const p = Store.getProductById(id);
          showToast(`Added "${p ? p.name : 'Gift'}" to your cart.`);
        }
        return;
      }

      const wishBtn = e.target.closest('.js-wishlist-toggle');
      if (wishBtn) {
        const id = wishBtn.dataset.id;
        const added = Store.toggleWishlist(id);
        const p = Store.getProductById(id);
        showToast(added ? `Saved "${p ? p.name : 'Gift'}" to wishlist.` : `Removed "${p ? p.name : 'Gift'}" from wishlist.`);
        if (wishBtn.classList.contains('btn')) {
          wishBtn.textContent = added ? 'Wishlisted' : 'Save to Wishlist';
        }
        return;
      }

      const qvBtn = e.target.closest('.js-quick-view');
      if (qvBtn) {
        openQuickView(qvBtn.dataset.id);
        return;
      }

      const faqTrigger = e.target.closest('.faq-trigger');
      if (faqTrigger) {
        const item = faqTrigger.closest('.faq-item');
        const panel = item && item.querySelector('.faq-panel');
        if (!item || !panel) return;
        const isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        faqTrigger.setAttribute('aria-expanded', String(!isOpen));
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : '0px';
        return;
      }

      const socialLink = e.target.closest('.js-demo-social');
      if (socialLink) {
        e.preventDefault();
        showToast(`${socialLink.dataset.network} link is a fictional demo preview.`);
      }
    });
  }

  /* ---------- Newsletter Form ---------- */
  function initNewsletterForms() {
    document.querySelectorAll('.js-newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const feedback = form.parentElement.querySelector('.js-newsletter-feedback');
        const val = emailInput ? emailInput.value.trim() : '';
        if (!val || !val.includes('@')) {
          if (feedback) {
            feedback.textContent = 'Please enter a valid demo email address.';
            feedback.classList.add('is-error');
          }
          return;
        }
        if (feedback) {
          feedback.textContent = `Thank you! ${val} is subscribed to Gifts Shop demo updates. Use code PLUM10 at cart.`;
          feedback.classList.remove('is-error');
        }
        form.reset();
        showToast('Subscribed to Gifts Shop demo newsletter!');
      });
    });
  }

  /* ---------- Page Initializers ---------- */
  function renderFaqItems(faqs) {
    return faqs
      .map(
        (faq, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${esc(faq.question)}</span>
          ${UI.ICONS.chevronDown}
        </button>
        <div class="faq-panel" style="${idx === 0 ? 'max-height:240px;' : ''}">
          <div class="faq-panel__inner">${esc(faq.answer)}</div>
        </div>
      </div>
    `
      )
      .join('');
  }

  function initHomePage() {
    const occHost = document.getElementById('home-occasions-grid');
    if (occHost) {
      occHost.innerHTML = Data.OCCASIONS.map(
        (occ) => `
        <a href="shop.html?occasion=${encodeURIComponent(occ.id)}" class="occasion-card">
          ${UI.renderMediaFrame(occ.image, occ.name)}
          <div class="occasion-card__body">
            <span class="occasion-card__title">${esc(occ.name)}</span>
            <span class="occasion-card__meta">${esc(occ.subtitle)}</span>
          </div>
        </a>
      `
      ).join('');
    }

    const catHost = document.getElementById('home-categories-grid');
    if (catHost) {
      catHost.innerHTML = Data.CATEGORIES.map(
        (cat) => `
        <a href="shop.html?category=${encodeURIComponent(cat.id)}" class="category-card">
          ${UI.renderMediaFrame(cat.image, cat.name)}
          <div class="category-card__body">
            <span class="category-card__title">${esc(cat.name)}</span>
            <span class="category-card__meta">${esc(cat.subtitle)}</span>
          </div>
        </a>
      `
      ).join('');
    }

    const bestHost = document.getElementById('home-bestsellers-grid');
    if (bestHost) {
      const best = Data.PRODUCTS.filter((p) => p.bestseller).slice(0, 8);
      bestHost.innerHTML = best.map(UI.renderProductCard).join('');
    }

    const persHost = document.getElementById('home-personalized-grid');
    if (persHost) {
      const pers = Data.PRODUCTS.filter((p) => p.collection === 'personalized').slice(0, 4);
      persHost.innerHTML = pers.map(UI.renderProductCard).join('');
    }

    const hamperHost = document.getElementById('home-hampers-grid');
    if (hamperHost) {
      const hampers = Data.PRODUCTS.filter((p) => p.collection === 'hampers').slice(0, 4);
      hamperHost.innerHTML = hampers.map(UI.renderProductCard).join('');
    }

    const testHost = document.getElementById('home-testimonials-grid');
    if (testHost) {
      testHost.innerHTML = Data.TESTIMONIALS.map(
        (t) => `
        <article class="testimonial-card">
          <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <p class="testimonial-card__quote">“${esc(t.quote)}”</p>
          <div class="testimonial-card__author">
            <div>
              <div class="testimonial-card__name">${esc(t.name)}</div>
              <div class="testimonial-card__city">${esc(t.city)} · Demo Review</div>
            </div>
            <span class="tag-badge">${esc(t.occasion)}</span>
          </div>
        </article>
      `
      ).join('');
    }

    const faqHost = document.getElementById('home-faq-list');
    if (faqHost) {
      faqHost.innerHTML = renderFaqItems(Data.FAQS.slice(0, 5));
    }
  }

  function initShopPage() {
    const grid = document.getElementById('shop-products-grid');
    const countLabel = document.getElementById('shop-results-count');
    const searchInput = document.getElementById('shop-search-input');
    const sortSelect = document.getElementById('shop-sort-select');
    const catList = document.getElementById('filter-categories');
    const occList = document.getElementById('filter-occasions');
    const priceList = document.getElementById('filter-prices');
    const resetBtn = document.getElementById('shop-reset-filters');

    const params = new URLSearchParams(window.location.search);
    const state = {
      category: params.get('category') || 'all',
      occasion: params.get('occasion') || 'all',
      price: 'all',
      bestsellerOnly: params.get('filter') === 'bestseller',
      q: params.get('q') || '',
      sort: 'featured'
    };

    if (searchInput) searchInput.value = state.q;

    function renderFilterButtons() {
      if (catList) {
        const items = [{ id: 'all', name: 'All Categories' }, ...Data.CATEGORIES];
        catList.innerHTML = items
          .map(
            (c) => `
          <button type="button" class="filter-chip-btn ${state.category === c.id ? 'is-active' : ''}" data-filter-cat="${esc(c.id)}">
            <span>${esc(c.name)}</span>
          </button>
        `
          )
          .join('');
      }
      if (occList) {
        const items = [{ id: 'all', name: 'All Occasions' }, ...Data.OCCASIONS];
        occList.innerHTML = items
          .map(
            (o) => `
          <button type="button" class="filter-chip-btn ${state.occasion === o.id ? 'is-active' : ''}" data-filter-occ="${esc(o.id)}">
            <span>${esc(o.name)}</span>
          </button>
        `
          )
          .join('');
      }
      if (priceList) {
        const ranges = [
          { id: 'all', label: 'All Prices' },
          { id: 'under-1000', label: 'Under ₹1,000' },
          { id: '1000-2500', label: '₹1,000 – ₹2,500' },
          { id: 'above-2500', label: 'Above ₹2,500' }
        ];
        priceList.innerHTML = ranges
          .map(
            (r) => `
          <button type="button" class="filter-chip-btn ${state.price === r.id ? 'is-active' : ''}" data-filter-price="${esc(r.id)}">
            <span>${esc(r.label)}</span>
          </button>
        `
          )
          .join('');
      }
    }

    function applyFiltersAndRender() {
      let list = Data.PRODUCTS.slice();

      if (state.bestsellerOnly) {
        list = list.filter((p) => p.bestseller);
      }
      if (state.category !== 'all') {
        list = list.filter((p) => p.category === state.category);
      }
      if (state.occasion !== 'all') {
        list = list.filter((p) => p.occasions.includes(state.occasion));
      }
      if (state.price === 'under-1000') {
        list = list.filter((p) => p.price < 1000);
      } else if (state.price === '1000-2500') {
        list = list.filter((p) => p.price >= 1000 && p.price <= 2500);
      } else if (state.price === 'above-2500') {
        list = list.filter((p) => p.price > 2500);
      }
      if (state.q.trim()) {
        const q = state.q.trim().toLowerCase();
        list = list.filter((p) =>
          [p.name, p.categoryLabel, p.shortDesc, p.occasions.join(' ')].join(' ').toLowerCase().includes(q)
        );
      }

      if (state.sort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (state.sort === 'discount') {
        list.sort((a, b) => Store.getDiscountPercent(b.price, b.mrp) - Store.getDiscountPercent(a.price, a.mrp));
      } else {
        list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} of ${Data.PRODUCTS.length} curated gifts`;
      }

      if (grid) {
        if (list.length === 0) {
          grid.innerHTML = `
            <div class="empty-state" style="grid-column:1 / -1;">
              <h3>No Gifts Matched Your Filters</h3>
              <p>Try clearing your filters or searching for another occasion or category.</p>
              <button type="button" class="btn btn--primary" id="empty-reset-btn">Reset All Filters</button>
            </div>
          `;
          const emptyBtn = document.getElementById('empty-reset-btn');
          if (emptyBtn) emptyBtn.addEventListener('click', resetFilters);
        } else {
          grid.innerHTML = list.map(UI.renderProductCard).join('');
        }
      }
    }

    function resetFilters() {
      state.category = 'all';
      state.occasion = 'all';
      state.price = 'all';
      state.bestsellerOnly = false;
      state.q = '';
      state.sort = 'featured';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      renderFilterButtons();
      applyFiltersAndRender();
    }

    document.addEventListener('click', (e) => {
      const catBtn = e.target.closest('[data-filter-cat]');
      if (catBtn) {
        state.category = catBtn.dataset.filterCat;
        state.bestsellerOnly = false;
        renderFilterButtons();
        applyFiltersAndRender();
      }
      const occBtn = e.target.closest('[data-filter-occ]');
      if (occBtn) {
        state.occasion = occBtn.dataset.filterOcc;
        state.bestsellerOnly = false;
        renderFilterButtons();
        applyFiltersAndRender();
      }
      const priceBtn = e.target.closest('[data-filter-price]');
      if (priceBtn) {
        state.price = priceBtn.dataset.filterPrice;
        renderFilterButtons();
        applyFiltersAndRender();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.q = searchInput.value;
        applyFiltersAndRender();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        applyFiltersAndRender();
      });
    }
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    renderFilterButtons();
    applyFiltersAndRender();
  }

  function initProductPage() {
    const host = document.getElementById('product-detail-container');
    const relatedHost = document.getElementById('related-products-grid');
    const crumb = document.getElementById('product-breadcrumb-name');
    if (!host) return;

    const params = new URLSearchParams(window.location.search);
    const product = Store.getProductById(params.get('id')) || Data.PRODUCTS[0];
    if (crumb) crumb.textContent = product.name;
    document.title = `${product.name} — Gifts Shop`;

    const discount = Store.getDiscountPercent(product.price, product.mrp);
    const wishlisted = Store.isWishlisted(product.id);
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

    host.innerHTML = `
      <div class="product-detail-grid">
        <div>
          <div id="pd-main-frame" class="media-frame product-gallery__main">
            <img id="pd-main-img" src="${esc(gallery[0])}" alt="${esc(product.name)}" onerror="this.closest('.media-frame').classList.add('is-broken')">
            <div class="media-frame__fallback" aria-hidden="true">${UI.ICONS.gift}<span>${esc(product.name)}</span></div>
          </div>
          <div class="product-gallery__thumbs">
            ${gallery
              .map(
                (src, idx) => `
              <button type="button" class="thumb-btn media-frame ${idx === 0 ? 'is-active' : ''}" data-thumb-src="${esc(src)}" aria-label="View image ${idx + 1}">
                <img src="${esc(src)}" alt="${esc(product.name)} view ${idx + 1}" onerror="this.closest('.media-frame').classList.add('is-broken')">
                <div class="media-frame__fallback" aria-hidden="true">${UI.ICONS.gift}</div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="product-info-box">
          <span class="eyebrow">${esc(product.categoryLabel)}</span>
          <h1 style="font-size:clamp(1.85rem,3.4vw,2.6rem);margin-bottom:0.5rem;">${esc(product.name)}</h1>
          <div class="product-card__rating" style="margin-bottom:0.9rem;">
            <span class="stars">★★★★★</span>
            <span>${product.rating.toFixed(1)} · ${product.reviews} fictional customer reviews</span>
          </div>

          <div class="product-card__price-row" style="margin-bottom:1.1rem;">
            <span class="price-current" style="font-size:1.7rem;">${Store.formatINR(product.price)}</span>
            ${product.mrp > product.price ? `<span class="price-mrp" style="font-size:1.05rem;">${Store.formatINR(product.mrp)}</span>` : ''}
            ${discount > 0 ? `<span class="discount-badge">Save ${discount}%</span>` : ''}
          </div>

          <p style="color:var(--color-text);margin-bottom:1.25rem;">${esc(product.description)}</p>

          ${
            product.personalizable
              ? `
            <div class="form-field" style="margin-bottom:1.2rem;">
              <label for="product-custom-note">Personalization Note (Optional Demo Text)</label>
              <input type="text" id="product-custom-note" class="form-control" maxlength="120" placeholder="e.g., Engraved: Aarav & Diya · 14 Feb">
            </div>
          `
              : ''
          }

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.85rem;margin-bottom:1.4rem;">
            <div class="qty-stepper" aria-label="Quantity selector">
              <button type="button" id="pd-qty-minus" aria-label="Decrease quantity">−</button>
              <span id="pd-qty-value">1</span>
              <button type="button" id="pd-qty-plus" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn--primary js-add-to-cart" id="pd-add-btn" data-id="${esc(product.id)}" data-qty="1" data-use-note="true">
              Add to Cart
            </button>
            <button type="button" class="btn btn--outline js-wishlist-toggle ${wishlisted ? 'is-wishlisted' : ''}" data-id="${esc(product.id)}">
              ${wishlisted ? 'Wishlisted' : 'Save to Wishlist'}
            </button>
          </div>

          <div style="border-top:1px solid var(--color-border);padding-top:1.1rem;display:grid;gap:0.65rem;font-size:0.92rem;">
            <div><strong style="color:var(--color-primary);">Packaging:</strong> ${esc(product.packaging)}</div>
            <div><strong style="color:var(--color-primary);">Dimensions:</strong> ${esc(product.dimensions)}</div>
            <div><strong style="color:var(--color-primary);">Demo Delivery:</strong> Estimated 3–5 business days across India (Free above ₹1,499).</div>
          </div>
        </div>
      </div>
    `;

    // Gallery thumbnails
    host.querySelectorAll('.thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mainImg = document.getElementById('pd-main-img');
        const mainFrame = document.getElementById('pd-main-frame');
        if (mainFrame) mainFrame.classList.remove('is-broken');
        if (mainImg) mainImg.src = btn.dataset.thumbSrc;
        host.querySelectorAll('.thumb-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    // Quantity stepper
    let qty = 1;
    const qtyEl = document.getElementById('pd-qty-value');
    const addBtn = document.getElementById('pd-add-btn');
    const minus = document.getElementById('pd-qty-minus');
    const plus = document.getElementById('pd-qty-plus');
    const updateQty = (next) => {
      qty = Math.max(1, Math.min(25, next));
      if (qtyEl) qtyEl.textContent = qty;
      if (addBtn) addBtn.dataset.qty = String(qty);
    };
    if (minus) minus.addEventListener('click', () => updateQty(qty - 1));
    if (plus) plus.addEventListener('click', () => updateQty(qty + 1));

    if (relatedHost) {
      const related = Data.PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.bestseller)).slice(0, 4);
      relatedHost.innerHTML = related.map(UI.renderProductCard).join('');
    }
  }

  function initCategoriesPage() {
    const occHost = document.getElementById('cat-page-occasions');
    const catHost = document.getElementById('cat-page-categories');

    if (occHost) {
      occHost.innerHTML = Data.OCCASIONS.map((occ) => {
        const count = Data.PRODUCTS.filter((p) => p.occasions.includes(occ.id)).length;
        return `
          <a href="shop.html?occasion=${encodeURIComponent(occ.id)}" class="occasion-card">
            ${UI.renderMediaFrame(occ.image, occ.name)}
            <div class="occasion-card__body">
              <span class="occasion-card__title">${esc(occ.name)}</span>
              <span class="occasion-card__meta">${esc(occ.subtitle)} · ${count} gifts</span>
            </div>
          </a>
        `;
      }).join('');
    }

    if (catHost) {
      catHost.innerHTML = Data.CATEGORIES.map((cat) => {
        const count = Data.PRODUCTS.filter((p) => p.category === cat.id).length;
        return `
          <a href="shop.html?category=${encodeURIComponent(cat.id)}" class="category-card">
            ${UI.renderMediaFrame(cat.image, cat.name)}
            <div class="category-card__body">
              <span class="category-card__title">${esc(cat.name)}</span>
              <span class="category-card__meta">${esc(cat.subtitle)} · ${count} gifts</span>
            </div>
          </a>
        `;
      }).join('');
    }
  }

  function initWishlistPage() {
    const host = document.getElementById('wishlist-grid-host');
    if (!host) return;

    function render() {
      const ids = Store.getWishlist();
      const items = ids.map((id) => Store.getProductById(id)).filter(Boolean);
      if (items.length === 0) {
        host.innerHTML = `
          <div class="empty-state">
            <h2>Your Wishlist is Empty</h2>
            <p>Tap the heart icon on any gift to save your favorites here for later.</p>
            <a href="shop.html" class="btn btn--primary">Explore Gifts</a>
          </div>
        `;
        return;
      }

      host.innerHTML = `
        <div class="grid-4">
          ${items.map(UI.renderProductCard).join('')}
        </div>
      `;
    }

    render();
    window.addEventListener('giftsshop:statechange', render);
  }

  function initCartPage() {
    const host = document.getElementById('cart-page-host');
    if (!host) return;
    let includeGiftWrap = false;

    function render() {
      const totals = Store.getCartTotals(includeGiftWrap);
      if (totals.items.length === 0) {
        host.innerHTML = `
          <div class="empty-state">
            <h2>Your Shopping Cart is Empty</h2>
            <p>Browse our curated hampers, personalized mugs, and luxury gifts to get started.</p>
            <a href="shop.html" class="btn btn--primary">Shop All Gifts</a>
          </div>
        `;
        return;
      }

      host.innerHTML = `
        <div class="cart-layout">
          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
              <h2 style="font-size:1.6rem;">Selected Gifts (${totals.itemCount})</h2>
              <button type="button" class="btn btn--soft btn--sm" id="cart-clear-btn">Clear Cart</button>
            </div>
            <div>
              ${totals.items
                .map(
                  (entry) => `
                <div class="cart-item">
                  ${UI.renderMediaFrame(entry.product.image, entry.product.name, 'cart-item__media')}
                  <div>
                    <span class="product-card__cat">${esc(entry.product.categoryLabel)}</span>
                    <h3 style="font-size:1.25rem;">
                      <a href="product.html?id=${encodeURIComponent(entry.product.id)}">${esc(entry.product.name)}</a>
                    </h3>
                    <div style="font-size:0.9rem;color:var(--color-text-muted);">${Store.formatINR(entry.product.price)} each</div>
                    ${entry.note ? `<div style="margin-top:0.35rem;font-size:0.84rem;color:var(--color-primary);background:var(--color-primary-soft);padding:0.25rem 0.6rem;border-radius:6px;display:inline-block;">Note: ${esc(entry.note)}</div>` : ''}
                  </div>
                  <div class="cart-item__controls" style="display:flex;align-items:center;gap:0.9rem;">
                    <div class="qty-stepper">
                      <button type="button" class="js-cart-dec" data-index="${entry.index}" aria-label="Decrease quantity">−</button>
                      <span>${entry.qty}</span>
                      <button type="button" class="js-cart-inc" data-index="${entry.index}" aria-label="Increase quantity">+</button>
                    </div>
                    <div style="font-weight:700;min-width:80px;text-align:right;color:var(--color-primary);">${Store.formatINR(entry.lineTotal)}</div>
                    <button type="button" class="icon-btn js-cart-remove" data-index="${entry.index}" aria-label="Remove item" title="Remove">
                      ${UI.ICONS.trash}
                    </button>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <aside class="panel-card">
            <h2 style="font-size:1.55rem;margin-bottom:1rem;">Order Summary (Demo)</h2>
            <label style="display:flex;align-items:center;gap:0.6rem;padding:0.75rem;border-radius:10px;background:var(--color-bg);border:1px solid var(--color-border);margin-bottom:1rem;cursor:pointer;">
              <input type="checkbox" id="cart-giftwrap-chk" ${includeGiftWrap ? 'checked' : ''}>
              <span style="font-size:0.9rem;">Add Wax-Sealed Velvet Gift Wrap (+₹99)</span>
            </label>

            <form id="cart-promo-form" style="display:flex;gap:0.5rem;margin-bottom:1rem;">
              <input type="text" id="cart-promo-input" class="form-control" placeholder="Promo code (e.g. PLUM10)" value="${esc(Store.getPromoCode())}">
              <button type="submit" class="btn btn--outline btn--sm">Apply</button>
            </form>
            ${
              totals.promoInfo
                ? `<p style="font-size:0.84rem;color:var(--color-success);margin-bottom:0.85rem;">Applied ${esc(totals.promoInfo.code)}: ${esc(totals.promoInfo.label)}</p>`
                : ''
            }

            <div class="summary-row"><span>Subtotal</span><span>${Store.formatINR(totals.subtotal)}</span></div>
            ${totals.productSavings > 0 ? `<div class="summary-row" style="color:var(--color-success);"><span>Catalog Savings</span><span>−${Store.formatINR(totals.productSavings)}</span></div>` : ''}
            ${totals.promoDiscount > 0 ? `<div class="summary-row" style="color:var(--color-success);"><span>Promo (${esc(totals.promoInfo.code)})</span><span>−${Store.formatINR(totals.promoDiscount)}</span></div>` : ''}
            ${totals.giftWrapFee > 0 ? `<div class="summary-row"><span>Luxury Gift Wrap</span><span>${Store.formatINR(totals.giftWrapFee)}</span></div>` : ''}
            <div class="summary-row"><span>Demo Delivery (India)</span><span>${totals.shipping === 0 ? 'FREE' : Store.formatINR(totals.shipping)}</span></div>
            <div class="summary-row summary-row--total"><span>Total</span><span>${Store.formatINR(totals.total)}</span></div>

            <a href="checkout.html" class="btn btn--primary btn--full" style="margin-top:1.15rem;">Proceed to Checkout Demo</a>
            <a href="shop.html" class="btn btn--soft btn--full" style="margin-top:0.65rem;">Continue Shopping</a>
          </aside>
        </div>
      `;
    }

    host.addEventListener('click', (e) => {
      const inc = e.target.closest('.js-cart-inc');
      if (inc) return Store.updateCartQty(Number(inc.dataset.index), 1);

      const dec = e.target.closest('.js-cart-dec');
      if (dec) return Store.updateCartQty(Number(dec.dataset.index), -1);

      const rem = e.target.closest('.js-cart-remove');
      if (rem) {
        Store.removeFromCart(Number(rem.dataset.index));
        showToast('Item removed from cart.');
        return;
      }

      if (e.target.id === 'cart-clear-btn') {
        Store.clearCart();
        showToast('Cart cleared.');
      }
    });

    host.addEventListener('change', (e) => {
      if (e.target.id === 'cart-giftwrap-chk') {
        includeGiftWrap = e.target.checked;
        render();
      }
    });

    host.addEventListener('submit', (e) => {
      if (e.target.id === 'cart-promo-form') {
        e.preventDefault();
        const input = document.getElementById('cart-promo-input');
        const code = (input ? input.value : '').trim().toUpperCase();
        if (!code) {
          Store.setPromoCode('');
          return;
        }
        if (Data.PROMO_CODES[code]) {
          Store.setPromoCode(code);
          showToast(`Promo code ${code} applied!`);
        } else {
          showToast('Invalid demo code. Try PLUM10 or FESTIVE15.');
        }
      }
    });

    render();
    window.addEventListener('giftsshop:statechange', render);
  }

  function initCheckoutPage() {
    const host = document.getElementById('checkout-page-host');
    if (!host) return;

    function renderSummaryOnly(totals) {
      return `
        <aside class="panel-card">
          <h2 style="font-size:1.55rem;margin-bottom:1rem;">Demo Order Summary</h2>
          <div style="display:grid;gap:0.75rem;margin-bottom:1rem;">
            ${totals.items
              .map(
                (i) => `
              <div style="display:flex;justify-content:space-between;gap:0.75rem;font-size:0.92rem;">
                <span>${esc(i.product.name)} × ${i.qty}</span>
                <strong>${Store.formatINR(i.lineTotal)}</strong>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="summary-row"><span>Subtotal</span><span>${Store.formatINR(totals.subtotal)}</span></div>
          ${totals.promoDiscount > 0 ? `<div class="summary-row" style="color:var(--color-success);"><span>Promo (${esc(totals.promoInfo.code)})</span><span>−${Store.formatINR(totals.promoDiscount)}</span></div>` : ''}
          <div class="summary-row"><span>Demo Delivery</span><span>${totals.shipping === 0 ? 'FREE' : Store.formatINR(totals.shipping)}</span></div>
          <div class="summary-row summary-row--total"><span>Demo Total</span><span>${Store.formatINR(totals.total)}</span></div>
          <p style="margin-top:0.85rem;font-size:0.82rem;color:var(--color-text-muted);">
            This is a simulated front-end checkout demonstration. No real payment or transaction occurs.
          </p>
        </aside>
      `;
    }

    const totals = Store.getCartTotals(false);
    if (totals.items.length === 0) {
      host.innerHTML = `
        <div class="empty-state">
          <h2>No Items to Checkout</h2>
          <p>Add a gift to your shopping cart first to test the Checkout Demo flow.</p>
          <a href="shop.html" class="btn btn--primary">Browse Gifts</a>
        </div>
      `;
      return;
    }

    host.innerHTML = `
      <div class="checkout-layout">
        <form class="panel-card" id="checkout-demo-form" novalidate>
          <h2 style="font-size:1.65rem;margin-bottom:0.35rem;">Recipient &amp; Delivery Details (Demo)</h2>
          <p style="color:var(--color-text-muted);font-size:0.9rem;margin-bottom:1.25rem;">Enter fictional demo details below to preview order confirmation.</p>

          <div class="form-grid">
            <div class="form-field">
              <label for="co-name">Full Name *</label>
              <input id="co-name" class="form-control" type="text" required placeholder="e.g., Priya Menon">
            </div>
            <div class="form-field">
              <label for="co-phone">Mobile Number *</label>
              <input id="co-phone" class="form-control" type="tel" required placeholder="+91 98765 00000">
            </div>
            <div class="form-field">
              <label for="co-email">Email Address *</label>
              <input id="co-email" class="form-control" type="email" required placeholder="demo@example.in">
            </div>
            <div class="form-field">
              <label for="co-pincode">PIN Code *</label>
              <input id="co-pincode" class="form-control" type="text" required maxlength="6" placeholder="560038">
            </div>
            <div class="form-field form-field--full">
              <label for="co-address">Street Address *</label>
              <input id="co-address" class="form-control" type="text" required placeholder="House / Apartment, Street, Landmark">
            </div>
            <div class="form-field">
              <label for="co-city">City *</label>
              <input id="co-city" class="form-control" type="text" required placeholder="Bengaluru">
            </div>
            <div class="form-field">
              <label for="co-state">State *</label>
              <input id="co-state" class="form-control" type="text" required placeholder="Karnataka">
            </div>
            <div class="form-field form-field--full">
              <label for="co-message">Complimentary Gift Card Message (Optional)</label>
              <textarea id="co-message" class="form-control" rows="2" placeholder="Write a warm note for the wax-sealed greeting card..."></textarea>
            </div>
            <div class="form-field form-field--full">
              <label for="co-payment">Demo Payment Selection (Simulated)</label>
              <select id="co-payment" class="form-control">
                <option value="UPI Demo">UPI (Demo Simulation)</option>
                <option value="Card Demo">Credit / Debit Card (Demo Simulation)</option>
                <option value="COD Demo">Cash on Delivery (Demo Simulation)</option>
              </select>
            </div>
          </div>

          <p id="checkout-error" class="form-feedback is-error" style="display:none;"></p>
          <button type="submit" class="btn btn--primary btn--full" style="margin-top:1.25rem;">Place Demo Order</button>
        </form>

        ${renderSummaryOnly(totals)}
      </div>
    `;

    const form = document.getElementById('checkout-demo-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const err = document.getElementById('checkout-error');
        const requiredIds = ['co-name', 'co-phone', 'co-email', 'co-pincode', 'co-address', 'co-city', 'co-state'];
        const missing = requiredIds.some((id) => !document.getElementById(id).value.trim());
        if (missing) {
          if (err) {
            err.style.display = 'block';
            err.textContent = 'Please fill in all required demo delivery fields.';
          }
          return;
        }

        const orderId = 'GS-2026-' + Math.floor(1000 + Math.random() * 9000);
        const customerName = document.getElementById('co-name').value.trim();
        const city = document.getElementById('co-city').value.trim();
        const payment = document.getElementById('co-payment').value;

        Store.saveLastOrder({ orderId, customerName, city, total: totals.total, payment });
        Store.clearCart();

        host.innerHTML = `
          <div class="panel-card" style="max-width:680px;margin-inline:auto;text-align:center;padding:2.5rem 1.75rem;">
            <span class="eyebrow">Demo Order Confirmed</span>
            <h2 style="font-size:2.3rem;margin-bottom:0.6rem;">Thank You, ${esc(customerName)}!</h2>
            <p style="color:var(--color-text-muted);margin-bottom:1.25rem;">
              Your simulated Gifts Shop order <strong>${esc(orderId)}</strong> for delivery to <strong>${esc(city)}</strong> has been recorded in this demo session.
            </p>
            <div style="background:var(--color-bg);border:1px solid var(--color-border);border-radius:12px;padding:1rem;margin-bottom:1.5rem;display:grid;gap:0.4rem;font-size:0.94rem;">
              <div><strong>Demo Total:</strong> ${Store.formatINR(totals.total)}</div>
              <div><strong>Simulated Mode:</strong> ${esc(payment)}</div>
              <div><strong>Notice:</strong> No real payment was charged.</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;">
              <a href="shop.html" class="btn btn--primary">Continue Exploring Gifts</a>
              <a href="index.html" class="btn btn--outline">Back to Home</a>
            </div>
          </div>
        `;
        showToast(`Demo Order ${orderId} confirmed!`);
      });
    }
  }

  function initContactPage() {
    const form = document.getElementById('contact-demo-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = document.getElementById('contact-form-feedback');
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const msg = document.getElementById('contact-message').value.trim();
      if (!name || !email || !msg) {
        if (feedback) {
          feedback.textContent = 'Please complete your name, email, and message.';
          feedback.classList.add('is-error');
        }
        return;
      }
      if (feedback) {
        feedback.textContent = `Thank you, ${name}! Your demo inquiry has been logged for our fictional studio team.`;
        feedback.classList.remove('is-error');
      }
      form.reset();
      showToast('Demo message sent!');
    });
  }

  function initFaqPage() {
    const listHost = document.getElementById('faq-page-list');
    const searchInput = document.getElementById('faq-search-input');
    if (!listHost) return;

    function render(query = '') {
      const q = query.trim().toLowerCase();
      const filtered = q
        ? Data.FAQS.filter((f) => (f.question + ' ' + f.answer + ' ' + f.category).toLowerCase().includes(q))
        : Data.FAQS;
      listHost.innerHTML = filtered.length
        ? renderFaqItems(filtered)
        : '<div class="empty-state"><h3>No matching questions</h3><p>Try searching for personalization, packaging, or delivery.</p></div>';
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => render(searchInput.value));
    }
    render();
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page || 'home';
    UI.mountShell(page);
    initHeaderBehaviors();
    initSearchModal();
    initQuickViewModal();
    initGlobalDelegation();
    initNewsletterForms();
    syncBadges();

    window.addEventListener('giftsshop:statechange', syncBadges);

    switch (page) {
      case 'home':
        initHomePage();
        break;
      case 'shop':
        initShopPage();
        break;
      case 'product':
        initProductPage();
        break;
      case 'categories':
        initCategoriesPage();
        break;
      case 'wishlist':
        initWishlistPage();
        break;
      case 'cart':
        initCartPage();
        break;
      case 'checkout':
        initCheckoutPage();
        break;
      case 'contact':
        initContactPage();
        break;
      case 'faq':
        initFaqPage();
        break;
      default:
        break;
    }
  });
})(window);
