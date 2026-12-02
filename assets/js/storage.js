/* ==========================================================================
   Gifts Shop — LocalStorage State & Formatting Helpers
   ========================================================================== */

(function (global) {
  'use strict';

  const KEYS = {
    CART: 'gifts_shop_cart_v1',
    WISHLIST: 'gifts_shop_wishlist_v1',
    PROMO: 'gifts_shop_promo_v1',
    LAST_ORDER: 'gifts_shop_last_order_v1'
  };

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage quota / private mode issues gracefully
    }
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN');
  }

  function getDiscountPercent(price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProductById(id) {
    const products = (global.GiftsShopData && global.GiftsShopData.PRODUCTS) || [];
    return products.find((p) => p.id === id) || null;
  }

  /* ---------- Cart API ---------- */
  function getCart() {
    const items = safeRead(KEYS.CART, []);
    return Array.isArray(items) ? items : [];
  }

  function saveCart(items) {
    safeWrite(KEYS.CART, items);
    notifyStateChange();
  }

  function addToCart(productId, qty = 1, note = '') {
    const product = getProductById(productId);
    if (!product) return false;
    const cleanQty = Math.max(1, parseInt(qty, 10) || 1);
    const cleanNote = String(note || '').trim().slice(0, 140);
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId && (item.note || '') === cleanNote);
    if (existing) {
      existing.qty += cleanQty;
    } else {
      cart.push({ id: productId, qty: cleanQty, note: cleanNote });
    }
    saveCart(cart);
    return true;
  }

  function updateCartQty(index, deltaOrValue, absolute = false) {
    const cart = getCart();
    if (!cart[index]) return;
    const nextQty = absolute ? parseInt(deltaOrValue, 10) : cart[index].qty + deltaOrValue;
    if (nextQty <= 0 || Number.isNaN(nextQty)) {
      cart.splice(index, 1);
    } else {
      cart[index].qty = Math.min(99, nextQty);
    }
    saveCart(cart);
  }

  function removeFromCart(index) {
    const cart = getCart();
    if (index < 0 || index >= cart.length) return;
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    setPromoCode('');
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  }

  /* ---------- Promo Code ---------- */
  function getPromoCode() {
    return safeRead(KEYS.PROMO, '');
  }

  function setPromoCode(code) {
    safeWrite(KEYS.PROMO, String(code || '').trim().toUpperCase());
    notifyStateChange();
  }

  function getCartTotals(includeGiftWrap = false) {
    const cart = getCart();
    let subtotal = 0;
    let mrpTotal = 0;
    const detailedItems = [];

    cart.forEach((entry, index) => {
      const product = getProductById(entry.id);
      if (!product) return;
      const qty = Math.max(1, Number(entry.qty) || 1);
      subtotal += product.price * qty;
      mrpTotal += (product.mrp || product.price) * qty;
      detailedItems.push({
        index,
        product,
        qty,
        note: entry.note || '',
        lineTotal: product.price * qty
      });
    });

    const promoMap = (global.GiftsShopData && global.GiftsShopData.PROMO_CODES) || {};
    const activeCode = getPromoCode();
    const promoInfo = promoMap[activeCode] || null;
    const promoDiscount = promoInfo ? Math.round((subtotal * promoInfo.percent) / 100) : 0;
    const giftWrapFee = includeGiftWrap && detailedItems.length > 0 ? 99 : 0;
    const shipping = subtotal === 0 || subtotal >= 1499 ? 0 : 99;
    const total = Math.max(0, subtotal - promoDiscount + shipping + giftWrapFee);

    return {
      items: detailedItems,
      itemCount: detailedItems.reduce((sum, i) => sum + i.qty, 0),
      subtotal,
      mrpTotal,
      productSavings: Math.max(0, mrpTotal - subtotal),
      promoInfo,
      promoDiscount,
      giftWrapFee,
      shipping,
      total
    };
  }

  /* ---------- Wishlist API ---------- */
  function getWishlist() {
    const list = safeRead(KEYS.WISHLIST, []);
    return Array.isArray(list) ? list : [];
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx === -1) {
      list.push(productId);
      added = true;
    } else {
      list.splice(idx, 1);
      added = false;
    }
    safeWrite(KEYS.WISHLIST, list);
    notifyStateChange();
    return added;
  }

  function getWishlistCount() {
    return getWishlist().length;
  }

  /* ---------- Demo Order Receipt ---------- */
  function saveLastOrder(orderObj) {
    safeWrite(KEYS.LAST_ORDER, orderObj);
  }

  function getLastOrder() {
    return safeRead(KEYS.LAST_ORDER, null);
  }

  function notifyStateChange() {
    global.dispatchEvent(new CustomEvent('giftsshop:statechange'));
  }

  global.GiftsShopStore = {
    formatINR,
    getDiscountPercent,
    escapeHTML,
    getProductById,
    getCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getCartCount,
    getPromoCode,
    setPromoCode,
    getCartTotals,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getWishlistCount,
    saveLastOrder,
    getLastOrder
  };
})(window);
