import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  if (!process.env.NEXT_PUBLIC_DEV_OTP_API) {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const phone = request.nextUrl.searchParams.get("phone");
  if (!phone) {
    return NextResponse.json({ error: "Missing phone" }, { status: 400 });
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("dev_otps")
    .select("otp")
    .eq("phone", phone)
    .gte("created_at", new Date(Date.now() - 60_000).toISOString())
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (!data) {
    return NextResponse.json({ error: "No OTP found" }, { status: 404 });
  }

  return NextResponse.json({ otp: data.otp });
}
