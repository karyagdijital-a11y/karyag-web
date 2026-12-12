"use client";

import { useEffect, useState } from "react";
import {
  Save,
  Loader2,
  CheckCircle2,
  Phone,
  Globe,
  Share2,
  Image as ImageIcon,
  Sliders,
  Upload,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type SettingsState = {
  company_name: string;
  phone: string;
  whatsapp: string;
  whatsapp_message: string;
  email: string;
  sales_email: string;
  address: string;
  maps_embed_url: string;
  logo_url: string;
  logo_light_url: string;
  favicon_url: string;
  sticky_dock_enabled: boolean;
  sticky_show_whatsapp: boolean;
  sticky_show_phone: boolean;
  sticky_show_quote: boolean;
  social_links: {
    instagram: string;
    facebook: string;
    linkedin: string;
    youtube: string;
  };
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  og_image_url: string;
};

const defaultSettings: SettingsState = {
  company_name: "KARYAĞ Gıda San. ve Tic. A.Ş.",
  phone: "+90 532 688 05 25",
  whatsapp: "905326880525",
  whatsapp_message:
    "Merhaba, KARYAĞ toptan zeytinyağı ve Private Label hakkında bilgi almak istiyorum.",
  email: "info@karyag.com",
  sales_email: "satis@karyag.com",
  address:
    "Güldüzü / Yeşilpınar Mevkii, Polateli Organize Sanayi Bölgesi Yakını, Polateli / KİLİS",
  maps_embed_url: "",
  logo_url: "/images/logo/k-siyah.png",
  logo_light_url: "/images/logo/k-beyaz.png",
  favicon_url: "/favicon.ico",
  sticky_dock_enabled: true,
  sticky_show_whatsapp: true,
  sticky_show_phone: true,
  sticky_show_quote: true,
  social_links: { instagram: "", facebook: "", linkedin: "", youtube: "" },
  seo_title: "KARYAĞ | Entegre Zeytinyağı Üreticisi, Private Label & İhracat",
  seo_description:
    "Kilis entegre tesisinde natürel sızma, rafine ve pirina yağı üreten; Private Label dolum, IBC, Flexitank ve tanker dökme tedarik sunan KARYAĞ, KADİVA ve KAROLİVA marka ailesi.",
  seo_keywords:
    "zeytinyağı üreticisi, private label zeytinyağı, dökme zeytinyağı ihracat, flexitank zeytinyağı",
  og_image_url: "/images/hero/hero-karyag-b2b.jpg",
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SettingsState>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (data) {
        setForm({
          company_name: data.company_name ?? defaultSettings.company_name,
          phone: data.phone ?? defaultSettings.phone,
          whatsapp: data.whatsapp ?? defaultSettings.whatsapp,
          whatsapp_message:
            data.whatsapp_message ?? defaultSettings.whatsapp_message,
          email: data.email ?? defaultSettings.email,
          sales_email: data.sales_email ?? defaultSettings.sales_email,
          address: data.address ?? defaultSettings.address,
          maps_embed_url: data.maps_embed_url ?? "",
          logo_url: data.logo_url ?? defaultSettings.logo_url,
          logo_light_url: data.logo_light_url ?? defaultSettings.logo_light_url,
          favicon_url: data.favicon_url ?? defaultSettings.favicon_url,
          sticky_dock_enabled: data.sticky_dock_enabled ?? true,
          sticky_show_whatsapp: data.sticky_show_whatsapp ?? true,
          sticky_show_phone: data.sticky_show_phone ?? true,
          sticky_show_quote: data.sticky_show_quote ?? true,
          social_links: {
            instagram: data.social_links?.instagram ?? "",
            facebook: data.social_links?.facebook ?? "",
            linkedin: data.social_links?.linkedin ?? "",
            youtube: data.social_links?.youtube ?? "",
          },
          seo_title: data.seo_title ?? defaultSettings.seo_title,
          seo_description:
            data.seo_description ?? defaultSettings.seo_description,
          seo_keywords: data.seo_keywords ?? defaultSettings.seo_keywords,
          og_image_url: data.og_image_url ?? defaultSettings.og_image_url,
        });
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleUpload = async (
    field: "logo_url" | "logo_light_url" | "og_image_url",
    file: File
  ) => {
    setUploadingField(field);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "settings");

      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Yükleme hatası");

      setForm((prev) => ({ ...prev, [field]: json.url }));
      setStatusMsg({
        type: "ok",
        text: "Görsel WebP olarak yüklendi. Kaydetmeyi unutmayın.",
      });
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Görsel yüklenemedi.",
      });
    } finally {
      setUploadingField(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    const supabase = createClient();
    const { error } = await supabase
      .from("site_settings")
      .update({
        ...form,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);

    if (error) {
      setStatusMsg({ type: "err", text: `Kayıt hatası: ${error.message}` });
    } else {
      setStatusMsg({ type: "ok", text: "Genel ayarlar başarıyla kaydedildi." });
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-karyag-steel-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
        <span>Ayarlar yükleniyor...</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 pb-12">
      {/* Üst Başlık & Kaydet */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Genel Ayarlar &amp; SEO
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            İletişim bilgileri, yüzen butonlar, marka logoları, sosyal medya ve
            arama motoru ayarları.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 bg-karyag-green hover:bg-karyag-green-dark disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl shadow-sm transition cursor-pointer shrink-0"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4 text-karyag-gold-light" />
          )}
          <span>{saving ? "Kaydediliyor..." : "Değişiklikleri Kaydet"}</span>
        </button>
      </div>

      {statusMsg && (
        <div
          className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-medium border ${
            statusMsg.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* 1. KURUMSAL İLETİŞİM BİLGİLERİ */}
      <section className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
          <Phone className="w-4 h-4 text-karyag-green" />
          <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
            İletişim &amp; Adres Bilgileri
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Firma Ünvanı
            </label>
            <input
              type="text"
              value={form.company_name}
              onChange={(e) =>
                setForm({ ...form, company_name: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Telefon (Görünecek Format)
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Genel E-posta
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Satış / B2B E-posta
            </label>
            <input
              type="email"
              value={form.sales_email}
              onChange={(e) =>
                setForm({ ...form, sales_email: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Tesis / Merkez Adresi
            </label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Google Maps Embed URL (Opsiyonel)
            </label>
            <input
              type="text"
              placeholder="https://www.google.com/maps/embed?..."
              value={form.maps_embed_url}
              onChange={(e) =>
                setForm({ ...form, maps_embed_url: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>
        </div>
      </section>

      {/* 2. YÜZEN BUTONLAR (STICKY ACTION DOCK) */}
      <section className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
          <Sliders className="w-4 h-4 text-karyag-green" />
          <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
            Yüzen Hızlı İletişim Butonları
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { key: "sticky_dock_enabled", label: "Yüzen Bar Aktif" },
            { key: "sticky_show_whatsapp", label: "WhatsApp Butonu" },
            { key: "sticky_show_phone", label: "Telefon Ara Butonu" },
            { key: "sticky_show_quote", label: "Teklif Al Butonu" },
          ].map((item) => {
            const k = item.key as keyof Pick<
              SettingsState,
              | "sticky_dock_enabled"
              | "sticky_show_whatsapp"
              | "sticky_show_phone"
              | "sticky_show_quote"
            >;
            return (
              <label
                key={item.key}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-stone-200 bg-[#FCFBFA] cursor-pointer"
              >
                <span className="text-xs font-semibold text-karyag-steel-dark">
                  {item.label}
                </span>
                <input
                  type="checkbox"
                  checked={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.checked })}
                  className="w-4 h-4 accent-karyag-green"
                />
              </label>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              WhatsApp Numarası (Başında + olmadan)
            </label>
            <input
              type="text"
              placeholder="905326880525"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              WhatsApp Hazır Karşılama Mesajı
            </label>
            <input
              type="text"
              value={form.whatsapp_message}
              onChange={(e) =>
                setForm({ ...form, whatsapp_message: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>
        </div>
      </section>

      {/* 3. LOGOLAR & SOSYAL MEDYA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
            <ImageIcon className="w-4 h-4 text-karyag-green" />
            <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
              Logo &amp; Paylaşım Görselleri
            </h2>
          </div>

          {(
            [
              { field: "logo_url", label: "Ana Logo (Açık Zemin)" },
              { field: "logo_light_url", label: "Beyaz Logo (Koyu Zemin)" },
              { field: "og_image_url", label: "SEO Paylaşım Görseli (OG Image)" },
            ] as const
          ).map((item) => (
            <div key={item.field} className="space-y-1.5">
              <label className="text-xs font-semibold text-karyag-steel-dark">
                {item.label}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={form[item.field]}
                  onChange={(e) =>
                    setForm({ ...form, [item.field]: e.target.value })
                  }
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-karyag-green"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-karyag-cream hover:bg-karyag-gold-light text-karyag-steel-dark text-xs font-semibold cursor-pointer shrink-0 transition">
                  {uploadingField === item.field ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>Yükle</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUpload(item.field, f);
                    }}
                  />
                </label>
              </div>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
            <Share2 className="w-4 h-4 text-karyag-green" />
            <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
              Sosyal Medya Hesapları
            </h2>
          </div>

          {(["instagram", "facebook", "linkedin", "youtube"] as const).map(
            (net) => (
              <div key={net} className="space-y-1.5">
                <label className="text-xs font-semibold text-karyag-steel-dark capitalize">
                  {net} URL
                </label>
                <input
                  type="url"
                  placeholder={`https://${net}.com/...`}
                  value={form.social_links[net]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      social_links: {
                        ...form.social_links,
                        [net]: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
                />
              </div>
            )
          )}
        </section>
      </div>

      {/* 4. GENEL SEO AYARLARI */}
      <section className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
          <Globe className="w-4 h-4 text-karyag-green" />
          <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
            Genel SEO &amp; Arama Motoru Ayarları
          </h2>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Varsayılan Site Başlığı (Meta Title)
            </label>
            <input
              type="text"
              value={form.seo_title}
              onChange={(e) => setForm({ ...form, seo_title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Meta Açıklama (Meta Description)
            </label>
            <textarea
              rows={3}
              value={form.seo_description}
              onChange={(e) =>
                setForm({ ...form, seo_description: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Anahtar Kelimeler (Virgülle ayrılmış)
            </label>
            <input
              type="text"
              value={form.seo_keywords}
              onChange={(e) =>
                setForm({ ...form, seo_keywords: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>
        </div>
      </section>
    </form>
  );
}
