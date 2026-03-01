"use client";

import { useRef } from "react";
import Container from "../ui/Container";
import TestimonialCard from "../ui/TestimonialCard";
import ArrowButton from "../ui/ArrowButton";

const testimonials = [
  {
    quoteTitle: "Exceptional Development Team",
    quote:
      "TechSynergy transformed our digital presence with their exceptional development skills. Their team delivered a complex platform on time and exceeded all expectations.",
    reviewerName: "Mary Johnson",
    reviewerTitle: "CEO of TechCraft Solutions",
    companyLogo: "L",
  },
  {
    quoteTitle: "Outstanding Quality & Speed",
    quote:
      "Working with TechSynergy has been a game-changer for our company. Their nearshore model provides us with top talent at competitive rates without compromising quality.",
    reviewerName: "Mark Williams",
    reviewerTitle: "COO of InnovateNow Inc",
    companyLogo: "I",
  },
  {
    quoteTitle: "Reliable Technology Partner",
    quote:
      "From concept to deployment, TechSynergy proved to be a reliable technology partner. Their expertise in AI and data science helped us build cutting-edge solutions.",
    reviewerName: "Emily Clark",
    reviewerTitle: "CMO of Visionary Apps",
    companyLogo: "D",
  },
  {
    quoteTitle: "Seamless Collaboration",
    quote:
      "The collaborative approach of TechSynergy made it feel like they were part of our internal team. Communication was transparent and delivery was consistently on point.",
    reviewerName: "Emily Clark",
    reviewerTitle: "CMO of Visionary Apps",
    companyLogo: "D",
  },
];

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = direction === "left" ? -420 : 420;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 lg:py-20">
      <Container>
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
          {/* Decorative graphic - left side */}
          <div className="hidden flex-shrink-0 lg:block">
            <div className="relative h-[300px] w-[300px]">
              <div className="absolute left-4 top-4 h-[200px] w-[200px] rounded-full bg-[#3171DE]/10" />
              <div className="absolute bottom-4 right-4 h-[150px] w-[150px] rounded-full bg-[#66B066]/10" />
              <div className="absolute left-16 top-16 h-[120px] w-[120px] rounded-full bg-[#F3BC4C]/10" />
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="mb-4 text-3xl font-medium leading-tight text-[#3D3D3D] md:text-[40px] md:leading-[54px]">
              We&apos;ve stopped counting. Over 500 brands count on us.
            </h2>
            <p className="text-lg font-medium text-[#525252] md:text-xl">
              Our 4,000+ team has expertise in almost every programming language.
            </p>
          </div>
        </div>

        {/* Cards carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>

          {/* Nav arrows */}
          <div className="mt-8 flex justify-center gap-4">
            <ArrowButton direction="left" onClick={() => scroll("left")} />
            <ArrowButton direction="right" onClick={() => scroll("right")} />
          </div>
        </div>
      </Container>
    </section>
  );
}
