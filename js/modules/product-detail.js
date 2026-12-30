/* ==========================================================================
   AURA BOUTIQUE — Product Detail Page Controller
   ========================================================================== */

import { PRODUCTS, getProductById, getCollectionById } from '../data/products.js';
import { formatCurrency, getQueryParam, resolvePath, qs, qsa, escapeHtml } from '../utils/helpers.js';
import { addToBag } from './cart.js';
import { renderProductCard } from './filters.js';
import { initAccordions } from './ui.js';

export function initProductDetail() {
  const mount = qs('#product-detail-root');
  if (!mount) return;

  const productId = getQueryParam('id') || PRODUCTS[0].id;
  const product = getProductById(productId) || PRODUCTS[0];
  const collection = getCollectionById(product.collection);

  document.title = `${product.name} — AURA BOUTIQUE`;

  const breadcrumbName = qs('#product-breadcrumb-name');
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  let selectedColor = product.colors[0]?.name || 'Standard';
  let selectedSize = product.sizes[0] || 'One Size';

  mount.innerHTML = `
    <div class="product-gallery">
      <div class="product-gallery__main">
        <img id="pdp-main-image" src="${resolvePath(product.images[0])}" alt="${escapeHtml(product.name)}" />
      </div>
      <div class="product-gallery__thumbs">
        ${product.images
          .map(
            (img, idx) => `
          <button type="button" class="product-thumb ${idx === 0 ? 'is-active' : ''}" data-thumb-src="${resolvePath(img)}" aria-label="View image ${idx + 1}">
            <img src="${resolvePath(img)}" alt="${escapeHtml(product.name)} view ${idx + 1}" />
          </button>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="product-info">
      <div class="product-info__header">
        <span class="eyebrow">${escapeHtml(collection ? collection.title : product.category)}</span>
        <h1 class="product-info__title">${escapeHtml(product.name)}</h1>
        <p class="product-info__price">${formatCurrency(product.price)}</p>
      </div>

      <p class="product-info__description">${escapeHtml(product.description)}</p>

      <div class="variant-group">
        <div class="variant-group__header">
          <span>Color</span>
          <span class="variant-group__selected" id="pdp-selected-color">${escapeHtml(selectedColor)}</span>
        </div>
        <div class="color-options">
          ${product.colors
            .map(
              (c, idx) => `
            <button type="button" class="color-option ${idx === 0 ? 'is-active' : ''}" data-color="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}" title="${escapeHtml(c.name)}">
              <span style="background-color: ${escapeHtml(c.hex)};"></span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="variant-group">
        <div class="variant-group__header">
          <span>Size</span>
          <span class="variant-group__selected" id="pdp-selected-size">${escapeHtml(selectedSize)}</span>
        </div>
        <div class="size-options">
          ${product.sizes
            .map(
              (size, idx) => `
            <button type="button" class="size-option ${idx === 0 ? 'is-active' : ''}" data-size="${escapeHtml(size)}">${escapeHtml(size)}</button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="product-actions">
        <button type="button" class="btn btn--primary btn--full" id="pdp-add-to-bag">
          Add to Bag — ${formatCurrency(product.price)}
        </button>
        <a href="${resolvePath('pages/shop.html')}" class="btn btn--outline btn--full">Back to Shop</a>
      </div>

      <div class="product-assurances">
        <span class="product-assurance">✦ Complimentary shipping over $450</span>
        <span class="product-assurance">✦ 30-day returns &amp; exchanges</span>
        <span class="product-assurance">✦ Signature linen garment bag</span>
        <span class="product-assurance">✦ Atelier tailoring advice</span>
      </div>

      <div class="accordion">
        <div class="accordion__item is-open">
          <button class="accordion__trigger" type="button" aria-expanded="true">
            <span>Composition &amp; Fit</span>
            <span class="accordion__icon">+</span>
          </button>
          <div class="accordion__panel" style="max-height: 260px;">
            <ul class="accordion__content" style="display:flex; flex-direction:column; gap:6px;">
              ${product.details.map((detail) => `<li>• ${escapeHtml(detail)}</li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="accordion__item">
          <button class="accordion__trigger" type="button" aria-expanded="false">
            <span>Shipping &amp; Returns</span>
            <span class="accordion__icon">+</span>
          </button>
          <div class="accordion__panel">
            <p class="accordion__content">
              Orders placed before 2:00 PM dispatch the same business day from our atelier. Enjoy complimentary express delivery on orders over $450 and prepaid returns within 30 days of receipt.
            </p>
          </div>
        </div>
        <div class="accordion__item">
          <button class="accordion__trigger" type="button" aria-expanded="false">
            <span>Garment Care</span>
            <span class="accordion__icon">+</span>
          </button>
          <div class="accordion__panel">
            <p class="accordion__content">
              Air natural fibers between wears and steam lightly to release creases. Store knitwear folded and coats on sculpted cedar hangers away from direct sunlight.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;

  initAccordions(mount);

  // Thumbnail switching
  const mainImg = qs('#pdp-main-image', mount);
  qsa('.product-thumb', mount).forEach((btn) => {
    btn.addEventListener('click', () => {
      qsa('.product-thumb', mount).forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (mainImg) mainImg.src = btn.dataset.thumbSrc;
    });
  });

  // Color selection
  const colorLabel = qs('#pdp-selected-color', mount);
  qsa('.color-option', mount).forEach((btn) => {
    btn.addEventListener('click', () => {
      qsa('.color-option', mount).forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedColor = btn.dataset.color;
      if (colorLabel) colorLabel.textContent = selectedColor;
    });
  });

  // Size selection
  const sizeLabel = qs('#pdp-selected-size', mount);
  qsa('.size-option', mount).forEach((btn) => {
    btn.addEventListener('click', () => {
      qsa('.size-option', mount).forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedSize = btn.dataset.size;
      if (sizeLabel) sizeLabel.textContent = selectedSize;
    });
  });

  // Add to bag
  qs('#pdp-add-to-bag', mount)?.addEventListener('click', () => {
    addToBag(product.id, { size: selectedSize, color: selectedColor });
  });

  // Related products
  const relatedGrid = qs('#related-products-grid');
  if (relatedGrid) {
    const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map(renderProductCard).join('');
  }
}

