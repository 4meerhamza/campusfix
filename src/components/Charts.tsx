"use client";

import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const COLORS = ["#a78bfa", "#60a5fa", "#34d399", "#fbbf24", "#f87171", "#f472b6", "#94a3b8"];

export default function Charts({ byCategory, byStatus, byPriority }: {
  byCategory: { name: string; value: number }[];
  byStatus: { name: string; value: number }[];
  byPriority: { name: string; value: number }[];
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <ChartCard title="Issues by category">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byCategory}>
            <CartesianGrid stroke="#ffffff10" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
            <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={11} />
            <Tooltip contentStyle={{ background: "#111836", border: "1px solid #ffffff20" }} />
            <Bar dataKey="value" fill="#a78bfa" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Issues by status">
        <DonutChart data={byStatus} />
      </ChartCard>
      <ChartCard title="Issues by priority">
        <DonutChart data={byPriority} />
      </ChartCard>
    </div>
  );
}

function DonutChart({ data }: { data: { name: string; value: number }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  if (total === 0) return <p className="py-16 text-center text-sm text-slate-500">No data yet.</p>;
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip contentStyle={{ background: "#111836", border: "1px solid #ffffff20" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <h3 className="mb-3 font-semibold">{title}</h3>
      {children}
    </div>
  );
}
