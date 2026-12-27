import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-emerald-900/10 bg-emerald-950 text-emerald-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 text-xl font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 11h14l-1.5 9h-11Z" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  <path d="M12 15v2" />
                </svg>
              </span>
              <span>
                Green<span className="text-emerald-400">Basket</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-emerald-200/80">
              Farm-fresh organic produce, pantry staples, and artisan groceries delivered straight
              to your doorstep in under 60 minutes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-emerald-200/80 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-emerald-200/80 transition-colors hover:text-white">
                  Shop All Groceries
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-emerald-200/80 transition-colors hover:text-white">
                  Your Cart
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-emerald-200/80 transition-colors hover:text-white">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-200/80">
              <li>Delivery Hours: 7:00 AM – 10:00 PM</li>
              <li>Freshness Guarantee: 100% Organic</li>
              <li>Support: support@greenbasket.com</li>
              <li>Hotline: +1 (800) 555-0199</li>
            </ul>
          </div>

          {/* Newsletter / Promise */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Freshness Promise
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-emerald-200/80">
              We partner directly with local certified farms to ensure every basket arrives crisp,
              sustainable, and plastic-minimal.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-700/60 bg-emerald-900/50 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Same-Day Express Delivery Active
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-emerald-800/60 pt-8 text-xs text-emerald-300/70 sm:flex-row">
          <p>&copy; {currentYear} GreenBasket. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
