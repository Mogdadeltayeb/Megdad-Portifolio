import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

type FinanceKind = "INCOME" | "EXPENSE";

export async function GET(req: NextRequest) {
  try {
    const authed = await isAdminAuthenticated(req);
    if (!authed) {
      return NextResponse.json(
        { error: "غير مصرح بالوصول" },
        { status: 401 }
      );
    }

    const typeParam = req.nextUrl.searchParams.get("type");
    const validType: FinanceKind | undefined =
      typeParam === "INCOME" || typeParam === "EXPENSE" ? typeParam : undefined;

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
      const amount = Number(r.amountSar) || 0;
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
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر جلب السجلات المالية: ${message}` },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const authed = await isAdminAuthenticated(req);
    if (!authed) {
      return NextResponse.json(
        { error: "غير مصرح بالوصول" },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "بيانات الطلب غير صالحة" },
        { status: 400 }
      );
    }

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
    } = body as Record<string, unknown>;

    if (type !== "INCOME" && type !== "EXPENSE") {
      return NextResponse.json(
        { error: "نوع القيد يجب أن يكون INCOME أو EXPENSE" },
        { status: 400 }
      );
    }

    const numericAmount = Number(amountSar);
    const cleanTitle = typeof title === "string" ? title.trim() : "";
    if (!cleanTitle || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return NextResponse.json(
        { error: "العنوان ومبلغ SAR أكبر من صفر مطلوبان" },
        { status: 400 }
      );
    }

    let validProjectId: string | null = null;
    if (typeof projectId === "string" && projectId.trim()) {
      const proj = await prisma.project.findUnique({
        where: { id: projectId.trim() },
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

    const parsedDate =
      typeof occurredAt === "string" && occurredAt.trim()
        ? new Date(occurredAt)
        : new Date();

    const created = await prisma.financeRecord.create({
      data: {
        type,
        title: cleanTitle,
        clientName: typeof clientName === "string" && clientName.trim() ? clientName.trim() : null,
        receiptNumber:
          typeof receiptNumber === "string" && receiptNumber.trim()
            ? receiptNumber.trim()
            : null,
        category: typeof category === "string" && category.trim() ? category.trim() : null,
        amountSar: numericAmount.toFixed(2),
        notes: typeof notes === "string" && notes.trim() ? notes.trim() : null,
        occurredAt: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
        projectId: validProjectId,
      },
      include: {
        project: {
          select: { id: true, titleAr: true, titleEn: true },
        },
      },
    });

    return NextResponse.json(
      { record: { ...created, amountSar: Number(created.amountSar) || 0 } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/finance error:", error);
    const message = error instanceof Error ? error.message : "خطأ غير معروف";
    return NextResponse.json(
      { error: `تعذر إضافة السجل المالي: ${message}` },
      { status: 500 }
    );
  }
}