/* ==========================================================================
   AURA BOUTIQUE — Catalog & Collections Data
   ========================================================================== */

export const COLLECTIONS = [
  {
    id: 'autumn-tailoring',
    number: '01',
    title: 'Autumn Tailoring',
    subtitle: 'Architectural Outerwear & Soft Structure',
    season: 'Autumn / Winter',
    image: 'assets/images/collections/col-autumn.jpg',
    description:
      'Cut from double-faced Mongolian cashmere and brushed virgin wool, our Autumn Tailoring capsule balances crisp shoulder lines with effortless fluid drape.',
  },
  {
    id: 'evening-atelier',
    number: '02',
    title: 'Evening Atelier',
    subtitle: 'Luminous Silk & Quiet Drama',
    season: 'Capsule Edition',
    image: 'assets/images/collections/col-evening.jpg',
    description:
      'Bias-cut mulberry silks and matte crepe silhouettes conceived for late-evening light. Unadorned surfaces allow proportion and movement to speak first.',
  },
  {
    id: 'wardrobe-essentials',
    number: '03',
    title: 'Core Essentials',
    subtitle: 'Foundational Knitwear, Leather & Linen',
    season: 'Permanent Collection',
    image: 'assets/images/collections/col-essentials.jpg',
    description:
      'Seasonless building blocks crafted with small family-owned mills in Italy and Scotland. Refined neutral hues designed to layer seamlessly year after year.',
  },
];

