import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isAdminAuthenticated,
} from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated(req);
    return NextResponse.json({ authenticated }, { status: 200 });
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const password =
      typeof body?.password === "string" ? body.password.trim() : "";
    const secret = process.env.ADMIN_SECRET?.trim();

    if (!secret) {
      return NextResponse.json(
        { error: "إعداد ADMIN_SECRET غير متوفر على الخادم" },
        { status: 500 }
      );
    }

    if (!password || password !== secret) {
      return NextResponse.json(
        { error: "بيانات الدخول غير صحيحة" },
        { status: 401 }
      );
    }

    const token = await createAdminSessionToken(secret);
    const res = NextResponse.json({ authenticated: true }, { status: 200 });
    const isHttps =
      req.nextUrl.protocol === "https:" ||
      req.headers.get("x-forwarded-proto") === "https";

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "تعذر معالجة طلب الدخول" },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false }, { status: 200 });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}