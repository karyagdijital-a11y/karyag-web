import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ChevronRight,
  ArrowRight,
  Factory,
  FlaskConical,
  Package,
  FileCheck2,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Tags,
  Truck,
  Container,
  Droplets,
} from "lucide-react";
import OliveDropIcon from "@/components/ui/OliveDropIcon";
import ExportMapSection from "@/components/export/ExportMapSection";

export const metadata: Metadata = {
  title: "Private Label & Dökme İhracat",
  description:
    "Kendi markanızla zeytinyağı üretimi (Private Label), cam şişe, hediye kutusu, metal teneke, PET ve galon dolum seçenekleri ile Tanker, Flexitank ve IBC dökme tedarik çözümleri.",
};

const capacityCards = [
  {
    value: "4 Entegre Hat",
    label: "Sıkım • Rafinasyon • Pirina • Enerji",
    desc: "Ham maddeden nihai ambalaja kadar kesintisiz tek çatı üretim kontrolü.",
    icon: Factory,
  },
  {
    value: "%100 Sıfır Atık",
    label: "Döngüsel Üretim",
    desc: "Zeytinin tüm yan ürünlerini ekonomiye kazandıran sürdürülebilir tesis yapısı.",
    icon: ShieldCheck,
  },
  {
    value: "COA Analiz",
    label: "Parti Bazlı Kalite Takibi",
    desc: "Her sevkiyatta asitlik, peroksit ve kalite parametrelerini doğrulayan analiz raporu.",
    icon: FlaskConical,
  },
  {
    value: "250 ml – 26 Ton",
    label: "Esnek Ölçek & İhracat",
    desc: "Perakende cam şişeden 24 tonluk Flexitank ve gıda tankerine kadar tedarik.",
    icon: Package,
  },
];

type PackagingOption = {
  id: string;
  tag: string;
  title: string;
  volumes: string[];
  desc: string;
  image?: string;
};

const privateLabelPackages: PackagingOption[] = [
  {
    id: "pl-glass",
    tag: "YOUR BRAND • CAM ŞİŞE",
    title: "Koyu & Kulplu Cam Şişe Serisi",
    volumes: ["250 ml", "500 ml", "750 ml", "1 L"],
    desc: "Gurme raflar ve uluslararası perakende zincirleri için Marasca, Dorica ve kulplu cam şişe seçenekleri; sızdırmaz kapak ve markanıza özel etiketleme.",
    image: "/images/private-label/pl-cam-siseler.jpg",
  },
  {
    id: "pl-tin",
    tag: "YOUR BRAND • METAL TENEKE",
    title: "Laklı Metal Teneke Serisi",
    volumes: ["1 L", "3 L", "5 L", "10 L", "18 L"],
    desc: "Işık ve oksijen geçişini tamamen kesen, uzun raf ömürlü, HoReCa ve ihracat kanallarına uygun özel baskılı veya etiketli teneke çözümleri.",
    image: "/images/private-label/pl-teneke-seri.jpg",
  },
  {
    id: "pl-gift",
    tag: "YOUR BRAND • GURME & HEDİYE",
    title: "Özel Kutulu Premium Seri",
    volumes: ["250 ml", "500 ml", "750 ml"],
    desc: "Duty-free, şarküteri ve kurumsal hediye kanalları için markanızın kimliğine göre tasarlanmış lüks karton kutulu ambalaj seçenekleri.",
    image: "/images/private-label/pl-hediye-seti.jpg",
  },
  {
    id: "pl-pet-gallon",
    tag: "YOUR BRAND • PET & GALON",
    title: "PET Şişe & Kulplu Galon",
    volumes: ["1 L", "2 L", "3 L", "5 L"],
    desc: "Yüksek hacimli market zincirleri ve ekonomik dağıtım kanalları için hafif, kırılmaz, müşteriye özel etiketlenebilir PET ve kulplu galon dolumu.",
    image: "/images/private-label/pl-pet-galon.jpg",
  },
];

