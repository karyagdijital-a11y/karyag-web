import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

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
      return NextResponse.json({ error: "Yönetici yetkisi yok." }, { status: 403 });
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
      return NextResponse.json({ error: "Mesaj bulunamadı." }, { status: 404 });
    }

    let emailSent = false;
    let emailNote =
      "Yanıt panele kaydedildi. Otomatik e-posta gönderimi için .env.local dosyasına RESEND_API_KEY ekleyin.";

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && !resendKey.startsWith("re_xxxx")) {
      const fromEmail = process.env.MAIL_FROM || "KARYAĞ <info@karyag.com>";
      const mailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [msgRecord.email],
          subject: replySubject || `Re: ${msgRecord.subject || "KARYAĞ İletişim"}`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:620px;color:#1e2326;line-height:1.6;">
              <p>Sayın <strong>${msgRecord.full_name}</strong>,</p>
              <div style="white-space:pre-line;margin:16px 0;">${cleanReply}</div>
              <hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0;" />
              <p style="font-size:12px;color:#666;">
                <strong>KARYAĞ Gıda San. ve Tic. A.Ş.</strong><br/>
                Polateli / Kilis • www.karyag.com
              </p>
            </div>
          `,
        }),
      });

      if (mailRes.ok) {
        emailSent = true;
        emailNote = "Yanıtınız e-posta olarak gönderildi ve panele kaydedildi.";
      } else {
        const errBody = await mailRes.text();
        emailNote = `Yanıt panele kaydedildi ancak e-posta gönderilemedi: ${errBody}`;
      }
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