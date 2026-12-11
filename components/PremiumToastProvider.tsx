"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Crown, Smartphone, X } from "lucide-react";

interface ToastState {
  title: string;
  message: string;
  badge: string;
  kind: "pro" | "playstore";
}

interface PremiumToastContextValue {
  showPremiumToast: (featureName?: string) => void;
  showPlayStoreToast: () => void;
}

const PremiumToastContext = createContext<PremiumToastContextValue | null>(null);

export function usePremiumToast(): PremiumToastContextValue {
  const ctx = useContext(PremiumToastContext);
  if (!ctx) {
    throw new Error(
      "usePremiumToast must be used within a PremiumToastProvider"
    );
  }
  return ctx;
}

export function PremiumToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setToast(null);
  }, []);

  const triggerToast = useCallback((next: ToastState) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setToast(next);
    timerRef.current = window.setTimeout(() => {
      setToast(null);
      timerRef.current = null;
    }, 3800);
  }, []);

  const showPremiumToast = useCallback(
    (featureName = "Google Drive QR") => {
      triggerToast({
        title: "Coming in Qevoras Pro",
        message: `${featureName} is coming soon in the Premium / Pro version.`,
        badge: "PRO",
        kind: "pro",
      });
    },
    [triggerToast]
  );

  const showPlayStoreToast = useCallback(() => {
    triggerToast({
      title: "Coming Soon on Google Play",
      message:
        "Qevoras for Android is launching soon on the Google Play Store. Enjoy the Live Web Studio in the meantime!",
      badge: "SOON",
      kind: "playstore",
    });
  }, [triggerToast]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <PremiumToastContext.Provider
      value={{ showPremiumToast, showPlayStoreToast }}
    >
      {children}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-7 left-1/2 -translate-x-1/2 z-[115] w-[calc(100%-32px)] max-w-md bg-[#1d1a1c] text-white rounded-[16px] px-4 py-3.5 shadow-[0_20px_54px_rgba(29,26,28,0.38)] border border-white/15 flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-[10px] bg-[#f39419]/20 border border-[#f39419]/40 flex items-center justify-center shrink-0 mt-0.5">
            {toast.kind === "playstore" ? (
              <Smartphone className="w-4 h-4 text-[#f7c325]" aria-hidden="true" />
            ) : (
              <Crown className="w-4 h-4 text-[#f7c325]" aria-hidden="true" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight text-white">
                {toast.title}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#f39419] text-white">
                {toast.badge}
              </span>
            </div>
            <p className="text-xs text-white/80 leading-relaxed mt-0.5">
              {toast.message}
            </p>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss notification"
            className="w-7 h-7 rounded-full hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </PremiumToastContext.Provider>
  );
}
