import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendMail } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const full_name = String(body.full_name || "").trim();
    const company = String(body.company || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const subject = String(body.subject || "Genel İletişim").trim();
    const message = String(body.message || "").trim();

    if (!full_name || !email || !message) {
      return NextResponse.json(
        { error: "Ad soyad, e-posta ve mesaj alanları zorunludur." },
        { status: 400 }
      );
    }

    const adminClient = createAdminClient();

    const { error: dbError } = await adminClient
      .from("contact_messages")
      .insert({
        full_name,
        company: company || null,
        email,
        phone: phone || null,
        subject,
        message,
        status: "new",
      });

    if (dbError) {
      return NextResponse.json(
        { error: `Kayıt hatası: ${dbError.message}` },
        { status: 500 }
      );
    }

    // SMTP ile info@karyag.com adresine bildirim maili gönder
    const notifyTo = process.env.SMTP_NOTIFY_TO || "info@karyag.com";
    try {
      await sendMail({
        to: notifyTo,
        replyTo: email,
        subject: `[Web İletişim] ${subject} — ${full_name}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1e2326;">
            <h2 style="color:#3A6D33;border-bottom:2px solid #C8A24A;padding-bottom:8px;">
              Yeni İletişim Formu Mesajı
            </h2>
            <p><strong>Ad Soyad:</strong> ${full_name}</p>
            <p><strong>Firma:</strong> ${company || "-"}</p>
            <p><strong>E-posta:</strong> ${email}</p>
            <p><strong>Telefon:</strong> ${phone || "-"}</p>
            <p><strong>Konu:</strong> ${subject}</p>
            <div style="background:#FAF8F4;border-left:4px solid #C8A24A;padding:14px;margin-top:14px;white-space:pre-line;">
              ${message}
            </div>
            <p style="font-size:12px;color:#666;margin-top:20px;">
              Bu mesaja doğrudan "Yanıtla" diyerek veya <a href="https://www.karyag.com/admin/formlar">Admin Panel</a> üzerinden dönüş yapabilirsiniz.
            </p>
          </div>
        `,
      });
    } catch (mailErr) {
      console.error("SMTP bildirim hatası:", mailErr);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Mesaj gönderilemedi." },
      { status: 500 }
    );
  }
}