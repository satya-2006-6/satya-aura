/* ==========================================================================
   AURA BOUTIQUE — Shopping Bag State, Persistence & Drawer Renderer
   ========================================================================== */

import { getProductById } from '../data/products.js';
import {
  formatCurrency,
  resolvePath,
  qs,
  qsa,
  escapeHtml,
  generateOrderCode,
} from '../utils/helpers.js';
import { showToast, openOverlay, closeAllOverlays } from './ui.js';

const STORAGE_KEY = 'aura_boutique_bag_v1';
const FREE_SHIPPING_THRESHOLD = 450;

let bagItems = loadBag();

function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
  } catch {
    // Storage quota or privacy mode fallback
  }
}

export function getBagCount() {
  return bagItems.reduce((sum, item) => sum + item.qty, 0);
}

export function getBagSubtotal() {
  return bagItems.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

export function addToBag(productId, options = {}) {
  const product = getProductById(productId);
  if (!product) return;

  const size = options.size || product.sizes[0] || 'One Size';
  const color = options.color || product.colors[0]?.name || 'Standard';
  const qty = Math.max(1, Number(options.qty) || 1);

  const key = `${productId}__${size}__${color}`;
  const existing = bagItems.find((item) => item.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    bagItems.push({ key, productId, size, color, qty });
  }

  saveBag();
  renderBag();
  showToast(`Added ${product.name} (${size}) to your bag`);

  if (options.openDrawer !== false) {
    openCartDrawer();
  }
}

export function updateItemQty(key, delta) {
  const item = bagItems.find((entry) => entry.key === key);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    bagItems = bagItems.filter((entry) => entry.key !== key);
  }
  saveBag();
  renderBag();
}

export function removeItem(key) {
  bagItems = bagItems.filter((entry) => entry.key !== key);
  saveBag();
  renderBag();
}

export function clearBag() {
  bagItems = [];
  saveBag();
  renderBag();
}

export function openCartDrawer() {
  const drawer = qs('#cart-drawer');
  if (!drawer) return;
  openOverlay(drawer);
}

export function renderBag() {
  const count = getBagCount();
  const subtotal = getBagSubtotal();

  qsa('[data-cart-count]').forEach((badge) => {
    badge.textContent = String(count);
  });

  const body = qs('#cart-drawer-body');
  const footer = qs('#cart-drawer-footer');
  const subtotalEl = qs('#cart-subtotal');
  const shippingTextEl = qs('#cart-shipping-text');
  const shippingFillEl = qs('#cart-shipping-fill');

  if (shippingTextEl && shippingFillEl) {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    shippingFillEl.style.width = `${pct}%`;

    if (subtotal === 0) {
      shippingTextEl.textContent = `Complimentary express shipping on orders over ${formatCurrency(FREE_SHIPPING_THRESHOLD)}.`;
    } else if (remaining > 0) {
      shippingTextEl.textContent = `Add ${formatCurrency(remaining)} more for complimentary express shipping.`;
    } else {
      shippingTextEl.textContent = 'You have unlocked complimentary express shipping.';
    }
  }

  if (!body || !footer) return;

  if (bagItems.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <p class="font-display" style="font-size: 1.5rem; color: var(--color-ink);">Your bag is empty</p>
        <p style="font-size: var(--text-sm); max-width: 28ch;">Explore seasonal tailoring, silk silhouettes, and Italian leather essentials.</p>
        <a href="${resolvePath('pages/shop.html')}" class="btn btn--outline btn--sm">Continue Shopping</a>
      </div>
    `;
    footer.hidden = true;
    return;
  }

  footer.hidden = false;
  if (subtotalEl) {
    subtotalEl.textContent = formatCurrency(subtotal);
  }

  body.innerHTML = bagItems
    .map((entry) => {
      const product = getProductById(entry.productId);
      if (!product) return '';
      const lineTotal = product.price * entry.qty;
      return `
        <article class="cart-item" data-cart-key="${escapeHtml(entry.key)}">
          <a href="${resolvePath(`pages/product.html?id=${encodeURIComponent(product.id)}`)}">
            <img class="cart-item__img" src="${resolvePath(product.images[0])}" alt="${escapeHtml(product.name)}" />
          </a>
          <div class="cart-item__info">
            <div>
              <div class="cart-item__top">
                <a class="cart-item__name" href="${resolvePath(`pages/product.html?id=${encodeURIComponent(product.id)}`)}">${escapeHtml(product.name)}</a>
                <button class="cart-item__remove" type="button" data-action="remove" data-key="${escapeHtml(entry.key)}">Remove</button>
              </div>
              <p class="cart-item__meta">${escapeHtml(entry.color)} · Size ${escapeHtml(entry.size)}</p>
            </div>
            <div class="cart-item__bottom">
              <div class="qty-control" aria-label="Quantity">
                <button type="button" data-action="decrease" data-key="${escapeHtml(entry.key)}" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-action="increase" data-key="${escapeHtml(entry.key)}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item__price">${formatCurrency(lineTotal)}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

export function initCart() {
  renderBag();

  // Open drawer triggers
  qsa('[data-open-cart]').forEach((btn) => {
    btn.addEventListener('click', openCartDrawer);
  });

  // Delegated Quick Add across any page
  document.addEventListener('click', (event) => {
    const quickAddBtn = event.target.closest('[data-quick-add]');
    if (!quickAddBtn) return;
    event.preventDefault();
    const productId = quickAddBtn.dataset.quickAdd;
    addToBag(productId);
  });

  // Delegated cart item controls
  const drawerBody = qs('#cart-drawer-body');
  if (drawerBody) {
    drawerBody.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-action]');
      if (!btn) return;
      const { action, key } = btn.dataset;
      if (action === 'increase') updateItemQty(key, 1);
      if (action === 'decrease') updateItemQty(key, -1);
      if (action === 'remove') removeItem(key);
    });
  }

  // Simulated checkout modal flow
  const checkoutBtn = qs('#cart-checkout-btn');
  const checkoutModal = qs('#checkout-modal');
  if (checkoutBtn && checkoutModal) {
    checkoutBtn.addEventListener('click', () => {
      if (bagItems.length === 0) return;
      const total = getBagSubtotal();
      const orderRef = qs('#checkout-order-ref');
      const orderSummary = qs('#checkout-order-summary');
      if (orderRef) orderRef.textContent = generateOrderCode();
      if (orderSummary) {
        orderSummary.textContent = `Order total: ${formatCurrency(total)} · ${getBagCount()} item(s).`;
      }
      closeAllOverlays();
      clearBag();
      openOverlay(checkoutModal);
    });
  }
}

