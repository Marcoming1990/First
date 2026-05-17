import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-bold">Welcome</h1>
      <p className="text-gray-600">Next.js + Supabase App</p>
      <div className="flex gap-4">
        <Link
          href="/auth/login"
          className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
        >
          Sign In
        </Link>
        <Link
          href="/auth/signup"
          className="rounded border border-gray-300 px-6 py-2 hover:bg-gray-100"
        >
          Sign Up
        </Link>
      </div>
    </main>
  );
}
