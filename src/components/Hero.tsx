"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/language-context";

const PROFILE_IMAGE = "/person.png";

export default function Hero() {
  const { lang, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const displayName = lang === "ar" ? "المقداد الطيب" : "Al-Mogdad Al-Tayeb";
  const displayRole =
    lang === "ar"
      ? "مهندس بيانات وبرمجيات متكامل"
      : "Data & Software Engineer";
  const initials = lang === "ar" ? "م ط" : "AT";

  return (
    <section
      id="home"
      className="relative bg-[#F8F9FA] overflow-hidden pt-12 pb-16 md:pt-16 md:pb-20"
    >
      {/* زخرفة دائرية خفيفة في الخلفية */}
      <div className="pointer-events-none absolute top-14 left-12 w-16 h-16 rounded-full border-8 border-dashed border-[#C8102E]/15" />
      <div className="pointer-events-none absolute bottom-12 left-1/3 w-12 h-12 rounded-full border-4 border-dotted border-[#C8102E]/20" />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* العمود النصي */}
        <div className="space-y-5 z-10 min-w-0">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E]">
            {t.hero.greeting}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-extrabold text-[#111827] leading-tight break-words">
            {t.hero.name || displayName}
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] max-w-md leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              className="inline-block bg-[#C8102E] hover:bg-[#A50D26] text-white text-xs font-bold tracking-wider uppercase px-8 py-4 rounded-sm shadow-sm transition-colors"
            >
              {t.hero.cta}
            </a>
          </div>
        </div>

        {/* عمود الصورة */}
        <div className="relative flex justify-center md:justify-end shrink-0">
          <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-2xl bg-gradient-to-b from-white to-[#F3F4F6] border border-[#E5E7EB] shadow-sm flex flex-col items-center justify-between p-5 text-center overflow-hidden">
            {!imgError ? (
              <div className="w-full h-60 sm:h-72 rounded-xl overflow-hidden bg-[#F8F9FA] border border-[#E5E7EB]/80">
                <img
                  src={PROFILE_IMAGE}
                  alt={displayName}
                  className="w-full h-full object-cover object-top"
                  onError={() => setImgError(true)}
                />
              </div>
            ) : (
              <div className="my-auto w-20 h-20 rounded-full bg-[#C8102E]/10 text-[#C8102E] font-extrabold text-2xl flex items-center justify-center">
                {initials}
              </div>
            )}

            <div className="pt-3">
              <p className="text-sm font-bold text-[#111827]">{displayName}</p>
              <p className="text-xs text-[#6B7280] mt-0.5">{displayRole}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}