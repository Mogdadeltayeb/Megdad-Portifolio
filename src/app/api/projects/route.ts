import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const featuredParam = req.nextUrl.searchParams.get("featured");

    const projects = await prisma.project.findMany({
      where: featuredParam === "true" ? { featured: true } : undefined,
      include: {
        images: {
          orderBy: { sortOrder: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json({ projects: [] }, { status: 200 });
  }
}