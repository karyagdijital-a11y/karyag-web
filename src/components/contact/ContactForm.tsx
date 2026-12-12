"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const SUBJECT_OPTIONS = [
  "Private Label (Özel Marka Üretimi)",
  "Dökme Tedarik (Tanker / Flexitank / IBC)",
  "İhracat & Distribütörlük Talebi",
  "KADİVA & KAROLİVA Toptan Satış",
  "Numune & Ürün Kataloğu Talebi",
  "Genel İletişim",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    full_name: "",
    company: "",
    email: "",
    phone: "",
    subject: SUBJECT_OPTIONS[0],
    message: "",
  });
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!kvkkAccepted) {
      setStatus({
        type: "err",
        text: "Devam edebilmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Mesaj gönderilemedi.");
      }

      setStatus({
        type: "ok",
        text: "Mesajınız başarıyla iletildi. Ekibimiz en kısa sürede tarafınıza dönüş yapacaktır.",
      });
      setForm({
        full_name: "",
        company: "",
        email: "",
        phone: "",
        subject: SUBJECT_OPTIONS[0],
        message: "",
      });
      setKvkkAccepted(false);
    } catch (err) {
      setStatus({
        type: "err",
        text:
          err instanceof Error
            ? err.message
            : "Gönderim sırasında bir hata oluştu. Lütfen tekrar deneyin.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status && (
        <div
          className={`flex items-start gap-2.5 rounded-2xl px-4 py-3.5 text-xs font-medium border ${
            status.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {status.type === "ok" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-karyag-steel-dark">
            Adınız Soyadınız *
          </label>
          <input
            type="text"
            required
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            placeholder="Örn. Ahmet Yılmaz"
            className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-karyag-steel-dark">
            Firma / Kurum Adı
          </label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Örn. Anadolu Gıda A.Ş."
            className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-karyag-steel-dark">
            E-posta Adresiniz *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="ornek@firma.com"
            className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-karyag-steel-dark">
            Telefon Numaranız
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+90 5xx xxx xx xx"
            className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-karyag-steel-dark">
          Talep Konusu
        </label>
        <select
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
        >
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-karyag-steel-dark">
          Mesajınız / Talep Detayları *
        </label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Talep ettiğiniz ürün grubu, ambalaj türü, tonaj veya hedef ülke bilgilerini paylaşabilirsiniz..."
          className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
        />
      </div>

      {/* KVKK Onay Kutusu */}
      <label className="flex items-start gap-3 p-3.5 rounded-xl bg-karyag-ivory border border-karyag-gold/25 cursor-pointer">
        <input
          type="checkbox"
          checked={kvkkAccepted}
          onChange={(e) => setKvkkAccepted(e.target.checked)}
          className="w-4 h-4 mt-0.5 accent-karyag-green shrink-0"
        />
        <span className="text-xs text-karyag-steel-muted leading-relaxed">
          <Link
            href="/yasal/kvkk"
            target="_blank"
            className="text-karyag-green font-semibold underline hover:text-karyag-green-dark"
          >
            KVKK Aydınlatma Metni
          </Link>{" "}
          kapsamında paylaştığım iletişim bilgilerinin talebimin yanıtlanması
          amacıyla işlenmesini kabul ediyorum.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-karyag-green hover:bg-karyag-green-dark disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-full shadow-md transition cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Gönderiliyor...</span>
          </>
        ) : (
          <>
            <span>Talebi Gönder</span>
            <Send className="w-4 h-4 text-karyag-gold-light" />
          </>
        )}
      </button>
    </form>
  );
}