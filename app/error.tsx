"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-[#FBEDE6]">
      <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-[32px] border border-[#F0E2DA] shadow-[0_12px_32px_rgba(74,15,58,0.07)] text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#D9D4F5] text-[#1A1416] mb-4">
          Qevoras Notice
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1416] mb-2 leading-tight">
          Oops!
        </h1>
        <p className="text-[#6B6468] text-sm sm:text-base mb-6 leading-relaxed">
          {process.env.NODE_ENV === "development" && error?.message
            ? error.message
            : "An unexpected error occurred."}
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#4A0F3A] hover:bg-[#5C1349] text-white font-medium transition-all shadow-[0_4px_14px_rgba(74,15,58,0.15)] active:scale-95 cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#FDF6F2] hover:bg-[#F0E2DA] text-[#1A1416] border border-[#F0E2DA] font-medium transition-all active:scale-95"
          >
            Return to Home
          </Link>
        </div>
        {process.env.NODE_ENV === "development" && error?.stack && (
          <pre className="mt-6 text-left p-4 bg-[#FDF6F2] rounded-2xl text-xs overflow-x-auto text-[#1A1416] border border-[#F0E2DA]">
            <code>{error.stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}
