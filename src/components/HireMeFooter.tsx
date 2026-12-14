"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/language-context";

export default function HireMeFooter() {
  const { lang, t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const displayName =
    lang === "ar" ? "المقداد الطيب" : "Al-Mogdad Al-Tayeb";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section id="contact" className="bg-white py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* نموذج التواصل */}
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
              {t.contact.tag}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-3">
              {t.contact.title}
            </h2>
            <p className="text-xs text-[#6B7280] mb-1">
              {t.contact.phoneLabel}{" "}
              <span className="font-semibold text-[#111827]" dir="ltr">
                +966 59 961 6417
              </span>
            </p>
            <p className="text-xs text-[#6B7280] mb-6">
              {t.contact.emailLabel}{" "}
              <span className="font-semibold text-[#111827]">
                almogdadaltayeb@outlook.com
              </span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder={t.contact.namePlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
              <input
                type="email"
                required
                placeholder={t.contact.emailPlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
              <input
                type="text"
                required
                placeholder={t.contact.subjectPlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
              <textarea
                rows={4}
                required
                placeholder={t.contact.messagePlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
              <button
                type="submit"
                className="bg-[#C8102E] hover:bg-[#A50D26] text-white text-xs font-bold tracking-wider uppercase px-8 py-3.5 rounded-sm transition-colors cursor-pointer"
              >
                {t.contact.submit}
              </button>

              {submitted && (
                <p className="text-xs font-semibold text-emerald-700 pt-1">
                  {t.contact.sentSuccess}
                </p>
              )}
            </form>
          </div>

          {/* البطاقة الجانبية المقابلة للنموذج */}
          <div className="flex justify-center md:justify-end">
            <div className="w-72 sm:w-80 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-8 text-center shadow-sm">
              <div className="w-24 h-24 rounded-full bg-[#C8102E] text-white font-extrabold text-3xl flex items-center justify-center mx-auto mb-4">
                AT
              </div>
              <h3 className="text-lg font-bold text-[#111827]">
                {displayName}
              </h3>
              <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
                {lang === "ar"
                  ? "الرياض، المملكة العربية السعودية • متاح لمشاريع تحليل البيانات وذكاء الأعمال وتطوير الأنظمة المتكاملة"
                  : "Riyadh, Saudi Arabia • Available for Data Analytics, BI & Full-Stack Software Projects"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* الفوتر الداكن مع إبراز اللوقو بوضوح */}
      <footer className="bg-[#18181B] text-white py-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3.5 shrink-0 group">
            <span className="bg-[#F8F9FA] rounded-md p-1.5 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <img
                src="/logo.png"
                alt={displayName}
                className="h-9 w-auto object-contain"
              />
            </span>
            <span className="font-extrabold text-sm tracking-tight text-white whitespace-nowrap">
              {displayName}
            </span>
          </a>

          <div className="flex items-center gap-5 text-xs text-gray-400">
            <a href="#home" className="hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="#portfolio" className="hover:text-white transition-colors">
              GitHub
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Email
            </a>
          </div>

          <p className="text-xs text-gray-400">{t.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}