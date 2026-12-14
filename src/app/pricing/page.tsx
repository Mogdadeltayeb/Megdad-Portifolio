"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface PlanItem {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr?: string | null;
  priceSar: number;
  deliveryAr: string;
  featured?: boolean;
}

export default function PricingPage() {
  const [plans, setPlans] = useState<PlanItem[]>([]);
  const [selectedPlanId, setSelectedPlanId] = useState<string>("");
  const [clientName, setClientName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    fetch("/api/pricing")
      .then((r) => r.json())
      .then((d) => {
        const list = d.plans || [];
        setPlans(list);
        if (list.length > 0) setSelectedPlanId(list[0].id);
      })
      .catch(() => {});
  }, []);

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          contactInfo,
          projectBrief,
          planId: selectedPlanId || null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback(data.error || "تعذر إرسال الطلب");
        return;
      }
      setClientName("");
      setContactInfo("");
      setProjectBrief("");
      setFeedback(data.message || "تم إرسال طلبك بنجاح");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-white text-[#111827] py-16 px-4" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            <p className="text-xs font-medium text-gray-500">باقات التطوير والأنظمة</p>
            <h1 className="text-3xl font-bold mt-1">الأسعار والباقات (SAR)</h1>
            <p className="text-sm text-gray-600 mt-2">
              تسعير واضح حسب الغرض التقني للنظام والوظائف المطلوبة دون تعقيد.
            </p>
          </div>
          <Link
            href="/"
            className="text-sm border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50"
          >
            العودة للرئيسية
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <div
                key={plan.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition ${
                  isSelected
                    ? "border-[#111827] ring-1 ring-[#111827] bg-gray-50/40"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">{plan.nameAr}</h2>
                    <span className="text-xs text-gray-500">{plan.deliveryAr}</span>
                  </div>
                  <p className="text-2xl font-extrabold text-[#111827]">
                    {Number(plan.priceSar).toLocaleString("en-US")}{" "}
                    <span className="text-sm font-medium text-gray-600">SAR</span>
                  </p>
                  {plan.descAr && (
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {plan.descAr}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlanId(plan.id);
                    document
                      .getElementById("inquiry-form")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-6 w-full rounded-lg bg-[#111827] text-white py-2.5 text-sm font-medium hover:bg-gray-800"
                >
                  اختيار هذه الباقة
                </button>
              </div>
            );
          })}
        </div>

        <form
          id="inquiry-form"
          onSubmit={handleInquirySubmit}
          className="max-w-2xl mx-auto border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-4 bg-white"
        >
          <h2 className="text-xl font-bold">اطلب مشروعك الآن</h2>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              الباقة المختارة
            </label>
            <select
              value={selectedPlanId}
              onChange={(e) => setSelectedPlanId(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="">مشروع مخصص (بدون باقة محددة)</option>
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nameAr} — {Number(p.priceSar).toLocaleString("en-US")} SAR
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                اسمك أو اسم المنشأة *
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
                رقم الجوال أو البريد *
              </label>
              <input
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              فكرة المشروع والمطلوب *
            </label>
            <textarea
              rows={4}
              value={projectBrief}
              onChange={(e) => setProjectBrief(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#111827] text-white py-2.5 text-sm font-medium hover:bg-gray-800 disabled:opacity-50"
          >
            {submitting ? "جاري الإرسال..." : "إرسال الطلب"}
          </button>

          {feedback && (
            <p className="text-sm font-medium text-emerald-700">{feedback}</p>
          )}
        </form>
      </div>
    </main>
  );
}