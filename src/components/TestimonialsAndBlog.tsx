"use client";

import React from "react";
import { Star } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function TestimonialsAndBlog() {
  const { t } = useLanguage();

  return (
    <>
      {/* قسم آراء العملاء */}
      <section id="testimonials" className="bg-white py-16 md:py-20 border-t border-[#F3F4F6]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
              {t.testimonials.tag}
            </p>
            <h2 className="text-3xl font-extrabold text-[#111827]">
              {t.testimonials.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.testimonials.items.map((item) => (
              <div
                key={item.name}
                className="bg-white border border-[#E5E7EB] rounded-md p-7 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#C8102E]/10 text-[#C8102E] font-bold text-sm flex items-center justify-center">
                      {item.name.slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#6B7280]">{item.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#C8102E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="#C8102E" />
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                  {item.quote}
                </p>
              </div>
            ))}
          </div>

          {/* نقاط التمرير الزخرفية */}
          <div className="flex justify-center gap-2 mt-8">
            <span className="w-4 h-1.5 rounded-full bg-[#C8102E]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" />
          </div>
        </div>
      </section>

      {/* قسم المدونة My Blog */}
      <section className="bg-[#F8F9FA] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
              {t.blog.tag}
            </p>
            <h2 className="text-3xl font-extrabold text-[#111827]">
              {t.blog.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {t.blog.items.map((post, idx) => (
              <article
                key={post.title}
                className="bg-white rounded-md border border-[#E5E7EB] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-40 bg-[#111827] flex items-center justify-center text-white/80 text-xs font-semibold tracking-widest uppercase">
                  ARTICLE 0{idx + 1}
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-bold text-[#C8102E] mb-2">
                    {post.date}
                  </p>
                  <h3 className="text-sm font-bold text-[#111827] leading-snug">
                    {post.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}