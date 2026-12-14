import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const plans = await prisma.pricingPlan.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { priceSar: "asc" }],
    });

    const formatted = plans.map((plan) => ({
      ...plan,
      priceSar: Number(plan.priceSar),
    }));

    return NextResponse.json({ plans: formatted }, { status: 200 });
  } catch (error) {
    console.error("GET /api/pricing error:", error);
    return NextResponse.json(
      { error: "تعذر جلب باقات التسعير" },
      { status: 500 }
    );
  }
}