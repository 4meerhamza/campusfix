import Link from "next/link";
import type { Issue } from "@/types";
import { PriorityBadge, StatusBadge } from "./StatusBadge";

export default function IssueTable({ issues, basePath, showReporter = false }: { issues: Issue[]; basePath: string; showReporter?: boolean }) {
  if (issues.length === 0) return <p className="card text-center text-sm text-slate-400">No issues match these filters.</p>;
  return (
    <div className="card overflow-x-auto p-0">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-white/10 text-xs uppercase text-slate-400">
          <tr>
            <th className="p-3">Code</th><th className="p-3">Title</th><th className="p-3">Category</th>
            {showReporter && <th className="p-3">Reporter</th>}
            <th className="p-3">Priority</th><th className="p-3">Status</th><th className="p-3">Reported</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((i) => (
            <tr key={i.id} className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3 font-mono text-xs"><Link href={`${basePath}/${i.id}`} className="text-violet-300 underline-offset-2 hover:underline">{i.issue_code}</Link></td>
              <td className="p-3">{i.title}<div className="text-xs text-slate-500">{i.location}</div></td>
              <td className="p-3">{i.category}</td>
              {showReporter && <td className="p-3">{i.reporter?.full_name ?? "—"}</td>}
              <td className="p-3"><PriorityBadge priority={i.priority} /></td>
              <td className="p-3"><StatusBadge status={i.status} /></td>
              <td className="p-3 text-slate-400">{new Date(i.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
