import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h2 className="mb-4 text-2xl font-bold">Welcome</h2>
      <div className="rounded-lg border p-4">
        <p className="text-gray-600">
          Signed in as{" "}
          <span className="font-medium text-gray-900">
            {data.user?.email ?? "unknown"}
          </span>
        </p>
      </div>
    </main>
  );
}
