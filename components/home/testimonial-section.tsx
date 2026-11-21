"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FiStar } from "react-icons/fi";
import { TESTIMONIALS } from "@/lib/data";

type TestimonialCopy = { quote: string; author: string; role: string };

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex justify-center gap-1.5">
      {Array.from({ length: count }).map((_, index) => (
        <FiStar key={index} size={22} color="#A78A6A" />
      ))}
    </div>
  );
}

export default function TestimonialSection() {
  const copy = useTranslations("testimonials").raw("items") as TestimonialCopy[];
  const testimonials = TESTIMONIALS.map((testimonial, index) => ({
    ...testimonial,
    quote: copy[index]?.quote ?? "",
    author: copy[index]?.author ?? "",
    role: copy[index]?.role ?? "",
  }));

  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  return (
    <section className="py-28 bg-white">
      <div className="mx-auto px-6 lg:px-16 max-w-3xl text-center">
        <div
          className="text-8xl leading-none mb-4 select-none"
          style={{ color: "#E8D9C8", fontFamily: "Georgia, serif" }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        <StarRating count={active.rating} />

        <blockquote
          className="text-xl lg:text-2xl leading-relaxed mt-8 mb-10 font-normal"
          style={{ color: "#1a2a4a" }}
        >
          &ldquo;{active.quote}&rdquo;
        </blockquote>

        <div>
          <p className="font-bold text-base" style={{ color: "#1a2a4a" }}>
            {active.author}
          </p>
          <p className="text-xs tracking-[0.18em] uppercase mt-0.5" style={{ color: "#9CA3AF" }}>
            {active.role}
          </p>
        </div>

        <div className="flex justify-center gap-2.5 mt-12">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setActiveIndex(index)}
              className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
              style={{ background: index === activeIndex ? "#A78A6A" : "#D1D5DB" }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
