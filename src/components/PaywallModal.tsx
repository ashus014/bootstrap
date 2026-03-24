"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPurchase: () => void;
  remainingFree: number;
}

export function PaywallModal({
  isOpen,
  onClose,
  onPurchase,
  remainingFree,
}: PaywallModalProps) {
  const [purchasing, setPurchasing] = useState(false);

  if (!isOpen) return null;

  const handlePurchase = async () => {
    setPurchasing(true);
    try {
      await onPurchase();
      // Note: onPurchase redirects to Stripe, so onClose may not run
    } finally {
      setPurchasing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md mx-4 bg-zinc-950 border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-semibold text-white mb-2">
            Unlock Unlimited Exports
          </h2>
          <p className="text-zinc-400 mb-6">
            You&apos;ve used your one free export. Purchase once to unlock
            unlimited beautiful code images.
          </p>

          {remainingFree === 0 && (
            <p className="text-sm text-amber-500/90 mb-4">
              Your free trial has been used. Purchase to continue exporting.
            </p>
          )}

          <button
            onClick={handlePurchase}
            disabled={purchasing}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-700 hover:to-rose-700 text-white font-medium transition-colors disabled:opacity-50"
          >
            {purchasing ? "Redirecting to checkout..." : "One-time purchase — $2.99"}
          </button>

          <p className="text-xs text-zinc-500 mt-4 text-center">
            One-time purchase. No subscription. Own it forever.
          </p>
        </div>
      </div>
    </div>
  );
}
