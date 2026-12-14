"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { ActionState } from "@/lib/actions";

type Props = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  mode: "login" | "register";
  configured?: boolean;
};

export default function AuthForm({ action, mode, configured = true }: Props) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, undefined);
  const isRegister = mode === "register";

  return (
    <form action={formAction} className="card space-y-4" noValidate>
      {!configured && (
        <p role="alert" className="rounded-lg bg-amber-500/10 p-3 text-sm text-amber-300">
          Supabase is not configured yet. Copy <code>.env.local.example</code> to <code>.env.local</code> and add your project values.
        </p>
      )}
      {isRegister && (
        <Field label="Full name" name="fullName" error={state?.fieldErrors?.fullName} />
      )}
      <Field label="Email" name="email" type="email" error={state?.fieldErrors?.email} />
      <Field label="Password" name="password" type="password" error={state?.fieldErrors?.password} />
      {isRegister && (
        <p className="text-xs text-slate-400">Min 8 characters, with an uppercase letter, a lowercase letter and a number.</p>
      )}
      {state?.error && <p role="alert" className="rounded-lg bg-rose-500/10 p-3 text-sm text-rose-300">{state.error}</p>}
      {state?.success && <p role="status" className="rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-300">{state.success}</p>}
      <button className="btn w-full" disabled={pending || !configured}>
        {pending ? "Please wait…" : isRegister ? "Create account" : "Log in"}
      </button>
      <p className="text-center text-sm text-slate-400">
        {isRegister ? <>Already have an account? <Link className="text-violet-300" href="/login">Log in</Link></> : <>New here? <Link className="text-violet-300" href="/register">Create an account</Link></>}
      </p>
    </form>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <input name={name} type={type} className="input" aria-invalid={!!error} />
      {error && <span className="text-xs text-rose-400">{error}</span>}
    </label>
  );
}
