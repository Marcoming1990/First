import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/middleware";

// Match all protected routes
// Add patterns here as your app grows: "/dashboard/:path*", "/settings/:path*", "/admin/:path*"
export const config = {
  matcher: ["/dashboard/:path*"],
};

export async function middleware(request: NextRequest) {
  // Allow callback routes through — they handle their own auth logic
  if (request.nextUrl.pathname.startsWith("/auth/")) {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  const supabase = createClient(request, response);

  // Token refresh may modify request/response cookies — durable across requests
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return response;
}
