"use client";

import { useRef } from "react";
import Container from "../ui/Container";
import WhyUsCard from "../ui/WhyUsCard";
import ArrowButton from "../ui/ArrowButton";
import GradientText from "../ui/GradientText";

const cards = [
  {
    title: "Expertise Across the Tech Spectrum",
    description:
      "Our diverse team brings deep knowledge across multiple technologies, ensuring the right solution for every challenge.",
    variant: "white" as const,
  },
  {
    title: "Proven Track Record of Success",
    description:
      "With hundreds of successful projects delivered, our track record speaks for itself in quality and reliability.",
    variant: "green" as const,
  },
  {
    title: "Collaborative Approach, Transparent Communication",
    description:
      "We believe in open, honest communication and a collaborative workflow that keeps you informed every step of the way.",
    variant: "white" as const,
  },
  {
    title: "Tailored Solutions for Your Unique Needs",
    description:
      "No cookie-cutter solutions here. We craft custom strategies and implementations tailored to your specific requirements.",
    variant: "blue" as const,
  },
];

export default function WhyChooseUsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="relative rounded-[35.386px] bg-[#F7F7FD] px-8 py-16 lg:px-16 lg:py-[70px]">
          {/* Decorative blobs */}
          <div className="absolute right-8 top-8 hidden lg:block">
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 0L24 8L32 4L28 12L36 16L28 20L32 28L24 24L20 32L16 24L8 28L12 20L4 16L12 12L8 4L16 8L20 0Z"
                fill="#4AC0F2"
                opacity="0.4"
              />
            </svg>
          </div>
          <div className="absolute bottom-8 left-8 hidden lg:block">
            <svg aria-hidden="true" width="25" height="25" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 0L24 8L32 4L28 12L36 16L28 20L32 28L24 24L20 32L16 24L8 28L12 20L4 16L12 12L8 4L16 8L20 0Z"
                fill="#66B066"
                opacity="0.4"
              />
            </svg>
          </div>

          <h2 className="mb-12 text-center text-3xl font-medium text-[#3D3D3D] md:text-[40px]">
            Choose Us: Your Path to Innovation and{" "}
            <GradientText variant="blue">Success</GradientText>
          </h2>

          <div className="relative">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 lg:gap-[38px] lg:justify-center lg:flex-wrap"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {cards.map((card, i) => (
                <WhyUsCard key={i} {...card} />
              ))}
            </div>

            <div className="mt-8 flex justify-center gap-4">
              <ArrowButton direction="left" onClick={() => scroll("left")} />
              <ArrowButton direction="right" onClick={() => scroll("right")} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
