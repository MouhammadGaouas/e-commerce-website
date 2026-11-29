import React, { ReactNode } from "react";
import Link from "next/link";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex-1 min-h-[calc(100vh-4rem)] bg-[#0a0a0a] text-neutral-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Logo / Avatar "M" */}
        <div className="mb-6 flex flex-col items-center">
          <Link
            href="/"
            aria-label="Home"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00] text-white font-bold text-2xl shadow-lg shadow-orange-500/20 hover:bg-[#e56000] transition-colors"
          >
            M
          </Link>
        </div>

        {/* Auth Card */}
        <div className="w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