const bulkSupplyOptions: PackagingOption[] = [
  {
    id: "bulk-tanker",
    tag: "YURT İÇİ & BÖLGESEL",
    title: "Paslanmaz Gıda Tankeri",
    volumes: ["24 – 26 Ton"],
    desc: "Gıda sanayii ve dolum tesislerine özel, mühürlü ve hijyen sertifikalı paslanmaz tankerlerle doğrudan tesis teslimi dökme sevkiyat.",
    image: "/images/private-label/bulk-tanker.jpg",
  },
  {
    id: "bulk-flexitank",
    tag: "DENİZ YOLU İHRACAT",
    title: "Konteyner İçi Flexitank",
    volumes: ["20 – 24 Ton (20' FCL)"],
    desc: "Uluslararası limanlara tek kullanımlık, gıdaya uygun çok katmanlı Flexitank sistemiyle yüksek tonajlı ve düşük navlunlu ihracat.",
    image: "/images/private-label/bulk-flexitank.jpg",
  },
  {
    id: "bulk-ibc",
    tag: "ESNEK ENDÜSTRİYEL",
    title: "IBC Tank & Gıda Varili",
    volumes: ["1.000 L IBC", "200 Kg Varil"],
    desc: "Orta ölçekli gıda üreticileri ve çoklu ürün siparişi veren ithalatçılar için kolay depolanabilir, paletli IBC ve varil çözümleri.",
    image: "/images/private-label/bulk-ibc.jpg",
  },
];

const plSteps = [
  {
    step: "01",
    title: "Ürün & Reçete Belirleme",
    desc: "Hedef pazarınızın damak tadına ve fiyat segmentine uygun natürel sızma, riviera, rafine veya pirina yağı profili birlikte seçilir.",
  },
  {
    step: "02",
    title: "Ambalaj & Etiket Uyarlaması",
    desc: "Cam, teneke, PET veya galon form seçilir; hedef ülkenin diline, barkod ve gıda mevzuatına uygun etiket uygulaması planlanır.",
  },
  {
    step: "03",
    title: "Kontrollü Dolum & Analiz",
    desc: "Hijyenik dolum hatlarımızda kontrollü dolum gerçekleştirilir; her parti için laboratuvar analiz raporu (COA) ve şahit numune ayrılır.",
  },
  {
    step: "04",
    title: "Gümrük & Küresel Sevkiyat",
    desc: "Paletleme, yükleme kontrolü, menşe ve sağlık sertifikaları tamamlanarak Mersin/İskenderun limanlarından sevk edilir.",
  },
];

