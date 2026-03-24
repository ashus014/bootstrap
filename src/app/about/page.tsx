"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutPage() {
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

      <div className="pt-32 pb-16 px-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold text-white mb-6">
          About Snipshot
        </h1>
        <div className="space-y-4 text-zinc-400 leading-relaxed">
          <p>
            Turn your code into beautiful, shareable images. Paste or type directly in the
            styled window, choose from 30+ languages with syntax highlighting, and export
            as PNG or copy to your clipboard.
          </p>
          <p>
            Get one free export to try it out—no login required. Unlock unlimited exports
            with a one-time $2.99 purchase—no subscription, ever.
          </p>
          <p className="text-sm text-zinc-500">
            Built for developers who want to share code beautifully on social media,
            docs, and beyond.
          </p>
        </div>
      </div>
    </main>
  );
}
