/* ==========================================================================
   AURA BOUTIQUE — Product Card Renderer & Shop Catalog Filtering
   ========================================================================== */

import { PRODUCTS, CATEGORIES, getCollectionById } from '../data/products.js';
import { formatCurrency, resolvePath, getQueryParam, qs, qsa, escapeHtml } from '../utils/helpers.js';

/**
 * Generates consistent luxury product card HTML used across Home, Shop & Related sections.
 */
export function renderProductCard(product) {
  const url = resolvePath(`pages/product.html?id=${encodeURIComponent(product.id)}`);
  const swatches = product.colors
    .map(
      (c) =>
        `<span class="swatch-dot" style="background-color: ${escapeHtml(c.hex)};" title="${escapeHtml(c.name)}"></span>`
    )
    .join('');

  return `
    <article class="product-card reveal is-visible">
      <div class="product-card__media">
        <a href="${url}" aria-label="${escapeHtml(product.name)}">
          <img src="${resolvePath(product.images[0])}" alt="${escapeHtml(product.name)}" loading="lazy" />
        </a>
        ${
          product.badge
            ? `<span class="badge ${product.badge === 'New' ? 'badge--dark' : ''} product-card__badge">${escapeHtml(product.badge)}</span>`
            : ''
        }
        <button class="product-card__quick-add" type="button" data-quick-add="${escapeHtml(product.id)}">
          Quick Add — ${formatCurrency(product.price)}
        </button>
      </div>
      <div class="product-card__body">
        <span class="product-card__category">${escapeHtml(product.category)}</span>
        <div class="product-card__row">
          <a class="product-card__title" href="${url}">${escapeHtml(product.name)}</a>
          <span class="product-card__price">${formatCurrency(product.price)}</span>
        </div>
        <div class="product-card__swatches" aria-label="Available colors">
          ${swatches}
        </div>
      </div>
    </article>
  `;
}

/**
 * Initializes the Shop catalog page with category, collection, size, price & sort state.
 */
export function initShopFilters() {
  const grid = qs('#shop-product-grid');
  if (!grid) return;

  const state = {
    category: getQueryParam('category') || 'All',
    collection: getQueryParam('collection') || 'All',
    size: 'All',
    maxPrice: 1000,
    sort: 'featured',
  };

  // Validate query params
  if (!CATEGORIES.includes(state.category)) state.category = 'All';
  if (state.collection !== 'All' && !getCollectionById(state.collection)) {
    state.collection = 'All';
  }

  const categoryList = qs('#filter-categories');
  const sizeList = qs('#filter-sizes');
  const priceInput = qs('#filter-price');
  const priceLabel = qs('#filter-price-value');
  const sortSelect = qs('#shop-sort');
  const countEl = qs('#shop-result-count');
  const activeTagsEl = qs('#active-filters');
  const sidebar = qs('#shop-sidebar');
  const toggleBtn = qs('#shop-filter-toggle');
  const resetBtn = qs('#filter-reset-btn');

  // Render category options
  if (categoryList) {
    categoryList.innerHTML = CATEGORIES.map((cat) => {
      const count = cat === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat).length;
      return `
        <li>
          <button type="button" class="filter-option ${state.category === cat ? 'is-active' : ''}" data-category="${escapeHtml(cat)}">
            <span>${escapeHtml(cat)}</span>
            <span class="text-muted">${count}</span>
          </button>
        </li>
      `;
    }).join('');
  }

  // Render size chips
  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'One Size'];
  if (sizeList) {
    sizeList.innerHTML = allSizes
      .map(
        (size) =>
          `<button type="button" class="size-chip ${state.size === size ? 'is-active' : ''}" data-size="${escapeHtml(size)}">${escapeHtml(size)}</button>`
      )
      .join('');
  }

  function applyFilters() {
    let filtered = PRODUCTS.filter((product) => {
      if (state.category !== 'All' && product.category !== state.category) return false;
      if (state.collection !== 'All' && product.collection !== state.collection) return false;
      if (state.size !== 'All' && !product.sizes.includes(state.size)) return false;
      if (product.price > state.maxPrice) return false;
      return true;
    });

    switch (state.sort) {
      case 'price-asc':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered = [...filtered].sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        filtered = [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'piece' : 'pieces'}`;
    }

    // Update active state classes
    qsa('[data-category]', categoryList || document).forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.category === state.category);
    });
    qsa('[data-size]', sizeList || document).forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.size === state.size);
    });

    // Render active filter tags
    if (activeTagsEl) {
      const tags = [];
      if (state.collection !== 'All') {
        const col = getCollectionById(state.collection);
        tags.push({ type: 'collection', label: col ? col.title : state.collection });
      }
      if (state.category !== 'All') tags.push({ type: 'category', label: state.category });
      if (state.size !== 'All') tags.push({ type: 'size', label: `Size ${state.size}` });
      if (state.maxPrice < 1000) tags.push({ type: 'price', label: `Under ${formatCurrency(state.maxPrice)}` });

      activeTagsEl.innerHTML = tags
        .map(
          (tag) => `
          <span class="active-filter-tag">
            ${escapeHtml(tag.label)}
            <button type="button" data-clear-filter="${tag.type}" aria-label="Remove ${escapeHtml(tag.label)} filter">×</button>
          </span>
        `
        )
        .join('');
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="shop-empty">
          <h3 class="font-display" style="font-size: 1.75rem;">No pieces match these filters</h3>
          <p class="text-muted">Try adjusting your size, category, or price threshold to view the collection.</p>
          <button type="button" class="btn btn--outline btn--sm" id="empty-reset-btn">Clear All Filters</button>
        </div>
      `;
      qs('#empty-reset-btn')?.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = filtered.map(renderProductCard).join('');
  }

  function resetFilters() {
    state.category = 'All';
    state.collection = 'All';
    state.size = 'All';
    state.maxPrice = 1000;
    state.sort = 'featured';
    if (priceInput) priceInput.value = '1000';
    if (priceLabel) priceLabel.textContent = formatCurrency(1000);
    if (sortSelect) sortSelect.value = 'featured';
    applyFilters();
  }

  // Event bindings
  categoryList?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    applyFilters();
  });

  sizeList?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-size]');
    if (!btn) return;
    state.size = state.size === btn.dataset.size ? 'All' : btn.dataset.size;
    applyFilters();
  });

  priceInput?.addEventListener('input', () => {
    state.maxPrice = Number(priceInput.value);
    if (priceLabel) priceLabel.textContent = formatCurrency(state.maxPrice);
    applyFilters();
  });

  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    applyFilters();
  });

  activeTagsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-clear-filter]');
    if (!btn) return;
    const type = btn.dataset.clearFilter;
    if (type === 'category') state.category = 'All';
    if (type === 'collection') state.collection = 'All';
    if (type === 'size') state.size = 'All';
    if (type === 'price') {
      state.maxPrice = 1000;
      if (priceInput) priceInput.value = '1000';
      if (priceLabel) priceLabel.textContent = formatCurrency(1000);
    }
    applyFilters();
  });

  resetBtn?.addEventListener('click', resetFilters);

  toggleBtn?.addEventListener('click', () => {
    sidebar?.classList.toggle('is-open');
    toggleBtn.textContent = sidebar?.classList.contains('is-open') ? 'Hide Filters' : 'Filters';
  });

  applyFilters();
}

