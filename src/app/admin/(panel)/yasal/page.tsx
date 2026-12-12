"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cookie,
  Save,
  Loader2,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type LegalPage = {
  id: string;
  slug: string;
  title: string;
  content_html: string;
  is_active: boolean;
};

export default function AdminLegalPage() {
  const [pages, setPages] = useState<LegalPage[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [cookieEnabled, setCookieEnabled] = useState(true);
  const [cookieText, setCookieText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const [legalRes, settingsRes] = await Promise.all([
        supabase.from("legal_pages").select("*").order("slug"),
        supabase
          .from("site_settings")
          .select("cookie_banner_enabled, cookie_banner_text")
          .eq("id", 1)
          .maybeSingle(),
      ]);

      if (legalRes.data && legalRes.data.length > 0) {
        setPages(legalRes.data);
        setSelectedId(legalRes.data[0].id);
      }
      if (settingsRes.data) {
        setCookieEnabled(settingsRes.data.cookie_banner_enabled ?? true);
        setCookieText(settingsRes.data.cookie_banner_text ?? "");
      }
      setLoading(false);
    }
    load();
  }, []);

  const activePage = pages.find((p) => p.id === selectedId) || null;

  const updateActiveField = (field: keyof LegalPage, value: string | boolean) => {
    setPages((prev) =>
      prev.map((p) => (p.id === selectedId ? { ...p, [field]: value } : p))
    );
  };

  const handleSaveLegal = async () => {
    if (!activePage) return;
    setSaving(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase
      .from("legal_pages")
      .update({
        title: activePage.title,
        content_html: activePage.content_html,
        is_active: activePage.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("id", activePage.id);

    setMsg(
      error
        ? { type: "err", text: error.message }
        : { type: "ok", text: `"${activePage.title}" güncellendi.` }
    );
    setSaving(false);
  };

  const handleSaveCookie = async () => {
    setSaving(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase
      .from("site_settings")
      .update({
        cookie_banner_enabled: cookieEnabled,
        cookie_banner_text: cookieText,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);

    setMsg(
      error
        ? { type: "err", text: error.message }
        : { type: "ok", text: "Çerez uyarısı ayarları kaydedildi." }
    );
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-karyag-steel-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
        <span>Yasal metinler yükleniyor...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
          Yasal Sözleşmeler, KVKK &amp; Çerez Uyarısı
        </h1>
        <p className="text-sm text-karyag-steel-muted mt-1">
          Sitenin alt bilgisinde yer alan yasal metinleri ve çerez onay
          çubuğunu buradan yönetebilirsiniz.
        </p>
      </div>

      {msg && (
        <div
          className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-medium border ${
            msg.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{msg.text}</span>
        </div>
      )}

      {/* 1. ÇEREZ UYARISI BANNER AYARI */}
      <section className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <Cookie className="w-4 h-4 text-karyag-gold-dark" />
            <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
              Çerez (Cookie) Uyarısı Çubuğu
            </h2>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-karyag-steel-dark cursor-pointer">
            <input
              type="checkbox"
              checked={cookieEnabled}
              onChange={(e) => setCookieEnabled(e.target.checked)}
              className="w-4 h-4 accent-karyag-green"
            />
            <span>Ön Yüzde Aktif</span>
          </label>
        </div>

        <textarea
          rows={3}
          value={cookieText}
          onChange={(e) => setCookieText(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
        />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSaveCookie}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            <Save className="w-3.5 h-3.5 text-karyag-gold-light" />
            <span>Çerez Ayarını Kaydet</span>
          </button>
        </div>
      </section>

      {/* 2. YASAL METİNLER (KVKK, ÇEREZ, GİZLİLİK) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-2">
          {pages.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                p.id === selectedId
                  ? "bg-white border-karyag-gold shadow-xs"
                  : "bg-white/60 border-stone-200/70 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <ShieldCheck className="w-4 h-4 text-karyag-green shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-karyag-steel-dark truncate">
                    {p.title}
                  </div>
                  <div className="text-[11px] text-karyag-steel-muted">
                    /yasal/{p.slug}
                  </div>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  p.is_active
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-stone-200 text-stone-500"
                }`}
              >
                {p.is_active ? "Aktif" : "Pasif"}
              </span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          {activePage ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-lg font-semibold text-karyag-steel-dark">
                    {activePage.title}
                  </h3>
                  <Link
                    href={`/yasal/${activePage.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-karyag-green hover:underline"
                  >
                    <span>Önizle</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activePage.is_active}
                    onChange={(e) =>
                      updateActiveField("is_active", e.target.checked)
                    }
                    className="w-4 h-4 accent-karyag-green"
                  />
                  <span>Yayında</span>
                </label>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-karyag-steel-dark">
                  Sayfa Başlığı
                </label>
                <input
                  type="text"
                  value={activePage.title}
                  onChange={(e) => updateActiveField("title", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-karyag-steel-dark">
                  İçerik (HTML destekli: &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;strong&gt;)
                </label>
                <textarea
                  rows={12}
                  value={activePage.content_html}
                  onChange={(e) =>
                    updateActiveField("content_html", e.target.value)
                  }
                  className="w-full px-3.5 py-3 rounded-xl border border-stone-200 text-xs font-mono leading-relaxed focus:outline-none focus:border-karyag-green"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveLegal}
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition cursor-pointer"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 text-karyag-gold-light" />
                  )}
                  <span>Metni Kaydet</span>
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-karyag-steel-muted">
              Düzenlemek için soldan bir metin seçin.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
