"use client";

import { useEffect, useState } from "react";
import {
  Package,
  Save,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
  Star,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ImageUploadField from "@/components/admin/ImageUploadField";

type ProductSpecs = {
  badge?: string;
  highlights?: string[];
};

type Product = {
  id: string;
  brand_slug: string;
  category: string;
  name: string;
  slug: string;
  short_desc: string;
  description: string;
  image_url: string;
  volumes: string[];
  packaging_types: string[];
  specs: ProductSpecs;
  is_featured: boolean;
  display_order: number;
  is_active: boolean;
};

const BRAND_OPTIONS = [
  { value: "kadiva", label: "KADİVA" },
  { value: "karoliva", label: "KAROLİVA" },
  { value: "karyag", label: "KARYAĞ" },
];

const CATEGORY_OPTIONS = [
  { value: "cam", label: "Cam Şişe" },
  { value: "teneke", label: "Metal Teneke" },
  { value: "pet", label: "PET Ambalaj" },
  { value: "dokme", label: "Dökme & Endüstriyel" },
  { value: "private-label", label: "Private Label" },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [brandFilter, setBrandFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const loadProducts = async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("display_order", { ascending: true });

    const list = ((data ?? []) as Product[]).map((p) => ({
      ...p,
      volumes: Array.isArray(p.volumes) ? p.volumes : [],
      packaging_types: Array.isArray(p.packaging_types)
        ? p.packaging_types
        : [],
      specs: {
        badge: p.specs?.badge || "",
        highlights: Array.isArray(p.specs?.highlights)
          ? p.specs.highlights
          : [],
      },
    }));
    setProducts(list);
    if (!selectedId && list.length > 0) setSelectedId(list[0].id);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const active = products.find((p) => p.id === selectedId) || null;

  const updateField = (patch: Partial<Product>) => {
    if (!selectedId) return;
    setProducts((prev) =>
      prev.map((p) => (p.id === selectedId ? { ...p, ...patch } : p))
    );
  };

  const updateSpecs = (patch: Partial<ProductSpecs>) => {
    if (!active) return;
    updateField({ specs: { ...active.specs, ...patch } });
  };

  const handleCreate = async () => {
    setMsg(null);
    const supabase = createClient();
    const slug = `yeni-urun-${Date.now().toString().slice(-4)}`;
    const selectedCat = catFilter !== "all" ? catFilter : "cam";
    const catLabel =
      CATEGORY_OPTIONS.find((c) => c.value === selectedCat)?.label ||
      "Cam Şişe";

    const { data, error } = await supabase
      .from("products")
      .insert({
        brand_slug: brandFilter !== "all" ? brandFilter : "kadiva",
        category: selectedCat,
        name: "Yeni Zeytinyağı Ürünü",
        slug,
        short_desc: "Soğuk Sıkım • Natürel Sızma",
        description: "Ürün kullanım notu ve kısa açıklaması...",
        image_url: "/images/mockups/kadiva-sise.jpg",
        volumes: ["500 ml", "1 L"],
        packaging_types: [catLabel],
        specs: {
          badge: "YENİ SERİ",
          highlights: ["Öne çıkan özellik 1", "Öne çıkan özellik 2"],
        },
        is_featured: false,
        display_order: products.length + 1,
        is_active: true,
      })
      .select()
      .single();

    if (error) {
      setMsg({ type: "err", text: error.message });
      return;
    }
    const created = data as Product;
    setProducts((prev) => [...prev, created]);
    setSelectedId(created.id);
  };

  const handleSave = async () => {
    if (!active) return;
    setSaving(true);
    setMsg(null);

    const catLabel =
      CATEGORY_OPTIONS.find((c) => c.value === active.category)?.label ||
      active.category;

    const supabase = createClient();
    const { error } = await supabase
      .from("products")
      .update({
        brand_slug: active.brand_slug,
        category: active.category,
        name: active.name,
        slug: active.slug.trim().toLowerCase(),
        short_desc: active.short_desc,
        description: active.description,
        image_url: active.image_url,
        volumes: active.volumes,
        packaging_types: [catLabel],
        specs: active.specs,
        is_featured: active.is_featured,
        display_order: Number(active.display_order) || 0,
        is_active: active.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("id", active.id);

    setMsg(
      error
        ? { type: "err", text: error.message }
        : { type: "ok", text: `"${active.name}" kaydedildi.` }
    );
    setSaving(false);
  };

  const handleReorder = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= products.length) return;

    const next = [...products];
    [next[index], next[target]] = [next[target], next[index]];
    const reindexed = next.map((p, i) => ({ ...p, display_order: i + 1 }));
    setProducts(reindexed);

    const supabase = createClient();
    await Promise.all([
      supabase
        .from("products")
        .update({ display_order: reindexed[index].display_order })
        .eq("id", reindexed[index].id),
      supabase
        .from("products")
        .update({ display_order: reindexed[target].display_order })
        .eq("id", reindexed[target].id),
    ]);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu ürünü kalıcı olarak silmek istediğinize emin misiniz?"))
      return;
    const supabase = createClient();
    await supabase.from("products").delete().eq("id", id);
    const next = products.filter((p) => p.id !== id);
    setProducts(next);
    setSelectedId(next[0]?.id ?? null);
  };

  const filtered = products.filter((p) => {
    if (brandFilter !== "all" && p.brand_slug !== brandFilter) return false;
    if (catFilter !== "all" && p.category !== catFilter) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-karyag-steel-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
        <span>Ürünler yükleniyor...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Ürün Kataloğu Yönetimi
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            Ön yüzdeki ambalaj filtrelerine uygun ürünleri ekleyin, sıralayın ve
            hacim seçeneklerini yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4 text-karyag-gold-light" />
          <span>Yeni Ürün Ekle</span>
        </button>
      </div>

      {/* Filtre Çubuğu */}
      <div className="flex flex-wrap items-center gap-3 bg-white p-3.5 rounded-2xl border border-stone-200/80">
        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-stone-200 text-xs font-semibold"
        >
          <option value="all">Tüm Markalar</option>
          {BRAND_OPTIONS.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </select>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-stone-200 text-xs font-semibold"
        >
          <option value="all">Tüm Ambalaj Kategorileri</option>
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>

        <span className="text-xs text-karyag-steel-muted ml-auto">
          Toplam <strong>{filtered.length}</strong> ürün
        </span>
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
        {/* Sol: Sıralanabilir Ürün Listesi */}
        <div className="lg:col-span-5 space-y-2 max-h-[72vh] overflow-y-auto pr-1">
          {filtered.map((p) => {
            const realIndex = products.findIndex((item) => item.id === p.id);
            const catLabel =
              CATEGORY_OPTIONS.find((c) => c.value === p.category)?.label ||
              p.category;
            return (
              <div
                key={p.id}
                onClick={() => {
                  setSelectedId(p.id);
                  setMsg(null);
                }}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                  p.id === selectedId
                    ? "bg-white border-karyag-gold shadow-xs"
                    : "bg-white/75 border-stone-200/80 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-stone-100 overflow-hidden shrink-0">
                    {p.image_url ? (
                      <img
                        src={p.image_url}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package className="w-4 h-4 m-4 text-stone-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold uppercase text-karyag-gold-dark">
                        {p.brand_slug}
                      </span>
                      <span className="text-[10px] text-stone-400">
                        • {catLabel}
                      </span>
                      {p.is_featured && (
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      )}
                    </div>
                    <div className="text-sm font-semibold text-karyag-steel-dark truncate">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-karyag-steel-muted">
                      Sıra: {p.display_order} • {p.volumes.length} hacim
                    </div>
                  </div>
                </div>

                {brandFilter === "all" && catFilter === "all" && (
                  <div
                    className="flex flex-col gap-1 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleReorder(realIndex, -1)}
                      disabled={realIndex === 0}
                      className="p-1 rounded-lg border border-stone-200 disabled:opacity-30 hover:bg-stone-50 cursor-pointer"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReorder(realIndex, 1)}
                      disabled={realIndex === products.length - 1}
                      className="p-1 rounded-lg border border-stone-200 disabled:opacity-30 hover:bg-stone-50 cursor-pointer"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sağ: Ürün Düzenleme Formu */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          {active ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <h2 className="font-serif text-xl font-semibold text-karyag-steel-dark">
                  Ürün Düzenle
                </h2>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={active.is_featured}
                      onChange={(e) =>
                        updateField({ is_featured: e.target.checked })
                      }
                      className="w-4 h-4 accent-karyag-gold"
                    />
                    <span>Öne Çıkan</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Marka</label>
                  <select
                    value={active.brand_slug}
                    onChange={(e) =>
                      updateField({ brand_slug: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  >
                    {BRAND_OPTIONS.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">
                    Ambalaj Kategorisi (Ön Yüz Filtresi)
                  </label>
                  <select
                    value={active.category}
                    onChange={(e) => updateField({ category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Ürün Başlığı</label>
                  <input
                    type="text"
                    value={active.name}
                    onChange={(e) => updateField({ name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">
                    Üst Görsel Rozeti (Badge)
                  </label>
                  <input
                    type="text"
                    value={active.specs?.badge || ""}
                    onChange={(e) => updateSpecs({ badge: e.target.value })}
                    placeholder="Örn. GURME • KOYU CAM ŞİŞE"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-semibold">
                    Yağ Tipi / Alt Başlık
                  </label>
                  <input
                    type="text"
                    value={active.short_desc}
                    onChange={(e) =>
                      updateField({ short_desc: e.target.value })
                    }
                    placeholder="Örn. Soğuk Sıkım • Düşük Asitlik"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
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

              <div className="space-y-1">
                <label className="text-xs font-semibold">
                  Kullanım Notu &amp; Açıklama
                </label>
                <textarea
                  rows={3}
                  value={active.description}
                  onChange={(e) => updateField({ description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                />
              </div>

              <ImageUploadField
                label="Ürün Görseli"
                value={active.image_url}
                onChange={(url) => updateField({ image_url: url })}
                folder="products"
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold">
                  Mevcut Hacim &amp; Seçenekler (Virgülle ayırın)
                </label>
                <input
                  type="text"
                  value={active.volumes.join(", ")}
                  onChange={(e) =>
                    updateField({
                      volumes: e.target.value
                        .split(",")
                        .map((v) => v.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="250 ml, 500 ml, 750 ml, 1 L"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">
                  Öne Çıkan Özellikler (Her satır bir madde)
                </label>
                <textarea
                  rows={4}
                  value={(active.specs?.highlights || []).join("\n")}
                  onChange={(e) =>
                    updateSpecs({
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
                  <span>Ürünü Kaydet</span>
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-karyag-steel-muted">
              Düzenlemek için soldan bir ürün seçin.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
