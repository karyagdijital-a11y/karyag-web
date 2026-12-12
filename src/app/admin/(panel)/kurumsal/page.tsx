"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Save,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ImageUploadField from "@/components/admin/ImageUploadField";

type CorporatePage = {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  hero_image_url: string;
  body_html: string;
  seo_title: string;
  seo_description: string;
  display_order: number;
  is_active: boolean;
};

export default function AdminCorporatePage() {
  const [pages, setPages] = useState<CorporatePage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("corporate_pages")
        .select("*")
        .order("display_order");

      const list = (data ?? []) as CorporatePage[];
      setPages(list);
      if (list.length > 0) setSelectedId(list[0].id);
      setLoading(false);
    }
    load();
  }, []);

  const active = pages.find((p) => p.id === selectedId) || null;

  const updateField = (patch: Partial<CorporatePage>) => {
    if (!selectedId) return;
    setPages((prev) =>
      prev.map((p) => (p.id === selectedId ? { ...p, ...patch } : p))
    );
  };

  const handleCreate = async () => {
    setMsg(null);
    const supabase = createClient();
    const slug = `yeni-sayfa-${Date.now().toString().slice(-4)}`;
    const { data, error } = await supabase
      .from("corporate_pages")
      .insert({
        slug,
        title: "Yeni Kurumsal Sayfa",
        eyebrow: "KURUMSAL",
        summary: "Sayfa kısa özeti...",
        hero_image_url: "/images/hero/hero-karyag-b2b.jpg",
        body_html: "<h2>Başlık</h2><p>İçerik buraya gelecek.</p>",
        display_order: pages.length + 1,
        is_active: true,
      })
      .select()
      .single();

    if (error) {
      setMsg({ type: "err", text: error.message });
      return;
    }
    const created = data as CorporatePage;
    setPages((prev) => [...prev, created]);
    setSelectedId(created.id);
  };

  const handleSave = async () => {
    if (!active) return;
    setSaving(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase
      .from("corporate_pages")
      .update({
        slug: active.slug.trim().toLowerCase(),
        title: active.title,
        eyebrow: active.eyebrow,
        summary: active.summary,
        hero_image_url: active.hero_image_url,
        body_html: active.body_html,
        seo_title: active.seo_title,
        seo_description: active.seo_description,
        display_order: Number(active.display_order) || 0,
        is_active: active.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("id", active.id);

    setMsg(
      error
        ? { type: "err", text: error.message }
        : { type: "ok", text: `"${active.title}" başarıyla kaydedildi.` }
    );
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu kurumsal sayfayı silmek istediğinize emin misiniz?"))
      return;
    const supabase = createClient();
    await supabase.from("corporate_pages").delete().eq("id", id);
    const next = pages.filter((p) => p.id !== id);
    setPages(next);
    setSelectedId(next[0]?.id ?? null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-karyag-steel-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
        <span>Kurumsal sayfalar yükleniyor...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Kurumsal Sayfalar
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            Hakkımızda, Misyon &amp; Vizyon, Tarihçe, Tesis ve Belgeler
            sayfalarını ayrı ayrı yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4 text-karyag-gold-light" />
          <span>Yeni Sayfa Ekle</span>
        </button>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sol Liste */}
        <div className="lg:col-span-4 space-y-2">
          {pages.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedId(p.id);
                setMsg(null);
              }}
              className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                p.id === selectedId
                  ? "bg-white border-karyag-gold shadow-xs"
                  : "bg-white/70 border-stone-200/80 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Building2 className="w-4 h-4 text-karyag-green shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-karyag-steel-dark truncate">
                    {p.title}
                  </div>
                  <div className="text-[11px] text-karyag-steel-muted truncate">
                    /kurumsal/{p.slug} • Sıra: {p.display_order}
                  </div>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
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

        {/* Sağ Editör */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          {active ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <h2 className="font-serif text-xl font-semibold text-karyag-steel-dark">
                    {active.title}
                  </h2>
                  <Link
                    href={`/kurumsal/${active.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-karyag-green hover:underline"
                  >
                    <span>Önizle</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={active.is_active}
                      onChange={(e) =>
                        updateField({ is_active: e.target.checked })
                      }
                      className="w-4 h-4 accent-karyag-green"
                    />
                    <span>Yayında</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => handleDelete(active.id)}
                    className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Sayfa Başlığı</label>
                  <input
                    type="text"
                    value={active.title}
                    onChange={(e) => updateField({ title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">URL Slug</label>
                  <input
                    type="text"
                    value={active.slug}
                    onChange={(e) => updateField({ slug: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Sıra No</label>
                  <input
                    type="number"
                    value={active.display_order}
                    onChange={(e) =>
                      updateField({ display_order: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Üst Rozet (Eyebrow)</label>
                  <input
                    type="text"
                    value={active.eyebrow}
                    onChange={(e) => updateField({ eyebrow: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Kısa Özet</label>
                  <input
                    type="text"
                    value={active.summary}
                    onChange={(e) => updateField({ summary: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Banner / Kapak Görseli"
                value={active.hero_image_url}
                onChange={(url) => updateField({ hero_image_url: url })}
                folder="corporate"
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold">
                  Sayfa İçeriği (HTML destekli)
                </label>
                <textarea
                  rows={10}
                  value={active.body_html}
                  onChange={(e) => updateField({ body_html: e.target.value })}
                  className="w-full px-3.5 py-3 rounded-xl border border-stone-200 text-xs font-mono leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-stone-100">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">SEO Başlık (Opsiyonel)</label>
                  <input
                    type="text"
                    value={active.seo_title || ""}
                    onChange={(e) => updateField({ seo_title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">SEO Açıklama (Opsiyonel)</label>
                  <input
                    type="text"
                    value={active.seo_description || ""}
                    onChange={(e) =>
                      updateField({ seo_description: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition cursor-pointer"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 text-karyag-gold-light" />
                  )}
                  <span>Sayfayı Kaydet</span>
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-karyag-steel-muted">
              Düzenlemek için soldan bir sayfa seçin.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
