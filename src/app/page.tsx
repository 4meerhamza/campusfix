import Link from "next/link";
import { AlertTriangle, BarChart3, CheckCircle2, ClipboardList, Search, Shield } from "lucide-react";

const features = [
  { icon: ClipboardList, title: "Report in under a minute", text: "Title, category, location and priority in one form." },
  { icon: Search, title: "Track every report", text: "Search, filter by status and category, and see status history." },
  { icon: Shield, title: "Secure by design", text: "Row Level Security keeps each student's data private." },
  { icon: BarChart3, title: "Live admin analytics", text: "Charts are built from real database records." },
];

export default function Home() {
  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <span className="text-xl font-bold">Campus<span className="text-violet-400">Fix</span></span>
        <nav className="flex gap-2">
          <Link href="/login" className="btn-ghost">Log in</Link>
          <Link href="/register" className="btn">Register</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="mb-4 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">Smart Campus Issue Reporting</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Broken projector? Report it once, <span className="text-violet-400">track it until fixed.</span></h1>
        <p className="mx-auto mt-5 max-w-2xl text-slate-300">CampusFix gives students a single place to report campus problems and gives administrators a clear queue to resolve them.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/register" className="btn">Get started</Link>
          <Link href="/login" className="btn-ghost">I have an account</Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
        <div className="card">
          <AlertTriangle className="mb-3 text-amber-400" />
          <h2 className="mb-2 text-lg font-semibold">The problem</h2>
          <p className="text-sm text-slate-300">Campus issues are reported through scattered emails, chats and verbal complaints. Nobody knows what is already reported, and students never learn whether anything was fixed.</p>
        </div>
        <div className="card">
          <CheckCircle2 className="mb-3 text-emerald-400" />
          <h2 className="mb-2 text-lg font-semibold">The solution</h2>
          <p className="text-sm text-slate-300">One cloud database holds every report with a unique ID, status and priority. Administrators update status, and students see every change.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-center text-2xl font-bold">Features</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card">
              <Icon className="mb-3 text-violet-400" />
              <h3 className="mb-1 font-semibold">{title}</h3>
              <p className="text-sm text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="mb-6 text-center text-2xl font-bold">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          <li className="card"><span className="text-violet-400 font-bold">1.</span> Student submits a report with category, location and priority.</li>
          <li className="card"><span className="text-violet-400 font-bold">2.</span> Administrator reviews it and moves it to In Progress.</li>
          <li className="card"><span className="text-violet-400 font-bold">3.</span> Administrator marks it Resolved and the student sees the update.</li>
        </ol>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        CampusFix · Built for a cloud hackathon · Next.js, Supabase, Vercel
      </footer>
    </div>
  );
}
