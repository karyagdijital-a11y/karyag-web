"use client";

import { useEffect, useState } from "react";
import {
  Save,
  Loader2,
  CheckCircle2,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Layers,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ImageUploadField from "@/components/admin/ImageUploadField";

type HeroSlide = {
  id: number;
  type: "fullbleed" | "seamless";
  eyebrow: string;
  titleTop: string;
  titleGold: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  secondaryText: string;
  secondaryHref: string;
  imageSrc: string;
  imageAlt: string;
};

type ValuePillar = {
  title: string;
  subtitle: string;
  desc: string;
  icon: string;
};

type B2BCard = {
  id: string;
  badge: string;
  title: string;
  desc: string;
  image: string;
  options: string[];
  ctaLabel: string;
  ctaHref: string;
};

type ExportRegion = {
  key: "avrupa" | "ortadogu" | "amerika" | "asya";
  name: string;
  subtitle: string;
  transit: string;
  modes: string;
  desc: string;
  cx: number;
  cy: number;
  pathD: string;
  highlights: string[];
};

type CircularStage = {
  step: string;
  tag: string;
  title: string;
  story: string;
  image: string;
  href: string;
  icon: string;
};

type TerroirStat = {
  label: string;
  value: string;
  desc: string;
  icon: string;
};

type UsageGuide = {
  brand: string;
  subtitle: string;
  tempLabel: string;
  description: string;
  pairings: string[];
  image: string;
  href: string;
};

type HomeSectionRow = {
  id: string;
  section_key: string;
  title: string;
  subtitle: string;
  content: Record<string, any>;
  is_active: boolean;
};

const TABS = [
  { key: "hero_slides", label: "Hero Slaytları" },
  { key: "value_pillars", label: "4 Güç Kartı" },
  { key: "b2b_showcase", label: "Private Label & Dökme" },
  { key: "export_map", label: "İhracat Haritası" },
  { key: "circular_story", label: "Döngüsel Hikâye (4 Aşama)" },
  { key: "origin_story", label: "Kilis Menşe & Mutfak" },
  { key: "bottom_cta", label: "Alt İletişim Çağrısı" },
] as const;

export default function AdminHomePage() {
  const [sections, setSections] = useState<Record<string, HomeSectionRow>>({});
  const [activeTab, setActiveTab] = useState<string>("hero_slides");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("home_sections")
        .select("*")
        .order("display_order");

      const map: Record<string, HomeSectionRow> = {};
      (data ?? []).forEach((row) => {
        map[row.section_key] = row as HomeSectionRow;
      });
      setSections(map);
      setLoading(false);
    }
    load();
  }, []);

  const currentSection = sections[activeTab];

  const updateContent = (key: string, newContent: Record<string, any>) => {
    setSections((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        content: newContent,
      },
    }));
  };

  const toggleActive = (key: string, val: boolean) => {
    setSections((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        is_active: val,
      },
    }));
  };

  const handleSaveSection = async () => {
    if (!currentSection) return;
    setSaving(true);
    setMsg(null);

    const supabase = createClient();
    const { error } = await supabase
      .from("home_sections")
      .update({
        content: currentSection.content,
        is_active: currentSection.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("section_key", currentSection.section_key);

    setMsg(
      error
        ? { type: "err", text: error.message }
        : { type: "ok", text: `"${currentSection.title}" başarıyla kaydedildi.` }
    );
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-karyag-steel-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
        <span>Anasayfa modülleri yükleniyor...</span>
      </div>
    );
  }

  // 1. Hero
  const slides: HeroSlide[] = sections.hero_slides?.content?.slides ?? [];
  const updateSlide = (idx: number, patch: Partial<HeroSlide>) => {
    updateContent("hero_slides", {
      slides: slides.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    });
  };
  const moveSlide = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    const next = [...slides];
    [next[idx], next[target]] = [next[target], next[idx]];
    updateContent("hero_slides", { slides: next });
  };
  const addSlide = () => {
    const nextId = Math.max(0, ...slides.map((s) => s.id)) + 1;
    updateContent("hero_slides", {
      slides: [
        ...slides,
        {
          id: nextId,
          type: "seamless",
          eyebrow: "YENİ SLAYT",
          titleTop: "Yeni Başlık Üst",
          titleGold: "Altın Vurgu Başlık.",
          description: "Slayt açıklaması buraya gelecek.",
          ctaText: "Detayları İncele",
          ctaHref: "/urunler",
          secondaryText: "İletişime Geçin",
          secondaryHref: "/iletisim",
          imageSrc: "/images/mockups/kadiva-sise.jpg",
          imageAlt: "KARYAĞ",
        },
      ],
    });
  };
  const removeSlide = (idx: number) => {
    if (slides.length <= 1) return;
    if (!confirm("Bu slaytı silmek istediğinize emin misiniz?")) return;
    updateContent("hero_slides", {
      slides: slides.filter((_, i) => i !== idx),
    });
  };

  // 2. Güç Kartları
  const pillars: ValuePillar[] = sections.value_pillars?.content?.items ?? [];
  const updatePillar = (idx: number, patch: Partial<ValuePillar>) => {
    updateContent("value_pillars", {
      items: pillars.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    });
  };

  // 3. B2B Vitrin
  const b2bContent = sections.b2b_showcase?.content ?? {};
  const b2bCards: B2BCard[] = b2bContent.cards ?? [];
  const updateB2BCard = (idx: number, patch: Partial<B2BCard>) => {
    updateContent("b2b_showcase", {
      ...b2bContent,
      cards: b2bCards.map((c, i) => (i === idx ? { ...c, ...patch } : c)),
    });
  };

  // 4. İhracat Haritası
  const exportContent = sections.export_map?.content ?? {};
  const exportRegions: ExportRegion[] = exportContent.regions ?? [];
  const updateRegion = (idx: number, patch: Partial<ExportRegion>) => {
    updateContent("export_map", {
      ...exportContent,
      regions: exportRegions.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
    });
  };

  // 5. Döngüsel Hikâye
  const circularContent = sections.circular_story?.content ?? {};
  const stages: CircularStage[] = circularContent.stages ?? [];
  const updateStage = (idx: number, patch: Partial<CircularStage>) => {
    updateContent("circular_story", {
      ...circularContent,
      stages: stages.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    });
  };

  // 6. Kilis Menşe & Mutfak
  const originContent = sections.origin_story?.content ?? {};
  const terroirStats: TerroirStat[] = originContent.terroirStats ?? [];
  const usageGuides: Record<"kadiva" | "karoliva", UsageGuide> =
    originContent.usageGuides ?? {};

  const updateTerroir = (idx: number, patch: Partial<TerroirStat>) => {
    updateContent("origin_story", {
      ...originContent,
      terroirStats: terroirStats.map((t, i) =>
        i === idx ? { ...t, ...patch } : t
      ),
    });
  };

  const updateUsage = (
    brandKey: "kadiva" | "karoliva",
    patch: Partial<UsageGuide>
  ) => {
    updateContent("origin_story", {
      ...originContent,
      usageGuides: {
        ...usageGuides,
        [brandKey]: {
          ...usageGuides[brandKey],
          ...patch,
        },
      },
    });
  };

  // 7. Alt CTA
  const ctaContent = sections.bottom_cta?.content ?? {};

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Anasayfa Modüler Yönetimi
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            Anasayfadaki tüm 7 modülü ayrı ayrı düzenleyebilir veya tek tıkla
            yayından gizleyebilirsiniz. (Marka Ailemiz bloğu Markalarımız
            menüsünden beslenir.)
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveSection}
          disabled={saving || !currentSection}
          className="inline-flex items-center justify-center gap-2 bg-karyag-green hover:bg-karyag-green-dark disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl shadow-sm transition cursor-pointer shrink-0"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4 text-karyag-gold-light" />
          )}
          <span>{saving ? "Kaydediliyor..." : "Bu Bölümü Kaydet"}</span>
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

      {/* Sekmeler */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => {
              setActiveTab(tab.key);
              setMsg(null);
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === tab.key
                ? "bg-karyag-green text-white shadow-xs"
                : "bg-white border border-stone-200 text-karyag-steel hover:border-karyag-gold"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {currentSection && (
        <div className="flex items-center justify-between bg-white px-5 py-3.5 rounded-2xl border border-stone-200/80">
          <div>
            <div className="text-sm font-semibold text-karyag-steel-dark">
              {currentSection.title}
            </div>
            <div className="text-xs text-karyag-steel-muted">
              {currentSection.subtitle}
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-karyag-steel-dark cursor-pointer">
            <input
              type="checkbox"
              checked={currentSection.is_active}
              onChange={(e) => toggleActive(activeTab, e.target.checked)}
              className="w-4 h-4 accent-karyag-green"
            />
            <span>Ön Yüzde Görünsün</span>
          </label>
        </div>
      )}

      {/* 1. HERO SLAYTLARI */}
      {activeTab === "hero_slides" && (
        <div className="space-y-4">
          {slides.map((slide, idx) => (
            <div
              key={`${slide.id}-${idx}`}
              className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-karyag-gold-light text-karyag-gold-dark text-xs font-bold flex items-center justify-center">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-base font-semibold text-karyag-steel-dark">
                    {slide.titleTop || "Başlıksız Slayt"}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <select
                    value={slide.type}
                    onChange={(e) =>
                      updateSlide(idx, {
                        type: e.target.value as "fullbleed" | "seamless",
                      })
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs font-medium"
                  >
                    <option value="fullbleed">Tam Ekran (Koyu Zemin)</option>
                    <option value="seamless">Ürün Vitrini (Açık Zemin)</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => moveSlide(idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-stone-200 disabled:opacity-30 hover:bg-stone-50 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSlide(idx, 1)}
                    disabled={idx === slides.length - 1}
                    className="p-1.5 rounded-lg border border-stone-200 disabled:opacity-30 hover:bg-stone-50 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSlide(idx)}
                    disabled={slides.length <= 1}
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 disabled:opacity-30 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-semibold">Üst Rozet</label>
                  <input
                    type="text"
                    value={slide.eyebrow}
                    onChange={(e) =>
                      updateSlide(idx, { eyebrow: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Başlık (1. Satır)</label>
                  <input
                    type="text"
                    value={slide.titleTop}
                    onChange={(e) =>
                      updateSlide(idx, { titleTop: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Altın Başlık (2. Satır)</label>
                  <input
                    type="text"
                    value={slide.titleGold}
                    onChange={(e) =>
                      updateSlide(idx, { titleGold: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-semibold">Açıklama</label>
                  <textarea
                    rows={2}
                    value={slide.description}
                    onChange={(e) =>
                      updateSlide(idx, { description: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={slide.ctaText}
                    onChange={(e) =>
                      updateSlide(idx, { ctaText: e.target.value })
                    }
                    placeholder="1. Buton Yazısı"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                  />
                  <input
                    type="text"
                    value={slide.ctaHref}
                    onChange={(e) =>
                      updateSlide(idx, { ctaHref: e.target.value })
                    }
                    placeholder="1. Buton Linki"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={slide.secondaryText}
                    onChange={(e) =>
                      updateSlide(idx, { secondaryText: e.target.value })
                    }
                    placeholder="2. Buton Yazısı"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                  />
                  <input
                    type="text"
                    value={slide.secondaryHref}
                    onChange={(e) =>
                      updateSlide(idx, { secondaryHref: e.target.value })
                    }
                    placeholder="2. Buton Linki"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
                <div className="md:col-span-2">
                  <ImageUploadField
                    label="Slayt Görseli"
                    value={slide.imageSrc}
                    onChange={(url) => updateSlide(idx, { imageSrc: url })}
                    folder="hero"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addSlide}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-dashed border-karyag-gold text-xs font-semibold text-karyag-steel-dark hover:bg-karyag-cream transition cursor-pointer"
          >
            <Plus className="w-4 h-4 text-karyag-green" />
            <span>Yeni Hero Slaytı Ekle</span>
          </button>
        </div>
      )}

      {/* 2. 4 GÜÇ KARTI */}
      {activeTab === "value_pillars" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-3"
            >
              <div className="text-xs font-bold text-karyag-gold-dark">
                KART 0{idx + 1}
              </div>
              <input
                type="text"
                value={item.subtitle}
                onChange={(e) => updatePillar(idx, { subtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
              />
              <input
                type="text"
                value={item.title}
                onChange={(e) => updatePillar(idx, { title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-semibold"
              />
              <textarea
                rows={3}
                value={item.desc}
                onChange={(e) => updatePillar(idx, { desc: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
              />
            </div>
          ))}
        </div>
      )}

      {/* 3. B2B VİTRİN */}
      {activeTab === "b2b_showcase" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              value={b2bContent.eyebrow || ""}
              onChange={(e) =>
                updateContent("b2b_showcase", {
                  ...b2bContent,
                  eyebrow: e.target.value,
                })
              }
              placeholder="Üst Etiket"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
            />
            <input
              type="text"
              value={b2bContent.headingTop || ""}
              onChange={(e) =>
                updateContent("b2b_showcase", {
                  ...b2bContent,
                  headingTop: e.target.value,
                })
              }
              placeholder="Ana Başlık"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            />
            <input
              type="text"
              value={b2bContent.headingGold || ""}
              onChange={(e) =>
                updateContent("b2b_showcase", {
                  ...b2bContent,
                  headingGold: e.target.value,
                })
              }
              placeholder="Altın Başlık"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {b2bCards.map((card, idx) => (
              <div
                key={card.id || idx}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-3"
              >
                <input
                  type="text"
                  value={card.badge}
                  onChange={(e) => updateB2BCard(idx, { badge: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) => updateB2BCard(idx, { title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-semibold"
                />
                <textarea
                  rows={3}
                  value={card.desc}
                  onChange={(e) => updateB2BCard(idx, { desc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
                <ImageUploadField
                  label="Kart Görseli"
                  value={card.image}
                  onChange={(url) => updateB2BCard(idx, { image: url })}
                  folder="b2b"
                />
                <textarea
                  rows={3}
                  value={(card.options || []).join("\n")}
                  onChange={(e) =>
                    updateB2BCard(idx, {
                      options: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                  placeholder="Her satır bir madde"
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. İHRACAT HARİTASI */}
      {activeTab === "export_map" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={exportContent.eyebrow || ""}
              onChange={(e) =>
                updateContent("export_map", {
                  ...exportContent,
                  eyebrow: e.target.value,
                })
              }
              placeholder="Üst Etiket"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
            />
            <input
              type="text"
              value={exportContent.portBadge || ""}
              onChange={(e) =>
                updateContent("export_map", {
                  ...exportContent,
                  portBadge: e.target.value,
                })
              }
              placeholder="Liman Rozeti"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
            />
            <input
              type="text"
              value={exportContent.headingTop || ""}
              onChange={(e) =>
                updateContent("export_map", {
                  ...exportContent,
                  headingTop: e.target.value,
                })
              }
              placeholder="Başlık (1. Kısım)"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            />
            <input
              type="text"
              value={exportContent.headingGold || ""}
              onChange={(e) =>
                updateContent("export_map", {
                  ...exportContent,
                  headingGold: e.target.value,
                })
              }
              placeholder="Altın Başlık"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            />
            <textarea
              rows={2}
              value={exportContent.description || ""}
              onChange={(e) =>
                updateContent("export_map", {
                  ...exportContent,
                  description: e.target.value,
                })
              }
              placeholder="Bölüm Açıklaması"
              className="md:col-span-2 w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {exportRegions.map((reg, idx) => (
              <div
                key={reg.key}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-3"
              >
                <div className="text-xs font-bold uppercase text-karyag-green">
                  BÖLGE: {reg.key}
                </div>
                <input
                  type="text"
                  value={reg.name}
                  onChange={(e) => updateRegion(idx, { name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-semibold"
                />
                <input
                  type="text"
                  value={reg.subtitle}
                  onChange={(e) =>
                    updateRegion(idx, { subtitle: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={reg.transit}
                    onChange={(e) =>
                      updateRegion(idx, { transit: e.target.value })
                    }
                    placeholder="Transit süresi"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                  />
                  <input
                    type="text"
                    value={reg.modes}
                    onChange={(e) =>
                      updateRegion(idx, { modes: e.target.value })
                    }
                    placeholder="Sevkiyat modelleri"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={reg.desc}
                  onChange={(e) => updateRegion(idx, { desc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
                <textarea
                  rows={3}
                  value={(reg.highlights || []).join("\n")}
                  onChange={(e) =>
                    updateRegion(idx, {
                      highlights: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                  placeholder="Öne çıkan maddeler (her satır 1 madde)"
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. DÖNGÜSEL HİKÂYE (4 AŞAMA) */}
      {activeTab === "circular_story" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              value={circularContent.eyebrow || ""}
              onChange={(e) =>
                updateContent("circular_story", {
                  ...circularContent,
                  eyebrow: e.target.value,
                })
              }
              placeholder="Üst Etiket"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
            />
            <input
              type="text"
              value={circularContent.headingTop || ""}
              onChange={(e) =>
                updateContent("circular_story", {
                  ...circularContent,
                  headingTop: e.target.value,
                })
              }
              placeholder="Başlık"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            />
            <input
              type="text"
              value={circularContent.headingGold || ""}
              onChange={(e) =>
                updateContent("circular_story", {
                  ...circularContent,
                  headingGold: e.target.value,
                })
              }
              placeholder="Altın Başlık"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            />
            <textarea
              rows={2}
              value={circularContent.description || ""}
              onChange={(e) =>
                updateContent("circular_story", {
                  ...circularContent,
                  description: e.target.value,
                })
              }
              className="md:col-span-3 w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {stages.map((st, idx) => (
              <div
                key={st.step}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-3"
              >
                <div className="text-xs font-bold text-karyag-gold-dark">
                  AŞAMA {st.step}
                </div>
                <input
                  type="text"
                  value={st.tag}
                  onChange={(e) => updateStage(idx, { tag: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
                <input
                  type="text"
                  value={st.title}
                  onChange={(e) => updateStage(idx, { title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-semibold"
                />
                <textarea
                  rows={3}
                  value={st.story}
                  onChange={(e) => updateStage(idx, { story: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
                <ImageUploadField
                  label="Aşama Görseli"
                  value={st.image}
                  onChange={(url) => updateStage(idx, { image: url })}
                  folder="story"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. KİLİS MENŞE & MUTFAK REHBERİ */}
      {activeTab === "origin_story" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-4">
            <div className="text-xs font-bold uppercase text-karyag-green">
              1. KİLİS MENŞE BLOĞU
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                value={originContent.eyebrow || ""}
                onChange={(e) =>
                  updateContent("origin_story", {
                    ...originContent,
                    eyebrow: e.target.value,
                  })
                }
                className="px-3 py-2 rounded-xl border border-stone-200 text-xs"
              />
              <input
                type="text"
                value={originContent.headingTop || ""}
                onChange={(e) =>
                  updateContent("origin_story", {
                    ...originContent,
                    headingTop: e.target.value,
                  })
                }
                className="px-3 py-2 rounded-xl border border-stone-200 text-sm"
              />
              <input
                type="text"
                value={originContent.headingGold || ""}
                onChange={(e) =>
                  updateContent("origin_story", {
                    ...originContent,
                    headingGold: e.target.value,
                  })
                }
                className="px-3 py-2 rounded-xl border border-stone-200 text-sm"
              />
            </div>

            <textarea
              rows={3}
              value={originContent.description || ""}
              onChange={(e) =>
                updateContent("origin_story", {
                  ...originContent,
                  description: e.target.value,
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
            />

            <ImageUploadField
              label="Menşe Sol Görseli"
              value={originContent.image || ""}
              onChange={(url) =>
                updateContent("origin_story", { ...originContent, image: url })
              }
              folder="story"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {terroirStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-2"
                >
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) =>
                      updateTerroir(idx, { label: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-[11px]"
                  />
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) =>
                      updateTerroir(idx, { value: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={stat.desc}
                    onChange={(e) =>
                      updateTerroir(idx, { desc: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-[11px]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 2. Mutfak Rehberi */}
          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-4">
            <div className="text-xs font-bold uppercase text-karyag-green">
              2. MUTFAK &amp; KULLANIM REHBERİ (KADİVA / KAROLİVA)
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {(["kadiva", "karoliva"] as const).map((key) => {
                const g = usageGuides[key];
                if (!g) return null;
                return (
                  <div
                    key={key}
                    className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3"
                  >
                    <input
                      type="text"
                      value={g.brand}
                      onChange={(e) =>
                        updateUsage(key, { brand: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm font-semibold"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={g.subtitle}
                        onChange={(e) =>
                          updateUsage(key, { subtitle: e.target.value })
                        }
                        className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={g.tempLabel}
                        onChange={(e) =>
                          updateUsage(key, { tempLabel: e.target.value })
                        }
                        className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={g.description}
                      onChange={(e) =>
                        updateUsage(key, { description: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs"
                    />
                    <ImageUploadField
                      label={`${key.toUpperCase()} Görseli`}
                      value={g.image}
                      onChange={(url) => updateUsage(key, { image: url })}
                      folder="mockups"
                    />
                    <textarea
                      rows={4}
                      value={(g.pairings || []).join("\n")}
                      onChange={(e) =>
                        updateUsage(key, {
                          pairings: e.target.value.split("\n").filter(Boolean),
                        })
                      }
                      placeholder="Kullanım önerileri (her satır 1 madde)"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 7. ALT CTA */}
      {activeTab === "bottom_cta" && (
        <div className="bg-white rounded-2xl p-6 border border-stone-200/80 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={ctaContent.eyebrow || ""}
              onChange={(e) =>
                updateContent("bottom_cta", {
                  ...ctaContent,
                  eyebrow: e.target.value,
                })
              }
              placeholder="Üst Etiket"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs"
            />
            <input
              type="text"
              value={ctaContent.title || ""}
              onChange={(e) =>
                updateContent("bottom_cta", {
                  ...ctaContent,
                  title: e.target.value,
                })
              }
              placeholder="Başlık"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
            />
            <textarea
              rows={3}
              value={ctaContent.description || ""}
              onChange={(e) =>
                updateContent("bottom_cta", {
                  ...ctaContent,
                  description: e.target.value,
                })
              }
              placeholder="Açıklama"
              className="md:col-span-2 w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
