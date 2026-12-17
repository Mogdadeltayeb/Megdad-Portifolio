"use client";

import React, { useEffect, useState } from "react";
import { X, Plus } from "lucide-react";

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

interface ProjectImageItem {
  id?: string;
  url: string;
  altAr?: string | null;
  sortOrder?: number;
}

interface ProjectItem {
  id: string;
  titleAr: string;
  titleEn: string;
  stack: string;
  featured: boolean;
  reviewToken: string;
  images: ProjectImageItem[];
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

const ARABIC_REGEX = /[\u0600-\u06FF]/;
const DISALLOWED_TECH_CHARS = /[:;!?()[\]{}<>@#$%^&*=\\|~`"]/;
const MAX_TECH_TAGS = 6;
const REQUEST_TIMEOUT_MS = 7000;

function fetchWithTimeout(
  input: RequestInfo | URL,
  init?: RequestInit,
  timeoutMs = REQUEST_TIMEOUT_MS
) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  return fetch(input, { ...init, signal: controller.signal }).finally(() => {
    window.clearTimeout(timer);
  });
}

function parseTechTags(rawStack: string): string[] {
  if (!rawStack) return [];
  return rawStack
    .split(/[•,|/]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

interface StackTagsInputProps {
  value: string;
  onChange: (formattedStack: string) => void;
  onValidationError?: (msg: string) => void;
  maxTags?: number;
}

function StackTagsInput({
  value,
  onChange,
  onValidationError,
  maxTags = MAX_TECH_TAGS,
}: StackTagsInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const tags = parseTechTags(value);

  const setFieldError = (msg: string | null) => {
    setError(msg);
    if (msg && onValidationError) {
      onValidationError(msg);
    }
  };

  const updateTags = (nextTags: string[]) => {
    onChange(nextTags.join(" • "));
  };

  const validateAndAddTag = (raw: string) => {
    const cleanTag = raw.replace(/\s+/g, " ").trim();
    if (!cleanTag) return;

    if (tags.length >= maxTags) {
      setFieldError(`الحد الأقصى هو ${maxTags} تقنيات فقط.`);
      return;
    }

    if (ARABIC_REGEX.test(cleanTag)) {
      setFieldError("يُسمح بأسماء التقنيات الإنجليزية فقط (مثال: Next.js, Prisma).");
      return;
    }

    if (DISALLOWED_TECH_CHARS.test(cleanTag)) {
      setFieldError("أدخل اسم التقنية فقط بدون رموز أو جمل وصفية.");
      return;
    }

    if (cleanTag.length > 25) {
      setFieldError("اسم التقنية طويل جداً؛ اكتب اسم التقنية المختصر فقط (بحد أقصى 25 حرفاً).");
      return;
    }

    if (cleanTag.split(" ").length > 3) {
      setFieldError("يبدو أنك أدخلت شرحاً وليس اسم تقنية. اكتب اسم التقنية فقط.");
      return;
    }

    const exists = tags.some((t) => t.toLowerCase() === cleanTag.toLowerCase());
    if (exists) {
      setFieldError("هذه التقنية مضافة بالفعل.");
      return;
    }

    setError(null);
    updateTags([...tags, cleanTag]);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "," || e.key === "•") {
      e.preventDefault();
      validateAndAddTag(inputValue);
    } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      updateTags(tags.slice(0, -1));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    if (val.includes(",") || val.includes("•")) {
      const parts = val.split(/[,•]+/);
      const tail = parts.pop() ?? "";
      for (const part of parts) {
        validateAndAddTag(part);
      }
      setInputValue(tail);
      return;
    }

    if (ARABIC_REGEX.test(val)) {
      setFieldError("اكتب أسماء التقنيات الإنجليزية فقط (مثل: Next.js, PostgreSQL, Prisma).");
    } else {
      setError(null);
    }

    setInputValue(val);
  };

  const removeTag = (indexToRemove: number) => {
    setError(null);
    updateTags(tags.filter((_, idx) => idx !== indexToRemove));
  };

  return (
    <div className="space-y-1.5">
      <div
        dir="ltr"
        className="min-h-[42px] w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 flex flex-wrap items-center gap-1.5 focus-within:border-[#111827] focus-within:ring-1 focus-within:ring-[#111827]"
      >
        {tags.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="inline-flex items-center gap-1 rounded bg-[#111827] text-white text-xs font-medium px-2.5 py-1"
          >
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => removeTag(idx)}
              aria-label={`Remove ${tag}`}
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <X size={12} />
            </button>
          </span>
        ))}

