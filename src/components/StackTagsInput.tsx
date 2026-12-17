"use client";

import React, { useState } from "react";
import { X, Plus } from "lucide-react";

interface StackTagsInputProps {
  value: string; // مخزنة بصيغة "Next.js • Prisma • PostgreSQL"
  onChange: (formattedStack: string) => void;
  maxTags?: number;
}

const ARABIC_REGEX = /[\u0600-\u06FF]/;
// نسمح بـ + و # و . لدعم أسماء مثل C++ و C# و .NET و Node.js
const DISALLOWED_CHARS_REGEX = /[:;!?()[\]{}<>@$%^&*=\\|~`"]/;

export default function StackTagsInput({
  value,
  onChange,
  maxTags = 6,
}: StackTagsInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const tags = value
    ? value
        .split(/[•,|/]+/)
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const updateTags = (nextTags: string[]) => {
    onChange(nextTags.join(" • "));
  };

  const validateAndAddTag = (raw: string) => {
    const cleanTag = raw.replace(/\s+/g, " ").trim();

    if (!cleanTag) return;

    if (tags.length >= maxTags) {
      setError(`الحد الأقصى هو ${maxTags} تقنيات فقط.`);
      return;
    }

    if (ARABIC_REGEX.test(cleanTag)) {
      setError("يُسمح بأسماء التقنيات الإنجليزية فقط (مثال: Next.js, Prisma).");
      return;
    }

    if (DISALLOWED_CHARS_REGEX.test(cleanTag)) {
      setError("أدخل اسم التقنية فقط بدون رموز أو جمل وصفية.");
      return;
    }

    if (cleanTag.length > 25) {
      setError(
        "اسم التقنية طويل جداً؛ أدخل اسم التقنية المختصر فقط (بحد أقصى 25 حرفاً)."
      );
      return;
    }

    const wordsCount = cleanTag.split(" ").length;
    if (wordsCount > 3) {
      setError("يبدو أنك أدخلت وصفاً وليس اسم تقنية. اكتب اسم التقنية فقط.");
      return;
    }

    const exists = tags.some(
      (t) => t.toLowerCase() === cleanTag.toLowerCase()
    );
    if (exists) {
      setError("هذه التقنية مضافة بالفعل.");
      return;
    }

    setError(null);
    const next = [...tags, cleanTag];
    updateTags(next);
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

    // لو كتب فاصلة أو نقطة فاصلة، أضف التقنية مباشرة
    if (val.includes(",") || val.includes("•")) {
      const parts = val.split(/[,•]+/);
      const lastPart = parts.pop() ?? "";
      for (const part of parts) {
        validateAndAddTag(part);
      }
      setInputValue(lastPart);
      return;
    }

    if (ARABIC_REGEX.test(val)) {
      setError("اكتب أسماء التقنيات الإنجليزية فقط (مثل: Laravel, PostgreSQL, React).");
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
    <div className="space-y-2">
      <div
        dir="ltr"
        className="min-h-[48px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 flex flex-wrap items-center gap-2 focus-within:border-[#111827] focus-within:ring-1 focus-within:ring-[#111827]"
      >
        {tags.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="inline-flex items-center gap-1.5 rounded bg-[#111827] text-white text-xs font-semibold px-2.5 py-1"
          >
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => removeTag(idx)}
              aria-label={`Remove ${tag}`}
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <X size={13} />
            </button>
          </span>
        ))}

        {tags.length < maxTags && (
          <div className="flex items-center gap-1 flex-1 min-w-[160px]">
            <input
              type="text"
              value={inputValue}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={
                tags.length === 0
                  ? "Type tech name & press Enter (e.g. Next.js)"
                  : "Add another tech..."
              }
              className="w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => validateAndAddTag(inputValue)}
              className="shrink-0 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 p-1 transition-colors cursor-pointer"
              title="Add technology"
            >
              <Plus size={15} />
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          أدخل اسم التقنية فقط واضغط{" "}
          <kbd className="px-1 py-0.5 bg-gray-100 rounded border">Enter</kbd> أو{" "}
          <kbd className="px-1 py-0.5 bg-gray-100 rounded border">,</kbd>
        </span>
        <span>
          {tags.length} / {maxTags}
        </span>
      </div>

      {error && (
        <p className="text-xs font-medium text-[#C8102E]">{error}</p>
      )}
    </div>
  );
}