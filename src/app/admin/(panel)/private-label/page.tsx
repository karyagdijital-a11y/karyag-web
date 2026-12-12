"use client";

import { useEffect, useState } from "react";
import {
  Tags,
  Save,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ImageUploadField from "@/components/admin/ImageUploadField";

type PLItem = {
  id: string;
  section_type: "package" | "bulk" | "step" | "capacity" | "document";
  tag: string;
  title: string;
  description: string;
  image_url: string;
  volumes: string[];
  display_order: number;
  is_active: boolean;
};

const SECTION_TYPES: { value: PLItem["section_type"]; label: string }[] = [
  { value: "package", label: "Ambalaj Serileri" },
  { value: "bulk", label: "Dökme & Lojistik" },
  { value: "step", label: "Üretim Süreç Adımları" },
  { value: "capacity", label: "Kapasite & Güç" },
  { value: "document", label: "İhracat Belgeleri" },
];

export default function AdminPrivateLabelPage() {
  const [items, setItems] = useState<PLItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<"all" | PLItem["section_type"]>(
    "all"
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("private_label_items")
        .select("*")
        .order("section_type")
        .order("display_order");

      const list = ((data ?? []) as PLItem[]).map((item) => ({
        ...item,
        volumes: Array.isArray(item.volumes) ? item.volumes : [],
      }));
      setItems(list);
      if (list.length > 0) setSelectedId(list[0].id);
      setLoading(false);
    }
    load();
  }, []);

  const active = items.find((i) => i.id === selectedId) || null;

  const updateField = (patch: Partial<PLItem>) => {
    if (!selectedId) return;
    setItems((prev) =>
      prev.map((i) => (i.id === selectedId ? { ...i, ...patch } : i))
    );
  };

  const handleCreate = async () => {
    setMsg(null);
    const supabase = createClient();
    const secType = typeFilter === "all" ? "package" : typeFilter;
    const { data, error } = await supabase
      .from("private_label_items")
      .insert({
        section_type: secType,
        tag: "YENİ ETİKET",
        title: "Yeni Private Label Öğesi",
        description: "Açıklama metni buraya gelecek.",
        image_url: "",
        volumes: [],
        display_order: items.length + 1,
        is_active: true,
      })
      .select()
      .single();

    if (error) {
      setMsg({ type: "err", text: error.message });
      return;
    }
    const created = { ...(data as PLItem), volumes: [] };
    setItems((prev) => [...prev, created]);
    setSelectedId(created.id);
  };

  const handleSave = async () => {
    if (!active) return;
    setSaving(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase
      .from("private_label_items")
      .update({
        section_type: active.section_type,
        tag: active.tag,
        title: active.title,
        description: active.description,
        image_url: active.image_url,
        volumes: active.volumes,
        display_order: Number(active.display_order) || 0,
        is_active: active.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("id", active.id);

    setMsg(
      error
        ? { type: "err", text: error.message }
        : { type: "ok", text: `"${active.title}" kaydedildi.` }
    );
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu öğeyi silmek istediğinize emin misiniz?")) return;
    const supabase = createClient();
    await supabase.from("private_label_items").delete().eq("id", id);
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    setSelectedId(next[0]?.id ?? null);
  };

  const filtered =
    typeFilter === "all"
      ? items
      : items.filter((i) => i.section_type === typeFilter);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-karyag-steel-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
        <span>Private Label içerikleri yükleniyor...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Private Label &amp; İhracat Yönetimi
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            Özel marka ambalaj serileri, dökme lojistik seçenekleri ve üretim
            süreç adımlarını yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4 text-karyag-gold-light" />
          <span>Yeni Öğe Ekle</span>
        </button>
      </div>

      {/* Bölüm Filtre Sekmeleri */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTypeFilter("all")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
            typeFilter === "all"
              ? "bg-karyag-green text-white"
              : "bg-white border border-stone-200 text-karyag-steel"
          }`}
        >
          Tümü ({items.length})
        </button>
        {SECTION_TYPES.map((st) => (
          <button
            key={st.value}
            type="button"
            onClick={() => setTypeFilter(st.value)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
              typeFilter === st.value
                ? "bg-karyag-green text-white"
                : "bg-white border border-stone-200 text-karyag-steel"
            }`}
          >
            {st.label}
          </button>
        ))}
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
        <div className="lg:col-span-4 space-y-2 max-h-[70vh] overflow-y-auto pr-1">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setMsg(null);
              }}
              className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                item.id === selectedId
                  ? "bg-white border-karyag-gold shadow-xs"
                  : "bg-white/75 border-stone-200/80 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Tags className="w-4 h-4 text-karyag-gold-dark shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase text-karyag-green">
                    {item.tag || item.section_type}
                  </div>
                  <div className="text-sm font-semibold text-karyag-steel-dark truncate">
                    {item.title}
                  </div>
                </div>
              </div>
              <span className="text-[11px] text-stone-400 shrink-0">
                #{item.display_order}
              </span>
            </button>
          ))}
        </div>

        {/* Sağ Editör */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          {active ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <h2 className="font-serif text-xl font-semibold text-karyag-steel-dark">
                  Öğe Düzenle
                </h2>
                <div className="flex items-center gap-3">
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Bölüm Türü</label>
                  <select
                    value={active.section_type}
                    onChange={(e) =>
                      updateField({
                        section_type: e.target.value as PLItem["section_type"],
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  >
                    {SECTION_TYPES.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Etiket / Rozet</label>
                  <input
                    type="text"
                    value={active.tag}
                    onChange={(e) => updateField({ tag: e.target.value })}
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
                <label className="text-xs font-semibold">Başlık</label>
                <input
                  type="text"
                  value={active.title}
                  onChange={(e) => updateField({ title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Açıklama</label>
                <textarea
                  rows={4}
                  value={active.description}
                  onChange={(e) => updateField({ description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                />
              </div>

              <ImageUploadField
                label="Görsel (Varsa)"
                value={active.image_url}
                onChange={(url) => updateField({ image_url: url })}
                folder="private-label"
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold">
                  Hacim / Özellik Etiketleri (Virgülle ayırın)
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
                  placeholder="250 ml, 500 ml, 1 L, 5 L"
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
                  <span>Kaydet</span>
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-karyag-steel-muted">
              Düzenlemek için soldan bir öğe seçin.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
