import Link from "next/link";
import IssueFilters from "@/components/IssueFilters";
import IssueTable from "@/components/IssueTable";
import StatCards from "@/components/StatCards";
import { getCurrentProfile, createClient } from "@/lib/supabase/server";
import type { Issue } from "@/types";

type SP = Promise<{ q?: string; status?: string; category?: string }>;

export default async function StudentDashboard({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const session = (await getCurrentProfile())!;
  const supabase = await createClient();

  const { data: all } = await supabase.from("issues").select("status").eq("reporter_id", session.user.id);
  const counts = { total: all?.length ?? 0, pending: 0, inProgress: 0, resolved: 0 };
  for (const r of all ?? []) {
    if (r.status === "Pending") counts.pending++;
    else if (r.status === "In Progress") counts.inProgress++;
    else if (r.status === "Resolved") counts.resolved++;
  }

  let query = supabase
    .from("issues")
    .select("*")
    .eq("reporter_id", session.user.id)
    .order("created_at", { ascending: false })
    .limit(100);
  if (sp.status) query = query.eq("status", sp.status);
  if (sp.category) query = query.eq("category", sp.category);
  if (sp.q) query = query.or(`title.ilike.%${sp.q}%,location.ilike.%${sp.q}%,issue_code.ilike.%${sp.q}%`);
  const { data: issues, error } = await query;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {session.profile.full_name}</h1>
          <p className="text-sm text-slate-400">Track the campus issues you have reported.</p>
        </div>
        <Link href="/dashboard/issues/new" className="btn">Report an issue</Link>
      </div>
      <StatCards items={[
        { label: "Total submitted", value: counts.total },
        { label: "Pending", value: counts.pending },
        { label: "In progress", value: counts.inProgress },
        { label: "Resolved", value: counts.resolved },
      ]} />
      <IssueFilters />
      {error ? (
        <p role="alert" className="card text-sm text-rose-300">Could not load issues. Please refresh.</p>
      ) : (
        <IssueTable issues={(issues ?? []) as Issue[]} basePath="/dashboard/issues" />
      )}
    </div>
  );
}
