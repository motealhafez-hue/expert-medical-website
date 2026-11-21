"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const SLIDES = [
  { image: "/hero-slide-1.jpg", alt: "Expert Medical Center front exterior", objectPosition: "top" },
  { image: "/hero-slide-2.jpg", alt: "Expert Medical Center illuminated signage", objectPosition: "top" },
  { image: "/hero-slide-3.jpg", alt: "Expert Medical Center entrance facade", objectPosition: "top" },
];

const AUTOPLAY_MS = 5000;
const OVERLAY_STOPS =
  "rgba(10,10,14,0.92) 0%, rgba(10,10,14,0.8) 34%, rgba(10,10,14,0.42) 66%, rgba(10,10,14,0.14) 100%";

export type HeroCopy = {
  eyebrow: string;
  heading1: string;
  heading2: string;
  heading3: string;
  subtitle: string;
  btn1: string;
  btn2: string;
};

export default function HeroCarousel({ copy, isArabic }: { copy: HeroCopy; isArabic: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const overlay = `linear-gradient(${isArabic ? "to left" : "to right"}, ${OVERLAY_STOPS})`;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: slide.objectPosition }}
            />
            <div className="absolute inset-0" style={{ background: overlay }} />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 sm:px-8 lg:px-20">
        <div className="max-w-4xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.5em] text-gold sm:mb-6">
            {copy.eyebrow}
          </p>
          <h1 className="mb-5 text-4xl font-extrabold leading-none text-white sm:text-5xl md:text-6xl lg:mb-8 lg:text-8xl">
            {copy.heading1}
            {isArabic ? " " : <br />}
            <span className="text-gold">{copy.heading2}</span>
            <br />
            {copy.heading3}
          </h1>
          <p className="mb-8 max-w-lg text-sm font-light leading-relaxed text-white/75 sm:text-base lg:mb-12">
            {copy.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/book"
              className="rounded-xl bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-85 sm:px-9 sm:py-4"
            >
              {copy.btn1}
            </Link>
            <Link
              href="/services"
              className="rounded-xl border border-white bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all hover:bg-white/20 sm:px-9 sm:py-4"
            >
              {copy.btn2}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 sm:bottom-10">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className={`h-3 w-3 rounded-full transition-all ${
              index === activeIndex ? "bg-gold" : "bg-white/55"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
