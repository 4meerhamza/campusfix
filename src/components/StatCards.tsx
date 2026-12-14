export default function StatCards({ items }: { items: { label: string; value: number }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((i) => (
        <div key={i.label} className="card">
          <p className="text-xs uppercase tracking-wide text-slate-400">{i.label}</p>
          <p className="mt-2 text-3xl font-bold">{i.value}</p>
        </div>
      ))}
    </div>
  );
}
