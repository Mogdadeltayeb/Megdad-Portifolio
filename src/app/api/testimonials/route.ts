import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      include: {
        project: {
          select: { id: true, titleAr: true, titleEn: true },
        },
      },
    });
    return NextResponse.json({ testimonials }, { status: 200 });
  } catch (error) {
    console.error("GET /api/testimonials error:", error);
    return NextResponse.json({ error: "تعذر جلب التقييمات" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      clientName,
      roleOrOrg,
      rating = 5,
      commentAr,
      commentEn,
      reviewToken,
    } = body;

    if (!clientName || !commentAr) {
      return NextResponse.json(
        { error: "اسم العميل ونص التقييم مطلوبان" },
        { status: 400 }
      );
    }

    let projectId: string | null = null;
    if (reviewToken) {
      const proj = await prisma.project.findUnique({
        where: { reviewToken: String(reviewToken).trim() },
        select: { id: true },
      });
      if (!proj) {
        return NextResponse.json(
          { error: "رمز المشروع غير صالح" },
          { status: 400 }
        );
      }
      projectId = proj.id;
    }

    const numericRating = Math.min(5, Math.max(1, Number(rating) || 5));

    const created = await prisma.testimonial.create({
      data: {
        clientName: String(clientName).trim(),
        roleOrOrg: roleOrOrg ? String(roleOrOrg).trim() : null,
        rating: numericRating,
        commentAr: String(commentAr).trim(),
        commentEn: commentEn ? String(commentEn).trim() : null,
        approved: false,
        projectId,
      },
    });

    return NextResponse.json(
      {
        testimonial: created,
        message: "تم استلام رأيك بنجاح وسيظهر بعد الاعتماد",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/testimonials error:", error);
    return NextResponse.json({ error: "تعذر حفظ التقييم" }, { status: 500 });
  }
}