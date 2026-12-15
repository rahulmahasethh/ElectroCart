import { useEffect, useState } from "react";
import Container from "../layout/Container";
import ProductCard from "../ui/ProductCard";
import { getFeaturedProducts } from "../../api/products";
import { useCart } from "../../hooks/useCart";

const fallbackProducts = [
  {
    id: 1,
    name: "Apex UltraBook Pro 16",
    category: "Laptops",
    price: 1999,
    rating: 4.9,
    reviewsCount: 642,
    specs: "16-Core CPU • 64GB RAM • 2TB NVMe SSD",
    badge: "Best Seller",
    image: "/images/laptop.svg",
  },
  {
    id: 2,
    name: "NovaPhone 16 Pro Max",
    category: "Smartphones",
    price: 1199,
    rating: 4.8,
    reviewsCount: 418,
    specs: '6.7" OLED 120Hz • 256GB • 5G Titanium',
    badge: "Top Rated",
    image: "/images/smartphone.svg",
  },
  {
    id: 3,
    name: "Studio ANC Wireless Headphones",
    category: "Headphones",
    price: 349,
    rating: 4.8,
    reviewsCount: 510,
    specs: "40h Battery • Lossless USB-C • Adaptive ANC",
    badge: "Audiophile Pick",
    image: "/images/headphones.svg",
  },
  {
    id: 4,
    name: "Quantum Thunderbolt 4 Dock",
    category: "Accessories",
    price: 279,
    rating: 4.7,
    reviewsCount: 189,
    specs: "12-in-1 Hub • Dual 4K@120Hz • 100W PD",
    badge: "Essential",
    image: "/images/dock.svg",
  },
  {
    id: 5,
    name: "PulseWatch Ultra S2",
    category: "Smart Devices",
    price: 429,
    rating: 4.8,
    reviewsCount: 312,
    specs: "AMOLED Display • GPS • 72h Battery Life",
    badge: "New Arrival",
    image: "/images/smartwatch.svg",
  },
];

const filterTabs = [
  "All",
  "Smartphones",
  "Laptops",
  "Headphones",
  "Accessories",
  "Smart Devices",
];

export default function ProductsSection({ selectedCategory, onSelectCategory }) {
  const [products, setProducts] = useState(fallbackProducts);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    getFeaturedProducts()
      .then((data) => {
        if (data?.products?.length) {
          setProducts(data.products);
        }
      })
      .catch(() => {
        // Keep fallback catalog visible if backend is offline.
      });
  }, []);

  function handleAddToCart(product) {
    addToCart(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  }

  const visibleProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section id="products" className="scroll-mt-16 bg-slate-50 py-14 sm:py-18">
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              Featured Products
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Popular electronics ready to compare
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectCategory(tab)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === tab
                    ? "bg-brand-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              added={recentlyAddedId === product.id}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
