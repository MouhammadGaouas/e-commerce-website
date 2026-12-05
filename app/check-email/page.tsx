import Link from "next/link";

export const metadata = {
  title: "Check your email | ModernStore",
  description: "Verify your email address to complete registration.",
};

export default function CheckEmailPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 sm:p-8 shadow-xl shadow-black/40">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-lg shadow-blue-500/20">
            ✉
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Check your email
          </h1>
          <p className="mt-1.5 text-sm text-neutral-400">
            We sent a verification link to your inbox.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">
            <p className="text-sm text-blue-200">
              Open your email and click the verification link to activate your
              account.
            </p>
          </div>

          <p className="text-sm text-neutral-400 text-center">
            Did not receive an email?{" "}
            <Link
              href="/resend-verification"
              className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              Resend verification email
            </Link>
          </p>

          <div className="mt-6 text-center">
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0a0a0c] px-4 py-2.5 text-sm font-medium text-neutral-300 hover:text-white hover:border-white/[0.16] transition-colors"
            >
              Already verified? Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
