import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isAdminAuthenticated(req))) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await req.json();

    const updated = await prisma.testimonial.update({
      where: { id },
      data: {
        ...(body.approved !== undefined ? { approved: Boolean(body.approved) } : {}),
        ...(body.commentAr !== undefined ? { commentAr: String(body.commentAr).trim() } : {}),
      },
    });

    return NextResponse.json({ testimonial: updated }, { status: 200 });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "التقييم غير موجود" }, { status: 404 });
    }
    return NextResponse.json({ error: "تعذر تحديث التقييم" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isAdminAuthenticated(req))) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    await prisma.testimonial.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "التقييم غير موجود" }, { status: 404 });
    }
    return NextResponse.json({ error: "تعذر حذف التقييم" }, { status: 500 });
  }
}