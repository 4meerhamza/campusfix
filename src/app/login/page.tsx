import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { login } from "@/lib/actions";

export default function LoginPage() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-ref")
  );

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <Link href="/" className="mb-6 text-center text-2xl font-bold">Campus<span className="text-violet-400">Fix</span></Link>
      <h1 className="mb-4 text-center text-xl font-semibold">Log in to your account</h1>
      <AuthForm action={login} mode="login" configured={configured} />
    </main>
  );
}
