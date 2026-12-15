import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="top"
      className="bg-linear-to-b from-brand-50 via-white to-white py-14 sm:py-20 lg:py-24"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700 shadow-xs">
            Smart Tech. Better Choices.
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Compare, choose, and shop{" "}
            <span className="text-brand-600">electronics</span> in one place.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            ElectroCart brings verified hardware specifications, side-by-side
            device comparison, customer reviews, order tracking, and live
            support together in one secure platform.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button as={Link} to="/register" className="sm:min-w-44">
              Create free account
            </Button>
            <Button as="a" href="#features" variant="outline">
              Explore features
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600 lg:justify-start">
            <span>Verified Specs</span>
            <span className="text-slate-300">&bull;</span>
            <span>Side-by-Side Comparison</span>
            <span className="text-slate-300">&bull;</span>
            <span>Order Tracking</span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Featured Flagship
              </span>
              <span className="text-xs font-medium text-slate-500">
                4.9 / 5.0 (642 reviews)
              </span>
            </div>

            <div className="mt-5 rounded-2xl bg-linear-to-br from-slate-900 via-brand-900 to-brand-700 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-200">
                Laptops &amp; Workstations
              </p>
              <h2 className="mt-2 text-2xl font-bold">Apex UltraBook Pro 16</h2>
              <p className="mt-2 text-sm text-slate-200">
                16-Core Processor &bull; 64GB Unified Memory &bull; 2TB PCIe 4.0
                NVMe SSD
              </p>
              <div className="mt-6 flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-extrabold">$1,999</span>
                  <span className="ml-2 text-sm text-brand-200 line-through">
                    $2,399
                  </span>
                </div>
                <span className="rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold">
                  In Stock
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Categories</p>
                <p className="mt-1 text-base font-bold text-slate-900">4 Core</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Warranty</p>
                <p className="mt-1 text-base font-bold text-slate-900">2 Years</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Support</p>
                <p className="mt-1 text-base font-bold text-slate-900">Live Chat</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
