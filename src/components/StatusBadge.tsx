import type { Priority, Status } from "@/types";

const statusStyles: Record<Status, string> = {
  Pending: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  "In Progress": "bg-sky-500/15 text-sky-300 border-sky-500/30",
  Resolved: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};
const priorityStyles: Record<Priority, string> = {
  Low: "bg-slate-500/15 text-slate-300 border-slate-500/30",
  Medium: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  High: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  Critical: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}>{status}</span>;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${priorityStyles[priority]}`}>{priority}</span>;
}
