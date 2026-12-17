import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated(req))) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const projects = await prisma.project.findMany({
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      include: {
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    console.error("GET /api/admin/projects error:", error);
    return NextResponse.json(
      { error: "تعذر تحميل قائمة المشاريع" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated(req))) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      titleAr,
      titleEn,
      summaryAr,
      summaryEn,
      stack,
      liveUrl,
      featured = false,
      images = [],
    } = body;

    if (!titleAr || !titleEn || !stack) {
      return NextResponse.json(
        { error: "الحقول titleAr و titleEn و stack مطلوبة" },
        { status: 400 }
      );
    }

    const validImages = Array.isArray(images)
      ? images
          .filter(
            (img: any) =>
              img && typeof img.url === "string" && img.url.trim().length > 0
          )
          .map((img: any, idx: number) => ({
            url: img.url.trim(),
            altAr: img.altAr ? String(img.altAr).trim() : null,
            altEn: img.altEn ? String(img.altEn).trim() : null,
            sortOrder: typeof img.sortOrder === "number" ? img.sortOrder : idx,
          }))
      : [];

    const project = await prisma.project.create({
      data: {
        titleAr: String(titleAr).trim(),
        titleEn: String(titleEn).trim(),
        summaryAr: summaryAr ? String(summaryAr).trim() : null,
        summaryEn: summaryEn ? String(summaryEn).trim() : null,
        stack: String(stack).trim(),
        liveUrl: liveUrl ? String(liveUrl).trim() : null,
        featured: Boolean(featured),
        images:
          validImages.length > 0
            ? {
                create: validImages,
              }
            : undefined,
      },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/projects error:", error);
    return NextResponse.json(
      { error: "تعذر إنشاء المشروع" },
      { status: 500 }
    );
  }
}