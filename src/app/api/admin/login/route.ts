import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { password } = await req.json();
  const secret = process.env.ADMIN_SECRET;

  if (!secret || !password || password !== secret) {
    return NextResponse.json(
      { error: "بيانات الدخول غير صحيحة" },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ authenticated: true }, { status: 200 });
  res.cookies.set("admin_session", secret, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 أيام
  });

  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false }, { status: 200 });
  res.cookies.delete("admin_session");
  return res;
}