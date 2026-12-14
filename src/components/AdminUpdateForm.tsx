"use client";

import { useActionState } from "react";
import { updateIssueAsAdmin, type ActionState } from "@/lib/actions";
import { PRIORITIES, STATUSES, type Issue } from "@/types";

export default function AdminUpdateForm({ issue }: { issue: Issue }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(updateIssueAsAdmin, undefined);
  return (
    <form action={action} className="card space-y-4">
      <input type="hidden" name="id" value={issue.id} />
      <h3 className="font-semibold">Admin controls</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm text-slate-300">Status</span>
          <select name="status" className="input" defaultValue={issue.status}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm text-slate-300">Priority</span>
          <select name="priority" className="input" defaultValue={issue.priority}>
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      </div>
      {state?.error && <p role="alert" className="text-sm text-rose-300">{state.error}</p>}
      {state?.success && <p role="status" className="text-sm text-emerald-300">{state.success}</p>}
      <button className="btn" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button>
    </form>
  );
}
