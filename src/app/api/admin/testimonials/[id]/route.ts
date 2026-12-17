import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated(req);
    if (!authed) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "بيانات التحديث غير صالحة" },
        { status: 400 }
      );
    }

    const payload = body as Record<string, unknown>;
    const data: Record<string, unknown> = {};

    if (payload.approved !== undefined) {
      data.approved = Boolean(payload.approved);
    }
    if (payload.commentAr !== undefined) {
      data.commentAr = String(payload.commentAr ?? "").trim();
    }

    const updated = await prisma.testimonial.update({
      where: { id },
      data,
    });

    return NextResponse.json({ testimonial: updated }, { status: 200 });
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "P2025") {
      return NextResponse.json({ error: "التقييم غير موجود" }, { status: 404 });
    }
    console.error("PATCH /api/admin/testimonials/[id] error:", error);
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر تحديث التقييم: ${message}` },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated(req);
    if (!authed) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    await prisma.testimonial.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "P2025") {
      return NextResponse.json({ error: "التقييم غير موجود" }, { status: 404 });
    }
    console.error("DELETE /api/admin/testimonials/[id] error:", error);
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر حذف التقييم: ${message}` },
      { status: 500 }
    );
  }
}