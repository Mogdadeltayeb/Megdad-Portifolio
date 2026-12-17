import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ShowcaseSlider from "@/components/ShowcaseSlider";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsAndBlog from "@/components/TestimonialsAndBlog";
import HireMeFooter from "@/components/HireMeFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#111827]">
      <Navbar />
      <Hero />
      <ShowcaseSlider />
      <AboutSection />
      <SkillsSection />
      <Suspense fallback={<div className="py-16 text-center text-sm text-gray-500">جاري تحميل المشاريع...</div>}>
        <PortfolioSection />
      </Suspense>
      <Suspense fallback={<div className="py-16 text-center text-sm text-gray-500">جاري تحميل التقييمات والمقالات...</div>}>
        <TestimonialsAndBlog />
      </Suspense>
      <HireMeFooter />
    </main>
  );
}