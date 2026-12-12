"use client";

import { useEffect, useState } from "react";
import {
  Award,
  Save,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ImageUploadField from "@/components/admin/ImageUploadField";

type Brand = {
  id: string;
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  logo_url: string;
  cover_image_url: string;
  highlights: string[];
  display_order: number;
  is_active: boolean;
};

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const loadBrands = async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("brands")
      .select("*")
      .order("display_order");

    const list = ((data ?? []) as Brand[]).map((b) => ({
      ...b,
      highlights: Array.isArray(b.highlights) ? b.highlights : [],
    }));
    setBrands(list);
    if (!selectedId && list.length > 0) setSelectedId(list[0].id);
    setLoading(false);
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const active = brands.find((b) => b.id === selectedId) || null;

  const updateField = (patch: Partial<Brand>) => {
    if (!selectedId) return;
    setBrands((prev) =>
      prev.map((b) => (b.id === selectedId ? { ...b, ...patch } : b))
    );
  };

  const handleCreate = async () => {
    setMsg(null);
    const supabase = createClient();
    const slug = `yeni-marka-${Date.now().toString().slice(-4)}`;
    const { data, error } = await supabase
      .from("brands")
      .insert({
        slug,
        name: "YENİ MARKA",
        badge: "YENİ SERİ",
        tagline: "Marka alt başlığı",
        description: "Marka açıklaması buraya gelecek.",
        display_order: brands.length + 1,
        is_active: true,
      })
      .select()
      .single();

    if (error) {
      setMsg({ type: "err", text: error.message });
      return;
    }
    const created = { ...(data as Brand), highlights: [] };
    setBrands((prev) => [...prev, created]);
    setSelectedId(created.id);
  };

  const handleSave = async () => {
    if (!active) return;
    setSaving(true);
    setMsg(null);

    const supabase = createClient();
    const { error } = await supabase
      .from("brands")
      .update({
        slug: active.slug.trim().toLowerCase(),
        name: active.name,
        badge: active.badge,
        tagline: active.tagline,
        description: active.description,
        logo_url: active.logo_url,
        cover_image_url: active.cover_image_url,
        highlights: active.highlights,
        display_order: Number(active.display_order) || 0,
        is_active: active.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("id", active.id);

    setMsg(
      error
        ? { type: "err", text: error.message }
        : { type: "ok", text: `"${active.name}" başarıyla kaydedildi.` }
    );
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu markayı silmek istediğinize emin misiniz?")) return;
    const supabase = createClient();
    await supabase.from("brands").delete().eq("id", id);
    const next = brands.filter((b) => b.id !== id);
    setBrands(next);
    setSelectedId(next[0]?.id ?? null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-karyag-steel-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
        <span>Markalar yükleniyor...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Markalarımız Yönetimi
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            KARYAĞ, KADİVA, KAROLİVA marka kartlarını, logolarını ve öne çıkan
            özelliklerini yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4 text-karyag-gold-light" />
          <span>Yeni Marka Ekle</span>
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
          {brands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setSelectedId(b.id);
                setMsg(null);
              }}
              className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                b.id === selectedId
                  ? "bg-white border-karyag-gold shadow-xs"
                  : "bg-white/70 border-stone-200/80 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Award className="w-4 h-4 text-karyag-gold-dark shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-karyag-steel-dark truncate">
                    {b.name}
                  </div>
                  <div className="text-[11px] text-karyag-steel-muted truncate">
                    #{b.slug} • Sıra: {b.display_order}
                  </div>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  b.is_active
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-stone-200 text-stone-500"
                }`}
              >
                {b.is_active ? "Aktif" : "Pasif"}
              </span>
            </button>
          ))}
        </div>

        {/* Sağ Detay */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          {active ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <h2 className="font-serif text-xl font-semibold text-karyag-steel-dark">
                  {active.name} Düzenle
                </h2>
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
                  <label className="text-xs font-semibold">Marka Adı</label>
                  <input
                    type="text"
                    value={active.name}
                    onChange={(e) => updateField({ name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Slug (Bağlantı)</label>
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
                  <label className="text-xs font-semibold">Üst Rozet</label>
                  <input
                    type="text"
                    value={active.badge}
                    onChange={(e) => updateField({ badge: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Slogan / Alt Başlık</label>
                  <input
                    type="text"
                    value={active.tagline}
                    onChange={(e) => updateField({ tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Marka Açıklaması</label>
                <textarea
                  rows={4}
                  value={active.description}
                  onChange={(e) => updateField({ description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                />
              </div>

              <ImageUploadField
                label="Marka Logosu"
                value={active.logo_url}
                onChange={(url) => updateField({ logo_url: url })}
                folder="brands"
              />

              <ImageUploadField
                label="Kapak / Ürün Mockup Görseli"
                value={active.cover_image_url}
                onChange={(url) => updateField({ cover_image_url: url })}
                folder="brands"
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold">
                  Öne Çıkan Özellikler (Her satır bir madde)
                </label>
                <textarea
                  rows={4}
                  value={active.highlights.join("\n")}
                  onChange={(e) =>
                    updateField({
                      highlights: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                />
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
                  <span>Markayı Kaydet</span>
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-karyag-steel-muted">
              Düzenlemek için soldan bir marka seçin.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
