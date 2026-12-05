"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { PASSWORD_MIN_LENGTH } from "@/lib/constants";
import { Eye, EyeOff } from "lucide-react";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [reset, setReset] = useState(false);

  const token = searchParams.get("token") ?? "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError("Invalid or missing reset token.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < PASSWORD_MIN_LENGTH) {
      setError(`Password must be at least ${PASSWORD_MIN_LENGTH} characters long`);
      return;
    }

    setIsLoading(true);

    await authClient.resetPassword(
      {
        newPassword: password,
        token,
      },
      {
        onRequest: () => {
          setIsLoading(true);
          setError(null);
        },
        onSuccess: () => {
          setIsLoading(false);
          setReset(true);
        },
        onError: (ctx: { error: { message?: string } }) => {
          setIsLoading(false);
          setError(ctx.error.message || "Failed to reset password.");
        },
      }
    );
  };

  if (reset) {
    return (
      <div className="flex-1 min-h-[calc(100vh-4rem)] bg-[#0a0a0a] text-neutral-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md flex flex-col items-center">
          <div className="mb-6 flex flex-col items-center">
            <Link
              href="/"
              aria-label="Home"
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00] text-white font-bold text-2xl shadow-lg shadow-orange-500/20 hover:bg-[#e56000] transition-colors"
            >
              M
            </Link>
          </div>

          <div className="w-full rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 sm:p-8 shadow-xl shadow-black/40 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
              Password reset
            </h1>
            <p className="text-sm text-neutral-400 mb-6">
              Your password has been reset successfully.
            </p>
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141417] px-4 py-2 text-sm font-medium text-neutral-300 hover:border-white/[0.16] hover:text-white transition-colors"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-[calc(100vh-4rem)] bg-[#0a0a0a] text-neutral-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md flex flex-col items-center">
        <div className="mb-6 flex flex-col items-center">
          <Link
            href="/"
            aria-label="Home"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00] text-white font-bold text-2xl shadow-lg shadow-orange-500/20 hover:bg-[#e56000] transition-colors"
          >
            M
          </Link>
        </div>

        <div className="w-full rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 sm:p-8 shadow-xl shadow-black/40">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Reset password
            </h1>
            <p className="mt-1.5 text-sm text-neutral-400">
              Enter your new password below.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                New password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Confirm password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !token}
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Resetting..." : "Reset password"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Didn&apos;t receive an email?{" "}
            <Link
              href="/forgot-password"
              className="font-medium text-blue-400 hover:text-blue-300 transition"
            >
              Request again
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
