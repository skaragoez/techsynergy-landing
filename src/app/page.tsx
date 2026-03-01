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
      <Header />
      <main>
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
