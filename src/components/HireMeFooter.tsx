"use client";

import React, { useState } from "react";
import { MessageCircle, Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const WHATSAPP_PHONE = "966599616417";
const LINKEDIN_URL = "https://www.linkedin.com/in/al-mogdad-al-tayeb/";
const FACEBOOK_URL = "https://www.facebook.com/al.mogdad.al.tayeb.2025/";
const CONTACT_EMAIL = "almogdadaltayeb@outlook.com";
const PROFILE_IMAGE = "/person.png";

function LinkedInIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.48 9.25 8.48 8.61C8.47 7.96 8 7.46 7.25 7.46C6.5 7.46 6 7.96 6 8.61C6 9.25 6.48 9.76 7.22 9.76H7.23ZM18 17.34V13.6C18 11.59 16.93 10.66 15.5 10.66C14.35 10.66 13.84 11.29 13.55 11.73V10.67H11.33C11.36 11.25 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.57 13.22 13.62 13.08C13.77 12.71 14.11 12.33 14.68 12.33C15.42 12.33 15.78 12.89 15.78 13.71V17.34H18Z" />
    </svg>
  );
}

function FacebookIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21V12.75H16.25L16.66 9.54H13.5V7.49C13.5 6.56 13.76 5.92 15.09 5.92H16.77V3.05C16.48 3.01 15.48 2.92 14.32 2.92C11.89 2.92 10.23 4.4 10.23 7.12V9.54H7.48V12.75H10.23V21H13.5Z" />
    </svg>
  );
}

