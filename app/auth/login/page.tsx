import Link from "next/link";
import LoginForm from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <LoginForm />
      <div className="text-center text-sm text-gray-500">
        <Link href="/auth/phone-login" className="text-blue-600 hover:underline">
          使用手机验证码登录
        </Link>
      </div>
    </main>
  );
}
