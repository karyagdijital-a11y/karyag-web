import type { Metadata } from "next";
import Script from "next/script";
import { Roboto, Montserrat, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import SiteShell from "@/components/layout/SiteShell";

const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  weight: ["700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KARYAĞ | Entegre Zeytinyağı Üreticisi, Private Label & İhracat",
    template: "%s | KARYAĞ Gıda San. ve Tic. A.Ş.",
  },
  description:
    "Kilis’teki entegre tesisinde natürel sızma, rafine ve pirina yağı üreten; Private Label dolum, IBC, Flexitank ve tanker dökme tedarik sunan KARYAĞ, KADİVA ve KAROLİVA marka ailesi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${roboto.variable} ${montserrat.variable} ${playfair.variable}`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NKRQB47J"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body
        className="min-h-screen bg-[#FCFBFA] text-karyag-steel selection:bg-karyag-gold/30 selection:text-karyag-steel-dark"
        suppressHydrationWarning
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NKRQB47J"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <SiteShell>{children}</SiteShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}