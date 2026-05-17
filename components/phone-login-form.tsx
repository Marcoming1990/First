"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { getAuthErrorMessage } from "@/lib/auth-errors";

function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `+86${digits}`;
}

function isValidChinesePhone(phone: string): boolean {
  return /^1\d{10}$/.test(phone.replace(/\D/g, ""));
}

function formatDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 7)} ${digits.slice(7, 11)}`;
}

export default function PhoneLoginForm() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [devOtpFetched, setDevOtpFetched] = useState(false);
  const router = useRouter();

  const isDevMode = !!process.env.NEXT_PUBLIC_DEV_OTP_API;

  async function fetchOtpFromDevApi(phoneNumber: string) {
    try {
      const res = await fetch(`/api/dev-otp?phone=${encodeURIComponent(phoneNumber)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.otp) {
        setOtp(data.otp);
        setDevOtpFetched(true);
      }
    } catch {
      // silently fail — user can still enter OTP manually
    }
  }

  async function handleSendCode(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isValidChinesePhone(phone)) {
      setError("请输入正确的11位手机号");
      return;
    }

    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      phone: formatPhone(phone),
    });

    if (error) {
      setError(getAuthErrorMessage(error.message));
      setLoading(false);
      return;
    }

    setStep("otp");
    setLoading(false);
    startCountdown();

    if (isDevMode) {
      fetchOtpFromDevApi(formatPhone(phone));
    }
  }

  function startCountdown() {
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (otp.length < 4) {
      setError("请输入验证码");
      return;
    }

    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.verifyOtp({
      phone: formatPhone(phone),
      token: otp,
      type: "sms",
    });

    if (error) {
      setError(getAuthErrorMessage(error.message));
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="w-full max-w-sm rounded-lg border p-6 shadow-sm">
      <h1 className="mb-6 text-2xl font-bold">手机验证码登录</h1>

      {error && (
        <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {step === "phone" ? (
        <form onSubmit={handleSendCode}>
          <div className="mb-6">
            <label htmlFor="phone" className="mb-1 block text-sm font-medium">
              手机号
            </label>
            <div className="flex">
              <span className="inline-flex items-center rounded-l border border-r-0 bg-gray-50 px-3 text-sm text-gray-500">
                +86
              </span>
              <input
                id="phone"
                type="tel"
                required
                value={formatDisplay(phone)}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 11);
                  setPhone(digits);
                }}
                className="w-full rounded-r border px-3 py-2 text-sm outline-none focus:border-blue-500"
                placeholder="138 0013 8000"
                autoComplete="tel"
              />
            </div>
            <p className="mt-1 text-xs text-gray-400">
              {isDevMode
                ? "开发模式：不会发送真短信，验证码将自动填入"
                : "输入手机号，我们将发送短信验证码"}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "发送中..." : "发送验证码"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <input type="hidden" name="phone" value={phone} />

          <div className="mb-2">
            <label htmlFor="otp" className="mb-1 block text-sm font-medium">
              验证码
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              required
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
              }}
              className="w-full rounded border px-3 py-2 text-sm text-center text-lg tracking-[0.5em] outline-none focus:border-blue-500"
              placeholder="••••••"
              autoComplete="one-time-code"
            />
          </div>

          {devOtpFetched ? (
            <p className="mb-6 rounded bg-green-50 p-2 text-xs text-green-700">
              开发模式：验证码已自动填入，点击「登录」即可
            </p>
          ) : (
            <p className="mb-6 text-xs text-gray-400">
              验证码已发送至 +86 {formatDisplay(phone)}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "验证中..." : "登录"}
          </button>

          <button
            type="button"
            disabled={countdown > 0}
            onClick={handleSendCode}
            className="mt-3 w-full rounded border py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40"
          >
            {countdown > 0 ? `${countdown}s 后重新发送` : "重新发送验证码"}
          </button>
        </form>
      )}

      <div className="mt-6 space-y-2 text-center text-sm text-gray-500">
        <Link href="/auth/login" className="block text-blue-600 hover:underline">
          使用邮箱密码登录
        </Link>
      </div>
    </div>
  );
}
