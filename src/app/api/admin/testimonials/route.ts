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

    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        project: { select: { id: true, titleAr: true } },
      },
    });
    return NextResponse.json({ testimonials }, { status: 200 });
  } catch (error) {
    console.error("GET /api/admin/testimonials error:", error);
    return NextResponse.json({ error: "تعذر جلب التقييمات" }, { status: 500 });
  }
}