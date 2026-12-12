"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, Mail, ArrowRight, AlertCircle, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError || !data.user) {
        setError(
          signInError
            ? `Giriş hatası: ${signInError.message}`
            : "E-posta veya şifre hatalı. Lütfen tekrar deneyin."
        );
        setLoading(false);
        return;
      }

      // Admin yetkisi kontrolü
      const { data: adminUser, error: roleError } = await supabase
        .from("admin_users")
        .select("id, role, is_active")
        .eq("id", data.user.id)
        .eq("is_active", true)
        .maybeSingle();

      if (roleError || !adminUser) {
        await supabase.auth.signOut();
        setError(
          roleError
            ? `Yetki sorgu hatası (${roleError.code ?? "bilinmiyor"}): ${roleError.message}`
            : `Admin kaydı bulunamadı veya pasif (UID: ${data.user.id})`
        );
        setLoading(false);
        return;
      }

      // Middleware'in yeni oturum çerezini kesin okuması için tam yönlendirme
      window.location.href = "/admin";
    } catch (err) {
      setError(
        err instanceof Error
          ? `Beklenmeyen hata: ${err.message}`
          : "Giriş sırasında beklenmeyen bir hata oluştu."
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] flex flex-col justify-center items-center px-4 py-10 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-karyag-gold/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-karyag-green/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl border border-karyag-gold/35 shadow-[0_24px_65px_-20px_rgba(30,35,38,0.14)] p-8 sm:p-10 space-y-7">
        {/* Logo & Başlık */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Image
              src="/images/logo/k-siyah.png"
              alt="KARYAĞ Yönetim Paneli"
              width={220}
              height={64}
              unoptimized
              className="h-14 w-auto object-contain"
            />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-semibold text-karyag-steel-dark">
              Yönetim Paneli Girişi
            </h1>
            <p className="text-xs text-karyag-steel-muted mt-1">
              Yetkili yönetici hesabınızla oturum açın
            </p>
          </div>
        </div>

        {/* Hata Mesajı */}
        {error && (
          <div className="flex items-start gap-2.5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 break-words">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Giriş Formu */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-karyag-steel-dark"
            >
              E-posta Adresi
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-karyag-steel-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@karyag.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-karyag-steel-dark"
            >
              Şifre
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-karyag-steel-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 bg-[#FCFBFA] text-sm text-karyag-steel-dark focus:outline-none focus:border-karyag-green focus:ring-2 focus:ring-karyag-green/15 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-karyag-green hover:bg-karyag-green-dark disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl shadow-sm transition cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Doğrulanıyor...</span>
              </>
            ) : (
              <>
                <span>Panele Giriş Yap</span>
                <ArrowRight className="w-4 h-4 text-karyag-gold-light" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-karyag-steel-muted">
          <Link href="/" className="hover:text-karyag-green transition">
            ← Web Sitesine Dön
          </Link>
          <span className="text-[11px] text-stone-400">Ela Teknoloji CMS</span>
        </div>
      </div>
    </div>
  );
}
