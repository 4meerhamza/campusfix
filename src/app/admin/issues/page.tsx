import IssueFilters from "@/components/IssueFilters";
import IssueTable from "@/components/IssueTable";
import { createClient } from "@/lib/supabase/server";
import type { Issue } from "@/types";

type SP = Promise<{ q?: string; status?: string; category?: string; priority?: string }>;

export default async function AdminIssues({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const supabase = await createClient();
  let query = supabase
    .from("issues")
    .select("*, reporter:profiles!reporter_id(full_name)")
    .order("created_at", { ascending: false })
    .limit(200);
  if (sp.status) query = query.eq("status", sp.status);
  if (sp.category) query = query.eq("category", sp.category);
  if (sp.priority) query = query.eq("priority", sp.priority);
  if (sp.q) query = query.or(`title.ilike.%${sp.q}%,location.ilike.%${sp.q}%,issue_code.ilike.%${sp.q}%`);
  const { data, error } = await query;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">All reported issues</h1>
      <IssueFilters showPriority />
      {error ? (
        <p role="alert" className="card text-sm text-rose-300">Could not load issues.</p>
      ) : (
        <IssueTable issues={(data ?? []) as Issue[]} basePath="/admin/issues" showReporter />
      )}
    </div>
  );
}
