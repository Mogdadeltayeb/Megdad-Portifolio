"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "ar";

interface Translations {
  nav: {
    home: string;
    about: string;
    service: string;
    portfolio: string;
    testimonials: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    subtitle: string;
    cta: string;
  };
  about: {
    tag: string;
    title: string;
    subtitle: string;
    description: string;
    downloadCv: string;
    badgeTitle: string;
    badgeYears: string;
    badgeLabel: string;
  };
  skills: {
    tag: string;
    titlePrefix: string;
    titleAccent: string;
    titleSuffix: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  portfolio: {
    tag: string;
    title: string;
    items: {
      category: string;
      title: string;
      stack: string;
    }[];
  };
  testimonials: {
    tag: string;
    title: string;
    items: {
      name: string;
      role: string;
      quote: string;
    }[];
  };
  blog: {
    tag: string;
    title: string;
    items: {
      date: string;
      title: string;
    }[];
  };
  contact: {
    tag: string;
    title: string;
    phoneLabel: string;
    emailLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    sentSuccess: string;
  };
  footer: {
    rights: string;
  };
}

const translations: Record<Lang, Translations> = {
  en: {
    nav: {
      home: "HOME",
      about: "ABOUT ME",
      service: "SERVICE",
      portfolio: "PORTFOLIO",
      testimonials: "TESTIMONIALS",
      contact: "CONTACT ME",
    },
    hero: {
      greeting: "HELLO, I'M",
      name: "Al-Mogdad Al-Tayeb",
      subtitle:
        "Senior Data Analyst, BI Developer & Full-Stack Software Engineer based in Riyadh, Saudi Arabia.",
      cta: "CONTACT ME",
    },
    about: {
      tag: "ABOUT ME",
      title: "Data & Software Engineering Specialist",
      subtitle:
        "Building scalable data warehouses, executive BI dashboards, and modern web applications.",
      description:
        "I am Al-Mogdad Al-Tayeb, specializing in Data Warehousing, ETL pipelines (Python, SQL, Airflow, Power BI), and full-stack software development using Next.js, TypeScript, Node.js, and PostgreSQL.",
      downloadCv: "DOWNLOAD CV",
      badgeTitle: "Data & Full-Stack",
      badgeYears: "8+",
      badgeLabel: "Years of Experience",
    },
    skills: {
      tag: "RESUME",
      titlePrefix: "Combination of ",
      titleAccent: "Skill",
      titleSuffix: " & Experience",
      items: [
        {
          title: "Data Engineering & ETL",
          description:
            "Designing Star Schema data warehouses, automated Airflow pipelines, and clean SQL/Python data models.",
        },
        {
          title: "BI & Power BI Analytics",
          description:
            "Interactive executive dashboards, advanced DAX modeling, and KPI tracking for data-driven decisions.",
        },
        {
          title: "Full-Stack Web Systems",
          description:
            "End-to-end web & ERP applications built with Next.js, TypeScript, Node.js, Prisma, and PostgreSQL.",
        },
      ],
    },
    portfolio: {
      tag: "PORTFOLIO",
      title: "Selected Projects & Systems",
      items: [
        {
          category: "DATA WAREHOUSE & ETL",
          title: "E-Commerce Star Schema & Airflow Pipeline",
          stack: "PostgreSQL • Python • Apache Airflow • Docker",
        },
        {
          category: "BUSINESS INTELLIGENCE",
          title: "Saudi Tourism & Hospitality Analytics",
          stack: "Power BI • Python EDA • SQL • DAX",
        },
        {
          category: "FULL-STACK WEB APP",
          title: "Enterprise POS & Operations Management",
          stack: "Next.js • TypeScript • Prisma • PostgreSQL",
        },
      ],
    },
    testimonials: {
      tag: "TESTIMONIALS",
      title: "What people say about me",
      items: [
        {
          name: "Tariq Al-Mansoor",
          role: "Operations Director",
          quote:
            "Al-Mogdad transformed our raw operational spreadsheets into a real-time Power BI reporting system that cut weekly reporting time by 80%.",
        },
        {
          name: "Nadeen Abdelrahim",
          role: "Founder & Creative Director",
          quote:
            "Delivered a complete custom orders, finance, and inventory web system with clean architecture, high speed, and reliable support.",
        },
      ],
    },
    blog: {
      tag: "VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK",
      title: "My Blog",
      items: [
        {
          date: "TECH • 5 MIN READ",
          title: "Designing Star Schema Data Warehouses for Fast BI Queries",
        },
        {
          date: "ENGINEERING • 4 MIN READ",
          title: "Automating Daily ETL Pipelines with Python & Apache Airflow",
        },
        {
          date: "WEB DEV • 6 MIN READ",
          title: "Building Bilingual RTL/LTR Business Systems in Next.js",
        },
      ],
    },
    contact: {
      tag: "LET'S SAY HI",
      title: "Hire Me.",
      phoneLabel: "Call us directly:",
      emailLabel: "Contact Email:",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      subjectPlaceholder: "Your Subject",
      messagePlaceholder: "Your Message",
      submit: "SEND MESSAGE",
      sentSuccess: "Thank you! Your message has been prepared.",
    },
    footer: {
      rights: "© 2026 Al-Mogdad Al-Tayeb. All Rights Reserved.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "نبذة عني",
      service: "الخدمات",
      portfolio: "أعمالي",
      testimonials: "آراء العملاء",
      contact: "تواصل معي",
    },
    hero: {
      greeting: "مرحباً، أنا",
      name: "المقداد الطيب",
      subtitle:
        "محلل بيانات أول، مطور ذكاء أعمال (BI)، ومهندس برمجيات متكامل مقيم في الرياض، المملكة العربية السعودية.",
      cta: "تواصل معي",
    },
    about: {
      tag: "نبذة عني",
      title: "متخصص في هندسة البيانات وتطوير الأنظمة",
      subtitle:
        "بناء مستودعات البيانات، لوحات معلومات ذكاء الأعمال التنفيذية، وتطبيقات الويب الحديثة.",
      description:
        "أنا المقداد الطيب، متخصص في مستودعات البيانات وخطوط المعالجة ETL باستخدام Python وSQL وAirflow وPower BI، بالإضافة إلى تطوير تطبيقات الويب المتكاملة عبر Next.js وTypeScript وNode.js وPostgreSQL.",
      downloadCv: "تحميل السيرة الذاتية",
      badgeTitle: "البيانات والبرمجة",
      badgeYears: "+5",
      badgeLabel: "سنوات من الخبرة",
    },
    skills: {
      tag: "المهارات والخبرات",
      titlePrefix: "مزيج من ",
      titleAccent: "المهارة",
      titleSuffix: " والخبرة العملية",
      items: [
        {
          title: "هندسة البيانات وخطوط ETL",
          description:
            "تصميم مستودعات البيانات بنموذج Star Schema وأتمتة تدفق البيانات عبر Python وSQL وAirflow.",
        },
        {
          title: "ذكاء الأعمال ولوحات Power BI",
          description:
            "بناء لوحات تحكم تفاعلية ونمذجة DAX متقدمة لمتابعة مؤشرات الأداء ودعم اتخاذ القرار.",
        },
        {
          title: "تطوير أنظمة الويب المتكاملة",
          description:
            "تطوير تطبيقات ويب وأنظمة إدارة متكاملة باستخدام Next.js وTypeScript وPrisma وPostgreSQL.",
        },
      ],
    },
    portfolio: {
      tag: "معرض الأعمال",
      title: "مشاريع وأنظمة مختارة",
      items: [
        {
          category: "مستودعات البيانات و ETL",
          title: "نظام مستودع بيانات التجارة الإلكترونية",
          stack: "PostgreSQL • Python • Apache Airflow • Docker",
        },
        {
          category: "ذكاء الأعمال والتحليلات",
          title: "تحليل بيانات السياحة والضيافة في السعودية",
          stack: "Power BI • Python EDA • SQL • DAX",
        },
        {
          category: "تطبيقات الويب المتكاملة",
          title: "نظام إدارة العمليات ونقاط البيع",
          stack: "Next.js • TypeScript • Prisma • PostgreSQL",
        },
      ],
    },
    testimonials: {
      tag: "آراء العملاء",
      title: "ماذا يقول العملاء عن عملي",
      items: [
        {
          name: "طارق المنصور",
          role: "مدير العمليات",
          quote:
            "حوّل المقداد ملفات البيانات التشغيلية لدينا إلى منظومة تقارير فورية على Power BI قللت وقت إعداد التقارير الأسبوعية بنسبة 80%.",
        },
        {
          name: "نادين عبدالرحيم",
          role: "مؤسسة ومديرة إبداعية",
          quote:
            "نفّذ لنا نظام ويب متكامل لإدارة الطلبات والمالية والمخزون ببنية نظيفة وسرعة عالية ودعم مستمر.",
        },
      ],
    },
    blog: {
      tag: "تصفح مقالاتي التقنية وشاركني رأيك",
      title: "المدونة التقنية",
      items: [
        {
          date: "تقنية • 5 دقائق قراءة",
          title: "تصميم مستودعات البيانات Star Schema لتسريع استعلامات BI",
        },
        {
          date: "هندسة بيانات • 4 دقائق قراءة",
          title: "أتمتة خطوط البيانات اليومية باستخدام Python وApache Airflow",
        },
        {
          date: "تطوير ويب • 6 دقائق قراءة",
          title: "بناء أنظمة أعمال ثنائية اللغة RTL/LTR باستخدام Next.js",
        },
      ],
    },
    contact: {
      tag: "لنتواصل الآن",
      title: "وظّفني لمشروعك.",
      phoneLabel: "اتصل مباشرة:",
      emailLabel: "البريد الإلكتروني:",
      namePlaceholder: "الاسم الكامل",
      emailPlaceholder: "البريد الإلكتروني",
      subjectPlaceholder: "موضوع الرسالة",
      messagePlaceholder: "تفاصيل الرسالة أو المشروع",
      submit: "إرسال الرسالة",
      sentSuccess: "شكراً لك! تم تجهيز رسالتك بنجاح.",
    },
    footer: {
      rights: "© 2026 المقداد الطيب. جميع الحقوق محفوظة.",
    },
  },
};

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Translations;
  toggleLang: () => void;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <LanguageContext.Provider
      value={{ lang, dir, t: translations[lang], toggleLang, setLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}