"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    await authClient.requestPasswordReset(
      {
        email,
        redirectTo: `${window.location.origin}/reset-password`,
      },
      {
        onRequest: () => {
          setIsLoading(true);
          setError(null);
        },
        onSuccess: () => {
          setIsLoading(false);
          setSent(true);
        },
        onError: (ctx: { error: { message?: string } }) => {
          setIsLoading(false);
          setError(ctx.error.message || "Failed to send reset email.");
        },
      }
    );
  };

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

        {sent ? (
          <div className="w-full rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 sm:p-8 shadow-xl shadow-black/40 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
              Reset email sent
            </h1>
            <p className="text-sm text-neutral-400 mb-6">
              Check your inbox for a password reset link.
            </p>
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141417] px-4 py-2 text-sm font-medium text-neutral-300 hover:border-white/[0.16] hover:text-white transition-colors"
            >
              Back to sign in
            </Link>
          </div>
        ) : (
          <div className="w-full rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 sm:p-8 shadow-xl shadow-black/40">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Forgot password
              </h1>
              <p className="mt-1.5 text-sm text-neutral-400">
                Enter your email to reset your password.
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

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium uppercase tracking-wider text-neutral-300 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/[0.08] bg-[#0a0a0c] px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e56000] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#141417] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer shadow-sm shadow-orange-500/20"
              >
                {isLoading ? "Sending..." : "Send reset email"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-neutral-400">
              Remember your password?{" "}
              <Link
                href="/sign-in"
                className="font-medium text-orange-400 hover:text-orange-300 hover:underline transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
