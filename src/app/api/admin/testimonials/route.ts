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

    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        project: { select: { id: true, titleAr: true } },
      },
    });

    return NextResponse.json({ testimonials }, { status: 200 });
  } catch (error) {
    console.error("GET /api/admin/testimonials error:", error);
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر جلب التقييمات: ${message}` },
      { status: 500 }
    );
  }
}