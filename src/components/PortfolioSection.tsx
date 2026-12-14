"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function PortfolioSection() {
  const { t } = useLanguage();

  return (
    <section id="portfolio" className="bg-white py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
            {t.portfolio.tag}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827]">
            {t.portfolio.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.portfolio.items.map((project, idx) => (
            <article
              key={project.title}
              className="group bg-[#F8F9FA] rounded-md border border-[#E5E7EB] overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* معاينة مرئية نظيفة بدون صور مكسورة */}
              <div className="h-44 bg-gradient-to-br from-[#111827] to-[#1F2937] p-6 flex flex-col justify-between text-white">
                <span className="text-[11px] font-bold tracking-wider text-[#F87171]">
                  0{idx + 1} / PROJECT
                </span>
                <p className="text-sm font-semibold text-gray-200">
                  {project.stack}
                </p>
              </div>

              <div className="p-6 bg-white">
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#C8102E] mb-2">
                  {project.category}
                </p>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-[#111827] group-hover:text-[#C8102E] transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={18}
                    className="text-[#6B7280] group-hover:text-[#C8102E] shrink-0 mt-1"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}