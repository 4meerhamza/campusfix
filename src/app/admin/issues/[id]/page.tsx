import { notFound } from "next/navigation";
import AdminUpdateForm from "@/components/AdminUpdateForm";
import { PriorityBadge, StatusBadge } from "@/components/StatusBadge";
import { createClient } from "@/lib/supabase/server";
import type { Issue } from "@/types";

export default async function AdminIssueDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("issues")
    .select("*, reporter:profiles!reporter_id(full_name)")
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  const issue = data as Issue;

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
      <div className="card space-y-4 lg:col-span-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-slate-400">{issue.issue_code}</span>
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
        </div>
        <h1 className="text-2xl font-bold">{issue.title}</h1>
        <p className="whitespace-pre-wrap text-slate-200">{issue.description}</p>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-400">Category</dt><dd>{issue.category}</dd></div>
          <div><dt className="text-slate-400">Location</dt><dd>{issue.location}</dd></div>
          <div><dt className="text-slate-400">Reporter</dt><dd>{issue.reporter?.full_name ?? "Unknown"}</dd></div>
          <div><dt className="text-slate-400">Last updated</dt><dd>{new Date(issue.updated_at).toLocaleString()}</dd></div>
        </dl>
      </div>
      <AdminUpdateForm issue={issue} />
    </div>
  );
}
