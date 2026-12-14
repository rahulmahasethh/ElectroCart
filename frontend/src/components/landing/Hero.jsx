import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="top"
      className="bg-linear-to-b from-brand-50 via-white to-white py-14 sm:py-20"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center rounded-full border border-brand-200 bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-700 uppercase shadow-xs">
            ElectroCart &bull; E-Commerce Platform
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
            Everything You Need,{" "}
            <span className="text-brand-600">All in One Cart.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            Shop smartphones, laptops, headphones, smart devices, and
            accessories with verified specifications, side-by-side comparison,
            order tracking, and customer support in one smart store.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button as="a" href="#products" className="sm:min-w-40">
              Shop Now
            </Button>
            <Button
              as={Link}
              to="/register"
              variant="outline"
              className="sm:min-w-44"
            >
              Explore Products
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600 lg:justify-start">
            <span>Verified Electronics</span>
            <span className="text-brand-300">&bull;</span>
            <span>Side-by-Side Comparison</span>
            <span className="text-brand-300">&bull;</span>
            <span>Live Order Tracking</span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-lg lg:max-w-none">
          <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-md">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                Featured Electronics
              </span>
              <span className="text-xs font-semibold text-navy-900">
                4.9 &#9733; (642 Reviews)
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl bg-linear-to-br from-navy-900 via-brand-900 to-brand-600 p-5 text-white">
              <div className="grid items-center gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-brand-200 uppercase">
                    Flagship Workstation
                  </p>
                  <h2 className="mt-1.5 text-xl font-bold">
                    Apex UltraBook Pro 16
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-100">
                    16-Core CPU &bull; 64GB Unified RAM &bull; 2TB NVMe SSD
                  </p>
                  <p className="mt-4 text-2xl font-extrabold">$1,999</p>
                </div>
                <div className="rounded-xl bg-white/10 p-2">
                  <img
                    src="/images/laptop.jpg"
                    alt="Apex UltraBook Pro 16 laptop"
                    className="h-32 w-full rounded-lg object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-slate-100 bg-brand-50/60 p-3">
                <p className="text-[11px] font-medium text-slate-500">
                  Categories
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy-900">
                  5 Core Lines
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-brand-50/60 p-3">
                <p className="text-[11px] font-medium text-slate-500">
                  Protection
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy-900">
                  2-Yr Warranty
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-brand-50/60 p-3">
                <p className="text-[11px] font-medium text-slate-500">
                  Support
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy-900">
                  24/7 Live Chat
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
