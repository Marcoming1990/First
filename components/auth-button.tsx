"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthButton({ email }: { email: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSignOut() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-gray-600">{email}</span>
      <button
        onClick={handleSignOut}
        disabled={loading}
        className="rounded border px-4 py-1.5 text-sm hover:bg-gray-100 disabled:opacity-50"
      >
        {loading ? "Signing out..." : "Sign Out"}
      </button>
    </div>
  );
}
