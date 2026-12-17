"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/language-context";

interface ProjectImage {
  url: string;
  altAr?: string | null;
  altEn?: string | null;
}

interface DbProject {
  id: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string | null;
  summaryEn: string | null;
  stack: string;
  liveUrl: string | null;
  featured: boolean;
  images?: ProjectImage[];
}

interface CardItem {
  key: string;
  title: string;
  summary?: string | null;
  category: string;
  stack: string;
  href?: string;
  images: ProjectImage[];
}

export default function PortfolioSection() {
  const { t, lang } = useLanguage();
  const [dbProjects, setDbProjects] = useState<DbProject[] | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    fetch("/api/portfolio", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data.projects)) {
          setDbProjects(data.projects);
        }
      })
      .catch(() => {
        if (active) setDbProjects(null);
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const items: CardItem[] =
    dbProjects && dbProjects.length > 0
      ? dbProjects.map((proj) => ({
          key: proj.id,
          title: lang === "ar" ? proj.titleAr : proj.titleEn,
          summary: lang === "ar" ? proj.summaryAr : proj.summaryEn,
          category: proj.featured
            ? lang === "ar"
              ? "مشروع مميز"
              : "FEATURED SYSTEM"
            : lang === "ar"
              ? "مشروع برمجي"
              : "SOFTWARE SYSTEM",
          stack: proj.stack,
          href: proj.liveUrl || undefined,
          images: Array.isArray(proj.images) ? proj.images : [],
        }))
      : t.portfolio.items.map((item) => ({
          key: item.title,
          title: item.title,
          category: item.category,
          stack: item.stack,
          images: [],
        }));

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
          {items.map((project, idx) => {
            const stackTags = project.stack
              .split(/[•,|/]+/)
              .map((s) => s.trim())
              .filter(Boolean)
              .slice(0, 4);

            const coverImage = project.images?.[0];
            const indexLabel = String(idx + 1).padStart(2, "0");
            const isLive = Boolean(project.href);

            const liveBadgeText = isLive
              ? lang === "ar"
                ? "معاينة حية"
                : "LIVE DEMO"
              : lang === "ar"
                ? "عرض ضمن المعرض"
                : "PORTFOLIO SHOWCASE";

            const footerHintText = isLive
              ? lang === "ar"
                ? "انقر لفتح المشروع مباشرة"
                : "Click to open live project"
              : lang === "ar"
                ? "تفاصيل المشروع متاحة"
                : "Project overview";

            const cardBody = (
              <>
                <div className="relative h-48 shrink-0 bg-gradient-to-br from-[#111827] to-[#1F2937] overflow-hidden text-white">
                  {coverImage?.url ? (
                    <>
                      <img
                        src={coverImage.url}
                        alt={
                          (lang === "ar" ? coverImage.altAr : coverImage.altEn) ||
                          project.title
                        }
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/25 to-transparent" />
                    </>
                  ) : null}

                  <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-wider text-[#FCA5A5] bg-[#111827]/75 px-2 py-0.5 rounded">
                        {indexLabel} / PROJECT
                      </span>

                      <div className="flex items-center gap-1.5">
                        {project.images.length > 1 && (
                          <span className="text-[10px] font-medium bg-white/90 text-[#111827] px-2 py-0.5 rounded">
                            {lang === "ar"
                              ? `${project.images.length} صور`
                              : `${project.images.length} shots`}
                          </span>
                        )}

                        {isLive && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#C8102E] text-white px-2 py-0.5 rounded">
                            <span>{liveBadgeText}</span>
                            <ArrowUpRight size={12} />
                          </span>
                        )}
                      </div>
                    </div>

                    <div dir="ltr" className="flex flex-wrap gap-1.5">
                      {stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium bg-[#111827]/80 text-gray-100 px-2 py-0.5 rounded border border-white/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider uppercase text-[#C8102E] mb-2">
                      {project.category}
                    </p>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#C8102E] transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      {isLive && (
                        <ArrowUpRight
                          size={18}
                          className="text-[#C8102E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5"
                        />
                      )}
                    </div>
                    {project.summary && (
                      <p className="text-xs text-[#6B7280] mt-2 line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-[11px]">
                    <span className="text-[#6B7280]">{footerHintText}</span>
                    {isLive ? (
                      <span className="font-semibold text-[#C8102E] inline-flex items-center gap-0.5">
                        {liveBadgeText}
                        <ArrowUpRight size={13} />
                      </span>
                    ) : (
                      <span className="text-[#9CA3AF]">{liveBadgeText}</span>
                    )}
                  </div>
                </div>
              </>
            );

            return project.href ? (
              <a
                key={project.key}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} - ${liveBadgeText}`}
                className="group bg-[#F8F9FA] rounded-md border border-[#E5E7EB] hover:border-[#C8102E]/40 overflow-hidden hover:shadow-md transition-all flex flex-col h-full cursor-pointer"
              >
                {cardBody}
              </a>
            ) : (
              <article
                key={project.key}
                className="group bg-[#F8F9FA] rounded-md border border-[#E5E7EB] overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full"
              >
                {cardBody}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}