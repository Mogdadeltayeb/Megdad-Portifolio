"use client";

import React from "react";
import { Database, BarChart3, Code2 } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function SkillsSection() {
  const { t, dir } = useLanguage();
  const icons = [Database, BarChart3, Code2];

  return (
    <section id="service" dir={dir} className="bg-[#F8F9FA] py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-lg mb-12">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
            {t.skills.tag}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] leading-tight">
            {t.skills.titlePrefix}
            <span className="text-[#C8102E]">{t.skills.titleAccent}</span>
            {t.skills.titleSuffix}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.skills.items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <article
                key={item.title}
                className="bg-white rounded-md p-8 border border-[#E5E7EB]/70 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-md bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center mb-6">
                  <Icon size={22} />
                </div>
                <h3 className="text-base font-bold text-[#111827] mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}