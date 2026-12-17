"use client";

import React from "react";
import { useLanguage } from "@/context/language-context";

const CV_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1xyItIorBCvLzTHKopk5n7ffCJfvB60p1";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-white py-20 md:py-24 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-14">
        {/* النص التعريفي */}
        <div className="space-y-5">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E]">
            {t.about.tag}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] leading-snug">
            {t.about.title}
          </h2>
          <p className="text-sm font-semibold text-[#374151] leading-relaxed">
            {t.about.subtitle}
          </p>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            {t.about.description}
          </p>
          <div className="pt-3">
            <a
              href={CV_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              download="Al-Moqdad-Al-Tayeb-CV.pdf"
              className="inline-block bg-[#C8102E] hover:bg-[#A50D26] text-white text-xs font-bold tracking-wider uppercase px-8 py-4 rounded-sm shadow-sm transition-colors"
            >
              {t.about.downloadCv}
            </a>
          </div>
        </div>

        {/* الصورة + البطاقة العائمة بحدود قرمزية */}
        <div className="relative flex justify-center pt-6 md:pt-0">
          <div className="w-72 sm:w-80 min-h-80 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-6 flex flex-col justify-between shadow-sm">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 text-[11px] font-bold bg-[#C8102E]/10 text-[#C8102E] rounded">
                BI • ETL • NEXT.JS
              </span>
              <h3 className="text-lg font-bold text-[#111827] pt-2">
                Enterprise Architecture
              </h3>
              <p className="text-xs text-[#6B7280] leading-relaxed">
                SQL Server • PostgreSQL • Python • Power BI • TypeScript
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-4 mt-6 border-t border-[#E5E7EB] text-center">
              <div>
                <p className="text-base font-extrabold text-[#111827]">20+</p>
                <p className="text-[11px] text-[#6B7280]">Dashboards</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-[#111827]">15+</p>
                <p className="text-[11px] text-[#6B7280]">Systems</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-[#111827]">100%</p>
                <p className="text-[11px] text-[#6B7280]">Delivery</p>
              </div>
            </div>
          </div>

          {/* البطاقة المتداخلة كما في التصميم */}
          <div className="absolute -top-2 sm:-top-6 end-1 sm:end-6 bg-white border border-[#C8102E]/40 rounded-lg shadow-md px-5 py-4 sm:px-6 sm:py-5 w-44 sm:w-48">
            <p className="text-xs font-semibold text-[#C8102E] border-b border-[#E5E7EB] pb-2">
              {t.about.badgeTitle}
            </p>
            <p className="text-3xl font-extrabold text-[#111827] mt-3">
              {t.about.badgeYears}
            </p>
            <p className="text-xs text-[#6B7280] mt-1 leading-snug">
              {t.about.badgeLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}