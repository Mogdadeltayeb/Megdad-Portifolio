import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

type FinanceKind = "INCOME" | "EXPENSE";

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

    if (payload.type === "INCOME" || payload.type === "EXPENSE") {
      data.type = payload.type as FinanceKind;
    }
    if (payload.title !== undefined) {
      const cleanTitle = String(payload.title ?? "").trim();
      if (!cleanTitle) {
        return NextResponse.json({ error: "العنوان مطلوب" }, { status: 400 });
      }
      data.title = cleanTitle;
    }
    if (payload.category !== undefined) {
      data.category =
        typeof payload.category === "string" && payload.category.trim()
          ? payload.category.trim()
          : null;
    }
    if (payload.amountSar !== undefined) {
      const amt = Number(payload.amountSar);
      if (Number.isNaN(amt) || amt <= 0) {
        return NextResponse.json({ error: "مبلغ SAR غير صالح" }, { status: 400 });
      }
      data.amountSar = amt.toFixed(2);
    }
    if (payload.notes !== undefined) {
      data.notes =
        typeof payload.notes === "string" && payload.notes.trim()
          ? payload.notes.trim()
          : null;
    }
    if (payload.occurredAt !== undefined) {
      const parsed = new Date(String(payload.occurredAt));
      if (!Number.isNaN(parsed.getTime())) {
        data.occurredAt = parsed;
      }
    }

    const updated = await prisma.financeRecord.update({
      where: { id },
      data,
    });

    return NextResponse.json(
      { record: { ...updated, amountSar: Number(updated.amountSar) || 0 } },
      { status: 200 }
    );
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "P2025") {
      return NextResponse.json({ error: "السجل غير موجود" }, { status: 404 });
    }
    console.error("PATCH /api/admin/finance/[id] error:", error);
    return NextResponse.json({ error: "تعذر تحديث السجل" }, { status: 500 });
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
    await prisma.financeRecord.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "P2025") {
      return NextResponse.json({ error: "السجل غير موجود" }, { status: 404 });
    }
    console.error("DELETE /api/admin/finance/[id] error:", error);
    return NextResponse.json({ error: "تعذر حذف السجل" }, { status: 500 });
  }
}