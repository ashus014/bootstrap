"use client";

import { useRef, useEffect, useState } from "react";
import Prism from "prismjs";
// Load in dependency order: clike, markup, markup-templating (for php/jsx), then language-specific
import "prismjs/components/prism-clike";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-markup-templating";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-java";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-php";
import "prismjs/components/prism-kotlin";
import "prismjs/components/prism-dart";
import "prismjs/components/prism-scala";
import "prismjs/components/prism-markdown";
import "prismjs/components/prism-swift";
import "prismjs/components/prism-python";
import "prismjs/components/prism-go";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-ruby";
import "prismjs/components/prism-perl";
import "prismjs/components/prism-lua";
import "prismjs/components/prism-r";
import "prismjs/components/prism-css";
import "prismjs/components/prism-scss";
import "prismjs/components/prism-json";
import "prismjs/components/prism-yaml";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-powershell";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-graphql";
import "prismjs/components/prism-docker";
import "prismjs/components/prism-ini";
import "prismjs/components/prism-regex";
import clsx from "clsx";

const SKY_GRADIENT =
  "linear-gradient(135deg, #eff6ff 0%, #dbeafe 40%, #e0e7ff 100%)";

/** `sky` = Blue UI label; avoid id `blue` (conflicts with Tailwind / tooling parsing `bg-blue-*`) */
const THEME_GRADIENTS: Record<string, string> = {
  purple: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 40%, #fce7f3 100%)",
  sky: SKY_GRADIENT,
  green: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 40%, #d1fae5 100%)",
  orange: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 40%, #fed7aa 100%)",
  blue: SKY_GRADIENT,
};

const LANGUAGES: Record<string, string> = {
  swift: "swift",
  javascript: "javascript",
  typescript: "typescript",
  tsx: "tsx",
  python: "python",
  css: "css",
  scss: "scss",
  json: "json",
  bash: "bash",
  jsx: "jsx",
  go: "go",
  rust: "rust",
  ruby: "ruby",
  java: "java",
  c: "c",
  csharp: "csharp",
  cpp: "cpp",
  php: "php",
  kotlin: "kotlin",
  scala: "scala",
  sql: "sql",
  html: "markup",
  yaml: "yaml",
  markdown: "markdown",
  lua: "lua",
  dart: "dart",
  powershell: "powershell",
  graphql: "graphql",
  docker: "dockerfile",
  ini: "ini",
  regex: "regex",
  perl: "perl",
  r: "r",
  xml: "xml",
};

interface CodePreviewProps {
  code: string;
  onCodeChange: (code: string) => void;
  fileName: string;
  onFileNameChange: (name: string) => void;
  language: string;
  showLineNumbers: boolean;
  darkMode: boolean;
  showBackground: boolean;
  padding: number;
  theme?: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
  isExporting?: boolean;
  canvasWidth?: number;
  onCanvasWidthChange?: (width: number) => void;
}

const PLACEHOLDER = "// Paste or type your code here...";

/** Match CodePreview + globals.css: text-[14px] line-height 1.65, p-5 vertical padding */
const EDITOR_LINE_HEIGHT_PX = 14 * 1.65;
const EDITOR_VERTICAL_PAD_PX = 40;
const MIN_EDITOR_HEIGHT_PX = 220;

