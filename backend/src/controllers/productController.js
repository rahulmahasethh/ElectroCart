const featuredProducts = [
  {
    id: 1,
    name: "Apex UltraBook Pro 16",
    category: "Laptops",
    brand: "Apex Computing",
    price: 1999,
    rating: 4.9,
    reviewsCount: 642,
    specs: "16-Core CPU • 64GB RAM • 2TB NVMe SSD",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "NovaPhone 16 Pro Max",
    category: "Smartphones",
    brand: "NovaTech",
    price: 1199,
    rating: 4.8,
    reviewsCount: 418,
    specs: "6.7\" OLED 120Hz • 256GB • 5G Titanium",
    badge: "Top Rated",
  },
  {
    id: 3,
    name: "Studio ANC Wireless Headphones",
    category: "Headphones",
    brand: "SonicPulse",
    price: 349,
    rating: 4.8,
    reviewsCount: 510,
    specs: "40h Battery • Lossless USB-C • Adaptive ANC",
    badge: "Audiophile Pick",
  },
  {
    id: 4,
    name: "Quantum Thunderbolt 4 Dock",
    category: "Accessories",
    brand: "Quantum",
    price: 279,
    rating: 4.7,
    reviewsCount: 189,
    specs: "12-in-1 Hub • Dual 4K@120Hz • 100W PD",
    badge: "In Stock",
  },
];

export function getFeaturedProducts(req, res) {
  res.json({ products: featuredProducts });
}
