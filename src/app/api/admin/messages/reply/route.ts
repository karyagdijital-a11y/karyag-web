import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendMail } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
    }

    const { data: admin } = await supabase
      .from("admin_users")
      .select("id")
      .eq("id", user.id)
      .eq("is_active", true)
      .maybeSingle();

    if (!admin) {
      return NextResponse.json(
        { error: "Yönetici yetkisi yok." },
        { status: 403 }
      );
    }

    const { messageId, replyText, replySubject } = await request.json();
    const cleanReply = String(replyText || "").trim();

    if (!messageId || !cleanReply) {
      return NextResponse.json(
        { error: "Mesaj ID ve yanıt metni zorunludur." },
        { status: 400 }
      );
    }

    const { data: msgRecord, error: fetchErr } = await supabase
      .from("contact_messages")
      .select("*")
      .eq("id", messageId)
      .maybeSingle();

    if (fetchErr || !msgRecord) {
      return NextResponse.json(
        { error: "Mesaj bulunamadı." },
        { status: 404 }
      );
    }

    let emailSent = false;
    let emailNote = "";

    try {
      await sendMail({
        to: msgRecord.email,
        replyTo: process.env.SMTP_USER || "info@karyag.com",
        subject:
          replySubject || `Re: ${msgRecord.subject || "KARYAĞ İletişim"}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:620px;color:#1e2326;line-height:1.6;">
            <p>Sayın <strong>${msgRecord.full_name}</strong>,</p>
            <div style="white-space:pre-line;margin:16px 0;">${cleanReply}</div>
            <hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0;" />
            <p style="font-size:12px;color:#666;">
              <strong>KARYAĞ Gıda San. ve Tic. A.Ş.</strong><br/>
              Polateli / Kilis • <a href="https://www.karyag.com" style="color:#3A6D33;">www.karyag.com</a>
            </p>
          </div>
        `,
        text: `Sayın ${msgRecord.full_name},\n\n${cleanReply}\n\n---\nKARYAĞ Gıda San. ve Tic. A.Ş.\nPolateli / Kilis • www.karyag.com`,
      });

      emailSent = true;
      emailNote = "Yanıtınız e-posta olarak gönderildi ve panele kaydedildi.";
    } catch (mailErr) {
      const errMsg =
        mailErr instanceof Error ? mailErr.message : "Bilinmeyen SMTP hatası";
      console.error("SMTP yanıt gönderim hatası:", mailErr);
      emailNote = `Yanıt panele kaydedildi ancak SMTP e-posta gönderilemedi: ${errMsg}`;
    }

    const { error: updateErr } = await supabase
      .from("contact_messages")
      .update({
        status: "replied",
        admin_reply: cleanReply,
        replied_at: new Date().toISOString(),
      })
      .eq("id", messageId);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, emailSent, note: emailNote });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Yanıt gönderilemedi." },
      { status: 500 }
    );
  }
}