export default function PrivateLabelPage() {
  return (
    <div className="bg-karyag-ivory min-h-screen">
      {/* 1. FLU EDİTORYAL BANNER */}
      <section className="relative overflow-hidden border-b border-karyag-gold/30 py-16 sm:py-24 px-4 sm:px-8 bg-[#F6F3EC]">
        <img
          src="/images/private-label/pl-banner.jpg"
          alt="KARYAĞ Private Label Ambalaj Koleksiyonu"
          className="absolute inset-0 w-full h-full object-cover blur-[3px] scale-105 opacity-45 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FCFBFA]/96 via-[#FCFBFA]/86 to-[#F6F3EC]/55 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FCFBFA] to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-[1380px] mx-auto">
          <div className="inline-flex items-center gap-2 text-xs text-karyag-steel-muted mb-6 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-karyag-gold/25">
            <Link href="/" className="hover:text-karyag-gold-dark transition">
              Anasayfa
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-karyag-gold" />
            <span className="text-karyag-steel-dark font-semibold">
              Private Label & Dökme İhracat
            </span>
          </div>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
              <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold" />
              <span>ÖZEL MARKA ÜRETİMİ & DÖKME TEDARİK</span>
            </div>

            <h1 className="font-serif font-semibold text-3xl sm:text-5xl lg:text-[54px] text-karyag-steel-dark leading-[1.12]">
              Kendi Markanız,{" "}
              <span className="italic text-karyag-gold-dark font-medium block sm:inline">
                KARYAĞ Üretim Güvencesi
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-karyag-steel/85 leading-relaxed max-w-2xl">
              Zincir marketler, distribütörler ve gıda üreticileri için
              markanıza özel etiketli (Private Label) ambalajlı dolum ve
              Tanker, Flexitank, IBC dökme tedarik çözümleri sunuyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ÜRETİM KAPASİTESİ & ÖLÇEK GÜVENİ */}
      <section className="py-14 sm:py-20 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {capacityCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.value}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 hover:border-karyag-gold shadow-2xs transition-all duration-300 space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-karyag-gold-light text-karyag-gold-dark flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif font-semibold text-2xl text-karyag-steel-dark">
                    {card.value}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-karyag-green mt-1">
                    {card.label}
                  </div>
                </div>
                <p className="text-sm text-karyag-steel-muted leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PRIVATE LABEL AMBALAJ SEÇENEKLERİ ("YOUR BRAND" VİTRİNİ) */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                <Tags className="w-4 h-4 text-karyag-green" />
                <span>MARKANIZA ÖZEL ETİKETLENEBİLİR AMBALAJLAR</span>
              </div>
              <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-karyag-steel-dark">
                Private Label Ambalaj Seçenekleri
              </h2>
              <p className="text-sm sm:text-base text-karyag-steel-muted leading-relaxed">
                Tüm ambalaj formlarımız markasız veya doğrudan sizin marka
                kimliğinizle (Your Brand) üretilip hedef pazar mevzuatına uygun
                etiketlenir.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {privateLabelPackages.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-3xl overflow-hidden border border-stone-200/80 hover:border-karyag-gold shadow-2xs hover:shadow-[0_20px_50px_-18px_rgba(30,35,38,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[3/2] w-full bg-gradient-to-br from-[#F7F4EC] via-[#F2EDE2] to-[#E8E0CE] border-b border-stone-200/70 overflow-hidden flex items-center justify-center p-6">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full rounded-2xl border border-dashed border-karyag-gold/60 bg-white/70 backdrop-blur-xs flex flex-col items-center justify-center text-center p-5 space-y-2.5">
                        <div className="w-11 h-11 rounded-full bg-karyag-green/10 text-karyag-green flex items-center justify-center">
                          <Package className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold tracking-[0.22em] uppercase text-karyag-steel-dark border border-karyag-gold/50 bg-karyag-ivory px-3.5 py-1 rounded-full">
                          YOUR BRAND
                        </span>
                        <span className="text-xs text-karyag-steel-muted">
                          Özel Etiketli {item.title}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-4 left-4 bg-white/95 text-karyag-steel-dark text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full border border-karyag-gold/40 shadow-2xs">
                      {item.tag}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <h3 className="font-serif font-semibold text-2xl text-karyag-steel-dark">
                      {item.title}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {item.volumes.map((vol) => (
                        <span
                          key={vol}
                          className="text-xs font-semibold bg-karyag-ivory text-karyag-steel-dark px-3 py-1 rounded-full border border-karyag-gold/30"
                        >
                          {vol}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-karyag-steel-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 pt-3 border-t border-stone-100">
                  <Link
                    href={`/iletisim?konu=Private+Label+-+${encodeURIComponent(item.title)}`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-karyag-steel-dark hover:text-karyag-green transition group/link"
                  >
                    <span>Bu Form İçin Teklif İste</span>
                    <ArrowRight className="w-4 h-4 text-karyag-gold group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DÖKME TEDARİK & ENDÜSTRİYEL LOJİSTİK (TANKER, FLEXITANK, IBC) */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 bg-white border-y border-stone-200/70">
        <div className="max-w-[1380px] mx-auto space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
              <Truck className="w-4 h-4 text-karyag-green" />
              <span>YÜKSEK TONAJLI DÖKME TEDARİK</span>
            </div>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-karyag-steel-dark">
              Tanker, Flexitank ve IBC Lojistik Çözümleri
            </h2>
            <p className="text-sm sm:text-base text-karyag-steel-muted leading-relaxed">
              Natürel sızma, rafine zeytinyağı ve pirina yağı taleplerinizi
              fabrika ve liman teslimi dökme sevkiyat seçenekleriyle karşılıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
            {bulkSupplyOptions.map((item, idx) => {
              const Icon = idx === 0 ? Truck : idx === 1 ? Container : Droplets;
              return (
                <div
                  key={item.id}
                  className="group bg-karyag-ivory rounded-3xl overflow-hidden border border-karyag-gold/30 hover:border-karyag-gold shadow-2xs transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[3/2] w-full bg-gradient-to-br from-[#244420] via-[#1d371a] to-[#162914] overflow-hidden flex items-center justify-center p-6">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full rounded-2xl border border-karyag-gold/35 bg-white/5 flex flex-col items-center justify-center text-center p-5 space-y-3">
                          <div className="w-12 h-12 rounded-2xl bg-karyag-gold/20 text-karyag-gold-light flex items-center justify-center">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="font-serif text-lg text-white">
                            {item.title}
                          </div>
                          <span className="text-xs font-semibold text-karyag-gold-light">
                            {item.volumes.join(" • ")}
                          </span>
                        </div>
                      )}
                      <span className="absolute top-4 left-4 bg-white/95 text-karyag-steel-dark text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full shadow-2xs">
                        {item.tag}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-3">
                      <h3 className="font-serif font-semibold text-2xl text-karyag-steel-dark">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {item.volumes.map((vol) => (
                          <span
                            key={vol}
                            className="text-xs font-semibold bg-white text-karyag-green px-3 py-1 rounded-full border border-karyag-green/25"
                          >
                            {vol}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-karyag-steel-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-2">
                    <Link
                      href={`/iletisim?konu=Dokme+Tedarik+-+${encodeURIComponent(item.title)}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-karyag-steel-dark hover:text-karyag-green transition group/link"
                    >
                      <span>Tonaj & Fiyat Bilgisi Al</span>
                      <ArrowRight className="w-4 h-4 text-karyag-gold group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 4 ADIMDA PRIVATE LABEL SÜRECİ */}
      <section className="py-16 sm:py-20 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto bg-white rounded-3xl p-7 sm:p-12 lg:p-14 border border-stone-200/80 shadow-2xs space-y-10 sm:space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
              <Layers className="w-4 h-4 text-karyag-green" />
              <span>ANAHTAR TESLİM SÜREÇ</span>
            </div>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-karyag-steel-dark">
              Dört Adımda Kendi Zeytinyağı Markanızı Hayata Geçirin
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {plSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-karyag-ivory p-6 sm:p-7 border border-karyag-gold/25 hover:border-karyag-gold transition-colors space-y-3"
              >
                <span className="inline-block font-serif font-bold text-2xl text-karyag-gold">
                  {item.step}
                </span>
                <h3 className="font-serif font-semibold text-xl text-karyag-steel-dark">
                  {item.title}
                </h3>
                <p className="text-sm text-karyag-steel-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-karyag-cream/75 p-6 sm:p-8 border border-karyag-gold/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-karyag-green">
                <FileCheck2 className="w-4 h-4 text-karyag-gold-dark" />
                <span>EKSİKSİZ İHRACAT EVRAKLARI</span>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-karyag-steel-dark">
                {[
                  "EUR.1 / Menşe Şahadetnamesi",
                  "Sağlık & Analiz Sertifikası (COA)",
                  "Hedef Ülke Mevzuat & Gümrük Desteği",
                ].map((doc) => (
                  <span key={doc} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-karyag-green shrink-0" />
                    <span>{doc}</span>
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/iletisim?konu=Private+Label+ve+Ihracat"
              className="inline-flex items-center justify-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-7 py-4 rounded-full transition shrink-0 w-full lg:w-auto group"
            >
              <span>Private Label Teklifi Al</span>
              <ArrowRight className="w-4 h-4 text-karyag-gold-light group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. İNTERAKTİF İHRACAT HARİTASI */}
      <ExportMapSection />
    </div>
  );
}