import Link from "next/link";
import { logout } from "@/lib/actions";

export default function AppShell({ children, role, name }: { children: React.ReactNode; role: "student" | "admin"; name: string }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-navy-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href={role === "admin" ? "/admin" : "/dashboard"} className="text-lg font-bold">Campus<span className="text-violet-400">Fix</span></Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            {role === "student" ? (
              <>
                <Link className="btn-ghost" href="/dashboard">My issues</Link>
                <Link className="btn-ghost" href="/dashboard/issues/new">Report issue</Link>
              </>
            ) : (
              <>
                <Link className="btn-ghost" href="/admin">Admin dashboard</Link>
                <Link className="btn-ghost" href="/admin/issues">All issues</Link>
              </>
            )}
            <span className="hidden text-slate-400 sm:inline">{name} · {role}</span>
            <form action={logout}><button className="btn-ghost">Log out</button></form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
