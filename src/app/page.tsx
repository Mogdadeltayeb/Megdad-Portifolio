import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ShowcaseSlider from "@/components/ShowcaseSlider";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsAndBlog from "@/components/TestimonialsAndBlog";
import HireMeFooter from "@/components/HireMeFooter";

function SectionFallback({ label }: { label: string }) {
  return (
    <section className="py-16 text-center text-sm text-gray-500" aria-busy="true">
      {label}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#111827]">
      <Navbar />
      <Hero />
      <ShowcaseSlider />
      <AboutSection />
      <SkillsSection />
      <Suspense fallback={<SectionFallback label="جاري تحميل المشاريع..." />}>
        <PortfolioSection />
      </Suspense>
      <Suspense fallback={<SectionFallback label="جاري تحميل التقييمات والمقالات..." />}>
        <TestimonialsAndBlog />
      </Suspense>
      <HireMeFooter />
    </main>
  );
}