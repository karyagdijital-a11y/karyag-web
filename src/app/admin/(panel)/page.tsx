import { connection } from "next/server";
import Link from "next/link";
import {
  Package,
  Mail,
  Building2,
  Tags,
  Award,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

type RecentMessage = {
  id: string;
  full_name: string;
  company: string | null;
  subject: string | null;
  status: string;
  created_at: string;
};

export default async function AdminDashboardPage() {
  await connection();

  const supabase = await createClient();

  const [
    productsRes,
    brandsRes,
    corporateRes,
    plRes,
    legalRes,
    messagesRes,
    unreadRes,
    recentMessagesRes,
  ] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("brands").select("id", { count: "exact", head: true }),
    supabase.from("corporate_pages").select("id", { count: "exact", head: true }),
    supabase.from("private_label_items").select("id", { count: "exact", head: true }),
    supabase.from("legal_pages").select("id", { count: "exact", head: true }),
    supabase
      .from("contact_messages")
      .select("id, created_at, status")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase
      .from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("contact_messages")
      .select("id, full_name, company, subject, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const productCount = productsRes.count ?? 0;
  const brandCount = brandsRes.count ?? 0;
  const corporateCount = corporateRes.count ?? 0;
  const plCount = plRes.count ?? 0;
  const legalCount = legalRes.count ?? 0;
  const unreadCount = unreadRes.count ?? 0;
  const allMessages = messagesRes.data ?? [];
  const totalMessages = allMessages.length;
  const recentMessages = (recentMessagesRes.data ?? []) as RecentMessage[];

  // Son 7 günün form dağılım grafiği verisi
  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("tr-TR", { weekday: "short" });
    const count = allMessages.filter(
      (m) => m.created_at.slice(0, 10) === key
    ).length;
    return { key, label, count };
  });

  const maxDayCount = Math.max(1, ...last7Days.map((d) => d.count));

  // Modül bazlı kayıt dağılımı
  const moduleStats = [
    { label: "Ürünler", count: productCount, target: 12, color: "bg-karyag-green" },
    { label: "Kurumsal Sayfalar", count: corporateCount, target: 7, color: "bg-karyag-gold" },
    { label: "Private Label Kartları", count: plCount, target: 11, color: "bg-emerald-600" },
    { label: "Markalarımız", count: brandCount, target: 3, color: "bg-amber-600" },
    { label: "Yasal & KVKK Metinleri", count: legalCount, target: 3, color: "bg-stone-600" },
  ];

  const kpis = [
    {
      label: "Okunmamış Form",
      value: unreadCount,
      sub: `Toplam ${totalMessages} talep`,
      href: "/admin/formlar",
      icon: Mail,
      accent: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      label: "Kayıtlı Ürün",
      value: productCount,
      sub: `${brandCount} marka altında`,
      href: "/admin/urunler",
      icon: Package,
      accent: "bg-emerald-50 text-karyag-green border-emerald-200",
    },
    {
      label: "Private Label Öğesi",
      value: plCount,
      sub: "Ambalaj, dökme & süreç",
      href: "/admin/private-label",
      icon: Tags,
      accent: "bg-stone-100 text-karyag-steel-dark border-stone-200",
    },
    {
      label: "Kurumsal & Yasal",
      value: corporateCount + legalCount,
      sub: `${corporateCount} kurumsal • ${legalCount} yasal`,
      href: "/admin/kurumsal",
      icon: Building2,
      accent: "bg-karyag-gold-light/60 text-karyag-gold-dark border-karyag-gold/30",
    },
  ];

  const statusBadge = (status: string) => {
    switch (status) {
      case "new":
        return "bg-amber-100 text-amber-800";
      case "replied":
        return "bg-emerald-100 text-emerald-800";
      case "read":
        return "bg-stone-100 text-stone-700";
      default:
        return "bg-stone-100 text-stone-500";
    }
  };

  const statusText = (status: string) => {
    switch (status) {
      case "new":
        return "Yeni";
      case "replied":
        return "Yanıtlandı";
      case "read":
        return "Okundu";
      default:
        return "Arşiv";
    }
  };

  return (
    <div className="space-y-6">
      {/* Üst Başlık */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Gösterge Paneli
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            KARYAĞ web sitesi içerikleri, B2B talepleri ve sistem özeti.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/ayarlar"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-stone-200 hover:border-karyag-gold text-xs font-semibold text-karyag-steel-dark transition"
          >
            <Settings className="w-3.5 h-3.5 text-karyag-gold-dark" />
            <span>Genel Ayarlar</span>
          </Link>
          <Link
            href="/admin/formlar"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-semibold transition"
          >
            <Mail className="w-3.5 h-3.5 text-karyag-gold-light" />
            <span>Formlara Git</span>
          </Link>
        </div>
      </div>

      {/* 4 Özet KPI Kartı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              href={kpi.href}
              className="group bg-white rounded-2xl p-5 border border-stone-200/80 hover:border-karyag-gold shadow-2xs transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center ${kpi.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-karyag-green group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>

              <div>
                <div className="text-3xl font-bold text-karyag-steel-dark">
                  {kpi.value}
                </div>
                <div className="text-xs font-semibold text-karyag-steel mt-1">
                  {kpi.label}
                </div>
                <div className="text-[11px] text-karyag-steel-muted mt-0.5">
                  {kpi.sub}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Grafikler: 2 Sütunlu Izgara */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sol: Son 7 Günlük Form / Teklif Grafiği */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
                Son 7 Günlük B2B Talep & Form Akışı
              </h2>
              <p className="text-xs text-karyag-steel-muted">
                İletişim ve teklif formlarından gelen günlük mesaj sayıları
              </p>
            </div>
            <span className="text-xs font-bold text-karyag-green bg-karyag-green-light/70 px-3 py-1 rounded-full">
              {totalMessages} Toplam
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 pt-4">
            {last7Days.map((day) => {
              const heightPercent = Math.max(
                10,
                Math.round((day.count / maxDayCount) * 100)
              );
              return (
                <div
                  key={day.key}
                  className="flex flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="text-xs font-bold text-karyag-steel-dark">
                    {day.count}
                  </span>
                  <div className="w-full max-w-10 bg-stone-100 rounded-t-xl h-32 flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-t-xl transition-all duration-500 ${
                        day.count > 0
                          ? "bg-gradient-to-t from-karyag-green to-karyag-gold"
                          : "bg-stone-200"
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-karyag-steel-muted uppercase">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sağ: İçerik Modülleri Doluluk Grafiği */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-5">
          <div>
            <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
              Modül İçerik Durumu
            </h2>
            <p className="text-xs text-karyag-steel-muted">
              Veritabanındaki aktif içerik dağılımı
            </p>
          </div>

          <div className="space-y-4">
            {moduleStats.map((mod) => {
              const pct = Math.min(
                100,
                Math.round((mod.count / Math.max(1, mod.target)) * 100)
              );
              return (
                <div key={mod.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-karyag-steel-dark">
                      {mod.label}
                    </span>
                    <span className="text-karyag-steel-muted font-medium">
                      {mod.count} kayıt
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${mod.color}`}
                      style={{ width: `${Math.max(6, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Alt Bölüm: Son Gelen Formlar & Hızlı Kısayollar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
              Son Gelen Form Mesajları
            </h2>
            <Link
              href="/admin/formlar"
              className="text-xs font-semibold text-karyag-green hover:underline"
            >
              Tümünü Gör →
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="rounded-xl border border-dashed border-stone-200 py-10 text-center text-xs text-karyag-steel-muted">
              Henüz iletişim formundan gelen bir mesaj yok.
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  href={`/admin/formlar?id=${msg.id}`}
                  className="flex items-center justify-between gap-4 py-3.5 hover:bg-stone-50/80 px-2 rounded-xl transition"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-karyag-steel-dark truncate">
                      {msg.full_name}{" "}
                      {msg.company && (
                        <span className="text-xs font-normal text-karyag-steel-muted">
                          • {msg.company}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-karyag-steel-muted truncate mt-0.5">
                      {msg.subject || "Genel İletişim"}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${statusBadge(
                        msg.status
                      )}`}
                    >
                      {statusText(msg.status)}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-stone-400">
                      <Clock className="w-3 h-3" />
                      {new Date(msg.created_at).toLocaleDateString("tr-TR")}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Hızlı Erişim */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-3">
          <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark mb-2">
            Hızlı Yönetim
          </h2>
          {[
            {
              title: "Genel Ayarlar & SEO",
              desc: "Telefon, yüzen butonlar, logo ve meta ayarları",
              href: "/admin/ayarlar",
              icon: Settings,
            },
            {
              title: "Yasal Sözleşmeler & KVKK",
              desc: "KVKK, çerez uyarısı ve gizlilik metinleri",
              href: "/admin/yasal",
              icon: ShieldCheck,
            },
            {
              title: "Markalarımız",
              desc: "KARYAĞ, KADİVA ve KAROLİVA içerikleri",
              href: "/admin/markalar",
              icon: Award,
            },
            {
              title: "Ürün Kataloğu",
              desc: "Yeni ürün ekle, filtrele ve sırala",
              href: "/admin/urunler",
              icon: CheckCircle2,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 p-3 rounded-xl border border-stone-100 hover:border-karyag-gold/50 hover:bg-karyag-ivory/60 transition"
              >
                <div className="w-9 h-9 rounded-lg bg-karyag-cream text-karyag-green flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-karyag-steel-dark">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-karyag-steel-muted truncate">
                    {item.desc}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
