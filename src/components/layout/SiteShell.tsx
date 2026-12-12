"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyActionDock from "@/components/layout/StickyActionDock";
import CookieConsentBanner from "@/components/layout/CookieConsentBanner";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Header />
      <StickyActionDock />
      <main className="flex-grow">{children}</main>
      <Footer />
      <CookieConsentBanner/>
    </div>
  );
}