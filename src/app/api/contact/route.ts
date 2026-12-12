import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const full_name = String(body.full_name || "").trim();
    const company = String(body.company || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const subject = String(body.subject || "Genel İletişim").trim();
    const message = String(body.message || "").trim();

    if (!full_name || !email || !message) {
      return NextResponse.json(
        { error: "Ad soyad, e-posta ve mesaj alanları zorunludur." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({
        full_name,
        company,
        email,
        phone,
        subject,
        message,
        status: "new",
      });

    if (insertError) {
      return NextResponse.json(
        { error: `Kayıt hatası: ${insertError.message}` },
        { status: 500 }
      );
    }

    // Resend API anahtarı tanımlıysa yöneticiye bildirim maili gönder
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && !resendKey.startsWith("re_xxxx")) {
      const { data: settings } = await supabase
        .from("site_settings")
        .select("email, sales_email")
        .eq("id", 1)
        .maybeSingle();

      const toEmail = settings?.sales_email || settings?.email || "info@karyag.com";
      const fromEmail = process.env.MAIL_FROM || "KARYAĞ <info@karyag.com>";

      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Web Formu] ${subject} - ${full_name}`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;color:#1e2326;">
              <h2 style="color:#244420;">Yeni Web İletişim / Teklif Talebi</h2>
              <p><strong>Ad Soyad:</strong> ${full_name}</p>
              ${company ? `<p><strong>Firma:</strong> ${company}</p>` : ""}
              <p><strong>E-posta:</strong> ${email}</p>
              ${phone ? `<p><strong>Telefon:</strong> ${phone}</p>` : ""}
              <p><strong>Konu:</strong> ${subject}</p>
              <hr style="border:none;border-top:1px solid #e5e5e5;margin:16px 0;" />
              <p style="white-space:pre-line;">${message}</p>
            </div>
          `,
        }),
      }).catch(() => {
        // Mail bildirimi başarısız olsa bile veritabanı kaydı tamamlandı
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Form gönderilemedi." },
      { status: 500 }
    );
  }
}