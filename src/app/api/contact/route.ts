import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const subject = String(body?.subject || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "جميع الحقول مطلوبة" },
        { status: 400 }
      );
    }

    // إذا أردت الإرسال الفعلي إلى بريدك عبر Resend:
    // ضع RESEND_API_KEY في متغيرات البيئة ثم أرسل إلى almogdadaltayeb@outlook.com
    if (process.env.RESEND_API_KEY) {
      const mailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: ["almogdadeltayeb@gmail.com"],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${name}`,
          text: `الاسم: ${name}\nالبريد: ${email}\nالموضوع: ${subject}\n\nالرسالة:\n${message}`,
        }),
      });

      if (!mailRes.ok) {
        return NextResponse.json(
          { error: "فشل إرسال البريد الإلكتروني" },
          { status: 502 }
        );
      }
    }

    console.log("New contact message:", { name, email, subject, message });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "حدث خطأ غير متوقع" },
      { status: 500 }
    );
  }
}