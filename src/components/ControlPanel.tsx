"use client";

import * as Switch from "@radix-ui/react-switch";
import * as Select from "@radix-ui/react-select";
import clsx from "clsx";

/** Hex swatches — avoid Tailwind `bg-blue-*` on the Blue row (can confuse JIT / layout). Id `sky` = "Blue". */
const THEMES = [
  { id: "purple", name: "Purple", dot: "#a855f7" },
  { id: "sky", name: "Blue", dot: "#3b82f6" },
  { id: "green", name: "Green", dot: "#22c55e" },
  { id: "orange", name: "Orange", dot: "#f97316" },
] as const;

const LANGUAGES = [
  { value: "swift", label: "Swift" },
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "tsx", label: "TSX" },
  { value: "python", label: "Python" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "ruby", label: "Ruby" },
  { value: "java", label: "Java" },
  { value: "c", label: "C" },
  { value: "cpp", label: "C++" },
  { value: "csharp", label: "C#" },
  { value: "php", label: "PHP" },
  { value: "kotlin", label: "Kotlin" },
  { value: "scala", label: "Scala" },
  { value: "dart", label: "Dart" },
  { value: "lua", label: "Lua" },
  { value: "r", label: "R" },
  { value: "perl", label: "Perl" },
  { value: "css", label: "CSS" },
  { value: "scss", label: "SCSS" },
  { value: "json", label: "JSON" },
  { value: "yaml", label: "YAML" },
  { value: "sql", label: "SQL" },
  { value: "graphql", label: "GraphQL" },
  { value: "bash", label: "Bash" },
  { value: "powershell", label: "PowerShell" },
  { value: "jsx", label: "JSX" },
  { value: "html", label: "HTML" },
  { value: "xml", label: "XML" },
  { value: "markdown", label: "Markdown" },
  { value: "docker", label: "Dockerfile" },
  { value: "ini", label: "INI" },
  { value: "regex", label: "Regex" },
];

const PADDINGS = [16, 32, 64, 128];

interface ControlPanelProps {
  showBackground: boolean;
  setShowBackground: (v: boolean) => void;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  showLineNumbers: boolean;
  setShowLineNumbers: (v: boolean) => void;
  padding: number;
  setPadding: (v: number) => void;
  language: string;
  setLanguage: (v: string) => void;
  theme: string;
  setTheme: (v: string) => void;
}

export function ControlPanel({
  showBackground,
  setShowBackground,
  darkMode,
  setDarkMode,
  showLineNumbers,
  setShowLineNumbers,
  padding,
  setPadding,
  language,
  setLanguage,
  theme,
  setTheme,
}: ControlPanelProps) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-zinc-900 border border-zinc-700/80 border-b-0 rounded-t-2xl rounded-b-none shadow-2xl max-w-[95vw]">
      {/* Theme */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] text-zinc-500 uppercase tracking-widest font-medium">
          Theme
        </span>
        <Select.Root
          value={
            theme === "blue"
              ? "sky"
              : theme || "purple"
          }
          onValueChange={setTheme}
        >
          <Select.Trigger className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-600/50 hover:border-zinc-500 text-zinc-200 outline-none cursor-pointer w-[7.75rem] shrink-0">
            <div
              className="w-3.5 h-3.5 rounded-full shrink-0"
              style={{
                backgroundColor:
                  THEMES.find((t) => t.id === (theme === "blue" ? "sky" : theme))?.dot ??
                  "#a855f7",
              }}
            />
            <span className="text-[13px] text-left flex-1 min-w-0 truncate">
              <Select.Value placeholder="Purple" />
            </span>
            <Select.Icon className="ml-1 shrink-0 opacity-60" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={6}
              collisionPadding={12}
              className="bg-zinc-800 border border-zinc-600 rounded-xl overflow-hidden z-[9999]"
            >
              <Select.Viewport className="p-1">
                {THEMES.map((t) => (
                  <Select.Item
                    key={t.id}
                    value={t.id}
                    textValue={t.name}
                    className="flex items-center gap-2 px-4 py-2 cursor-pointer rounded-md outline-none data-[highlighted]:bg-white/5"
                  >
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: t.dot }}
                    />
                    <Select.ItemText>{t.name}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      {/* Background toggle */}
      <Toggle
        label="Background"
        checked={showBackground}
        onCheckedChange={setShowBackground}
      />

      {/* Dark mode toggle */}
      <Toggle
        label="Dark mode"
        checked={darkMode}
        onCheckedChange={setDarkMode}
      />

      {/* Line numbers toggle */}
      <Toggle
        label="Line numbers"
        checked={showLineNumbers}
        onCheckedChange={setShowLineNumbers}
      />

      {/* Padding */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] text-zinc-500 uppercase tracking-widest font-medium">
          Padding
        </span>
        <div className="flex rounded-lg overflow-hidden bg-zinc-800 border border-zinc-600/50">
          {PADDINGS.map((p) => (
            <button
              key={p}
              onClick={() => setPadding(p)}
              className={clsx(
                "px-3 py-2 text-[13px] font-medium transition-all",
                padding === p
                  ? "bg-zinc-600 text-white"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700/50"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] text-zinc-500 uppercase tracking-widest font-medium">
          Language
        </span>
        <Select.Root value={language || "swift"} onValueChange={setLanguage}>
          <Select.Trigger className="flex items-center gap-2 px-3 py-2 min-w-[140px] rounded-lg bg-zinc-800 border border-zinc-600/50 hover:border-zinc-500 text-zinc-200 outline-none text-left cursor-pointer text-[13px]">
            <span className="flex-1 text-left">{LANGUAGES.find((l) => l.value === language)?.label ?? "Swift"}</span>
            <Select.Icon className="opacity-60 shrink-0" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              side="top"
              sideOffset={6}
              collisionPadding={12}
              className="bg-zinc-800 border border-zinc-600 rounded-xl overflow-hidden z-[9999]"
            >
              <Select.Viewport className="max-h-[280px] overflow-y-auto p-1">
                {LANGUAGES.map((l) => (
                  <Select.Item
                    key={l.value}
                    value={l.value}
                    textValue={l.label}
                    className="relative flex items-center px-4 py-2 cursor-pointer rounded-md outline-none data-[highlighted]:bg-white/5"
                  >
                    <Select.ItemText>{l.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] text-zinc-500 uppercase tracking-widest font-medium">
        {label}
      </span>
      <Switch.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="relative w-10 h-5 rounded-full bg-zinc-700 data-[state=checked]:bg-violet-500 transition-colors outline-none cursor-pointer border border-zinc-600/50 shrink-0"
      >
        <Switch.Thumb className="block w-4 h-4 rounded-full bg-white shadow-md transition-transform translate-x-0.5 data-[state=checked]:translate-x-5" />
      </Switch.Root>
    </div>
  );
}
