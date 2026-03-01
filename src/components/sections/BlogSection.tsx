"use client";

import { useRef } from "react";
import Container from "../ui/Container";
import BlogCard from "../ui/BlogCard";
import ArrowButton from "../ui/ArrowButton";

const blogs = [
  {
    image: "#8B9DC3",
    title: "The Power of UI/UX: Creating Engaging Digital Experiences",
    description:
      "Discover how thoughtful UI/UX design can transform user engagement and drive business growth in the digital age.",
    author: "Emily Carter",
  },
  {
    image: "#7BA38C",
    title: "Agile Development: The Key to Flexibility",
    description:
      "Learn why agile methodology is the preferred approach for modern software development and how it ensures project success.",
    author: "Alex Turner",
  },
  {
    image: "#A3917B",
    title: "Mobile App Development Trends to Watch in 2023",
    description:
      "Stay ahead of the curve with the latest mobile app development trends that are shaping the industry this year.",
    author: "Sarah Mitchell",
  },
  {
    image: "#9B8BA3",
    title: "E-Commerce Evolution: Strategies for Building a Successful Online Store",
    description:
      "Explore proven strategies for building and scaling a successful e-commerce platform in today's competitive market.",
    author: "Michael Anderson",
  },
];

export default function BlogSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = direction === "left" ? -560 : 560;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="mb-12 flex items-start gap-4">
          <div className="hidden lg:block">
            <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 0L24 8L32 4L28 12L36 16L28 20L32 28L24 24L20 32L16 24L8 28L12 20L4 16L12 12L8 4L16 8L20 0Z"
                fill="#66B066"
                opacity="0.6"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-medium text-[#3D3D3D] md:text-[40px]">
            Our Latest Insights
          </h2>
        </div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {blogs.map((blog, i) => (
              <BlogCard key={i} {...blog} />
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <ArrowButton direction="left" onClick={() => scroll("left")} />
            <ArrowButton direction="right" onClick={() => scroll("right")} />
          </div>
        </div>
      </Container>
    </section>
  );
}
