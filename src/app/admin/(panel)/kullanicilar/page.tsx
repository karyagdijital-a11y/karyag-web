"use client";

import { useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  Shield,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Power,
} from "lucide-react";

type AdminUser = {
  id: string;
  email: string;
  full_name: string;
  role: "super_admin" | "admin";
  is_active: boolean;
  created_at: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const [newUser, setNewUser] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "admin" as "admin" | "super_admin",
  });

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Kullanıcılar yüklenemedi.");
      setUsers(json.users ?? []);
      setCurrentUserId(json.currentUserId ?? null);
    } catch (err) {
      setMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Hata oluştu.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setMsg(null);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Kullanıcı oluşturulamadı.");

      setUsers((prev) => [...prev, json.user]);
      setNewUser({ full_name: "", email: "", password: "", role: "admin" });
      setMsg({
        type: "ok",
        text: `"${json.user.full_name}" başarıyla yönetici olarak eklendi.`,
      });
    } catch (err) {
      setMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Kayıt başarısız.",
      });
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (user: AdminUser) => {
    setBusyId(user.id);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user.id, is_active: !user.is_active }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Durum güncellenemedi.");

      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id ? { ...u, is_active: !user.is_active } : u
        )
      );
      setMsg({
        type: "ok",
        text: `${user.full_name} ${!user.is_active ? "aktif" : "pasif"} duruma alındı.`,
      });
    } catch (err) {
      setMsg({
        type: "err",
        text: err instanceof Error ? err.message : "İşlem başarısız.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = async (
    user: AdminUser,
    role: "admin" | "super_admin"
  ) => {
    setBusyId(user.id);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user.id, role }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Rol güncellenemedi.");

      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, role } : u))
      );
      setMsg({ type: "ok", text: `${user.full_name} rolü güncellendi.` });
    } catch (err) {
      setMsg({
        type: "err",
        text: err instanceof Error ? err.message : "İşlem başarısız.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handlePasswordReset = async (user: AdminUser) => {
    const newPassword = prompt(
      `${user.full_name} (${user.email}) için yeni şifre girin (en az 6 karakter):`
    );
    if (!newPassword) return;
    if (newPassword.length < 6) {
      setMsg({ type: "err", text: "Şifre en az 6 karakter olmalıdır." });
      return;
    }

    setBusyId(user.id);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user.id, new_password: newPassword }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Şifre güncellenemedi.");

      setMsg({
        type: "ok",
        text: `${user.full_name} kullanıcısının şifresi güncellendi.`,
      });
    } catch (err) {
      setMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Şifre güncellenemedi.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (user: AdminUser) => {
    if (
      !confirm(
        `${user.full_name} (${user.email}) hesabını kalıcı olarak silmek istediğinize emin misiniz?`
      )
    ) {
      return;
    }

    setBusyId(user.id);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/users?id=${user.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Kullanıcı silinemedi.");

      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setMsg({ type: "ok", text: `${user.full_name} kalıcı olarak silindi.` });
    } catch (err) {
      setMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Silme başarısız.",
      });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
          Kullanıcı Yönetimi
        </h1>
        <p className="text-sm text-karyag-steel-muted mt-1">
          Süper Yönetici yetkisiyle yeni panel yöneticileri ekleyebilir,
          rollerini değiştirebilir veya erişimlerini kapatabilirsiniz.
        </p>
      </div>

      {msg && (
        <div
          className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-medium border ${
            msg.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {msg.type === "ok" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{msg.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sol: Yeni Yönetici Ekle */}
        <form
          onSubmit={handleCreate}
          className="lg:col-span-4 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4"
        >
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <UserPlus className="w-4 h-4 text-karyag-green" />
            <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
              Yeni Yönetici Ekle
            </h2>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Ad Soyad *
            </label>
            <input
              type="text"
              required
              value={newUser.full_name}
              onChange={(e) =>
                setNewUser({ ...newUser, full_name: e.target.value })
              }
              placeholder="Örn. Erkan Bey"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              E-posta Adresi *
            </label>
            <input
              type="email"
              required
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              placeholder="yonetici@karyag.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Şifre (En az 6 karakter) *
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={newUser.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-karyag-steel-dark">
              Yetki Rolü
            </label>
            <select
              value={newUser.role}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  role: e.target.value as "admin" | "super_admin",
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
            >
              <option value="admin">Yönetici (İçerik &amp; Formlar)</option>
              <option value="super_admin">Süper Yönetici (Tam Yetki)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={creating}
            className="w-full inline-flex items-center justify-center gap-2 bg-karyag-green hover:bg-karyag-green-dark disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition cursor-pointer"
          >
            {creating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <UserPlus className="w-4 h-4 text-karyag-gold-light" />
            )}
            <span>{creating ? "Oluşturuluyor..." : "Yönetici Oluştur"}</span>
          </button>
        </form>

        {/* Sağ: Mevcut Yöneticiler Listesi */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-karyag-gold-dark" />
              <h2 className="font-serif text-lg font-semibold text-karyag-steel-dark">
                Yetkili Yöneticiler ({users.length})
              </h2>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16 gap-2 text-xs text-karyag-steel-muted">
              <Loader2 className="w-4 h-4 animate-spin text-karyag-green" />
              <span>Liste yükleniyor...</span>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {users.map((u) => {
                const isSelf = u.id === currentUserId;
                const isBusy = busyId === u.id;
                return (
                  <div
                    key={u.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-karyag-steel-dark">
                          {u.full_name}
                        </span>
                        {isSelf && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-karyag-gold-light text-karyag-gold-dark">
                            Siz
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            u.is_active
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {u.is_active ? "Aktif" : "Pasif"}
                        </span>
                      </div>

                      <div className="text-xs text-karyag-steel-muted">
                        {u.email} •{" "}
                        {new Date(u.created_at).toLocaleDateString("tr-TR")}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <div className="inline-flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-karyag-gold-dark" />
                        <select
                          disabled={isSelf || isBusy}
                          value={u.role}
                          onChange={(e) =>
                            handleRoleChange(
                              u,
                              e.target.value as "admin" | "super_admin"
                            )
                          }
                          className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs font-medium disabled:opacity-50"
                        >
                          <option value="admin">Yönetici</option>
                          <option value="super_admin">Süper Yönetici</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handlePasswordReset(u)}
                        title="Şifre Yenile"
                        className="p-2 rounded-xl border border-stone-200 text-karyag-steel hover:border-karyag-gold hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
                      >
                        <KeyRound className="w-4 h-4" />
                      </button>

                      {!isSelf && (
                        <>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleToggleActive(u)}
                            title={u.is_active ? "Pasife Al" : "Aktifleştir"}
                            className={`p-2 rounded-xl border disabled:opacity-40 cursor-pointer ${
                              u.is_active
                                ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                                : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            }`}
                          >
                            <Power className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(u)}
                            title="Kalıcı Sil"
                            className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-40 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
