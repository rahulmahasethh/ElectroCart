import Container from "../layout/Container";

const categories = [
  {
    name: "Smartphones",
    subtitle: "5G Flagships & OLED Displays",
    image: "/images/smartphone.svg",
  },
  {
    name: "Laptops",
    subtitle: "Ultrabooks & Workstations",
    image: "/images/laptop.svg",
  },
  {
    name: "Headphones",
    subtitle: "Noise-Cancelling & Studio Audio",
    image: "/images/headphones.svg",
  },
  {
    name: "Accessories",
    subtitle: "Thunderbolt Docks & Chargers",
    image: "/images/dock.svg",
  },
  {
    name: "Smart Devices",
    subtitle: "Wearables & Connected Tech",
    image: "/images/smartwatch.svg",
  },
];

export default function CategoriesSection({ selectedCategory, onSelectCategory }) {
  return (
    <section id="categories" className="scroll-mt-16 border-t border-slate-100 py-14 sm:py-18">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
            Featured Categories
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Browse electronics by category
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Select a category below to explore curated devices with verified
            hardware details.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.name;
            return (
              <a
                key={category.name}
                href="#products"
                onClick={() => onSelectCategory?.(category.name)}
                className={`group rounded-2xl border p-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  isSelected
                    ? "border-brand-600 bg-brand-50 shadow-sm"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="mx-auto flex h-24 items-center justify-center rounded-xl bg-brand-50/70 p-2">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-20 w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 text-base font-bold text-navy-900">
                  {category.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {category.subtitle}
                </p>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
