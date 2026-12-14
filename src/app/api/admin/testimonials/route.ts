import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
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