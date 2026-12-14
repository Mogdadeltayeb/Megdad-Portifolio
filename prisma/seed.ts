import "dotenv/config";
import { PrismaClient, FinanceType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1) المشاريع وصورها
  const projectsData = [
    {
      id: "seed-proj-cafe-pos",
      titleAr: "نظام إدارة المقاهي ونقاط البيع",
      titleEn: "Café Operations & POS System",
      summaryAr:
        "نظام متكامل لإدارة الطلبات، الصلاحيات، حجز الطاولات، المخزون، وتقارير الإيرادات اليومية.",
      summaryEn:
        "End-to-end operations platform with RBAC, table reservations, inventory tracking, and revenue reporting.",
      stack: "Next.js • TypeScript • Prisma • PostgreSQL",
      liveUrl: "https://example.com/cafe-pos",
      featured: true,
      images: [
        {
          url: "/carousel/shot-1.png",
          altAr: "شاشة لوحة تحكم النظام",
          altEn: "System dashboard screen",
          sortOrder: 0,
        },
      ],
    },
    {
      id: "seed-proj-atelier-ops",
      titleAr: "منصة إدارة الطلبات والعمليات التشغيلية",
      titleEn: "Custom Orders & Operations Platform",
      summaryAr:
        "إدارة الطلبات الخاصة، إسناد المهام، سندات القبض، الموظفين، والمصروفات التشغيلية.",
      summaryEn:
        "Manage custom client orders, task assignments, payment receipts, staff records, and expenses.",
      stack: "Next.js • TypeScript • Prisma • PostgreSQL",
      liveUrl: "https://example.com/atelier-ops",
      featured: true,
      images: [
        {
          url: "/carousel/shot-2.png",
          altAr: "شاشة نقطة البيع والعمليات",
          altEn: "POS and operations screen",
          sortOrder: 0,
        },
      ],
    },
    {
      id: "seed-proj-data-bi",
      titleAr: "منصة تدقيق البيانات والتحليلات التنفيذية",
      titleEn: "Data Cleansing & Executive BI Suite",
      summaryAr:
        "مسارات تدقيق وتنظيف بيانات، نماذج مستودعات بيانات Star Schema، ولوحات تحليلية تفاعلية.",
      summaryEn:
        "Automated data validation workflows, star-schema warehousing, and interactive analytical views.",
      stack: "Python • FastAPI • SQL • Power BI",
      liveUrl: "https://example.com/data-bi",
      featured: false,
      images: [
        {
          url: "/carousel/shot-3.png",
          altAr: "شاشة لوحة المؤشرات والتحليلات",
          altEn: "Analytics dashboard screen",
          sortOrder: 0,
        },
      ],
    },
  ];

  for (const proj of projectsData) {
    await prisma.project.upsert({
      where: { id: proj.id },
      update: {
        titleAr: proj.titleAr,
        titleEn: proj.titleEn,
        summaryAr: proj.summaryAr,
        summaryEn: proj.summaryEn,
        stack: proj.stack,
        liveUrl: proj.liveUrl,
        featured: proj.featured,
      },
      create: {
        id: proj.id,
        titleAr: proj.titleAr,
        titleEn: proj.titleEn,
        summaryAr: proj.summaryAr,
        summaryEn: proj.summaryEn,
        stack: proj.stack,
        liveUrl: proj.liveUrl,
        featured: proj.featured,
        images: {
          create: proj.images,
        },
      },
    });
  }

  // 2) سجلات الإيرادات والمصروفات بالريال السعودي (SAR)
  const existingFinanceCount = await prisma.financeRecord.count();
  if (existingFinanceCount === 0) {
    await prisma.financeRecord.createMany({
      data: [
        {
          type: FinanceType.INCOME,
          title: "دفعة تطوير نظام إدارة متابعة وتشغيل",
          category: "تطوير أنظمة",
          amountSar: "8500.00",
          notes: "الدفعة الأولى من مشروع برمجي متكامل",
        },
        {
          type: FinanceType.INCOME,
          title: "تصميم وبناء موقع تعريفي ثنائي اللغة",
          category: "مواقع ويب",
          amountSar: "3800.00",
          notes: "تسليم كامل مع لوحة إدارة",
        },
        {
          type: FinanceType.EXPENSE,
          title: "استضافة سحابية ودومين وقاعدة بيانات",
          category: "بنية تحتية",
          amountSar: "650.00",
          notes: "تكاليف تشغيل واستضافة",
        },
        {
          type: FinanceType.EXPENSE,
          title: "أدوات تطوير واشتراكات برمجية",
          category: "أدوات عمل",
          amountSar: "420.00",
          notes: "اشتراك أدوات مساعدة للتطوير",
        },
      ],
    });
  }

  // 3) باقات تسعير المواقع للعميل بالريال السعودي (SAR)
  const existingPlansCount = await prisma.pricingPlan.count();
  if (existingPlansCount === 0) {
    await prisma.pricingPlan.createMany({
      data: [
        {
          nameAr: "موقع تعريفي احترافي",
          nameEn: "Corporate Landing & Portfolio Website",
          descAr: "تصميم عصري متجاوب، دعم العربية والإنجليزية، ونموذج تواصل مباشر.",
          descEn: "Responsive modern UI, Arabic/English support, and direct inquiry flow.",
          priceSar: "3500.00",
          deliveryAr: "7 - 10 أيام عمل",
          deliveryEn: "7 - 10 business days",
          active: true,
          sortOrder: 1,
        },
        {
          nameAr: "موقع أعمال مع لوحة إدارة",
          nameEn: "Business Web App with Admin CMS",
          descAr: "إدارة المحتوى والمشاريع والطلبات مع قاعدة بيانات آمنة ولوحة تحكم.",
          descEn: "Content, project, and inquiry management backed by a database and admin panel.",
          priceSar: "7500.00",
          deliveryAr: "2 - 3 أسابيع",
          deliveryEn: "2 - 3 weeks",
          active: true,
          sortOrder: 2,
        },
        {
          nameAr: "نظام ويب تشغيلي مخصص",
          nameEn: "Custom Operational & Data Web System",
          descAr: "صلاحيات أدوار، تقارير، تكامل بيانات، وهندسة قابلة للتوسع حسب النشاط.",
          descEn: "Role-based access, reporting, data integration, and scalable architecture.",
          priceSar: "14000.00",
          deliveryAr: "3 - 6 أسابيع",
          deliveryEn: "3 - 6 weeks",
          active: true,
          sortOrder: 3,
        },
      ],
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });