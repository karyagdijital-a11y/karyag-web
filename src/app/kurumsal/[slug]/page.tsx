import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  BookOpen,
  Compass,
  Clock,
  Award,
  Factory,
  FileCheck2,
  Leaf,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Quote,
  FileText,
} from "lucide-react";
import OliveDropIcon from "@/components/ui/OliveDropIcon";
import CertificateGallery, {
  type CertificateItem,
} from "@/components/corporate/CertificateGallery";
import { createClient } from "@/lib/supabase/server";


const slugIcons: Record<string, React.ElementType> = {
  hakkimizda: BookOpen,
  "misyon-vizyon": Compass,
  tarihce: Clock,
  "kalite-politikamiz": Award,
  tesisimiz: Factory,
  belgelerimiz: FileCheck2,
  "cevre-ve-surdurulebilirlik": Leaf,
};

type RichExtra = {
  titleMain: string;
  titleHighlight: string;
  quote: string;
  quoteCaption: string;
  pillars: { title: string; desc: string }[];
  timeline?: { year: string; title: string; desc: string }[];
  certificates?: CertificateItem[];
};

const richPresets: Record<string, RichExtra> = {
  hakkimizda: {
    titleMain: "Toprağın Bereketine Adanmış",
    titleHighlight: "Köklü Bir Hikâye",
    quote:
      "Zeytin ağacı acele etmez; yüzyılları köklerinde biriktirir, güneşi meyvesinde saklar ve kendisine saygı duyan ellere en saf altınını armağan eder.",
    quoteCaption: "KARYAĞ Üretim Felsefesi • Polateli / Kilis",
    pillars: [
      {
        title: "Kadim Coğrafyanın Ruhu",
        desc: "Kilis’in eşsiz ikliminde, binlerce yıllık zeytin geleneğiyle yoğrulmuş toprakların doğal zenginliği.",
      },
      {
        title: "Aile Sıcaklığında Marka Mimarisi",
        desc: "KARYAĞ çatısı altında sofradan profesyonel mutfağa uzanan, her biri özenle kurgulanmış üç güçlü kimlik.",
      },
      {
        title: "Toprağa Vefa ve Sıfır Atık",
        desc: "Zeytinin çekirdeğinden posasına hiçbir zerresini ziyan etmeden yeniden yaşama döndüren bütünsel bilinç.",
      },
    ],
  },
  "misyon-vizyon": {
    titleMain: "Bugünün Bereketiyle",
    titleHighlight: "Yarını Beslemek",
    quote:
      "Toprağa ne kadar incelikle yaklaşırsanız, yarınlar size o kadar cömert kapılar açar. Biz yalnızca bugünü üretmiyor, gelecek kuşakların nefes alacağı bir denge kuruyoruz.",
    quoteCaption: "Değerlerimiz ve Yol Haritamız",
    pillars: [
      {
        title: "Koşulsuz Saflık Sözü",
        desc: "Doğanın sunduğu özü değiştirmeden, ilk günkü tazeliği ve dürüstlüğüyle koruyan üretim kültürü.",
      },
      {
        title: "Emeğe ve İnsana Saygı",
        desc: "Bahçedeki çiftçiden tesisimizdeki ustaya kadar bu hikâyeye dokunan herkesin değerini yücelten anlayış.",
      },
      {
        title: "Küresel Saygınlık",
        desc: "Anadolu’nun zeytin mirasını uluslararası standartlar ve estetik bir marka diliyle dünyaya tanıtmak.",
      },
    ],
  },
  tarihce: {
    titleMain: "Köklerimizden Geleceğe",
    titleHighlight: "Uzanan Yolculuk",
    quote:
      "Geçmişin bilgeliğini sırtında taşımayan bir yapı, geleceğin rüzgârlarına dayanamaz. Köklerimiz ne kadar derindeyse, dallarımız gökyüzüne o kadar güvenle uzanır.",
    quoteCaption: "Dünden Bugüne KARYAĞ",
    timeline: [
      {
        year: "I. Dönem",
        title: "Toprakla Kurulan Gönül Bağı",
        desc: "Kilis zeytin havzasının eşsiz bereketini yakından tanıma, yerel üreticilerle omuz omuza çalışma ve kalite hayalinin temellerinin atılması.",
      },
      {
        year: "II. Dönem",
        title: "Entegre Üretim & Sıfır Atık Vizyonu",
        desc: "Polateli’de zeytinin her zerresini değerlendiren, modern sıkım ve arıtma hatlarını döngüsel enerji anlayışıyla birleştiren tesis yatırımının tamamlanması.",
      },
      {
        year: "III. Dönem",
        title: "KADİVA ve KAROLİVA’nın Doğuşu",
        desc: "KARYAĞ çatı güvencesi altında gurme sofralar ve profesyonel mutfaklar için özelleşmiş marka mimarisinin hayata geçirilmesi.",
      },
      {
        year: "Gelecek",
        title: "Sınırları Aşan Bereket",
        desc: "Sürdürülebilir üretim kültürümüzü ve Kilis’in kadim zeytin mirasını uluslararası pazarlarda gururla temsil etmeye devam ediyoruz.",
      },
    ],
    pillars: [
      {
        title: "Gelenekten Gelen Sabır",
        desc: "Bölge kültürünü ve zeytinin doğasını tanıyan, köklerinden güç alan köklü bir tecrübe.",
      },
      {
        title: "Öncü Dönüşüm Ruhu",
        desc: "Her yeni dönemde daha temiz, daha hassas ve daha verimli üretim modelleri geliştirme iradesi.",
      },
      {
        title: "Kalıcı Güven Mirası",
        desc: "Yıllar boyu değişmeyen dürüstlük çizgisiyle iş ortaklarımızın ve tüketicilerimizin gönlünde kurulan yer.",
      },
    ],
  },
  "kalite-politikamiz": {
    titleMain: "Saflığı ve Özeni Koruyan",
    titleHighlight: "Değişmez Sözümüz",
    quote:
      "Doğanın kusursuzca yarattığı bir meyveye yapabileceğiniz en büyük iyilik, ona kendi saflığını koruyacak kadar saygılı ve titiz davranmaktır.",
    quoteCaption: "KARYAĞ Kalite Manifestosu",
    pillars: [
      {
        title: "Baştan Sona İzlenebilirlik",
        desc: "Zeytinin bahçeden kabulünden ambalajlanıp yola çıkmasına kadar şeffaf ve kayıtlı takip süreci.",
      },
      {
        title: "Doğal Karaktere Saygı",
        desc: "Ürünün aromasını, berraklığını ve besleyici özünü koruyan hassas ve kontrollü işleme ilkeleri.",
      },
      {
        title: "Tavizsiz Hijyen Kültürü",
        desc: "Uluslararası gıda güvenliği kriterlerine tam uyumlu, steril ve özenle denetlenen üretim alanları.",
      },
    ],
  },
  tesisimiz: {
    titleMain: "Doğayla Uyumlu",
    titleHighlight: "Modern Üretim Yuvamız",
    quote:
      "Teknoloji doğanın önüne geçmek için değil; doğanın sunduğu mucizeyi en saf, en temiz ve en zarif haliyle korumak için vardır.",
    quoteCaption: "Polateli / Kilis Entegre Üretim Üssü",
    pillars: [
      {
        title: "Hasada Komşu Konum",
        desc: "Zeytinin bekletilmeden, ilk saatlerin tazeliğiyle işlenmesini sağlayan Polateli / Kilis yerleşimi.",
      },
      {
        title: "Hassas ve Kapalı Sistemler",
        desc: "Hava ve ışık temasını en aza indirerek doğal özü ve taze aromayı koruyan modern üretim hatları.",
      },
      {
        title: "İdeal Dinlenme Alanları",
        desc: "Her mevsim aynı berraklığı ve tazeliği garanti eden yüksek hijyenli saklama altyapısı.",
      },
    ],
  },
  belgelerimiz: {
    titleMain: "Uluslararası Standartlarda",
    titleHighlight: "Tescilli Güven",
    quote:
      "Gerçek güven, görünmeyen anlarda bile en yüksek standarda sadık kalabilmekle kazanılır. Her belgemiz, bu sadakatin resmi bir nişanesidir.",
    quoteCaption: "Kalite ve Akreditasyon Güvencemiz",
    certificates: [
      {
        code: "ISO 9001",
        name: "Kalite Yönetim Sistemi",
        scope:
          "Yönetimden üretime ve müşteri memnuniyetine kadar her süreçte sürdürülebilir kalite disiplini.",
      },
      {
        code: "ISO 22000",
        name: "Gıda Güvenliği Yönetim Sistemi",
        scope:
          "Hasattan ambalaja ve sevkiyata kadar her aşamada güvenli, sağlıklı ve izlenebilir gıda zinciri.",
      },
      {
        code: "HACCP",
        name: "Tehlike Analizi ve Kritik Kontrol Noktaları",
        scope:
          "Üretimin en hassas evrelerinde riskleri oluşmadan önleyen uluslararası hijyen güvencesi.",
      },
      {
        code: "HELAL GIDA",
        name: "Helal Üretim ve Uygunluk Standardı",
        scope:
          "Tüketici hassasiyetlerine ve helal gıda kriterlerine eksiksiz uyum sağlayan temiz üretim süreci.",
      },
      {
        code: "SIFIR ATIK",
        name: "Çevre ve Döngüsel Geri Kazanım Uyumu",
        scope:
          "Doğal kaynakları koruyan, üretim yan ürünlerini yeniden ekonomiye ve enerjiye kazandıran çevre taahhüdü.",
      },
      {
        code: "IOOC UYUMU",
        name: "Uluslararası Zeytin Konseyi Standartları",
        scope:
          "Saflık, kalite ve duyusal kriterlerde küresel zeytinyağı kodeksine tam uygunluk.",
      },
    ],
    pillars: [
      {
        title: "Düzenli Bağımsız Denetim",
        desc: "Uluslararası geçerliliğe sahip akredite kurumlarca periyodik olarak doğrulanan süreçler.",
      },
      {
        title: "Küresel Pazarlara Hazır",
        desc: "İhracat ve uluslararası iş birliklerinin gerektirdiği tüm yasal ve teknik kriterlere tam uyum.",
      },
      {
        title: "Açık ve Şeffaf Paylaşım",
        desc: "İş ortaklarımızın ihtiyaç duyduğu tüm kalite ve uygunluk dokümanlarına kesintisiz erişim.",
      },
    ],
  },
  "cevre-ve-surdurulebilirlik": {
    titleMain: "Sıfır Atıkla",
    titleHighlight: "Doğaya Saygı",
    quote:
      "Toprak bize cömertçe verirken hiçbir karşılık beklemez; bizim ona verebileceğimiz en güzel karşılık, tek bir zeytin tanesini bile ziyan etmeden yaşamı sürdürmektir.",
    quoteCaption: "Sonsuz Döngü • Sıfır Atık Felsefemiz",
    pillars: [
      {
        title: "%100 Döngüsel Dönüşüm",
        desc: "Zeytinin yağından çekirdeğine ve posasına kadar her doğal parçasının değere dönüştürülmesi.",
      },
      {
        title: "Temiz ve Doğal Enerji",
        desc: "Fosil yakıtlara alternatif sunan, zeytin çekirdeği kaynaklı yenilenebilir biyokütle enerjisi.",
      },
      {
        title: "Su ve Toprak Hassasiyeti",
        desc: "Doğal kaynakları koruyan, gelecek nesillere temiz bir ekosistem bırakmayı hedefleyen sorumlu üretim.",
      },
    ],
  },
};

