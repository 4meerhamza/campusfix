"use client";

import { useActionState } from "react";
import { createIssue, type ActionState } from "@/lib/actions";
import { CATEGORIES, PRIORITIES } from "@/types";

export default function IssueForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(createIssue, undefined);
  const err = (k: string) => state?.fieldErrors?.[k];

  return (
    <form action={action} className="card space-y-4" noValidate>
      <Field label="Title" name="title" error={err("title")} placeholder="e.g. Projector not turning on" />
      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-slate-300">Description</span>
        <textarea name="description" rows={5} className="input" placeholder="What happened, and where exactly?" aria-invalid={!!err("description")} />
        {err("description") && <span className="text-xs text-rose-400">{err("description")}</span>}
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-slate-300">Category</span>
          <select name="category" className="input" defaultValue="" aria-invalid={!!err("category")}>
            <option value="" disabled>Select a category</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          {err("category") && <span className="text-xs text-rose-400">{err("category")}</span>}
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-slate-300">Priority</span>
          <select name="priority" className="input" defaultValue="Medium">
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      </div>
      <Field label="Building or room" name="location" error={err("location")} placeholder="e.g. Block B, Room 204" />
      {state?.error && <p role="alert" className="rounded-lg bg-rose-500/10 p-3 text-sm text-rose-300">{state.error}</p>}
      <button className="btn" disabled={pending}>{pending ? "Submitting…" : "Submit issue"}</button>
    </form>
  );
}

function Field({ label, name, error, placeholder }: { label: string; name: string; error?: string; placeholder?: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <input name={name} className="input" placeholder={placeholder} aria-invalid={!!error} />
      {error && <span className="text-xs text-rose-400">{error}</span>}
    </label>
  );
}
