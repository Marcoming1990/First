import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AuthButton from "@/components/auth-button";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    redirect("/auth/login");
  }

  return (
    <div>
      <header className="flex items-center justify-between border-b px-6 py-3">
        <span className="font-semibold">Dashboard</span>
        <AuthButton email={data.user.email ?? ""} />
      </header>
      {children}
    </div>
  );
}
