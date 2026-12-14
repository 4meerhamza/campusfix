import { notFound } from "next/navigation";
import { PriorityBadge, StatusBadge } from "@/components/StatusBadge";
import { createClient } from "@/lib/supabase/server";
import type { Issue } from "@/types";

export default async function StudentIssueDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("issues").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const issue = data as Issue;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="card space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-slate-400">{issue.issue_code}</span>
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
        </div>
        <h1 className="text-2xl font-bold">{issue.title}</h1>
        <dl className="grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="text-slate-400">Category</dt><dd>{issue.category}</dd></div>
          <div><dt className="text-slate-400">Location</dt><dd>{issue.location}</dd></div>
          <div><dt className="text-slate-400">Reported</dt><dd>{new Date(issue.created_at).toLocaleString()}</dd></div>
        </dl>
        <p className="whitespace-pre-wrap text-slate-200">{issue.description}</p>
        <p className="text-xs text-slate-500">Last updated {new Date(issue.updated_at).toLocaleString()}</p>
      </div>
      <div className="card">
        <h2 className="mb-3 font-semibold">Status progress</h2>
        <ol className="flex flex-wrap gap-3 text-sm">
          {["Pending", "In Progress", "Resolved"].map((s) => (
            <li key={s} className={`rounded-full px-3 py-1 ${issue.status === s ? "bg-brand text-white" : "bg-white/5 text-slate-400"}`}>{s}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
