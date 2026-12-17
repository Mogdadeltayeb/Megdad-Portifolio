import { NextRequest, NextResponse } from "next/server";
import { FinanceType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated(req))) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const typeParam = req.nextUrl.searchParams.get("type");
    const validType =
      typeParam === "INCOME" || typeParam === "EXPENSE"
        ? (typeParam as FinanceType)
        : undefined;

    const records = await prisma.financeRecord.findMany({
      where: validType ? { type: validType } : undefined,
      orderBy: [{ occurredAt: "desc" }, { createdAt: "desc" }],
      include: {
        project: {
          select: { id: true, titleAr: true, titleEn: true },
        },
      },
    });

    let totalIncomeSar = 0;
    let totalExpenseSar = 0;

    const formatted = records.map((r) => {
      const amount = Number(r.amountSar);
      if (r.type === "INCOME") totalIncomeSar += amount;
      else totalExpenseSar += amount;

      return {
        ...r,
        amountSar: amount,
      };
    });

    return NextResponse.json(
      {
        records: formatted,
        summary: {
          currency: "SAR",
          totalIncomeSar: Number(totalIncomeSar.toFixed(2)),
          totalExpenseSar: Number(totalExpenseSar.toFixed(2)),
          netSar: Number((totalIncomeSar - totalExpenseSar).toFixed(2)),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/admin/finance error:", error);
    return NextResponse.json(
      { error: "تعذر جلب السجلات المالية" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated(req))) {
      return NextResponse.json(
        { error: "غير مصرح لك بالوصول" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      type,
      title,
      clientName,
      receiptNumber,
      category,
      amountSar,
      notes,
      occurredAt,
      projectId,
    } = body;

    if (type !== "INCOME" && type !== "EXPENSE") {
      return NextResponse.json(
        { error: "نوع القيد يجب أن يكون INCOME أو EXPENSE" },
        { status: 400 }
      );
    }

    const numericAmount = Number(amountSar);
    if (!title || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return NextResponse.json(
        { error: "العنوان ومبلغ SAR أكبر من صفر مطلوبان" },
        { status: 400 }
      );
    }

    let validProjectId: string | null = null;
    if (projectId) {
      const proj = await prisma.project.findUnique({
        where: { id: String(projectId) },
        select: { id: true },
      });
      if (!proj) {
        return NextResponse.json(
          { error: "المشروع المحدد غير موجود" },
          { status: 400 }
        );
      }
      validProjectId = proj.id;
    }

    const created = await prisma.financeRecord.create({
      data: {
        type,
        title: String(title).trim(),
        clientName: clientName ? String(clientName).trim() : null,
        receiptNumber: receiptNumber ? String(receiptNumber).trim() : null,
        category: category ? String(category).trim() : null,
        amountSar: numericAmount.toFixed(2),
        notes: notes ? String(notes).trim() : null,
        occurredAt: occurredAt ? new Date(occurredAt) : new Date(),
        projectId: validProjectId,
      },
      include: {
        project: {
          select: { id: true, titleAr: true, titleEn: true },
        },
      },
    });

    return NextResponse.json(
      { record: { ...created, amountSar: Number(created.amountSar) } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/finance error:", error);
    return NextResponse.json(
      { error: "تعذر إضافة السجل المالي" },
      { status: 500 }
    );
  }
}