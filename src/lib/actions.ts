"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient, getCurrentProfile } from "@/lib/supabase/server";
import { adminUpdateSchema, issueSchema, loginSchema, registerSchema } from "@/lib/validation";

export type ActionState = { error?: string; fieldErrors?: Record<string, string>; success?: string } | undefined;

function fieldErrorsFrom(err: { issues: { path: PropertyKey[]; message: string }[] }) {
  const out: Record<string, string> = {};
  for (const i of err.issues) out[String(i.path[0])] ??= i.message;
  return out;
}

function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return Boolean(url && key && !url.includes("your-project-ref") && !key.includes("your-publishable"));
}

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return { error: "Supabase is not configured. Add your project values to .env.local." };
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { fieldErrors: fieldErrorsFrom(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "Email or password is incorrect." };
  redirect("/dashboard");
}

export async function register(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return { error: "Supabase is not configured. Add your project values to .env.local." };
  const parsed = registerSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrorsFrom(parsed.error) };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.fullName } },
  });
  if (error) return { error: "Could not create account. The email may already be registered." };
  // If email confirmation is ON in Supabase, there is no session yet.
  if (!data.session) return { success: "Account created. Check your email to confirm, then log in." };
  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function createIssue(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await getCurrentProfile();
  if (!session) return { error: "Please log in again." };

  const parsed = issueSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    location: formData.get("location"),
    priority: formData.get("priority"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrorsFrom(parsed.error) };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("issues")
    .insert({ ...parsed.data, reporter_id: session.user.id, status: "Pending" })
    .select("id")
    .single();
  if (error || !data) return { error: "Could not save the issue. Please try again." };

  revalidatePath("/dashboard");
  redirect(`/dashboard/issues/${data.id}`);
}

export async function updateIssueAsAdmin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await getCurrentProfile();
  if (!session || session.profile.role !== "admin") return { error: "Administrator access required." };

  const parsed = adminUpdateSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status") || undefined,
    priority: formData.get("priority") || undefined,
  });
  if (!parsed.success) return { error: "Invalid update." };
  const { id, ...changes } = parsed.data;
  if (Object.keys(changes).length === 0) return { error: "Nothing to update." };

  const supabase = await createClient();
  // RLS + guard trigger enforce admin-only updates again at the database level.
  const { error } = await supabase.from("issues").update(changes).eq("id", id);
  if (error) return { error: "Update failed. You may not have permission." };

  revalidatePath("/admin");
  revalidatePath(`/admin/issues/${id}`);
  revalidatePath("/dashboard");
  return { success: "Issue updated." };
}