export function CodePreview({
  code,
  onCodeChange,
  fileName,
  onFileNameChange,
  language,
  showLineNumbers,
  darkMode,
  showBackground,
  padding,
  theme = "purple",
  containerRef,
  isExporting = false,
  canvasWidth = 720,
  onCanvasWidthChange,
}: CodePreviewProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const [highlightedCode, setHighlightedCode] = useState("");

  useEffect(() => {
    const lang = LANGUAGES[language] || "javascript";
    const grammar = Prism.languages[lang] || Prism.languages.javascript;
    const highlighted = Prism.highlight(
      code || PLACEHOLDER,
      grammar,
      lang
    );
    setHighlightedCode(highlighted);
  }, [code, language]);

  const lines = (code || "").split("\n");
  const lineCount = lines.length || 1;
  /** Must match gutter + gap so caret aligns with code when line numbers are on */
  const gutterDigits = Math.max(2, String(lineCount).length);

  const idealEditorHeight = Math.ceil(
    lineCount * EDITOR_LINE_HEIGHT_PX + EDITOR_VERTICAL_PAD_PX
  );
  /** Tall snippets extend the page; no inner vertical scrollbar */
  const editorHeight = Math.max(MIN_EDITOR_HEIGHT_PX, idealEditorHeight);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = (e.target as HTMLTextAreaElement).selectionStart;
      const end = (e.target as HTMLTextAreaElement).selectionEnd;
      const newCode = code.slice(0, start) + "  " + code.slice(end);
      onCodeChange(newCode);
      requestAnimationFrame(() => {
        textareaRef.current?.setSelectionRange(start + 2, start + 2);
      });
    }
  };

  const handleScroll = () => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
      preRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleResizeStart = (e: React.MouseEvent, side: "left" | "right") => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = canvasWidth;
    const minW = 500;
    const maxW = 1200;

    const onMouseMove = (e: MouseEvent) => {
      const delta = side === "right" ? e.clientX - startX : startX - e.clientX;
      const newWidth = Math.min(maxW, Math.max(minW, startWidth + delta));
      onCanvasWidthChange?.(newWidth);
    };
    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    document.body.style.cursor = "ew-resize";
    document.body.style.userSelect = "none";
  };

  return (
    <div className="flex w-full min-w-0 justify-center">
      <div
        ref={containerRef as React.RefObject<HTMLDivElement>}
        className={clsx(
          "relative shrink-0 overflow-hidden transition-all duration-300 box-border",
          showBackground && "rounded-2xl"
        )}
        style={{
          padding: showBackground ? padding : 0,
          background: showBackground
            ? (THEME_GRADIENTS[theme] ?? THEME_GRADIENTS.purple)
            : "transparent",
          width: canvasWidth,
          minWidth: Math.min(520, canvasWidth),
          maxWidth: canvasWidth,
          boxShadow: showBackground ? "0 25px 50px -12px rgba(0,0,0,0.15)" : "none",
        }}
      >
      <div
        className={clsx(
          "w-full rounded-xl overflow-hidden transition-colors border",
          "shadow-[0_8px_30px_rgb(0,0,0,0.3)]",
          darkMode ? "bg-[#1a1a1a] border-zinc-800" : "bg-white border-zinc-200"
        )}
      >
        {/* macOS window controls + editable title */}
        <div
          className={clsx(
            "relative flex items-center justify-between px-4 py-2.5 border-b min-h-[36px]",
            darkMode ? "border-white/[0.06] bg-white/[0.02]" : "border-zinc-200/80 bg-zinc-50/50"
          )}
        >
          <div className="flex gap-[6px] shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] shadow-sm" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e] shadow-sm" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840] shadow-sm" />
          </div>
          <input
            type="text"
            value={fileName}
            onChange={(e) => onFileNameChange(e.target.value)}
            disabled={isExporting}
            className={clsx(
              "absolute left-1/2 -translate-x-1/2 w-2/3 max-w-[200px] px-2 py-0.5",
              "text-[11px] font-medium text-center tracking-tight rounded",
              "bg-transparent border border-transparent hover:border-white/10 focus:border-white/20",
              "outline-none focus:outline-none",
              darkMode ? "text-zinc-500 placeholder-zinc-600" : "text-zinc-500 placeholder-zinc-400"
            )}
            placeholder="Untitled"
          />
          <div className="w-10 shrink-0" aria-hidden />
        </div>

        {/* Grows with content; use page scroll — no inner vertical scrollbar */}
        <div
          className="relative code-preview min-h-[220px] overflow-hidden shrink-0 transition-[height] duration-200 ease-out"
          style={{ height: editorHeight }}
        >
          <pre
            ref={preRef}
            className={clsx(
              "absolute inset-0 p-5 font-mono text-[14px] overflow-hidden pointer-events-none code-editor-overlay code-editor-overlay-x",
              darkMode ? "text-zinc-300" : "text-zinc-700"
            )}
          >
            {showLineNumbers ? (
              <code className="flex gap-4 items-start">
                <span
                  className="select-none text-right text-zinc-500/80 flex-shrink-0 tabular-nums"
                  style={{ minWidth: `${gutterDigits}ch`, width: `${gutterDigits}ch` }}
                >
                  {Array.from({ length: lineCount }, (_, i) => (
                    <span key={i}>{i + 1}{"\n"}</span>
                  ))}
                </span>
                <span
                  dangerouslySetInnerHTML={{ __html: highlightedCode }}
                  className={clsx(
                    "block flex-1 min-w-0",
                    isExporting ? "overflow-x-hidden" : "overflow-x-auto"
                  )}
                />
              </code>
            ) : (
              <code dangerouslySetInnerHTML={{ __html: highlightedCode }} className="block" />
            )}
          </pre>
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => onCodeChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            readOnly={isExporting}
            tabIndex={isExporting ? -1 : 0}
            aria-hidden={isExporting}
            spellCheck={false}
            className={clsx(
              "absolute inset-0 w-full min-w-full font-mono resize-none overflow-x-auto overflow-y-hidden",
              "bg-transparent border-0 outline-none caret-zinc-300",
              "text-transparent selection:bg-white/20 selection:text-transparent",
              "focus:outline-none focus:ring-0 whitespace-pre",
              "code-editor-overlay code-editor-overlay-x",
              showLineNumbers ? "pt-5 pr-5 pb-5" : "p-5",
              isExporting && "pointer-events-none caret-transparent"
            )}
            style={{
              fontFamily: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
              fontSize: 14,
              lineHeight: 1.65,
              ...(showLineNumbers && {
                paddingLeft: `calc(1.25rem + ${gutterDigits}ch + 1rem)`,
              }),
            }}
          />
        </div>
      </div>

      {/* Resize handles */}
      {showBackground && onCanvasWidthChange && (
        <>
          <div
            role="button"
            tabIndex={0}
            data-export-exclude="true"
            onMouseDown={(e) => handleResizeStart(e, "left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-16 rounded-full bg-white/70 cursor-ew-resize hover:bg-white shadow-sm transition-all flex items-center justify-center"
          />
          <div
            role="button"
            tabIndex={0}
            data-export-exclude="true"
            onMouseDown={(e) => handleResizeStart(e, "right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-16 rounded-full bg-white/70 cursor-ew-resize hover:bg-white shadow-sm transition-all flex items-center justify-center"
          />
        </>
      )}
      </div>
    </div>
  );
}
