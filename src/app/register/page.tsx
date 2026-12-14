import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { register } from "@/lib/actions";

export default function RegisterPage() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-ref")
  );

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <Link href="/" className="mb-6 text-center text-2xl font-bold">Campus<span className="text-violet-400">Fix</span></Link>
      <h1 className="mb-4 text-center text-xl font-semibold">Create a student account</h1>
      <AuthForm action={register} mode="register" configured={configured} />
      <p className="mt-4 text-center text-xs text-slate-500"><Link href="/">Back to home</Link></p>
    </main>
  );
}
