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

    const data: Record<string, unknown> = {};
    if (body.titleAr !== undefined) data.titleAr = String(body.titleAr).trim();
    if (body.titleEn !== undefined) data.titleEn = String(body.titleEn).trim();
    if (body.summaryAr !== undefined)
      data.summaryAr = body.summaryAr ? String(body.summaryAr).trim() : null;
    if (body.summaryEn !== undefined)
      data.summaryEn = body.summaryEn ? String(body.summaryEn).trim() : null;
    if (body.stack !== undefined) data.stack = String(body.stack).trim();
    if (body.liveUrl !== undefined)
      data.liveUrl = body.liveUrl ? String(body.liveUrl).trim() : null;
    if (body.featured !== undefined) data.featured = Boolean(body.featured);

    if (Array.isArray(body.images)) {
      data.images = {
        deleteMany: {},
        create: body.images.map((img: any, idx: number) => ({
          url: String(img.url).trim(),
          altAr: img.altAr ? String(img.altAr).trim() : null,
          altEn: img.altEn ? String(img.altEn).trim() : null,
          sortOrder: typeof img.sortOrder === "number" ? img.sortOrder : idx,
        })),
      };
    }

    const project = await prisma.project.update({
      where: { id },
      data,
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });

    return NextResponse.json({ project }, { status: 200 });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "المشروع غير موجود" }, { status: 404 });
    }
    console.error("PATCH /api/admin/projects/[id] error:", error);
    return NextResponse.json(
      { error: "تعذر تحديث المشروع" },
      { status: 500 }
    );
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
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "المشروع غير موجود" }, { status: 404 });
    }
    console.error("DELETE /api/admin/projects/[id] error:", error);
    return NextResponse.json(
      { error: "تعذر حذف المشروع" },
      { status: 500 }
    );
  }
}