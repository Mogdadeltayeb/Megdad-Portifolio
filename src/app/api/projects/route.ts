import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const featuredParam = searchParams.get("featured");

    const projects = await prisma.project.findMany({
      where: featuredParam === "true" ? { featured: true } : undefined,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      include: {
        images: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json(
      { error: "تعذر جلب المشاريع" },
      { status: 500 }
    );
  }
}