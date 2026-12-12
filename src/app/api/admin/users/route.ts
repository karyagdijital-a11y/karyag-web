import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function verifySuperAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Yetkisiz erişim.", status: 401, currentUserId: null };
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id, role, is_active")
    .eq("id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!admin || admin.role !== "super_admin") {
    return {
      error: "Bu işlem için Süper Yönetici yetkisi gereklidir.",
      status: 403,
      currentUserId: null,
    };
  }

  return { error: null, status: 200, currentUserId: user.id };
}

// Tüm yöneticileri listele
export async function GET() {
  const auth = await verifySuperAdmin();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const adminClient = createAdminClient();
  const { data, error } = await adminClient
    .from("admin_users")
    .select("id, email, full_name, role, is_active, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    users: data ?? [],
    currentUserId: auth.currentUserId,
  });
}

// Yeni yönetici oluştur (Auth + admin_users)
export async function POST(request: Request) {
  const auth = await verifySuperAdmin();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const full_name = String(body.full_name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const role = body.role === "super_admin" ? "super_admin" : "admin";

    if (!full_name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Ad soyad, geçerli e-posta ve en az 6 karakterli şifre zorunludur." },
        { status: 400 }
      );
    }

    const adminClient = createAdminClient();

    const { data: createdAuth, error: authErr } =
      await adminClient.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name },
      });

    if (authErr || !createdAuth.user) {
      return NextResponse.json(
        { error: authErr?.message || "Kullanıcı Auth tarafında oluşturulamadı." },
        { status: 400 }
      );
    }

    const { data: inserted, error: dbErr } = await adminClient
      .from("admin_users")
      .insert({
        id: createdAuth.user.id,
        email,
        full_name,
        role,
        is_active: true,
      })
      .select("id, email, full_name, role, is_active, created_at")
      .single();

    if (dbErr) {
      // Veritabanına yazılamazsa Auth kaydını geri al
      await adminClient.auth.admin.deleteUser(createdAuth.user.id);
      return NextResponse.json({ error: dbErr.message }, { status: 500 });
    }

    return NextResponse.json({ user: inserted });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Kullanıcı eklenemedi." },
      { status: 500 }
    );
  }
}

// Yönetici güncelle (rol, aktif/pasif, ad soyad veya yeni şifre)
export async function PATCH(request: Request) {
  const auth = await verifySuperAdmin();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const id = String(body.id || "");
    if (!id) {
      return NextResponse.json({ error: "Kullanıcı ID zorunludur." }, { status: 400 });
    }

    const isSelf = id === auth.currentUserId;
    if (isSelf && (body.is_active === false || body.role === "admin")) {
      return NextResponse.json(
        { error: "Kendi Süper Yönetici hesabınızı pasife alamaz veya yetkisini düşüremezsiniz." },
        { status: 400 }
      );
    }

    const adminClient = createAdminClient();

    // Şifre sıfırlama istendiyse Auth tarafında güncelle
    if (body.new_password) {
      const newPassword = String(body.new_password);
      if (newPassword.length < 6) {
        return NextResponse.json(
          { error: "Yeni şifre en az 6 karakter olmalıdır." },
          { status: 400 }
        );
      }
      const { error: pwErr } = await adminClient.auth.admin.updateUserById(id, {
        password: newPassword,
      });
      if (pwErr) {
        return NextResponse.json({ error: pwErr.message }, { status: 500 });
      }
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.full_name === "string" && body.full_name.trim()) {
      updates.full_name = body.full_name.trim();
    }
    if (body.role === "admin" || body.role === "super_admin") {
      updates.role = body.role;
    }
    if (typeof body.is_active === "boolean") {
      updates.is_active = body.is_active;
    }

    if (Object.keys(updates).length > 0) {
      const { error: updErr } = await adminClient
        .from("admin_users")
        .update(updates)
        .eq("id", id);

      if (updErr) {
        return NextResponse.json({ error: updErr.message }, { status: 500 });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Güncelleme başarısız." },
      { status: 500 }
    );
  }
}

// Yöneticiyi kalıcı olarak sil (Auth + admin_users)
export async function DELETE(request: Request) {
  const auth = await verifySuperAdmin();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Kullanıcı ID zorunludur." }, { status: 400 });
    }

    if (id === auth.currentUserId) {
      return NextResponse.json(
        { error: "Kendi hesabınızı silemezsiniz." },
        { status: 400 }
      );
    }

    const adminClient = createAdminClient();
    const { error: delAuthErr } = await adminClient.auth.admin.deleteUser(id);

    if (delAuthErr) {
      return NextResponse.json({ error: delAuthErr.message }, { status: 500 });
    }

    // Foreign key cascade ile silinir ama garantiye alalım
    await adminClient.from("admin_users").delete().eq("id", id);

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Silme başarısız." },
      { status: 500 }
    );
  }
}