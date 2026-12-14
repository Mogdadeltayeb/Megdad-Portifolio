import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const plans = await prisma.pricingPlan.findMany({
      orderBy: [{ sortOrder: "asc" }, { priceSar: "asc" }],
    });

    return NextResponse.json(
      { plans: plans.map((p) => ({ ...p, priceSar: Number(p.priceSar) })) },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/admin/pricing error:", error);
    return NextResponse.json(
      { error: "تعذر جلب الباقات" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      nameAr,
      nameEn,
      descAr,
      descEn,
      priceSar,
      deliveryAr,
      deliveryEn,
      active = true,
      sortOrder = 0,
    } = body;

    const numericPrice = Number(priceSar);
    if (!nameAr || !nameEn || !deliveryAr || Number.isNaN(numericPrice) || numericPrice < 0) {
      return NextResponse.json(
        { error: "الحقول nameAr و nameEn و deliveryAr و priceSar مطلوبة" },
        { status: 400 }
      );
    }

    const plan = await prisma.pricingPlan.create({
      data: {
        nameAr: String(nameAr).trim(),
        nameEn: String(nameEn).trim(),
        descAr: descAr ? String(descAr).trim() : null,
        descEn: descEn ? String(descEn).trim() : null,
        priceSar: numericPrice.toFixed(2),
        deliveryAr: String(deliveryAr).trim(),
        deliveryEn: deliveryEn ? String(deliveryEn).trim() : null,
        active: Boolean(active),
        sortOrder: Number(sortOrder) || 0,
      },
    });

    return NextResponse.json(
      { plan: { ...plan, priceSar: Number(plan.priceSar) } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/pricing error:", error);
    return NextResponse.json(
      { error: "تعذر إنشاء الباقة" },
      { status: 500 }
    );
  }
}