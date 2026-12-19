import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith("/api/admin") || pathname === "/api/admin/login") {
    return NextResponse.next();
  }

  const secret = process.env.ADMIN_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { error: "لم يتم ضبط ADMIN_SECRET في متغيرات البيئة" },
      { status: 500 }
    );
  }

  const headerKey = req.headers.get("x-admin-key")?.trim();
  if (headerKey && headerKey === secret) {
    return NextResponse.next();
  }

  const authenticated = await isAdminAuthenticated(req);
  if (authenticated) {
    return NextResponse.next();
  }

  return NextResponse.json({ error: "غير مصرح بالوصول" }, { status: 401 });
}

export const config = {
  matcher: ["/api/admin/:path*"],
};