        {tags.length < maxTags && (
          <div className="flex items-center gap-1 flex-1 min-w-[150px]">
            <input
              type="text"
              value={inputValue}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={
                tags.length === 0
                  ? "Tech name + Enter (e.g. Next.js)"
                  : "Add tech..."
              }
              className="w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => validateAndAddTag(inputValue)}
              className="shrink-0 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 p-1 transition-colors cursor-pointer"
              title="إضافة تقنية"
            >
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-gray-500">
        <span>أسماء التقنيات فقط (Enter أو , للإضافة)</span>
        <span>
          {tags.length}/{maxTags}
        </span>
      </div>

      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}

async function compressImageToDataUrl(
  file: File,
  maxWidth = 1280,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("فشل قراءة ملف الصورة"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("ملف الصورة غير صالح"));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/webp", quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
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
  const [uploadedImages, setUploadedImages] = useState<ProjectImageItem[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [featured, setFeatured] = useState(false);

  // نموذج مالية (اسم العميل + رقم الإشعار)
  const [finType, setFinType] = useState<"INCOME" | "EXPENSE">("INCOME");
  const [finTitle, setFinTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [receiptNumber, setReceiptNumber] = useState("");
  const [amountSar, setAmountSar] = useState("");
  const [linkedProjectId, setLinkedProjectId] = useState("");

  const [statusMsg, setStatusMsg] = useState("");

  async function loadAll(forceAuthed = false) {
    setLoading(true);
    try {
      const results = await Promise.allSettled([
        fetchWithTimeout("/api/admin/finance", { cache: "no-store", credentials: "include" }),
        fetchWithTimeout("/api/admin/projects", { cache: "no-store", credentials: "include" }),
        fetchWithTimeout("/api/admin/testimonials", { cache: "no-store", credentials: "include" }),
      ]);

      const responses = results.map((r) => (r.status === "fulfilled" ? r.value : null));
      const anyUnauthorized = responses.some((res) => res && res.status === 401);

      if (anyUnauthorized && !forceAuthed) {
        setAuthed(false);
        return;
      }

      setAuthed(true);

      const [finRes, projRes, revRes] = responses;
      const failedSections: string[] = [];

      if (finRes && finRes.ok) {
        const d = await finRes.json().catch(() => null);
        if (d) {
          setSummary(d.summary ?? null);
          setFinances(d.records || []);
        }
      } else {
        failedSections.push("المالية");
      }

      if (projRes && projRes.ok) {
        const d = await projRes.json().catch(() => null);
        if (d) {
          setProjects(d.projects || []);
        }
      } else {
        failedSections.push("المشاريع");
      }

      if (revRes && revRes.ok) {
        const d = await revRes.json().catch(() => null);
        if (d) {
          setTestimonials(d.testimonials || []);
        }
      } else {
        failedSections.push("الآراء");
      }

      if (failedSections.length > 0) {
        setStatusMsg(`تم الدخول، لكن تعذر تحميل قسم: ${failedSections.join("، ")}.`);
      }
    } catch {
      if (forceAuthed) {
        setAuthed(true);
      }
      setStatusMsg("تعذر تحميل بعض بيانات لوحة الإدارة أو انتهت مهلة الاتصال.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll(false);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setStatusMsg("");
    setLoggingIn(true);
    try {
      const res = await fetchWithTimeout("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setAuthError(err.error || "بيانات الدخول غير صحيحة");
        return;
      }
      setPassword("");
      await loadAll(true);
    } catch {
      setAuthError("تعذر الاتصال بالخادم، حاول مرة أخرى.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleFilesChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setStatusMsg("");
    setUploadingImages(true);
    try {
      const baseIndex = uploadedImages.length;
      const converted = await Promise.all(
        files.map(async (file, idx) => {
          const dataUrl = await compressImageToDataUrl(file);
          return {
            url: dataUrl,
            altAr: file.name.replace(/\.[^/.]+$/, "") || titleAr || `صورة ${baseIndex + idx + 1}`,
            sortOrder: baseIndex + idx,
          };
        })
      );
      setUploadedImages((prev) => [...prev, ...converted]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء معالجة الصور";
      setStatusMsg(message);
    } finally {
      setUploadingImages(false);
      e.target.value = "";
    }
  }

  function handleRemoveImage(index: number) {
    setUploadedImages((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((img, idx) => ({ ...img, sortOrder: idx }))
    );
  }

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");

    if (uploadingImages) {
      setStatusMsg("انتظر حتى يكتمل تجهيز الصور المرفوعة");
      return;
    }

    const validTags = parseTechTags(stack);
    if (validTags.length === 0) {
      setStatusMsg("أضف تقنية واحدة على الأقل (مثال: Next.js ثم اضغط Enter)");
      return;
    }

    const formattedStack = validTags.join(" • ");

    const images = uploadedImages.map((img, idx) => ({
      url: img.url,
      altAr: img.altAr || titleAr || `صورة ${idx + 1}`,
      sortOrder: idx,
    }));

    try {
      const res = await fetchWithTimeout("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          titleAr,
          titleEn,
          summaryAr,
          stack: formattedStack,
          liveUrl,
          featured,
          images,
        }),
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
      setUploadedImages([]);
      setFeatured(false);
      setStatusMsg("تم حفظ المشروع وصوره في قاعدة البيانات وتوليد رابط التقييم الخاص به");
      await loadAll(true);
    } catch {
      setStatusMsg("تعذر حفظ المشروع بسبب بطء أو انقطاع الاتصال.");
    }
  }

  async function handleDeleteProject(id: string) {
    try {
      const res = await fetchWithTimeout(`/api/admin/projects/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) await loadAll(true);
    } catch {
      setStatusMsg("تعذر حذف المشروع حالياً.");
    }
  }

  async function handleCreateFinance(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    try {
      const res = await fetchWithTimeout("/api/admin/finance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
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
      await loadAll(true);
    } catch {
      setStatusMsg("تعذر حفظ القيد المالي حالياً.");
    }
  }

  async function handleDeleteFinance(id: string) {
    const confirmed = window.confirm("هل أنت متأكد من حذف هذه العملية المالية؟");
    if (!confirmed) return;

    setStatusMsg("");
    try {
      const res = await fetchWithTimeout(`/api/admin/finance/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setStatusMsg(err.error || "تعذر حذف العملية المالية");
        return;
      }
      setStatusMsg("تم حذف العملية المالية وتحديث الإجماليات");
      await loadAll(true);
    } catch {
      setStatusMsg("تعذر حذف العملية المالية حالياً.");
    }
  }

  async function handleApproveTestimonial(id: string, approved: boolean) {
    try {
      const res = await fetchWithTimeout(`/api/admin/testimonials/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ approved }),
      });
      if (res.ok) await loadAll(true);
    } catch {
      setStatusMsg("تعذر تحديث حالة التقييم حالياً.");
    }
  }

  async function handleDeleteTestimonial(id: string) {
    try {
      const res = await fetchWithTimeout(`/api/admin/testimonials/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setStatusMsg("تم حذف التقييم بنجاح");
        await loadAll(true);
      }
    } catch {
      setStatusMsg("تعذر حذف التقييم حالياً.");
    }
  }

  function copyReviewLink(token: string) {
    const url = `${window.location.origin}/review?token=${token}`;
    navigator.clipboard?.writeText(url);
    setStatusMsg(`تم نسخ رابط تقييم العميل: ${url}`);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-[#111827] p-10" dir="rtl">
        جاري التحميل...
      </div>
    );
  }

  if (!authed) {
    return (
      <main
        className="min-h-screen bg-white text-[#111827] flex items-center justify-center px-4"
        dir="rtl"
      >
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm border border-gray-200 rounded-2xl p-6 space-y-4"
        >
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
          <button
            type="submit"
            disabled={loggingIn}
            className="w-full bg-[#111827] text-white rounded-lg py-2 text-sm font-medium disabled:opacity-50 cursor-pointer"
          >
            {loggingIn ? "جاري التحقق..." : "دخول"}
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
              type="button"
              onClick={() => setActiveTab("projects")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                activeTab === "projects"
                  ? "bg-[#111827] text-white border-[#111827]"
                  : "border-gray-300"
              }`}
            >
              المشاريع ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("finance")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                activeTab === "finance"
                  ? "bg-[#111827] text-white border-[#111827]"
                  : "border-gray-300"
              }`}
            >
              المالية ({finances.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reviews")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                activeTab === "reviews"
                  ? "bg-[#111827] text-white border-[#111827]"
                  : "border-gray-300"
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
            <form
              onSubmit={handleCreateProject}
              className="border border-gray-200 rounded-2xl p-6 space-y-4"
            >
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
              <div className="grid gap-4 sm:grid-cols-2 items-start">
                <StackTagsInput
                  value={stack}
                  onChange={setStack}
                  onValidationError={(msg) => setStatusMsg(msg)}
                  maxTags={MAX_TECH_TAGS}
                />
                <input
                  type="text"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="رابط المعاينة (اختياري)"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-left"
                  dir="ltr"
                />
              </div>

              <div className="border border-dashed border-gray-300 rounded-xl p-4 bg-gray-50/60 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#111827]">
                      صور المشروع ({uploadedImages.length} مختارة)
                    </p>
                    <p className="text-[11px] text-gray-500">
                      اختر 3 أو 4 أو 5 صور أو أكثر دفعة واحدة — تُحفظ مباشرة في قاعدة البيانات وتظهر في أي استعلام للمشاريع
                    </p>
                  </div>
                  <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-100 text-[#111827] rounded-lg px-4 py-2 text-xs font-medium">
                    {uploadingImages ? "جاري تجهيز الصور..." : "+ رفع صور من الجهاز"}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFilesChange}
                      disabled={uploadingImages}
                      className="hidden"
                    />
                  </label>
                </div>

                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 pt-1">
                    {uploadedImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative border border-gray-200 rounded-lg overflow-hidden bg-white"
                      >
                        <img
                          src={img.url}
                          alt={img.altAr || `صورة ${idx + 1}`}
                          className="w-full h-24 object-cover"
                        />
                        <div className="px-2 py-1 text-[11px] text-gray-600 truncate border-t border-gray-100">
                          {idx + 1}. {img.altAr || "صورة مشروع"}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 left-1 bg-rose-600 text-white text-[10px] px-2 py-0.5 rounded hover:bg-rose-700 cursor-pointer"
                        >
                          حذف
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                  />
                  مميز في الواجهة
                </label>
                <button
                  type="submit"
                  disabled={uploadingImages}
                  className="bg-[#111827] text-white rounded-lg px-5 py-2 text-xs font-medium disabled:opacity-50 cursor-pointer"
                >
                  حفظ المشروع
                </button>
              </div>
            </form>

            <div className="border border-gray-200 rounded-2xl divide-y">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    {p.images?.[0]?.url && (
                      <img
                        src={p.images[0].url}
                        alt={p.titleAr}
                        className="w-14 h-14 object-cover rounded-lg border border-gray-200 shrink-0"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-sm">{p.titleAr}</p>
                      <p className="text-xs text-gray-500">
                        {p.stack} • {p.images?.length || 0} صور محفوظة
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyReviewLink(p.reviewToken)}
                      className="text-xs border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 cursor-pointer"
                    >
                      نسخ رابط التقييم للعميل
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p.id)}
                      className="text-xs text-rose-600 border border-rose-200 rounded-lg px-3 py-1.5 hover:bg-rose-50 cursor-pointer"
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
            <form
              onSubmit={handleCreateFinance}
              className="border border-gray-200 rounded-2xl p-6 space-y-4"
            >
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
              <button
                type="submit"
                className="bg-[#111827] text-white rounded-lg px-5 py-2 text-xs font-medium cursor-pointer"
              >
                حفظ الإشعار المالي
              </button>
            </form>

            <div className="border border-gray-200 rounded-2xl divide-y">
              {finances.length === 0 ? (
                <p className="p-6 text-sm text-gray-500">لا توجد عمليات مالية مسجلة حتى الآن.</p>
              ) : (
                finances.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-sm">{f.title}</p>
                      <p className="text-xs text-gray-500">
                        {f.clientName ? `العميل: ${f.clientName}` : "بدون اسم عميل"}
                        {f.receiptNumber ? ` • رقم الإشعار: ${f.receiptNumber}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-sm font-bold ${
                          f.type === "INCOME" ? "text-emerald-700" : "text-rose-700"
                        }`}
                        dir="ltr"
                      >
                        {f.type === "INCOME" ? "+" : "-"}
                        {Number(f.amountSar).toLocaleString("en-US")} SAR
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteFinance(f.id)}
                        className="text-xs text-rose-600 border border-rose-200 rounded-lg px-3 py-1.5 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="border border-gray-200 rounded-2xl divide-y">
            {testimonials.length === 0 ? (
              <p className="p-6 text-sm text-gray-500">لا توجد تقييمات مسجلة حتى الآن.</p>
            ) : (
              testimonials.map((t) => (
                <div
                  key={t.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-sm">
                      {t.clientName}{" "}
                      {t.roleOrOrg ? (
                        <span className="text-xs font-normal text-gray-500">
                          — {t.roleOrOrg}
                        </span>
                      ) : null}
                    </p>
                    <p className="text-xs text-gray-600">{t.commentAr}</p>
                    <p className="text-[11px] text-gray-400">
                      التقييم: {t.rating}/5
                      {t.project?.titleAr ? ` • المشروع: ${t.project.titleAr}` : ""} •{" "}
                      {t.approved ? "معتمد" : "بانتظار الاعتماد"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleApproveTestimonial(t.id, !t.approved)}
                      className="text-xs border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 cursor-pointer"
                    >
                      {t.approved ? "إلغاء الاعتماد" : "اعتماد"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="text-xs text-rose-600 border border-rose-200 rounded-lg px-3 py-1.5 hover:bg-rose-50 cursor-pointer"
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