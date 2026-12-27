import Link from "next/link";
import HeroSlider from "./components/HeroSlider";

const STEPS = [
  {
    step: "01",
    title: "Browse & Fill Your Basket",
    description:
      "Explore hundreds of farm-fresh vegetables, fruits, dairy, and pantry staples curated daily from trusted local growers.",
  },
  {
    step: "02",
    title: "Schedule Your Delivery",
    description:
      "Choose instant 60-minute express delivery or pick a convenient same-day time window that fits your schedule.",
  },
  {
    step: "03",
    title: "Freshness at Your Doorstep",
    description:
      "Our temperature-controlled couriers deliver your groceries in eco-friendly crates, ready to unpack and enjoy.",
  },
];

const HIGHLIGHTS = [
  {
    title: "Farm-to-Table Quality",
    detail: "Harvested within 24 hours of delivery for peak flavor and nutrition.",
  },
  {
    title: "Transparent Pricing",
    detail: "Fair prices for you and fair pay for local partner farmers.",
  },
  {
    title: "Live Order Tracking",
    detail: "Follow your basket from packing to your front door in real time.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 3-Slide Animated Hero Section */}
      <HeroSlider />

      {/* Introduction to GreenBasket */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Welcome to GreenBasket
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
              Fresh, Honest Groceries Without the Supermarket Hassle
            </h2>
            <p className="mt-4 text-base leading-relaxed text-emerald-900/75 sm:text-lg">
              GreenBasket connects your kitchen directly with certified organic farms and artisan
              producers. Whether you are planning a quick weeknight dinner or stocking up for the
              whole family, we make healthy grocery shopping effortless.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                Explore the Shop
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-emerald-200 bg-emerald-50/70 px-6 py-3 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                Create Free Account
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 transition-shadow hover:shadow-md"
              >
                <h3 className="text-base font-bold text-emerald-950">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-900/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the Grocery Ordering Service Works */}
      <section
        id="how-it-works"
        className="border-t border-emerald-100 bg-emerald-50/50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Simple &amp; Fast
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
              How GreenBasket Works
            </h2>
            <p className="mt-3 text-base text-emerald-900/75">
              From farm harvest to your kitchen counter in three simple steps.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm transition-transform hover:-translate-y-1"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-5 text-xl font-bold text-emerald-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-900/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
