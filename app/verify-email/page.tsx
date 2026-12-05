import Link from "next/link";

export const metadata = {
  title: "Verify email | ModernStore",
  description: "Verify your email address to activate your account.",
};

export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const verified = searchParams.verified;
  const error = searchParams.error;
  const statusParam = searchParams.status;

  let status: string | null = null;
  if (verified === "true" || statusParam === "success") {
    status = "success";
  } else if (error === "expired" || statusParam === "expired") {
    status = "expired";
  } else if (error === "invalid" || statusParam === "invalid") {
    status = "invalid";
  } else if (error === "already_used" || statusParam === "already-used") {
    status = "already-used";
  }

  const statusConfig: Record<string, { title: string; message: string }> = {
    success: {
      title: "Email verified!",
      message: "Your email address has been verified. You can now sign in.",
    },
    expired: {
      title: "Verification link expired",
      message: "This verification link has expired. Request a new one below.",
    },
    invalid: {
      title: "Invalid verification link",
      message: "This verification link is invalid. Please request a new one.",
    },
    "already-used": {
      title: "Link already used",
      message: "This verification link has already been used.",
    },
  };

  const current = status ? statusConfig[status] : null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 sm:p-8 shadow-xl shadow-black/40">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-lg shadow-blue-500/20">
            ✔
          </div>
          {!current ? (
            <>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Verify email
              </h1>
              <p className="mt-1.5 text-sm text-neutral-400">
                Follow the verification link sent to your email address.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                {current.title}
              </h1>
              <p className="mt-1.5 text-sm text-neutral-400">
                {current.message}
              </p>
            </>
          )}
        </div>

        {current && current.title === "Email verified!" && (
          <div className="mb-6">
            <Link
              href="/sign-in"
              className="w-full rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e56000] focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              Go to sign in
            </Link>
          </div>
        )}

        {(status === "expired" || status === "invalid" || status === "already-used") && (
          <div className="mb-6">
            <Link
              href="/resend-verification"
              className="w-full rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e56000] focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              Resend verification email
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
