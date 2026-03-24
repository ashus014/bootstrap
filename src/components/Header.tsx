"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Download, Copy, Heart } from "lucide-react";

interface HeaderProps {
  onExportPng: () => void;
  onExportCopy: () => void;
  isExporting?: boolean;
}

export function Header({
  onExportPng,
  onExportCopy,
  isExporting,
}: HeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-8 bg-zinc-950/90 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="flex items-center gap-2.5">
        <span className="text-lg font-semibold text-white tracking-tight">Snipshot</span>
        <span className="hidden sm:inline text-sm text-zinc-500">— Code to image</span>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <Link
          href="/about"
          className="text-[13px] text-zinc-400 hover:text-white transition-colors"
        >
          About
        </Link>
        <Link
          href="/support"
          className="flex items-center gap-1.5 text-[13px] text-zinc-400 hover:text-rose-400 transition-colors"
        >
          <Heart className="w-3.5 h-3.5" />
          Support
        </Link>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2.5 bg-white text-zinc-900 hover:bg-zinc-100 text-sm font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Export Image
            <ChevronDown className={`w-4 h-4 opacity-70 transition-transform ${showDropdown ? "rotate-180" : ""}`} />
          </button>
          {showDropdown && (
            <div className="absolute right-0 mt-2 py-1.5 w-44 bg-zinc-900 border border-white/10 rounded-xl shadow-xl overflow-hidden">
              <button
                onClick={() => {
                  onExportPng();
                  setShowDropdown(false);
                }}
                disabled={isExporting}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-left text-zinc-300 hover:bg-white/5 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                Download PNG
              </button>
              <button
                onClick={() => {
                  onExportCopy();
                  setShowDropdown(false);
                }}
                disabled={isExporting}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-left text-zinc-300 hover:bg-white/5 disabled:opacity-50"
              >
                <Copy className="w-4 h-4" />
                Copy to Clipboard
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
