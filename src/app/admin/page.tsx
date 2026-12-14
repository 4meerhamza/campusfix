import Charts from "@/components/Charts";
import StatCards from "@/components/StatCards";
import { createClient } from "@/lib/supabase/server";
import { CATEGORIES, PRIORITIES, STATUSES } from "@/types";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data } = await supabase.from("issues").select("category, status, priority");
  const rows = data ?? [];

  const tally = <K extends string>(keys: readonly K[], pick: (r: (typeof rows)[number]) => string) =>
    keys.map((k) => ({ name: k, value: rows.filter((r) => pick(r) === k).length }));

  const byStatus = tally(STATUSES, (r) => r.status);
  const byCategory = tally(CATEGORIES, (r) => r.category);
  const byPriority = tally(PRIORITIES, (r) => r.priority);
  const critical = rows.filter((r) => r.priority === "Critical" || r.priority === "High").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Administrator dashboard</h1>
        <p className="text-sm text-slate-400">All figures come live from the database.</p>
      </div>
      <StatCards items={[
        { label: "Total issues", value: rows.length },
        { label: "Pending", value: byStatus[0].value },
        { label: "In progress", value: byStatus[1].value },
        { label: "Resolved", value: byStatus[2].value },
        { label: "High or critical", value: critical },
      ]} />
      <Charts byCategory={byCategory} byStatus={byStatus} byPriority={byPriority} />
    </div>
  );
}
