"use client";

import { useState } from "react";
import { Upload, Loader2, Image as ImageIcon } from "lucide-react";

type ImageUploadFieldProps = {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
};

export default function ImageUploadField({
  label,
  value,
  onChange,
  folder = "general",
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    setErr(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);

      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Yükleme hatası");
      onChange(json.url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Görsel yüklenemedi.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-karyag-steel-dark">
        {label}
      </label>

      <div className="flex items-center gap-3">
        <div className="w-16 h-12 rounded-xl border border-stone-200 bg-stone-50 overflow-hidden flex items-center justify-center shrink-0">
          {value ? (
            <img
              src={value}
              alt={label}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="w-4 h-4 text-stone-400" />
          )}
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... veya https://..."
          className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-karyag-green"
        />

        <label className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-karyag-cream hover:bg-karyag-gold-light text-karyag-steel-dark text-xs font-semibold cursor-pointer shrink-0 transition">
          {uploading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Upload className="w-3.5 h-3.5" />
          )}
          <span>{uploading ? "Yükleniyor" : "Yükle"}</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </label>
      </div>

      {err && <p className="text-[11px] text-red-600">{err}</p>}
    </div>
  );
}