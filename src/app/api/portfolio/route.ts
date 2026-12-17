import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 6,
      include: {
        images: {
          orderBy: { sortOrder: "asc" },
          take: 1,
        },
      },
    });

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Portfolio GET error:", error);
    return NextResponse.json({ projects: [] }, { status: 200 });
  }
}