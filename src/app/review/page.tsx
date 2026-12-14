"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function ReviewFormInner() {
  const searchParams = useSearchParams();
  const initialToken = searchParams.get("token") || "";

  const [reviewToken, setReviewToken] = useState(initialToken);
  const [clientName, setClientName] = useState("");
  const [roleOrOrg, setRoleOrOrg] = useState("");
  const [rating, setRating] = useState(5);
  const [commentAr, setCommentAr] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          roleOrOrg,
          rating,
          commentAr,
          reviewToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "تعذر إرسال التقييم");
        return;
      }
      setClientName("");
      setRoleOrOrg("");
      setCommentAr("");
      setMsg(data.message || "تم إرسال رأيك بنجاح");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-4 bg-white"
    >
      <h1 className="text-2xl font-bold">شاركنا رأيك في المشروع</h1>
      <p className="text-sm text-gray-600">
        رأيك يساعد العملاء الجدد على اتخاذ قرارهم، وسيظهر في الموقع بعد المراجعة.
      </p>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          رمز المشروع (إن وُجد)
        </label>
        <input
          type="text"
          value={reviewToken}
          onChange={(e) => setReviewToken(e.target.value)}
          placeholder="يُملأ تلقائياً من رابط التسليم"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs text-left"
          dir="ltr"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            اسمك *
          </label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            صفتك أو اسم النشاط
          </label>
          <input
            type="text"
            value={roleOrOrg}
            onChange={(e) => setRoleOrOrg(e.target.value)}
            placeholder="مثال: صاحب كافيه / مدير متجر"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          التقييم (من 1 إلى 5)
        </label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value={5}>5 — ممتاز جداً</option>
          <option value={4}>4 — جيد جداً</option>
          <option value={3}>3 — جيد</option>
          <option value={2}>2 — مقبول</option>
          <option value={1}>1 — ضعيف</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          نص التقييم *
        </label>
        <textarea
          rows={4}
          value={commentAr}
          onChange={(e) => setCommentAr(e.target.value)}
          placeholder="كيف ساعدك النظام أو المشروع في عملك؟"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-[#111827] text-white py-2.5 text-sm font-medium hover:bg-gray-800 disabled:opacity-50"
      >
        {submitting ? "جاري الإرسال..." : "نشر التقييم"}
      </button>

      {msg && <p className="text-sm font-medium text-emerald-700">{msg}</p>}
      {error && <p className="text-sm font-medium text-rose-600">{error}</p>}
    </form>
  );
}

export default function ReviewPage() {
  return (
    <main className="min-h-screen bg-white text-[#111827] py-16 px-4 space-y-6" dir="rtl">
      <div className="max-w-xl mx-auto flex justify-end">
        <Link href="/" className="text-xs text-gray-600 hover:underline">
          العودة للموقع
        </Link>
      </div>
      <Suspense fallback={<div className="text-center text-sm">جاري التحميل...</div>}>
        <ReviewFormInner />
      </Suspense>
    </main>
  );
}