"use client";

import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useLanguage } from "@/context/language-context";

interface ApiTestimonial {
  id: string;
  clientName: string;
  roleOrOrg: string | null;
  rating: number;
  commentAr: string;
  commentEn?: string | null;
  project?: {
    id: string;
    titleAr: string;
    titleEn: string;
  } | null;
}

interface DisplayTestimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  projectTitle?: string;
}

interface BlogPostItem {
  id: string;
  title: string;
  date: string;
  excerpt?: string | null;
}

const LONG_QUOTE_THRESHOLD = 170;
const FETCH_TIMEOUT_MS = 8000;

export default function TestimonialsAndBlog() {
  const { t, lang } = useLanguage();
  const [dbTestimonials, setDbTestimonials] = useState<DisplayTestimonial[] | null>(
    null
  );
  const [dbPosts, setDbPosts] = useState<BlogPostItem[]>([]);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;

    const testimonialsController = new AbortController();
    const blogController = new AbortController();

    const testimonialsTimeout = window.setTimeout(
      () => testimonialsController.abort(),
      FETCH_TIMEOUT_MS
    );
    const blogTimeout = window.setTimeout(
      () => blogController.abort(),
      FETCH_TIMEOUT_MS
    );

    fetch("/api/testimonials", {
      cache: "no-store",
      signal: testimonialsController.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.testimonials)) return;
        const mapped: DisplayTestimonial[] = data.testimonials
          .slice(0, 3)
          .map((item: ApiTestimonial) => ({
            id: item.id,
            name: item.clientName,
            role:
              item.roleOrOrg ||
              (lang === "ar" ? "عميل مشروع" : "Project Client"),
            rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
            quote:
              lang === "en" && item.commentEn ? item.commentEn : item.commentAr,
            projectTitle: item.project
              ? lang === "ar"
                ? item.project.titleAr
                : item.project.titleEn
              : undefined,
          }));
        setDbTestimonials(mapped);
      })
      .catch(() => {
        if (active) setDbTestimonials(null);
      })
      .finally(() => {
        window.clearTimeout(testimonialsTimeout);
      });

    fetch("/api/blog", {
      cache: "no-store",
      signal: blogController.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.posts)) return;
        setDbPosts(data.posts.slice(0, 3));
      })
      .catch(() => {
        if (active) setDbPosts([]);
      })
      .finally(() => {
        window.clearTimeout(blogTimeout);
      });

    return () => {
      active = false;
      window.clearTimeout(testimonialsTimeout);
      window.clearTimeout(blogTimeout);
      testimonialsController.abort();
      blogController.abort();
    };
  }, [lang]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const testimonialsList: DisplayTestimonial[] =
    dbTestimonials && dbTestimonials.length > 0
      ? dbTestimonials
      : t.testimonials.items.slice(0, 3).map((item, idx) => ({
          id: `fallback-${idx}-${item.name}`,
          name: item.name,
          role: item.role,
          rating: 5,
          quote: item.quote,
        }));

  return (
    <>
      <section
        id="testimonials"
        className="bg-white py-16 md:py-20 border-t border-[#F3F4F6]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
              {t.testimonials.tag}
            </p>
            <h2 className="text-3xl font-extrabold text-[#111827]">
              {t.testimonials.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {testimonialsList.map((item) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              const isLong = item.quote.length > LONG_QUOTE_THRESHOLD;

              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#E5E7EB] hover:border-[#C8102E]/35 rounded-md p-6 shadow-sm flex flex-col justify-between h-full transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-full bg-[#C8102E]/10 text-[#C8102E] font-bold text-sm flex items-center justify-center shrink-0">
                          {item.name.slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-[#111827] truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#6B7280] truncate">
                            {item.role}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-0.5 text-[#C8102E] shrink-0 pt-1"
                        aria-label={`${item.rating} out of 5`}
                      >
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            fill={i < item.rating ? "#C8102E" : "none"}
                            color="#C8102E"
                          />
                        ))}
                      </div>
                    </div>

                    <p
                      className={`text-xs sm:text-sm text-[#6B7280] leading-relaxed ${
                        isExpanded ? "" : "line-clamp-4"
                      }`}
                    >
                      {item.quote}
                    </p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.id)}
                        className="mt-2 text-xs font-bold text-[#C8102E] hover:underline cursor-pointer"
                      >
                        {isExpanded
                          ? lang === "ar"
                            ? "عرض أقل"
                            : "Show less"
                          : lang === "ar"
                            ? "اقرأ المزيد"
                            : "Read more"}
                      </button>
                    )}
                  </div>

                  {item.projectTitle && (
                    <div className="mt-5 pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-[11px] text-[#6B7280]">
                      <span>{lang === "ar" ? "المشروع:" : "Project:"}</span>
                      <span className="font-semibold text-[#111827] truncate max-w-[70%]">
                        {item.projectTitle}
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {dbPosts.length > 0 && (
        <section id="blog" className="bg-[#F8F9FA] py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
                {t.blog.tag}
              </p>
              <h2 className="text-3xl font-extrabold text-[#111827]">
                {t.blog.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
              {dbPosts.map((post, idx) => (
                <article
                  key={post.id}
                  className="bg-white rounded-md border border-[#E5E7EB] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="h-40 bg-[#111827] flex items-center justify-center text-white/80 text-xs font-semibold tracking-widest uppercase">
                      ARTICLE 0{idx + 1}
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] font-bold text-[#C8102E] mb-2">
                        {post.date}
                      </p>
                      <h3 className="text-sm font-bold text-[#111827] leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-xs text-[#6B7280] mt-2 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}