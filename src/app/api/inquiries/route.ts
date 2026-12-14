import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { clientName, contactInfo, projectBrief, budgetSar, planId } = body;

    if (!clientName || !contactInfo || !projectBrief) {
      return NextResponse.json(
        { error: "الاسم ووسيلة التواصل وتفاصيل المشروع مطلوبة" },
        { status: 400 }
      );
    }

    const numericBudget =
      budgetSar !== undefined && budgetSar !== "" && !Number.isNaN(Number(budgetSar))
        ? Number(budgetSar).toFixed(2)
        : null;

    const inquiry = await prisma.projectInquiry.create({
      data: {
        clientName: String(clientName).trim(),
        contactInfo: String(contactInfo).trim(),
        projectBrief: String(projectBrief).trim(),
        budgetSar: numericBudget,
        planId: planId ? String(planId) : null,
      },
    });

    return NextResponse.json(
      { inquiry, message: "تم إرسال طلبك بنجاح وسنتواصل معك قريباً" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return NextResponse.json({ error: "تعذر إرسال الطلب" }, { status: 500 });
  }
}