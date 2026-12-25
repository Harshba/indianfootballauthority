"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export type Slide = {
  image: string;
  title: string;
  highlight?: string;
  subtitle: string;
  date: string;
  venue: string;
  ctaLabel: string;
  ctaHref: string;
};

export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      setIndex((next + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      className="relative h-[680px] overflow-hidden bg-[#0e1422] sm:h-[580px] lg:h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured announcements"
    >
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={slideIndex !== index}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e1422]/95 via-[#0e1422]/75 to-[#0e1422]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1422]/80 via-transparent to-transparent" />

          <div className="relative mx-auto flex h-full max-w-[1200px] items-center px-5">
            <div className="max-w-2xl pt-8">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#f64a00] sm:text-sm sm:tracking-[0.28em]">
                <span className="h-[3px] w-10 rounded-full bg-[#f64a00]" />
                Indian Football Authority
              </p>
              <h2
                className="text-[clamp(2rem,7vw,3.7rem)] font-extrabold uppercase leading-[1.08] text-white sm:text-[clamp(2rem,5vw,3.7rem)]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {slide.title}
                {slide.highlight && (
                  <>
                    <br />
                    <span className="text-[#f64a00]">{slide.highlight}</span>
                  </>
                )}
              </h2>
              <p className="mt-4 text-base font-medium text-white/85 sm:mt-5 sm:text-xl">{slide.subtitle}</p>
              <div className="mt-4 space-y-2 text-sm text-white/75 sm:mt-5 sm:space-y-1.5 sm:text-[0.95rem]">
                <p className="flex items-start gap-2">
                  <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f64a00" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M8 3v4M16 3v4M3 10h18" />
                  </svg>
                  {slide.date}
                </p>
                <p className="flex items-start gap-2">
                  <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f64a00" strokeWidth="2" aria-hidden="true">
                    <path d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  {slide.venue}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
                <Link
                  href={slide.ctaHref}
                  className="flex-1 rounded-sm bg-[#f64a00] px-3 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#161C2D] sm:flex-none sm:px-8 sm:text-sm"
                >
                  {slide.ctaLabel}
                </Link>
                <Link
                  href="/about"
                  className="flex-1 rounded-sm border-2 border-white/60 px-3 py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-[#161C2D] sm:flex-none sm:px-8 sm:text-sm"
                >
                  About IFA
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous slide"
        className="absolute bottom-5 left-4 top-auto z-10 grid h-11 w-11 translate-y-0 place-items-center rounded-full border border-white/40 text-white transition hover:border-[#f64a00] hover:bg-[#f64a00] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next slide"
        className="absolute bottom-5 right-4 top-auto z-10 grid h-11 w-11 translate-y-0 place-items-center rounded-full border border-white/40 text-white transition hover:border-[#f64a00] hover:bg-[#f64a00] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5">
        {slides.map((slide, dotIndex) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goTo(dotIndex)}
            aria-label={`Go to slide ${dotIndex + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              dotIndex === index ? "w-8 bg-[#f64a00]" : "w-2.5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}