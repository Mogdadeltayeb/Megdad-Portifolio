"use client";

import React, { useEffect, useState } from "react";

interface FinanceSummary {
  currency: string;
  totalIncomeSar: number;
  totalExpenseSar: number;
  netSar: number;
}

interface FinanceItem {
  id: string;
  type: "INCOME" | "EXPENSE";
  title: string;
  clientName?: string | null;
  receiptNumber?: string | null;
  amountSar: number;
  occurredAt: string;
}

interface ProjectItem {
  id: string;
  titleAr: string;
  titleEn: string;
  stack: string;
  featured: boolean;
  reviewToken: string;
  images: { id: string; url: string }[];
}

interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrOrg?: string | null;
  rating: number;
  commentAr: string;
  approved: boolean;
  project?: { titleAr: string } | null;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<"projects" | "finance" | "reviews">("projects");

  const [summary, setSummary] = useState<FinanceSummary | null>(null);
  const [finances, setFinances] = useState<FinanceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);

  // نموذج مشروع
  const [titleAr, setTitleAr] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [summaryAr, setSummaryAr] = useState("");
  const [stack, setStack] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [featured, setFeatured] = useState(false);

  // نموذج مالية (اسم العميل + رقم الإشعار)
  const [finType, setFinType] = useState<"INCOME" | "EXPENSE">("INCOME");
  const [finTitle, setFinTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [receiptNumber, setReceiptNumber] = useState("");
  const [amountSar, setAmountSar] = useState("");
  const [linkedProjectId, setLinkedProjectId] = useState("");

  const [statusMsg, setStatusMsg] = useState("");

  async function loadAll() {
    setLoading(true);
    try {
      const [finRes, projRes, revRes] = await Promise.all([
        fetch("/api/admin/finance"),
        fetch("/api/admin/projects"),
        fetch("/api/admin/testimonials"),
      ]);

      if (finRes.status === 401 || projRes.status === 401) {
        setAuthed(false);
        return;
      }

      setAuthed(true);
      if (finRes.ok) {
        const d = await finRes.json();
        setSummary(d.summary);
        setFinances(d.records || []);
      }
      if (projRes.ok) {
        const d = await projRes.json();
        setProjects(d.projects || []);
      }
      if (revRes.ok) {
        const d = await revRes.json();
        setTestimonials(d.testimonials || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setAuthError(err.error || "بيانات الدخول غير صحيحة");
      return;
    }
    setPassword("");
    await loadAll();
  }

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    const images = imageUrl.trim() ? [{ url: imageUrl.trim(), altAr: titleAr }] : [];
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titleAr, titleEn, summaryAr, stack, liveUrl, featured, images }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setStatusMsg(err.error || "تعذر حفظ المشروع");
      return;
    }
    setTitleAr("");
    setTitleEn("");
    setSummaryAr("");
    setStack("");
    setLiveUrl("");
    setImageUrl("");
    setFeatured(false);
    setStatusMsg("تم حفظ المشروع وتوليد رابط التقييم الخاص به");
    await loadAll();
  }

  async function handleDeleteProject(id: string) {
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) await loadAll();
  }

  async function handleCreateFinance(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    const res = await fetch("/api/admin/finance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: finType,
        title: finTitle,
        clientName,
        receiptNumber,
        amountSar,
        projectId: linkedProjectId || null,
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setStatusMsg(err.error || "تعذر حفظ القيد المالي");
      return;
    }
    setFinTitle("");
    setClientName("");
    setReceiptNumber("");
    setAmountSar("");
    setLinkedProjectId("");
    setStatusMsg("تم تسجيل العملية المالية بنجاح");
    await loadAll();
  }

  async function handleApproveTestimonial(id: string, approved: boolean) {
    const res = await fetch(`/api/admin/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved }),
    });
    if (res.ok) await loadAll();
  }

  async function handleDeleteTestimonial(id: string) {
    const res = await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) await loadAll();
  }

  function copyReviewLink(token: string) {
    const url = `${window.location.origin}/review?token=${token}`;
    navigator.clipboard.writeText(url);
    setStatusMsg(`تم نسخ رابط تقييم العميل: ${url}`);
  }

  if (loading) {
    return <div className="min-h-screen bg-white text-[#111827] p-10">جاري التحميل...</div>;
  }

  if (!authed) {
    return (
      <main className="min-h-screen bg-white text-[#111827] flex items-center justify-center px-4" dir="rtl">
        <form onSubmit={handleLogin} className="w-full max-w-sm border border-gray-200 rounded-2xl p-6 space-y-4">
          <h1 className="text-xl font-bold">دخول لوحة الإدارة</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="أدخل ADMIN_SECRET"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            required
          />
          {authError && <p className="text-xs text-rose-600">{authError}</p>}
          <button type="submit" className="w-full bg-[#111827] text-white rounded-lg py-2 text-sm font-medium">
            دخول
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-[#111827] py-10 px-4" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold">إدارة الموقع والمالية والآراء</h1>
            <p className="text-xs text-gray-500 mt-1">
              مربوط بقاعدة البيانات — المشاريع، الإشعارات المالية، وروابط تقييم العملاء
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("projects")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border ${
                activeTab === "projects" ? "bg-[#111827] text-white border-[#111827]" : "border-gray-300"
              }`}
            >
              المشاريع ({projects.length})
            </button>
            <button
              onClick={() => setActiveTab("finance")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border ${
                activeTab === "finance" ? "bg-[#111827] text-white border-[#111827]" : "border-gray-300"
              }`}
            >
              المالية ({finances.length})
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border ${
                activeTab === "reviews" ? "bg-[#111827] text-white border-[#111827]" : "border-gray-300"
              }`}
            >
              الآراء ({testimonials.length})
            </button>
          </div>
        </div>

        {summary && (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="border border-gray-200 rounded-xl p-4">
              <p className="text-xs text-gray-500">إجمالي الدخل</p>
              <p className="text-xl font-bold text-emerald-700 mt-1">
                {summary.totalIncomeSar.toLocaleString("en-US")} SAR
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-4">
              <p className="text-xs text-gray-500">إجمالي المصروفات</p>
              <p className="text-xl font-bold text-rose-700 mt-1">
                {summary.totalExpenseSar.toLocaleString("en-US")} SAR
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-4">
              <p className="text-xs text-gray-500">الصافي</p>
              <p className="text-xl font-bold mt-1">
                {summary.netSar.toLocaleString("en-US")} SAR
              </p>
            </div>
          </div>
        )}

        {statusMsg && (
          <div className="border border-emerald-200 bg-emerald-50 text-emerald-800 rounded-xl px-4 py-3 text-xs font-medium">
            {statusMsg}
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            <form onSubmit={handleCreateProject} className="border border-gray-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-base">إضافة مشروع منفّذ</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  placeholder="اسم المشروع (عربي) *"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="Project Title (English) *"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-left"
                  dir="ltr"
                  required
                />
              </div>
              <textarea
                rows={2}
                value={summaryAr}
                onChange={(e) => setSummaryAr(e.target.value)}
                placeholder="ملخص ما أنجزته للعميل..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  value={stack}
                  onChange={(e) => setStack(e.target.value)}
                  placeholder="التقنيات (Next.js, PostgreSQL...) *"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-left"
                  dir="ltr"
                  required
                />
                <input
                  type="text"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="رابط المعاينة (اختياري)"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-left"
                  dir="ltr"
                />
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="مسار صورة (/projects/1.png)"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-left"
                  dir="ltr"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                  />
                  مميز في الواجهة
                </label>
                <button type="submit" className="bg-[#111827] text-white rounded-lg px-5 py-2 text-xs font-medium">
                  حفظ المشروع
                </button>
              </div>
            </form>

            <div className="border border-gray-200 rounded-2xl divide-y">
              {projects.map((p) => (
                <div key={p.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm">{p.titleAr}</p>
                    <p className="text-xs text-gray-500">{p.stack}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyReviewLink(p.reviewToken)}
                      className="text-xs border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50"
                    >
                      نسخ رابط التقييم للعميل
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p.id)}
                      className="text-xs text-rose-600 border border-rose-200 rounded-lg px-3 py-1.5 hover:bg-rose-50"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "finance" && (
          <div className="space-y-6">
            <form onSubmit={handleCreateFinance} className="border border-gray-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-base">تسجيل دفعة / إشعار مالي (SAR)</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <select
                  value={finType}
                  onChange={(e) => setFinType(e.target.value as "INCOME" | "EXPENSE")}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  <option value="INCOME">دخل من عميل (INCOME)</option>
                  <option value="EXPENSE">مصروف (EXPENSE)</option>
                </select>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="اسم العميل أو الجهة"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={receiptNumber}
                  onChange={(e) => setReceiptNumber(e.target.value)}
                  placeholder="رقم الإشعار / الحوالة"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-left"
                  dir="ltr"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  value={finTitle}
                  onChange={(e) => setFinTitle(e.target.value)}
                  placeholder="وصف العملية (مثلاً: دفعة نظام كافيه) *"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
                <input
                  type="number"
                  step="0.01"
                  value={amountSar}
                  onChange={(e) => setAmountSar(e.target.value)}
                  placeholder="المبلغ بالريال (SAR) *"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-left"
                  dir="ltr"
                  required
                />
                <select
                  value={linkedProjectId}
                  onChange={(e) => setLinkedProjectId(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  <option value="">ربط بمشروع (اختياري)</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.titleAr}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="bg-[#111827] text-white rounded-lg px-5 py-2 text-xs font-medium">
                حفظ الإشعار المالي
              </button>
            </form>

            <div className="border border-gray-200 rounded-2xl divide-y">
              {finances.map((f) => (
                <div key={f.id} className="p-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm">{f.title}</p>
                    <p className="text-xs text-gray-500">
                      {f.clientName ? `العميل: ${f.clientName}` : "بدون اسم عميل"}
                      {f.receiptNumber ? ` • رقم الإشعار: ${f.receiptNumber}` : ""}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-bold ${
                      f.type === "INCOME" ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {f.type === "INCOME" ? "+" : "-"}
                    {Number(f.amountSar).toLocaleString("en-US")} SAR
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="border border-gray-200 rounded-2xl divide-y">
            {testimonials.length === 0 ? (
              <p className="p-6 text-sm text-gray-500">لا توجد تقييمات حتى الآن.</p>
            ) : (
              testimonials.map((t) => (
                <div key={t.id} className="p-4 flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{t.clientName}</span>
                      {t.roleOrOrg && <span className="text-xs text-gray-500">({t.roleOrOrg})</span>}
                      <span className="text-xs text-amber-600">{"★".repeat(t.rating)}</span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded ${
                          t.approved ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {t.approved ? "منشور" : "بانتظار الاعتماد"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{t.commentAr}</p>
                    {t.project && (
                      <p className="text-xs text-gray-500">المشروع: {t.project.titleAr}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleApproveTestimonial(t.id, !t.approved)}
                      className="text-xs border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50"
                    >
                      {t.approved ? "إخفاء" : "اعتماد ونشر"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="text-xs text-rose-600 border border-rose-200 rounded-lg px-3 py-1.5 hover:bg-rose-50"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}