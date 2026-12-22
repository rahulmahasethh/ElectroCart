import Container from "../layout/Container";

const photos = [
  {
    src: "/images/laptop-gaming.jpg",
    alt: "High-performance gaming laptop setup",
    label: "Performance Laptops",
  },
  {
    src: "/images/headphones-studio.jpg",
    alt: "Studio open-back wireless headphones",
    label: "Studio Audio",
  },
  {
    src: "/images/monitor.jpg",
    alt: "5K ultra-sharp desktop display monitor",
    label: "5K Displays",
  },
  {
    src: "/images/smartphone-fold.jpg",
    alt: "Foldable flagship smartphone",
    label: "Flagship Phones",
  },
  {
    src: "/images/keyboard.jpg",
    alt: "CNC aluminum mechanical keyboard",
    label: "Desk Accessories",
  },
  {
    src: "/images/smart-speaker.jpg",
    alt: "Smart home speaker with 360 audio",
    label: "Smart Devices",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-16 bg-slate-50 py-16 sm:py-20">
      <Container>
        <div className="text-center">
          <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
            ElectroCart Showcase
          </p>
          <h2 className="mt-2 text-3xl font-bold text-navy-900 sm:text-4xl">
            Curated Tech for Every Setup
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            From creator workstations to studio-grade audio and everyday smart
            gear — built for reliability and backed by verified specs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="overflow-hidden bg-slate-100">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width="600"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  className="aspect-3/2 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm font-semibold text-navy-900">
                {photo.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
