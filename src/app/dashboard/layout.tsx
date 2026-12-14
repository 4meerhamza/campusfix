import { redirect } from "next/navigation";
import AppShell from "@/components/AppShell";
import { getCurrentProfile } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getCurrentProfile();
  if (!session) redirect("/login");
  if (session.profile.role === "admin") redirect("/admin");
  return <AppShell role="student" name={session.profile.full_name}>{children}</AppShell>;
}
