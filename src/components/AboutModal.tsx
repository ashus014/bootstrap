"use client";

import { X } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg mx-4 bg-zinc-950 border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-semibold text-white mb-4">
            About Snipshot
          </h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            Turn your code into beautiful, shareable images. Paste or type directly in the
            styled window, choose from 30+ languages with syntax highlighting, and export
            as PNG or copy to your clipboard.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-4">
            Get one free export to try it out—no login required. Unlock unlimited exports
            with a one-time $2.99 purchase—no subscription, ever.
          </p>
          <p className="text-sm text-zinc-500">
            Built for developers who want to share code beautifully on social media,
            docs, and beyond.
          </p>
        </div>
      </div>
    </div>
  );
}
