import { NextResponse } from "next/server";
import sharp from "sharp";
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

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const folder = String(formData.get("folder") || "general").replace(
      /[^a-z0-9-_]/gi,
      ""
    );

    if (!file) {
      return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);

    let uploadBuffer: Buffer = inputBuffer;
    let contentType = file.type || "image/webp";
    let ext = "webp";

    // SVG ve ICO dışındaki tüm görselleri otomatik WebP'ye sıkıştır
    if (
      file.type !== "image/svg+xml" &&
      file.type !== "image/x-icon" &&
      !file.name.endsWith(".ico")
    ) {
      uploadBuffer = await sharp(inputBuffer)
        .resize({ width: 1920, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer();
      contentType = "image/webp";
      ext = "webp";
    } else {
      ext = file.name.split(".").pop()?.toLowerCase() || "png";
    }

    const cleanName = file.name
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 40);

    const filePath = `${folder}/${Date.now()}-${cleanName || "media"}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("karyag-media")
      .upload(filePath, uploadBuffer, {
        contentType,
        cacheControl: "31536000",
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const { data: publicData } = supabase.storage
      .from("karyag-media")
      .getPublicUrl(filePath);

    return NextResponse.json({ url: publicData.publicUrl });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Yükleme başarısız." },
      { status: 500 }
    );
  }
}