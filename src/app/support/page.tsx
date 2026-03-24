"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ArrowLeft, Loader2 } from "lucide-react";

const PRESET_AMOUNTS = [5, 10, 25, 50];

export default function SupportPage() {
  const [amount, setAmount] = useState(5);
  const [customAmount, setCustomAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedAmount = customAmount ? parseFloat(customAmount) || 5 : amount;
  const displayAmount = customAmount ? (parseFloat(customAmount) || 5) : amount;

  const handleDonate = async () => {
    const amt = customAmount ? parseFloat(customAmount) : amount;
    if (!amt || amt < 1) {
      alert("Please enter at least $1.");
      return;
    }
    if (amt > 500) {
      alert("Maximum amount is $500.");
      return;
    }

    setLoading(true);
    try {
      const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amt,
          successUrl: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}&donation=1`,
          cancelUrl: `${baseUrl}/support`,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setLoading(false);
        if (res.status === 501) {
          alert("Demo mode: Add STRIPE_SECRET_KEY to enable donations.");
        } else {
          alert(data.error || "Donation failed. Please try again.");
        }
      }
    } catch (err) {
      console.error("Donation error:", err);
      setLoading(false);
      alert("Donation failed. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950">
      <header className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-8 bg-zinc-950/90 backdrop-blur-xl border-b border-white/[0.06]">
        <Link
          href="/"
          className="text-lg font-semibold text-white tracking-tight hover:text-zinc-300 transition-colors"
        >
          Snipshot
        </Link>
        <Link
          href="/"
          className="flex items-center gap-2 text-[13px] text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
      </header>

      <div className="pt-32 pb-16 px-6 flex flex-col items-center">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center">
              <Heart className="w-8 h-8 text-rose-500" />
            </div>
          </div>
          <h1 className="text-2xl font-semibold text-white text-center mb-2">
            Support the Developer
          </h1>
          <p className="text-zinc-400 text-center mb-8">
            Snipshot is free to use. If it helps you, consider sending a coffee or two. Every bit helps!
          </p>

          <div className="space-y-6">
            <div>
              <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-medium mb-3">
                Choose amount
              </p>
              <div className="flex flex-wrap gap-2">
                {PRESET_AMOUNTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => {
                      setAmount(a);
                      setCustomAmount("");
                    }}
                    className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                      !customAmount && amount === a
                        ? "bg-rose-500 text-white"
                        : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-600/50"
                    }`}
                  >
                    ${a}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-medium mb-2">
                Or enter custom amount ($1–$500)
              </p>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">
                  $
                </span>
                <input
                  type="number"
                  min={1}
                  max={500}
                  step={0.5}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="5"
                  className="w-full pl-8 pr-4 py-3 rounded-lg bg-zinc-800 border border-zinc-600/50 text-white placeholder-zinc-500 outline-none focus:border-rose-500/50"
                />
              </div>
            </div>

            <button
              onClick={handleDonate}
              disabled={loading || displayAmount < 1}
              className="w-full flex items-center justify-center gap-2 py-4 bg-rose-500 hover:bg-rose-600 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4" />
                  Donate ${displayAmount}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
