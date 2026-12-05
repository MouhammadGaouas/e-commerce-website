import Link from "next/link";
import ResendForm from "./ResendForm";

export const metadata = {
  title: "Resend verification | ModernStore",
  description: "Request a new email verification link.",
};

export default function ResendVerificationPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const prefillEmail = searchParams.email ?? "";

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 sm:p-8 shadow-xl shadow-black/40">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-lg shadow-blue-500/20">
            ⟳
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Resend verification
          </h1>
          <p className="mt-1.5 text-sm text-neutral-400">
            Enter your email to receive a new verification link.
          </p>
        </div>

        <ResendForm
          defaultEmail={
            typeof prefillEmail === "string" ? prefillEmail : undefined
          }
        />

        <div className="mt-6 text-center">
          <Link
            href="/sign-in"
            className="text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
          >
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
