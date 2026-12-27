"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface Slide {
  id: number;
  badge: string;
  heading: string;
  description: string;
  bgGradient: string;
  accentColor: string;
  emoji: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    badge: "100% Certified Organic",
    heading: "Farm-Fresh Produce, Picked This Morning",
    description:
      "Crisp leafy greens, vine-ripened tomatoes, and seasonal fruits sourced directly from local organic farms and delivered to your kitchen.",
    bgGradient: "from-emerald-900 via-emerald-800 to-teal-900",
    accentColor: "bg-emerald-400/20 text-emerald-200 border-emerald-400/30",
    emoji: "🥬",
  },
  {
    id: 2,
    badge: "60-Minute Express Delivery",
    heading: "Your Weekly Pantry, Delivered in a Flash",
    description:
      "Skip the checkout lines. Stock up on artisan breads, dairy, grains, and everyday essentials with real-time doorstep tracking.",
    bgGradient: "from-teal-900 via-emerald-900 to-green-950",
    accentColor: "bg-amber-400/20 text-amber-200 border-amber-400/30",
    emoji: "🧺",
  },
  {
    id: 3,
    badge: "Zero-Waste Packaging",
    heading: "Smart Grocery Shopping, Sustainable Future",
    description:
      "Every GreenBasket order arrives in reusable, eco-friendly crates so you can eat well while keeping plastic out of your home.",
    bgGradient: "from-green-950 via-emerald-800 to-lime-900",
    accentColor: "bg-lime-400/20 text-lime-200 border-lime-400/30",
    emoji: "🥑",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      aria-label="Featured grocery promotions"
      className="relative overflow-hidden bg-emerald-950"
    >
      <div className="relative h-[480px] w-full sm:h-[520px] lg:h-[560px]">
        {SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 flex items-center bg-gradient-to-br ${slide.bgGradient} transition-all duration-700 ease-out ${
                isActive
                  ? "pointer-events-auto translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-6 opacity-0"
              }`}
            >
              {/* Decorative background circles */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

              <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div
                  key={`content-${slide.id}-${isActive}`}
                  className={`lg:col-span-7 ${isActive ? "animate-fade-slide-up" : ""}`}
                >
                  <span
                    className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide ${slide.accentColor}`}
                  >
                    {slide.badge}
                  </span>
                  <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                    {slide.heading}
                  </h1>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-100/85 sm:text-lg">
                    {slide.description}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/30 transition-all hover:scale-[1.02] hover:bg-emerald-400"
                    >
                      Shop Now
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <Link
                      href="#how-it-works"
                      className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      How It Works
                    </Link>
                  </div>
                </div>

                {/* Visual Card on Desktop */}
                <div className="hidden justify-center lg:col-span-5 lg:flex">
                  <div className="relative flex h-72 w-72 items-center justify-center rounded-3xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-md">
                    <span className="text-8xl drop-shadow-lg" role="img" aria-hidden="true">
                      {slide.emoji}
                    </span>
                    <div className="absolute -bottom-4 -right-4 rounded-2xl border border-emerald-200/30 bg-emerald-950/90 px-4 py-2.5 text-xs font-semibold text-emerald-200 shadow-lg">
                      Freshness Guaranteed
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white backdrop-blur-sm transition-colors hover:bg-black/45 sm:left-5"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={goToNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white backdrop-blur-sm transition-colors hover:bg-black/45 sm:right-5"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-8 bg-emerald-400"
                : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
