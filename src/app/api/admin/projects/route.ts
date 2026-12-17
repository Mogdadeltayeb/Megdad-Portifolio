import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  try {
    const authed = await isAdminAuthenticated(req);
    if (!authed) {
      return NextResponse.json(
        { error: "غير مصرح بالوصول" },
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
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر تحميل قائمة المشاريع: ${message}` },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const authed = await isAdminAuthenticated(req);
    if (!authed) {
      return NextResponse.json(
        { error: "غير مصرح بالوصول" },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "بيانات الطلب غير صالحة" },
        { status: 400 }
      );
    }

    const {
      titleAr,
      titleEn,
      summaryAr,
      summaryEn,
      stack,
      liveUrl,
      featured = false,
      images = [],
    } = body as Record<string, unknown>;

    const cleanTitleAr = typeof titleAr === "string" ? titleAr.trim() : "";
    const cleanTitleEn = typeof titleEn === "string" ? titleEn.trim() : "";
    const cleanStack = typeof stack === "string" ? stack.trim() : "";

    if (!cleanTitleAr || !cleanTitleEn || !cleanStack) {
      return NextResponse.json(
        { error: "الحقول titleAr و titleEn و stack مطلوبة" },
        { status: 400 }
      );
    }

    const validImages = Array.isArray(images)
      ? images
          .filter(
            (img): img is { url: string; altAr?: unknown; altEn?: unknown; sortOrder?: unknown } =>
              Boolean(img) &&
              typeof (img as { url?: unknown }).url === "string" &&
              (img as { url: string }).url.trim().length > 0
          )
          .map((img, idx) => ({
            url: img.url.trim(),
            altAr: typeof img.altAr === "string" && img.altAr.trim() ? img.altAr.trim() : null,
            altEn: typeof img.altEn === "string" && img.altEn.trim() ? img.altEn.trim() : null,
            sortOrder: typeof img.sortOrder === "number" ? img.sortOrder : idx,
          }))
      : [];

    const project = await prisma.project.create({
      data: {
        titleAr: cleanTitleAr,
        titleEn: cleanTitleEn,
        summaryAr: typeof summaryAr === "string" && summaryAr.trim() ? summaryAr.trim() : null,
        summaryEn: typeof summaryEn === "string" && summaryEn.trim() ? summaryEn.trim() : null,
        stack: cleanStack,
        liveUrl: typeof liveUrl === "string" && liveUrl.trim() ? liveUrl.trim() : null,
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
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر إنشاء المشروع: ${message}` },
      { status: 500 }
    );
  }
}