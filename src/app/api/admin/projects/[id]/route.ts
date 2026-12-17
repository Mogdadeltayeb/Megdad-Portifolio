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
        { error: "غير مصرح بالوصول" },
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

    if (payload.titleAr !== undefined) {
      data.titleAr = String(payload.titleAr ?? "").trim();
    }
    if (payload.titleEn !== undefined) {
      data.titleEn = String(payload.titleEn ?? "").trim();
    }
    if (payload.summaryAr !== undefined) {
      const val = String(payload.summaryAr ?? "").trim();
      data.summaryAr = val || null;
    }
    if (payload.summaryEn !== undefined) {
      const val = String(payload.summaryEn ?? "").trim();
      data.summaryEn = val || null;
    }
    if (payload.stack !== undefined) {
      data.stack = String(payload.stack ?? "").trim();
    }
    if (payload.liveUrl !== undefined) {
      const val = String(payload.liveUrl ?? "").trim();
      data.liveUrl = val || null;
    }
    if (payload.featured !== undefined) {
      data.featured = Boolean(payload.featured);
    }

    if (Array.isArray(payload.images)) {
      const validImages = payload.images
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
        }));

      data.images = {
        deleteMany: {},
        create: validImages,
      };
    }

    const project = await prisma.project.update({
      where: { id },
      data,
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });

    return NextResponse.json({ project }, { status: 200 });
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "P2025") {
      return NextResponse.json({ error: "المشروع غير موجود" }, { status: 404 });
    }
    console.error("PATCH /api/admin/projects/[id] error:", error);
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر تحديث المشروع: ${message}` },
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
        { error: "غير مصرح بالوصول" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "P2025") {
      return NextResponse.json({ error: "المشروع غير موجود" }, { status: 404 });
    }
    console.error("DELETE /api/admin/projects/[id] error:", error);
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر حذف المشروع: ${message}` },
      { status: 500 }
    );
  }
}