export default function HireMeFooter() {
  const { lang, t } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [imgError, setImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const [sending, setSending] = useState(false);
  const [statusType, setStatusType] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [statusMessage, setStatusMessage] = useState("");

  const displayName = lang === "ar" ? "المقداد الطيب" : "Al-Mogdad Al-Tayeb";
  const initials = lang === "ar" ? "م ط" : "AT";

  const localizedSuccessMessage =
    lang === "ar"
      ? "تم إرسال رسالتك بنجاح! شكراً لتواصلك، وسأقوم بالرد عليك في أقرب وقت."
      : "Your message has been sent successfully! Thank you for reaching out, I will get back to you soon.";

  const buildWhatsAppUrl = () => {
    const lines =
      lang === "ar"
        ? [
            "مرحباً مقداد، تواصلت معك من الموقع:",
            name ? `الاسم: ${name}` : null,
            email ? `البريد: ${email}` : null,
            subject ? `الموضوع: ${subject}` : null,
            message ? `الرسالة:\n${message}` : "أرغب في الاستفسار عن مشروع.",
          ]
        : [
            "Hello Al-Mogdad, reaching out from your portfolio:",
            name ? `Name: ${name}` : null,
            email ? `Email: ${email}` : null,
            subject ? `Subject: ${subject}` : null,
            message ? `Message:\n${message}` : "I would like to discuss a project.",
          ];

    const text = lines.filter(Boolean).join("\n");
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  };

  const quickWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    lang === "ar"
      ? "مرحباً مقداد، أود التواصل معك بخصوص مشروع."
      : "Hello Al-Mogdad, I would like to discuss a project with you."
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatusType("idle");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatusType("error");
        setStatusMessage(
          data.error ||
            (lang === "ar"
              ? "تعذر إرسال الرسالة، يمكنك إرسالها مباشرة عبر واتساب."
              : "Could not send message. You can message directly on WhatsApp.")
        );
        return;
      }

      setStatusType("success");
      setStatusMessage(localizedSuccessMessage);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatusType("error");
      setStatusMessage(
        lang === "ar"
          ? "حدث خطأ في الاتصال. جرّب الإرسال المباشر عبر واتساب."
          : "Network error. Try sending directly via WhatsApp."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section id="contact" className="bg-white py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8102E] mb-2">
              {t.contact.tag}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-3">
              {t.contact.title}
            </h2>
            <p className="text-xs text-[#6B7280] mb-1">
              {t.contact.phoneLabel}{" "}
              <span className="font-semibold text-[#111827]" dir="ltr">
                +966 59 961 6417
              </span>
            </p>
            <p className="text-xs text-[#6B7280] mb-6">
              {t.contact.emailLabel}{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#111827] hover:text-[#C8102E] transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.contact.subjectPlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full border border-[#E5E7EB] rounded-sm px-4 py-3 text-xs text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A50D26] disabled:opacity-60 text-white text-xs font-bold tracking-wider uppercase px-7 py-3.5 rounded-sm transition-colors cursor-pointer"
                >
                  <Send size={14} />
                  <span>
                    {sending
                      ? lang === "ar"
                        ? "جاري الإرسال..."
                        : "Sending..."
                      : t.contact.submit}
                  </span>
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white text-xs font-bold px-5 py-3.5 rounded-sm transition-colors"
                >
                  <MessageCircle size={15} />
                  <span>
                    {lang === "ar" ? "إرسال عبر واتساب" : "Send via WhatsApp"}
                  </span>
                </a>
              </div>

              {statusType === "success" && (
                <div
                  role="status"
                  className="mt-3 flex items-start gap-3 rounded-md border border-emerald-300 bg-emerald-50 px-4 py-3.5 text-emerald-900 shadow-xs"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  <div className="text-xs leading-relaxed">
                    <p className="font-bold text-emerald-950">
                      {lang === "ar" ? "تم الإرسال بنجاح" : "Message Sent"}
                    </p>
                    <p className="mt-0.5 text-emerald-800">
                      {lang === "ar" ? localizedSuccessMessage : statusMessage}
                    </p>
                  </div>
                </div>
              )}

              {statusType === "error" && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-3 rounded-md border border-rose-300 bg-rose-50 px-4 py-3.5 text-rose-900 shadow-xs"
                >
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-rose-600"
                  />
                  <div className="text-xs leading-relaxed">
                    <p className="font-bold text-rose-950">
                      {lang === "ar" ? "تعذر الإرسال" : "Sending Failed"}
                    </p>
                    <p className="mt-0.5 text-rose-800">{statusMessage}</p>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-72 sm:w-80 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-8 text-center shadow-sm">
              <div className="w-24 h-24 rounded-full bg-[#C8102E] text-white font-extrabold text-3xl flex items-center justify-center mx-auto mb-4 overflow-hidden ring-2 ring-[#C8102E]/25">
                {!imgError ? (
                  <img
                    src={PROFILE_IMAGE}
                    alt={displayName}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span>{initials}</span>
                )}
              </div>
              <h3 className="text-lg font-bold text-[#111827]">{displayName}</h3>
              <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
                {lang === "ar"
                  ? "الرياض، المملكة العربية السعودية • متاح لمشاريع تحليل البيانات وذكاء الأعمال وتطوير الأنظمة المتكاملة"
                  : "Riyadh, Saudi Arabia • Available for Data Analytics, BI & Full-Stack Software Projects"}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex items-center justify-center gap-3">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title={
                    lang === "ar"
                      ? "مراسلة مباشرة على واتساب"
                      : "Chat on WhatsApp"
                  }
                  className="w-10 h-10 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors shadow-xs"
                >
                  <MessageCircle size={18} />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#111827] text-[#111827] hover:text-white border border-[#E5E7EB] flex items-center justify-center transition-colors"
                >
                  <LinkedInIcon size={17} />
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#111827] text-[#111827] hover:text-white border border-[#E5E7EB] flex items-center justify-center transition-colors"
                >
                  <FacebookIcon size={17} />
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  aria-label="Email"
                  title={CONTACT_EMAIL}
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#C8102E] text-[#111827] hover:text-white border border-[#E5E7EB] flex items-center justify-center transition-colors"
                >
                  <Mail size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#18181B] text-white py-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3.5 shrink-0 group">
            <span className="bg-[#F8F9FA] rounded-md p-1.5 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt={displayName}
                  onError={() => setLogoError(true)}
                  className="h-9 w-auto object-contain"
                />
              ) : (
                <span className="h-9 px-2 flex items-center justify-center text-xs font-extrabold text-[#111827]">
                  {initials}
                </span>
              )}
            </span>
            <span className="font-extrabold text-sm tracking-tight text-white whitespace-nowrap">
              {displayName}
            </span>
          </a>

          <div className="flex items-center gap-4 text-xs text-gray-300">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <FacebookIcon size={15} />
              <span>Facebook</span>
            </a>
          </div>

          <p className="text-xs text-gray-400">{t.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}