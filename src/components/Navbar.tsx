"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function Navbar() {
  const { lang, t, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const displayName = lang === "ar" ? "المقداد الطيب" : "Al-Mogdad Al-Tayeb";
  const initials = lang === "ar" ? "م ط" : "AT";

  const navLinks = [
    { href: "#home", label: t.nav.home, active: true },
    { href: "#about", label: t.nav.about, active: false },
    { href: "#service", label: t.nav.service, active: false },
    { href: "#portfolio", label: t.nav.portfolio, active: false },
    { href: "#testimonials", label: t.nav.testimonials, active: false },
    { href: "#contact", label: t.nav.contact, active: false },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F8F9FA]/95 backdrop-blur border-b border-[#E5E7EB]/60">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* اللوقو المكبّر والاسم بجانبه مباشرة */}
        <a href="#home" className="flex items-center gap-3.5 shrink-0 group">
          {!logoError ? (
            <img
              src="/logo.png"
              alt={`${displayName} Logo`}
              onError={() => setLogoError(true)}
              className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          ) : (
            <span className="h-10 px-2.5 rounded-md bg-[#C8102E] text-white font-extrabold text-sm flex items-center justify-center">
              {initials}
            </span>
          )}
          <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#111827] whitespace-nowrap">
            {displayName}
          </span>
        </a>

        {/* روابط التنقل لسطح المكتب */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-semibold tracking-wider whitespace-nowrap transition-colors ${
                link.active
                  ? "text-[#C8102E]"
                  : "text-[#374151] hover:text-[#C8102E]"
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* زر تبديل اللغة */}
          <button
            type="button"
            onClick={toggleLang}
            className="px-3.5 py-1.5 rounded-full border border-[#E5E7EB] bg-white text-xs font-semibold text-[#111827] hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer whitespace-nowrap"
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>
        </nav>

        {/* أزرار الجوال */}
        <div className="flex items-center gap-3 md:hidden shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="px-3 py-1 rounded-full border border-[#E5E7EB] bg-white text-xs font-semibold text-[#111827] whitespace-nowrap"
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="p-2 text-[#111827] cursor-pointer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة للجوال */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E5E7EB] px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-wider text-[#374151] hover:text-[#C8102E] py-1"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}