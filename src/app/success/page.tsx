"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { setPurchased } from "@/lib/usage";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const isDonation = searchParams.get("donation") === "1";
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      setError("Missing session ID");
      return;
    }

    fetch(`/api/verify-session?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (!isDonation && data.purchased) setPurchased();
          setStatus("success");
        } else {
          setStatus("error");
          setError(data.error || "Payment verification failed");
        }
      })
      .catch(() => {
        setStatus("error");
        setError("Failed to verify payment");
      });
  }, [sessionId, isDonation]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-zinc-950">
      <div className="w-full max-w-md text-center">
        {status === "loading" && (
          <>
            <Loader2 className="w-16 h-16 mx-auto mb-6 text-violet-500 animate-spin" />
            <h1 className="text-2xl font-semibold text-white mb-2">
              Verifying your purchase...
            </h1>
            <p className="text-zinc-400">Please wait a moment.</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Check className="w-10 h-10 text-emerald-500" />
            </div>
            <h1 className="text-2xl font-semibold text-white mb-2">
              {isDonation ? "Thank you for your support!" : "Thank you for your purchase!"}
            </h1>
            <p className="text-zinc-400 mb-8">
              {isDonation
                ? "Your generosity helps keep Snipshot running. We really appreciate it!"
                : "You now have unlimited exports. Create beautiful code images anytime."}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-900 font-medium rounded-xl hover:bg-zinc-100 transition-colors"
            >
              Back to app
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-amber-500/20 flex items-center justify-center">
              <span className="text-2xl">!</span>
            </div>
            <h1 className="text-2xl font-semibold text-white mb-2">
              Verification failed
            </h1>
            <p className="text-zinc-400 mb-8">{error}</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 text-white font-medium rounded-xl hover:bg-zinc-700 transition-colors"
            >
              Back to app
            </Link>
          </>
        )}
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-zinc-950">
          <Loader2 className="w-16 h-16 text-violet-500 animate-spin" />
        </main>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
