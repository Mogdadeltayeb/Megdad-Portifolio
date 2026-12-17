"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const CAROUSEL_IMAGES: string[] = [
  "/Slide-1.png",
  "/Slide-2.png",
  "/Slide-3.png",
];

export default function ShowcaseSlider() {
  const { lang, dir } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [zoomed, setZoomed] = useState(false);

  const total = CAROUSEL_IMAGES.length;
  const currentSrc = CAROUSEL_IMAGES[activeIndex];
  const isBroken = !!failed[activeIndex];
  const progressPercent = ((activeIndex + 1) / total) * 100;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomed(false);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [total]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === "ar" ? "معرض الصور" : "Image Carousel"}
      className="bg-[#ECEEEF] py-12 md:py-16 border-y border-[#E5E7EB]"
    >
      <div className="max-w-5xl mx-auto px-6 flex justify-center">
        <div className="group relative w-full h-[320px] sm:h-[440px] md:h-[500px] rounded-md overflow-hidden bg-[#F8F9FA] border border-white/80 ring-1 ring-black/10 shadow-[0_22px_45px_-12px_rgba(17,24,39,0.22)] flex items-center justify-center">
          {/* مؤشر تقدم علوي رفيع */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-black/10 z-20">
            <div
              className="h-full bg-[#C8102E] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!isBroken ? (
            <img
              key={currentSrc}
              src={currentSrc}
              alt={`${lang === "ar" ? "شريحة" : "Slide"} ${activeIndex + 1}`}
              decoding="async"
              loading="eager"
              onClick={() => setZoomed(true)}
              onError={() =>
                setFailed((prev) => ({ ...prev, [activeIndex]: true }))
              }
              className="w-full h-full object-contain p-2 sm:p-4 cursor-zoom-in transition-transform duration-300 ease-out group-hover:scale-[1.01]"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center text-xs text-[#6B7280] tracking-wide"
              dir="ltr"
            >
              {currentSrc}
            </div>
          )}

          {/* زر السابق */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={lang === "ar" ? "السابق" : "Previous"}
            className="absolute start-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 text-[#111827] hover:bg-[#C8102E] hover:text-white ring-1 ring-black/15 shadow-md flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            {dir === "rtl" ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>

          {/* زر التالي */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={lang === "ar" ? "التالي" : "Next"}
            className="absolute end-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 text-[#111827] hover:bg-[#C8102E] hover:text-white ring-1 ring-black/15 shadow-md flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            {dir === "rtl" ? (
              <ChevronLeft size={18} />
            ) : (
              <ChevronRight size={18} />
            )}
          </button>

          {/* أرقام الشرائح في أسفل منتصف الصورة */}
          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#111827]/75 backdrop-blur-[2px]">
            {CAROUSEL_IMAGES.map((_, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${lang === "ar" ? "شريحة" : "Slide"} ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#C8102E] text-white ring-2 ring-white scale-110"
                      : "bg-white/90 text-[#111827] hover:bg-white"
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* معاينة الصورة بالحجم الكامل عند النقر */}
      {zoomed && !isBroken && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lang === "ar" ? "معاينة الشريحة" : "Slide Preview"} ${activeIndex + 1}`}
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label={lang === "ar" ? "إغلاق" : "Close"}
              className="self-end mb-3 w-9 h-9 rounded-full bg-white/15 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
            <img
              src={currentSrc}
              alt={`${lang === "ar" ? "شريحة" : "Slide"} ${activeIndex + 1}`}
              className="max-h-[82vh] w-auto max-w-full object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}