const facilityPhotos = [
  {
    src: "/images/story/stage-1-hasat.jpg",
    title: "Kilis Zeytin Havzası & Kabul",
  },
  {
    src: "/images/story/stage-2-sikim.jpg",
    title: "Kapalı Devre Kontinü Sıkım Hattı",
  },
  {
    src: "/images/story/stage-3-berraklik.jpg",
    title: "İleri Rafinasyon & Çelik Silolar",
  },
  {
    src: "/images/story/stage-4-sifir-atik.jpg",
    title: "Pirina Geri Kazanım & Biyokütle",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: page } = await supabase
    .from("corporate_pages")
    .select("title, summary, seo_title, seo_description")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (!page) return { title: "Kurumsal" };

  return {
    title: page.seo_title || page.title,
    description: page.seo_description || page.summary || undefined,
  };
}

export default async function CorporateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const [pageRes, navRes] = await Promise.all([
    supabase
      .from("corporate_pages")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle(),
    supabase
      .from("corporate_pages")
      .select("slug, title")
      .eq("is_active", true)
      .order("display_order", { ascending: true }),
  ]);

  const page = pageRes.data;
  if (!page) {
    notFound();
  }

  const sidebarItems = navRes.data ?? [];
  const preset = richPresets[slug];

  return (
    <div className="bg-karyag-ivory min-h-screen">
      {/* 1. FLU ARKA PLAN RESİMLİ EDİTORYAL BANNER */}
      <section className="relative overflow-hidden border-b border-karyag-gold/30 py-20 sm:py-28 px-4 sm:px-8 bg-[#F6F3EC]">
        <img
          src={page.hero_image_url || "/images/story/stage-1-hasat.jpg"}
          alt={page.title}
          className="absolute inset-0 w-full h-full object-cover blur-[4px] scale-110 opacity-45 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FCFBFA]/96 via-[#FCFBFA]/84 to-[#F6F3EC]/50 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FCFBFA] to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-[1380px] mx-auto">
          <div className="inline-flex items-center gap-2 text-xs text-karyag-steel-muted mb-6 bg-white/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-karyag-gold/25">
            <Link href="/" className="hover:text-karyag-gold-dark transition">
              Anasayfa
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-karyag-gold" />
            <span>Kurumsal</span>
            <ChevronRight className="w-3.5 h-3.5 text-karyag-gold" />
            <span className="text-karyag-steel-dark font-semibold">
              {page.title}
            </span>
          </div>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.25em] uppercase text-karyag-gold-dark">
              <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold" />
              <span>{page.eyebrow || `KURUMSAL • ${page.title}`}</span>
            </div>

            <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] text-karyag-steel-dark leading-[1.12]">
              {preset ? (
                <>
                  {preset.titleMain}{" "}
                  <span className="italic text-karyag-gold-dark font-medium block sm:inline">
                    {preset.titleHighlight}
                  </span>
                </>
              ) : (
                page.title
              )}
            </h1>

            {page.summary && (
              <p className="text-base sm:text-lg text-karyag-steel/85 leading-relaxed max-w-2xl font-normal">
                {page.summary}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. ANA İÇERİK + SOL KURUMSAL MENÜ */}
      <section className="py-14 sm:py-20 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Dinamik Sol Menü */}
          <aside className="lg:col-span-3 lg:sticky lg:top-32 space-y-5">
            <div className="bg-white rounded-2xl border border-stone-200/80 p-3 shadow-2xs">
              <div className="px-3 py-2.5 mb-1.5 border-b border-stone-100 flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                  Kurumsal Sayfalar
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-karyag-green" />
              </div>
              <nav className="space-y-1">
                {sidebarItems.map((item) => {
                  const Icon = slugIcons[item.slug] || FileText;
                  const isActive = item.slug === slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/kurumsal/${item.slug}`}
                      className={`flex items-center gap-3 px-3 py-3 rounded-xl text-xs sm:text-[13px] font-semibold transition-all ${
                        isActive
                          ? "bg-karyag-gold-light text-karyag-steel-dark border border-karyag-gold/45 shadow-2xs"
                          : "text-karyag-steel-muted hover:bg-karyag-ivory hover:text-karyag-steel-dark"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? "text-karyag-green"
                            : "text-karyag-gold-dark"
                        }`}
                      />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="hidden lg:block rounded-2xl bg-karyag-cream/80 border border-karyag-gold/25 p-5 space-y-2.5">
              <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-karyag-green">
                POLATELİ / KİLİS
              </div>
              <p className="font-serif italic text-sm text-karyag-steel-dark leading-relaxed">
                “Toprağın bereketine duyduğumuz saygı, her damlada yaşayan
                değişmez imzamızdır.”
              </p>
            </div>
          </aside>

          {/* Sağ İçerik Akışı */}
          <div className="lg:col-span-9 space-y-10">
            <article className="bg-white rounded-3xl p-8 sm:p-12 lg:p-14 border border-stone-200/80 shadow-2xs space-y-10">
              {preset?.quote && (
                <blockquote className="relative bg-karyag-ivory rounded-2xl p-6 sm:p-8 border-l-4 border-karyag-gold">
                  <Quote className="w-7 h-7 text-karyag-gold/40 mb-3" />
                  <p className="font-serif italic text-lg sm:text-xl text-karyag-steel-dark leading-relaxed">
                    “{preset.quote}”
                  </p>
                  <footer className="mt-3 text-[11px] font-bold tracking-[0.18em] uppercase text-karyag-gold-dark">
                    — {preset.quoteCaption}
                  </footer>
                </blockquote>
              )}

              {/* Admin Panelinden Yönetilen Ana HTML İçerik */}
              <div
                className="prose prose-stone max-w-none prose-h2:font-serif prose-h2:font-semibold prose-h2:text-2xl sm:prose-h2:text-[26px] prose-h2:text-karyag-steel-dark prose-h2:mt-8 prose-h2:mb-4 prose-p:text-sm sm:prose-p:text-[15.5px] prose-p:text-karyag-steel/90 prose-p:leading-[1.85]"
                dangerouslySetInnerHTML={{ __html: page.body_html || "" }}
              />

              {/* Tarihçe Zaman Tüneli */}
              {preset?.timeline && (
                <div className="pt-8 mt-8 border-t border-stone-100 space-y-6">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                      ZAMANIN İZİNDE
                    </span>
                    <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-karyag-steel-dark">
                      Yolculuğumuzun Dönüm Noktaları
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {preset.timeline.map((step) => (
                      <div
                        key={step.year}
                        className="rounded-2xl bg-karyag-ivory p-6 border border-karyag-gold/30 hover:border-karyag-gold transition-colors space-y-2.5"
                      >
                        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-karyag-gold-dark bg-white px-3 py-1 rounded-full border border-karyag-gold/35">
                          {step.year}
                        </span>
                        <h3 className="font-serif font-semibold text-xl text-karyag-steel-dark pt-1">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-karyag-steel-muted leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Belgelerimiz Sertifika Galerisi */}
              {preset?.certificates && (
                <div className="pt-8 mt-8 border-t border-stone-100 space-y-6">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                      RESMİ AKREDİTASYONLAR
                    </span>
                    <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-karyag-steel-dark">
                      Kalite &amp; Güvence Sertifikalarımız
                    </h2>
                  </div>

                  <CertificateGallery certificates={preset.certificates} />
                </div>
              )}

              {/* Tesisimiz Fotoğraf Galerisi */}
              {slug === "tesisimiz" && (
                <div className="pt-8 mt-8 border-t border-stone-100 space-y-6">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                      ÜRETİM ALANLARIMIZDAN KARELER
                    </span>
                    <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-karyag-steel-dark">
                      Entegre Tesis Akışımız
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {facilityPhotos.map((photo) => (
                      <figure
                        key={photo.src}
                        className="group rounded-2xl overflow-hidden border border-stone-200/80 bg-karyag-ivory"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={photo.src}
                            alt={photo.title}
                            fill
                            unoptimized
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        <figcaption className="px-4 py-3 text-xs font-semibold text-karyag-steel-dark bg-white border-t border-stone-100">
                          {photo.title}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* 3 Değer Kartı */}
            {preset?.pillars && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {preset.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="bg-white rounded-2xl p-6 border border-stone-200/80 hover:border-karyag-gold hover:-translate-y-1 transition-all duration-300 space-y-2.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-karyag-green" />
                    <h3 className="font-serif font-semibold text-lg text-karyag-steel-dark">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-karyag-steel-muted leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Alt Yönlendirme */}
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-karyag-gold/35 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                  YAKINDAN TANIŞALIM
                </span>
                <h3 className="font-serif font-semibold text-2xl text-karyag-steel-dark mt-1">
                  Hikâyemizin Bir Parçası Olun
                </h3>
                <p className="text-xs sm:text-sm text-karyag-steel-muted mt-1.5 max-w-xl">
                  Markalarımız, üretim yolculuğumuz veya iş birliği fırsatları
                  hakkında konuşmak için bizimle dilediğiniz zaman iletişime
                  geçebilirsiniz.
                </p>
              </div>
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs font-semibold uppercase tracking-wider px-7 py-4 rounded-full shadow-sm transition shrink-0 group"
              >
                <span>İletişime Geç</span>
                <ArrowRight className="w-4 h-4 text-karyag-gold-light group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}