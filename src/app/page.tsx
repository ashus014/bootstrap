"use client";

import { useState, useRef, useCallback } from "react";
import { flushSync } from "react-dom";
import { toPng } from "html-to-image";
import { Header } from "@/components/Header";
import { CodePreview } from "@/components/CodePreview";
import { ControlPanel } from "@/components/ControlPanel";
import { PaywallModal } from "@/components/PaywallModal";
import {
  canExport,
  getRemainingFreeExports,
  recordFreeExport,
  setPurchased,
  hasPurchased,
} from "@/lib/usage";

const DEFAULT_CODE = `import SwiftUI

struct ContentView: View {
    var body: some View {
        VStack {
            Text("Hello, World!")
                .font(.title)
                .foregroundColor(.primary)
        }
        .padding()
    }
}`;

export default function Home() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [language, setLanguage] = useState("swift");
  const [showBackground, setShowBackground] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [showLineNumbers, setShowLineNumbers] = useState(false);
  const [padding, setPadding] = useState(64);
  const [theme, setTheme] = useState("purple");
  const [showPaywall, setShowPaywall] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [canvasWidth, setCanvasWidth] = useState(720);
  const [fileName, setFileName] = useState("Untitled-1");

  const containerRef = useRef<HTMLDivElement | null>(null);

  const performExport = useCallback(async () => {
    const node = containerRef.current;
    if (!node) return null;
    await new Promise<void>((r) => requestAnimationFrame(() => r()));
    const w = Math.max(1, Math.round(node.offsetWidth));
    const h = Math.max(1, Math.round(node.offsetHeight));
    return toPng(node, {
      width: w,
      height: h,
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: showBackground ? undefined : "#1e1e1e",
      style: {
        transform: "none",
        width: `${w}px`,
        height: `${h}px`,
        margin: "0",
        overflow: "hidden",
        boxSizing: "border-box",
      },
      filter: (el) => {
        if (el instanceof HTMLElement && el.dataset.exportExclude === "true") {
          return false;
        }
        return true;
      },
    });
  }, [showBackground]);

  const handleExportPng = useCallback(async () => {
    if (!canExport()) {
      setShowPaywall(true);
      return;
    }
    flushSync(() => setIsExporting(true));
    try {
      const dataUrl = await performExport();
      if (dataUrl) {
        const link = document.createElement("a");
        const safeName = fileName.replace(/[^a-zA-Z0-9-_]/g, "_") || "code-image";
        link.download = `${safeName}-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();
        if (!hasPurchased()) recordFreeExport();
      }
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setIsExporting(false);
    }
  }, [performExport]);

  const handleExportCopy = useCallback(async () => {
    if (!canExport()) {
      setShowPaywall(true);
      return;
    }
    flushSync(() => setIsExporting(true));
    try {
      const dataUrl = await performExport();
      if (dataUrl) {
        const blob = await fetch(dataUrl).then((r) => r.blob());
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob }),
        ]);
        if (!hasPurchased()) recordFreeExport();
      }
    } catch (err) {
      console.error("Copy failed:", err);
    } finally {
      setIsExporting(false);
    }
  }, [performExport]);

  const handlePurchase = async () => {
    try {
      const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          successUrl: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl: baseUrl,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setShowPaywall(false);
        // Stripe not configured - demo mode
        if (res.status === 501) {
          setPurchased();
          alert("Demo mode: Purchase simulated. In production, add STRIPE_SECRET_KEY and STRIPE_PRICE_ID.");
        } else {
          alert(data.error || "Checkout failed. Please try again.");
        }
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setShowPaywall(false);
      alert("Checkout failed. Please try again.");
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Header
        onExportPng={handleExportPng}
        onExportCopy={handleExportCopy}
        isExporting={isExporting}
      />

      <div className="flex-1 pt-24 pb-40 flex flex-col items-center justify-center px-4 sm:px-6">
        <div className="flex items-center justify-center w-full">
          <CodePreview
            code={code}
            onCodeChange={setCode}
            fileName={fileName}
            onFileNameChange={setFileName}
            language={language}
            showLineNumbers={showLineNumbers}
            darkMode={darkMode}
            showBackground={showBackground}
            padding={padding}
            theme={theme}
            containerRef={containerRef}
            isExporting={isExporting}
            canvasWidth={canvasWidth}
            onCanvasWidthChange={setCanvasWidth}
          />
        </div>
      </div>

      <ControlPanel
        showBackground={showBackground}
        setShowBackground={setShowBackground}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showLineNumbers={showLineNumbers}
        setShowLineNumbers={setShowLineNumbers}
        padding={padding}
        setPadding={setPadding}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />

      <PaywallModal
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
        onPurchase={handlePurchase}
        remainingFree={getRemainingFreeExports()}
      />
    </main>
  );
}
