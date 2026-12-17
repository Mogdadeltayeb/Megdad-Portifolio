import { NextRequest, NextResponse } from "next/server";
import { FinanceType } from "@prisma/client";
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
    if (body.type === "INCOME" || body.type === "EXPENSE") {
      data.type = body.type as FinanceType;
    }
    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.category !== undefined)
      data.category = body.category ? String(body.category).trim() : null;
    if (body.amountSar !== undefined) {
      const amt = Number(body.amountSar);
      if (Number.isNaN(amt) || amt <= 0) {
        return NextResponse.json({ error: "مبلغ SAR غير صالح" }, { status: 400 });
      }
      data.amountSar = amt.toFixed(2);
    }
    if (body.notes !== undefined)
      data.notes = body.notes ? String(body.notes).trim() : null;
    if (body.occurredAt !== undefined)
      data.occurredAt = new Date(body.occurredAt);

    const updated = await prisma.financeRecord.update({
      where: { id },
      data,
    });

    return NextResponse.json(
      { record: { ...updated, amountSar: Number(updated.amountSar) } },
      { status: 200 }
    );
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "السجل غير موجود" }, { status: 404 });
    }
    return NextResponse.json({ error: "تعذر تحديث السجل" }, { status: 500 });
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
    await prisma.financeRecord.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "السجل غير موجود" }, { status: 404 });
    }
    return NextResponse.json({ error: "تعذر حذف السجل" }, { status: 500 });
  }
}