"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Send,
  Trash2,
  Archive,
  CheckCircle2,
  Clock,
  Building2,
  Phone,
  Loader2,
  Search,
  RefreshCw,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type ContactMessage = {
  id: string;
  full_name: string;
  company: string | null;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  admin_reply: string | null;
  replied_at: string | null;
  created_at: string;
};

const statusLabels: Record<ContactMessage["status"], string> = {
  new: "Yeni",
  read: "Okundu",
  replied: "Yanıtlandı",
  archived: "Arşiv",
};

const statusStyles: Record<ContactMessage["status"], string> = {
  new: "bg-amber-100 text-amber-800",
  read: "bg-stone-100 text-stone-700",
  replied: "bg-emerald-100 text-emerald-800",
  archived: "bg-stone-200 text-stone-500",
};

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | ContactMessage["status"]>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [replySubject, setReplySubject] = useState("");
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const loadMessages = async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    const list = (data ?? []) as ContactMessage[];
    setMessages(list);
    if (!selectedId && list.length > 0) {
      setSelectedId(list[0].id);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const selected = messages.find((m) => m.id === selectedId) || null;

  useEffect(() => {
    if (!selected) return;
    setReplySubject(`Re: ${selected.subject || "KARYAĞ İletişim Talebiniz"}`);
    setReplyText("");
    setFeedback(null);

    // Yeni mesaj açıldığında otomatik "Okundu" olarak işaretle
    if (selected.status === "new") {
      const supabase = createClient();
      supabase
        .from("contact_messages")
        .update({ status: "read" })
        .eq("id", selected.id)
        .then(() => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === selected.id ? { ...m, status: "read" } : m
            )
          );
        });
    }
  }, [selected?.id]);

  const handleStatusChange = async (
    id: string,
    status: ContactMessage["status"]
  ) => {
    const supabase = createClient();
    await supabase.from("contact_messages").update({ status }).eq("id", id);
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu mesajı kalıcı olarak silmek istediğinize emin misiniz?"))
      return;
    const supabase = createClient();
    await supabase.from("contact_messages").delete().eq("id", id);
    const remaining = messages.filter((m) => m.id !== id);
    setMessages(remaining);
    setSelectedId(remaining[0]?.id ?? null);
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !replyText.trim()) return;
    setSending(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/admin/messages/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messageId: selected.id,
          replySubject,
          replyText,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Yanıt gönderilemedi.");

      setMessages((prev) =>
        prev.map((m) =>
          m.id === selected.id
            ? {
                ...m,
                status: "replied",
                admin_reply: replyText,
                replied_at: new Date().toISOString(),
              }
            : m
        )
      );
      setReplyText("");
      setFeedback({ type: "ok", text: json.note });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Bir hata oluştu.",
      });
    } finally {
      setSending(false);
    }
  };

  const filtered = messages.filter((m) => {
    if (filter !== "all" && m.status !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      m.full_name.toLowerCase().includes(q) ||
      (m.company || "").toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      (m.subject || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-karyag-steel-dark">
            Formlar &amp; Gelen Mesajlar
          </h1>
          <p className="text-sm text-karyag-steel-muted mt-1">
            İletişim ve B2B teklif formlarından gelen talepleri okuyun ve
            panelden doğrudan yanıtlayın.
          </p>
        </div>

        <button
          type="button"
          onClick={loadMessages}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-karyag-gold text-xs font-semibold text-karyag-steel-dark cursor-pointer w-fit"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Yenile</span>
        </button>
      </div>

      {/* Filtreler & Arama */}
      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "new", "read", "replied", "archived"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                filter === st
                  ? "bg-karyag-green text-white"
                  : "bg-white border border-stone-200 text-karyag-steel hover:border-karyag-gold"
              }`}
            >
              {st === "all" ? `Tümü (${messages.length})` : statusLabels[st]}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="İsim, firma veya konu ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-stone-200 text-xs focus:outline-none focus:border-karyag-green"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 gap-2 text-sm text-karyag-steel-muted">
          <Loader2 className="w-5 h-5 animate-spin text-karyag-green" />
          <span>Mesajlar yükleniyor...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sol: Mesaj Listesi */}
          <div className="lg:col-span-5 space-y-2 max-h-[72vh] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-stone-200 p-10 text-center text-xs text-karyag-steel-muted">
                Bu kriterde mesaj bulunmuyor.
              </div>
            ) : (
              filtered.map((msg) => (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => setSelectedId(msg.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                    msg.id === selectedId
                      ? "bg-white border-karyag-gold shadow-xs"
                      : "bg-white/75 border-stone-200/80 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-karyag-steel-dark truncate">
                      {msg.full_name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        statusStyles[msg.status]
                      }`}
                    >
                      {statusLabels[msg.status]}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-karyag-green truncate">
                    {msg.subject || "Genel İletişim"}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-400">
                    <span className="truncate">{msg.company || msg.email}</span>
                    <span className="shrink-0">
                      {new Date(msg.created_at).toLocaleDateString("tr-TR")}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Sağ: Mesaj Detayı & Yanıtlama */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200/80 shadow-2xs p-6">
            {!selected ? (
              <div className="h-full min-h-64 flex flex-col items-center justify-center text-center text-xs text-karyag-steel-muted gap-2">
                <Mail className="w-8 h-8 text-stone-300" />
                <span>Okumak ve yanıtlamak için soldan bir mesaj seçin.</span>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Üst Bilgi & Aksiyonlar */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-serif text-xl font-semibold text-karyag-steel-dark">
                        {selected.subject || "Genel İletişim"}
                      </h2>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          statusStyles[selected.status]
                        }`}
                      >
                        {statusLabels[selected.status]}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-karyag-steel-muted">
                      <span className="font-semibold text-karyag-steel-dark">
                        {selected.full_name}
                      </span>
                      {selected.company && (
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 text-karyag-gold-dark" />
                          {selected.company}
                        </span>
                      )}
                      <a
                        href={`mailto:${selected.email}`}
                        className="text-karyag-green hover:underline"
                      >
                        {selected.email}
                      </a>
                      {selected.phone && (
                        <a
                          href={`tel:${selected.phone}`}
                          className="inline-flex items-center gap-1 hover:text-karyag-green"
                        >
                          <Phone className="w-3.5 h-3.5 text-karyag-gold-dark" />
                          {selected.phone}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(selected.id, "archived")}
                      title="Arşivle"
                      className="p-2 rounded-xl border border-stone-200 text-stone-500 hover:text-karyag-steel-dark hover:bg-stone-50 cursor-pointer"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(selected.id)}
                      title="Sil"
                      className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Mesaj Metni */}
                <div className="rounded-2xl bg-[#FCFBFA] border border-stone-200/80 p-5 text-sm text-karyag-steel-dark leading-relaxed whitespace-pre-line">
                  {selected.message}
                  <div className="mt-4 pt-3 border-t border-stone-200/60 flex items-center gap-1.5 text-[11px] text-stone-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {new Date(selected.created_at).toLocaleString("tr-TR")}
                    </span>
                  </div>
                </div>

                {/* Önceki Yanıt (Varsa) */}
                {selected.admin_reply && (
                  <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-emerald-800">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Gönderilen Yanıt
                      </span>
                      {selected.replied_at && (
                        <span className="text-[11px] font-normal">
                          {new Date(selected.replied_at).toLocaleString("tr-TR")}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-emerald-950 whitespace-pre-line leading-relaxed">
                      {selected.admin_reply}
                    </p>
                  </div>
                )}

                {/* Panelden Yanıtla Formu */}
                <form
                  onSubmit={handleReplySubmit}
                  className="space-y-3 pt-2 border-t border-stone-100"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-karyag-steel-dark">
                    Panelden E-posta ile Yanıtla
                  </div>

                  {feedback && (
                    <div
                      className={`px-3.5 py-2.5 rounded-xl text-xs border ${
                        feedback.type === "ok"
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : "bg-red-50 border-red-200 text-red-700"
                      }`}
                    >
                      {feedback.text}
                    </div>
                  )}

                  <input
                    type="text"
                    value={replySubject}
                    onChange={(e) => setReplySubject(e.target.value)}
                    placeholder="E-posta konusu"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-karyag-green"
                  />

                  <textarea
                    rows={5}
                    required
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Müşteriye iletilecek yanıtınızı buraya yazın..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-karyag-green"
                  />

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition cursor-pointer"
                    >
                      {sending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5 text-karyag-gold-light" />
                      )}
                      <span>{sending ? "Gönderiliyor..." : "Yanıtı Gönder"}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
