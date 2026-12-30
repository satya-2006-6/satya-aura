/* ==========================================================================
   AURA BOUTIQUE — Application Entry Point
   ========================================================================== */

import { PRODUCTS, COLLECTIONS } from './data/products.js';
import { initNavigation } from './modules/navigation.js';
import { initCart } from './modules/cart.js';
import { initShopFilters, renderProductCard } from './modules/filters.js';
import { initProductDetail } from './modules/product-detail.js';
import { initAccordions, initForms, initScrollReveal } from './modules/ui.js';
import { qs, resolvePath, escapeHtml } from './utils/helpers.js';

function initHomePage() {
  const featuredGrid = qs('#featured-products-grid');
  if (featuredGrid) {
    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
    featuredGrid.innerHTML = featured.map(renderProductCard).join('');
  }

  const collectionsGrid = qs('#home-collections-grid');
  if (collectionsGrid) {
    collectionsGrid.innerHTML = COLLECTIONS.map(
      (col) => `
      <a class="collection-tile reveal" href="${resolvePath(`pages/shop.html?collection=${encodeURIComponent(col.id)}`)}">
        <img src="${resolvePath(col.image)}" alt="${escapeHtml(col.title)}" loading="lazy" />
        <div class="collection-tile__scrim"></div>
        <div class="collection-tile__content">
          <span class="collection-tile__label">${escapeHtml(col.season)}</span>
          <h3 class="collection-tile__title">${escapeHtml(col.title)}</h3>
          <span class="text-link" style="align-self:flex-start; margin-top:4px;">Explore Edit</span>
        </div>
      </a>
    `
    ).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initCart();
  initHomePage();
  initShopFilters();
  initProductDetail();
  initAccordions();
  initForms();
  initScrollReveal();
});

