import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-[#FBEDE6]">
      <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-[32px] border border-[#F0E2DA] shadow-[0_12px_32px_rgba(74,15,58,0.07)] text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#D9D4F5] text-[#1A1416] mb-4">
          Qevoras Notice
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1416] mb-2 leading-tight">
          Page not found, <br />
          <span className="italic font-normal text-[#4A0F3A]">
            take a breath.
          </span>
        </h1>
        <p className="text-[#6B6468] text-sm sm:text-base mb-6 leading-relaxed">
          The requested page could not be found.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#4A0F3A] hover:bg-[#5C1349] text-white font-medium transition-all shadow-[0_4px_14px_rgba(74,15,58,0.15)] active:scale-95"
        >
          Return to Home
        </Link>
      </div>
    </main>
  );
}
