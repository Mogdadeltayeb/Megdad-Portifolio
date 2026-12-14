import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith("/api/admin") || pathname === "/api/admin/login") {
    return NextResponse.next();
  }

  const secret = process.env.ADMIN_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "لم يتم ضبط ADMIN_SECRET في متغيرات البيئة" },
      { status: 500 }
    );
  }

  const headerKey = req.headers.get("x-admin-key");
  const cookieKey = req.cookies.get("admin_session")?.value;

  if (headerKey === secret || cookieKey === secret) {
    return NextResponse.next();
  }

  return NextResponse.json({ error: "غير مصرح بالوصول" }, { status: 401 });
}

export const config = {
  matcher: ["/api/admin/:path*"],
};