export const PRODUCTS = [
  {
    id: 'selene-cashmere-coat',
    name: 'Selene Double-Faced Coat',
    category: 'Outerwear',
    collection: 'autumn-tailoring',
    price: 890,
    badge: 'Bestseller',
    featured: true,
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Stone Ivory', hex: '#DDD5C9' },
      { name: 'Warm Camel', hex: '#B48A64' },
      { name: 'Obsidian', hex: '#1E1B19' },
    ],
    images: [
      'assets/images/products/prod-coat.jpg',
      'assets/images/hero/hero-main.jpg',
      'assets/images/collections/about-atelier.jpg',
    ],
    shortDesc: 'Unlined hand-finished cashmere blend coat with a sweeping wrap silhouette.',
    description:
      'Tailored from supple double-faced cashmere and virgin wool, the Selene Coat features hand-stitched internal seams for featherlight warmth. Designed with dropped shoulders, deep patch pockets, and a removable tonal waist tie.',
    details: [
      '70% Virgin Wool, 30% Mongolian Cashmere',
      'Hand-finished double-faced construction',
      'Relaxed ankle-grazing fit — take your true size',
      'Dry clean only; woven in Biella, Italy',
    ],
  },
  {
    id: 'noemi-espresso-blazer',
    name: 'Noemi Tailored Blazer',
    category: 'Tailoring',
    collection: 'autumn-tailoring',
    price: 540,
    badge: 'New',
    featured: true,
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Espresso', hex: '#342A25' },
      { name: 'Warm Taupe', hex: '#94877A' },
    ],
    images: [
      'assets/images/products/prod-blazer.jpg',
      'assets/images/collections/col-autumn.jpg',
      'assets/images/collections/about-atelier.jpg',
    ],
    shortDesc: 'Single-breasted structured blazer with horn buttons and elongated lapels.',
    description:
      'Precision-cut with a softly sculpted waist and clean notch lapels, the Noemi Blazer transitions effortlessly from studio mornings to evening dinners. Fully lined in breathable cupro with interior jet pockets.',
    details: [
      '100% Super 120s Traceable Wool',
      '100% Bemberg Cupro satin lining',
      'Natural matte horn button closure',
      'Tailored straight fit with light shoulder padding',
    ],
  },
  {
    id: 'claire-silk-slip-dress',
    name: 'Claire Bias Silk Dress',
    category: 'Dresses',
    collection: 'evening-atelier',
    price: 460,
    badge: 'Signature',
    featured: true,
    isNew: false,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Champagne', hex: '#E3D5C1' },
      { name: 'Noir', hex: '#1B1918' },
    ],
    images: [
      'assets/images/products/prod-dress.jpg',
      'assets/images/collections/col-evening.jpg',
    ],
    shortDesc: 'Fluid 22-momme mulberry silk midi dress cut on the true bias.',
    description:
      'Cut on the bias to skim the body without clinging, the Claire Dress glows softly under ambient light. Finished with delicate French seams, adjustable rouleau straps, and a graceful cowl neckline.',
    details: [
      '100% 22-Momme Mulberry Silk Charmeuse',
      'True bias cut with interior French seams',
      'Midi length hitting below the calf',
      'Care: Specialist silk dry clean or cool steam',
    ],
  },
  {
    id: 'soren-alpaca-scarf',
    name: 'Soren Brushed Scarf',
    category: 'Accessories',
    collection: 'wardrobe-essentials',
    price: 165,
    badge: 'Gift Edit',
    featured: true,
    isNew: false,
    sizes: ['One Size'],
    colors: [
      { name: 'Warm Taupe', hex: '#A59584' },
      { name: 'Chalk', hex: '#EDE7DE' },
    ],
    images: [
      'assets/images/products/prod-scarf.jpg',
      'assets/images/collections/col-essentials.jpg',
    ],
    shortDesc: 'Oversized fringed scarf brushed from sustainably sourced baby alpaca.',
    description:
      'Generously proportioned to drape like a shawl or wrap snugly against winter wind. Brushed gently with natural teasels for a cloud-soft halo texture without shedding.',
    details: [
      '80% Baby Alpaca, 20% Recycled Polyamide',
      'Dimensions: 210 cm × 42 cm with twisted fringe',
      'Hypoallergenic and lanolin-free natural fiber',
      'Woven in Arequipa, Peru',
    ],
  },
  {
    id: 'margaux-cashmere-crew',
    name: 'Margaux Cashmere Knit',
    category: 'Knitwear',
    collection: 'wardrobe-essentials',
    price: 380,
    badge: 'New',
    featured: false,
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#EAE3D7' },
      { name: 'Warm Camel', hex: '#A98360' },
      { name: 'Espresso', hex: '#3D3028' },
    ],
    images: [
      'assets/images/products/prod-knit.jpg',
      'assets/images/collections/col-essentials.jpg',
    ],
    shortDesc: 'Lofty four-ply Scottish cashmere crewneck with clean saddle shoulders.',
    description:
      'Knitted in a family-owned Scottish mill from long-staple Grade-A cashmere fibers washed in soft spring water. Designed with a slightly relaxed drape that layers effortlessly beneath tailoring.',
    details: [
      '100% Grade-A Scottish Cashmere',
      'Four-ply brushed jersey knit',
      'Classic crewneck collar with fine rib trim',
      'Cold hand wash; dry flat on towel',
    ],
  },
  {
    id: 'atelier-bespoke-suiting',
    name: 'Atelier Tailored Drape',
    category: 'Tailoring',
    collection: 'evening-atelier',
    price: 780,
    badge: 'Limited',
    featured: false,
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Parchment', hex: '#E3DACE' },
      { name: 'Stone Taupe', hex: '#B4A696' },
    ],
    images: [
      'assets/images/products/prod-atelier-tailoring.jpg',
      'assets/images/collections/about-atelier.jpg',
      'assets/images/products/prod-coat.jpg',
    ],
    shortDesc: 'Small-batch wool and raw linen wrap suiting cut to order in our studio.',
    description:
      'Conceived on our Mercer Street cutting table, each Atelier Tailored Drape is individually cut from unbleached Italian linen-wool cloth. Lightly structured for graceful movement through shifting seasons.',
    details: [
      '55% Belgian Linen, 45% Traceable Virgin Wool',
      'Cut and hand-finished in small numbered batches',
      'Unlined breathable drape with French seams',
      'Complimentary minor sleeve and hem tailoring',
    ],
  },
];

export const CATEGORIES = ['All', 'Outerwear', 'Tailoring', 'Dresses', 'Knitwear', 'Accessories'];

export function getProductById(id) {
  return PRODUCTS.find((item) => item.id === id) || null;
}

export function getCollectionById(id) {
  return COLLECTIONS.find((col) => col.id === id) || null;
}
