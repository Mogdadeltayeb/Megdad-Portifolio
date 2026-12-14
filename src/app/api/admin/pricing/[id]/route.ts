import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();

    const data: Record<string, unknown> = {};
    if (body.nameAr !== undefined) data.nameAr = String(body.nameAr).trim();
    if (body.nameEn !== undefined) data.nameEn = String(body.nameEn).trim();
    if (body.descAr !== undefined)
      data.descAr = body.descAr ? String(body.descAr).trim() : null;
    if (body.descEn !== undefined)
      data.descEn = body.descEn ? String(body.descEn).trim() : null;
    if (body.priceSar !== undefined) {
      const p = Number(body.priceSar);
      if (Number.isNaN(p) || p < 0) {
        return NextResponse.json({ error: "سعر SAR غير صالح" }, { status: 400 });
      }
      data.priceSar = p.toFixed(2);
    }
    if (body.deliveryAr !== undefined)
      data.deliveryAr = String(body.deliveryAr).trim();
    if (body.deliveryEn !== undefined)
      data.deliveryEn = body.deliveryEn ? String(body.deliveryEn).trim() : null;
    if (body.active !== undefined) data.active = Boolean(body.active);
    if (body.sortOrder !== undefined) data.sortOrder = Number(body.sortOrder) || 0;

    const updated = await prisma.pricingPlan.update({
      where: { id },
      data,
    });

    return NextResponse.json(
      { plan: { ...updated, priceSar: Number(updated.priceSar) } },
      { status: 200 }
    );
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "الباقة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ error: "تعذر تحديث الباقة" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await prisma.pricingPlan.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json({ error: "الباقة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ error: "تعذر حذف الباقة" }, { status: 500 });
  }
}