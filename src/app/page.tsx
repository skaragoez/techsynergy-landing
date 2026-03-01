import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TeamsSection from "@/components/sections/TeamsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TechnologiesSection from "@/components/sections/TechnologiesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import BlogSection from "@/components/sections/BlogSection";
import CrewSection from "@/components/sections/CrewSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[50px] focus:bg-[#3171DE] focus:px-6 focus:py-3 focus:text-white focus:no-underline"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <TeamsSection />
        <ServicesSection />
        <TechnologiesSection />
        <TestimonialsSection />
        <WhyChooseUsSection />
        <BlogSection />
        <CrewSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
