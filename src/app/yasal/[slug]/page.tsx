import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function LegalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: page } = await supabase
    .from("legal_pages")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (!page) {
    notFound();
  }

  return (
    <div className="bg-karyag-ivory min-h-screen py-14 sm:py-20 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 text-xs text-karyag-steel-muted bg-white px-3.5 py-1.5 rounded-full border border-karyag-gold/25">
          <Link href="/" className="hover:text-karyag-green transition">
            Anasayfa
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-karyag-gold" />
          <span className="text-karyag-steel-dark font-semibold">
            {page.title}
          </span>
        </div>

        <article className="bg-white rounded-3xl p-7 sm:p-12 border border-karyag-gold/30 shadow-2xs space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-karyag-green">
            <ShieldCheck className="w-4 h-4 text-karyag-gold-dark" />
            <span>YASAL BİLGİLENDİRME</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-karyag-steel-dark border-b border-stone-100 pb-5">
            {page.title}
          </h1>

          <div
            className="prose prose-stone max-w-none prose-headings:font-serif prose-headings:text-karyag-steel-dark prose-p:text-karyag-steel-muted prose-p:leading-relaxed prose-strong:text-karyag-steel-dark"
            dangerouslySetInnerHTML={{ __html: page.content_html }}
          />
        </article>
      </div>
    </div>
  );
}