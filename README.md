# AURA BOUTIQUE

A minimalist luxury fashion boutique storefront built with semantic **HTML5**, modular **CSS3**, and **Vanilla JavaScript (ES Modules)**—no frameworks or build step required.

## Project Structure

```text
aura-boutique/
├── index.html                  # Homepage (hero, featured silhouettes, collections, story, newsletter)
├── pages/
│   ├── shop.html               # Product catalog with category, size, price & sort filters
│   ├── product.html            # Dynamic product detail page (gallery, variants, accordions)
│   ├── collections.html        # Seasonal editorial lookbooks
│   ├── about.html              # Brand philosophy, mills & craftsmanship pillars
│   └── contact.html            # Flagship info, concierge form & interactive FAQs
├── css/
│   ├── variables.css           # Design tokens (palette, type scale, spacing, motion)
│   ├── base.css                # Reset, base typography & accessibility utilities
│   ├── layout.css              # Header, navigation, search overlay, grids & footer
│   ├── components.css          # Buttons, cards, badges, cart drawer, modal, accordions, toasts
│   └── pages/
│       ├── home.css
│       ├── shop.css
│       ├── product.css
│       └── editorial.css
├── js/
│   ├── main.js                 # Entry point initializing modules & homepage sections
│   ├── data/
│   │   └── products.js         # Product catalog, categories & collection definitions
│   ├── modules/
│   │   ├── cart.js             # Shopping bag state, localStorage persistence & drawer UI
│   │   ├── filters.js          # Product card renderer & live catalog filtering/sorting
│   │   ├── product-detail.js   # Query-param product loader, gallery & variant selector
│   │   ├── navigation.js       # Sticky header, mobile menu & live search overlay
│   │   └── ui.js               # Overlays, toast alerts, accordions, forms & scroll reveal
│   └── utils/
│       └── helpers.js          # Path resolution, currency formatting & DOM helpers
├── assets/
│   └── images/
│       ├── hero/               # Campaign banner imagery
│       ├── products/           # Studio product photography
│       ├── collections/        # Editorial lookbook & atelier photography
│       └── brand/              # Favicon & brand marks
└── README.md
```

## Features

- **Editorial Luxury Design System:** Warm alabaster ivory ground, deep obsidian typography, burnished bronze accents, `Cormorant Garamond` display serif paired with `Inter` sans-serif.
- **Persistent Shopping Bag:** Slide-over bag drawer with quantity controls, item removal, free shipping threshold progress bar, `localStorage` persistence, and simulated checkout confirmation modal.
- **Interactive Catalog:** Filter by category, collection (via URL query string), size, and maximum price, plus sorting by featured, newest, or price.
- **Dynamic Product Detail Page:** Loads any product via `?id=...` with interactive image gallery, color & size selectors, accordions, and related items.
- **Live Search Overlay:** Instant filtering across product names, categories, collections, and descriptions from any page.
- **Responsive & Accessible:** Adapts smoothly from desktop to mobile with a slide-in navigation drawer, keyboard `Escape` dismissal, and `prefers-reduced-motion` support.

## Local Preview

Because the JavaScript uses native ES modules (`type="module"`), serve the project over HTTP rather than opening files directly via `file://`:

```bash
# Using Python
python -m http.server 8000

# Or using VS Code Live Server extension
# Right-click index.html -> "Open with Live Server"
```

Then visit `http://localhost:8000`.

