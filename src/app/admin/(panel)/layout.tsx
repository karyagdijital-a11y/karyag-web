
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import AdminShell, { type AdminProfile } from "@/components/admin/AdminShell";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!admin) {
    redirect("/admin/login");
  }

  const { count: unreadCount } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  const profile: AdminProfile = {
    id: admin.id,
    email: admin.email,
    full_name: admin.full_name,
    role: admin.role as "super_admin" | "admin",
  };

  return (
    <AdminShell admin={profile} unreadCount={unreadCount ?? 0}>
      {children}
    </AdminShell>
  );
}
