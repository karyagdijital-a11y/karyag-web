"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  Building2,
  Package,
  Award,
  Tags,
  Mail,
  ShieldCheck,
  Settings,
  Users,
  LogOut,
  Menu,
  X,
  Globe,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export type AdminProfile = {
  id: string;
  email: string;
  full_name: string;
  role: "super_admin" | "admin";
};

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  superAdminOnly?: boolean;
};

export default function AdminShell({
  admin,
  unreadCount,
  children,
}: {
  admin: AdminProfile;
  unreadCount: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: "Gösterge Paneli", href: "/admin", icon: LayoutDashboard },
    { label: "Anasayfa Yönetimi", href: "/admin/anasayfa", icon: Home },
    { label: "Kurumsal Sayfalar", href: "/admin/kurumsal", icon: Building2 },
    { label: "Ürünler", href: "/admin/urunler", icon: Package },
    { label: "Markalarımız", href: "/admin/markalar", icon: Award },
    { label: "Private Label", href: "/admin/private-label", icon: Tags },
    {
      label: "Formlar & Mesajlar",
      href: "/admin/formlar",
      icon: Mail,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { label: "Yasal & KVKK", href: "/admin/yasal", icon: ShieldCheck },
    { label: "Genel Ayarlar", href: "/admin/ayarlar", icon: Settings },
    {
      label: "Kullanıcı Yönetimi",
      href: "/admin/kullanicilar",
      icon: Users,
      superAdminOnly: true,
    },
  ];

  const visibleNav = navItems.filter(
    (item) => !item.superAdminOnly || admin.role === "super_admin"
  );

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#111914] text-stone-200">
      {/* Üst Marka & Kullanıcı Alanı (Sticky) */}
      <div className="px-5 pt-5 pb-4 border-b border-white/10 shrink-0">
        <div className="flex items-start justify-between gap-2">
          <Link
            href="/admin"
            onClick={() => setSidebarOpen(false)}
            className="block min-w-0"
          >
            <div className="text-[17px] font-extrabold tracking-tight leading-tight">
              <span className="text-emerald-400">ELA</span>{" "}
              <span className="text-white">Teknoloji &amp; Tasarım</span>
            </div>
            <div className="text-[10.5px] font-bold tracking-[0.22em] uppercase text-emerald-400/90 mt-1">
              CYBER PANEL V2.0
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-stone-300 hover:bg-white/10 shrink-0"
            aria-label="Menüyü Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-3 text-xs text-stone-400 truncate">
          {admin.full_name} •{" "}
          <span className="text-karyag-gold-light font-medium">KARYAĞ</span>
        </div>
      </div>

      {/* Kaydırılabilir Menü Linkleri */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {visibleNav.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                active
                  ? "bg-karyag-gold text-[#111914] font-semibold shadow-sm"
                  : "text-stone-300 hover:bg-white/8 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? "text-[#111914]" : "text-karyag-gold-light"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>

              {item.badge && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    active
                      ? "bg-[#111914] text-karyag-gold-light"
                      : "bg-karyag-gold text-[#111914]"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Alt Sticky Bar: Siteyi Gör & Çıkış */}
      <div className="p-3.5 border-t border-white/10 bg-[#0d1410] shrink-0">
        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-stone-100 text-xs font-semibold transition"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Siteyi Gör</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-950/70 hover:bg-red-900/80 border border-red-500/25 text-red-200 text-xs font-semibold transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>Çıkış</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F4F0] flex">
      {/* Masaüstü Sabit Sol Menü */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobil Çekmece (Drawer) */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Sağ Ana İçerik Alanı */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-stone-200 text-karyag-steel-dark hover:bg-stone-100"
              aria-label="Menüyü Aç"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm font-semibold text-karyag-steel-dark">
              KARYAĞ Yönetim Paneli
            </div>
          </div>

          <div className="text-xs font-medium text-karyag-steel-muted hidden sm:block">
            {admin.role === "super_admin" ? "Süper Yönetici" : "Yönetici"} •{" "}
            <span className="text-karyag-steel-dark font-semibold">
              {admin.email}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}