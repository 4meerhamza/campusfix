"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useTransition } from "react";
import { CATEGORIES, PRIORITIES, STATUSES } from "@/types";

export default function IssueFilters({ showPriority = false }: { showPriority?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();
  const [q, setQ] = useState(params.get("q") ?? "");

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    startTransition(() => router.push(`${pathname}?${next.toString()}`));
  }

  return (
    <div className="card grid gap-3 md:grid-cols-5">
      <form className="md:col-span-2" onSubmit={(e) => { e.preventDefault(); update("q", q.trim()); }}>
        <input className="input" placeholder="Search title, location or code…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search issues" />
      </form>
      <select className="input" aria-label="Filter by status" defaultValue={params.get("status") ?? ""} onChange={(e) => update("status", e.target.value)}>
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select className="input" aria-label="Filter by category" defaultValue={params.get("category") ?? ""} onChange={(e) => update("category", e.target.value)}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      {showPriority && (
        <select className="input" aria-label="Filter by priority" defaultValue={params.get("priority") ?? ""} onChange={(e) => update("priority", e.target.value)}>
          <option value="">All priorities</option>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>
      )}
    </div>
  );
}
