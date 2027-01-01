"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "./Icons";
import { useTheme, type ThemeChoice } from "./ThemeProvider";

const OPTIONS: {
  value: ThemeChoice;
  text: string;
  label: string;
  Icon: typeof SunIcon;
}[] = [
  { value: "light", text: "Light", label: "Use light theme", Icon: SunIcon },
  { value: "dark", text: "Dark", label: "Use dark theme", Icon: MoonIcon },
  {
    value: "system",
    text: "System",
    label: "Use system theme",
    Icon: MonitorIcon,
  },
];

const CYCLE_ORDER: ThemeChoice[] = ["light", "dark", "system"];

const CYCLE_META: Record<
  ThemeChoice,
  { label: string; Icon: typeof SunIcon }
> = {
  light: { label: "Light", Icon: SunIcon },
  dark: { label: "Dark", Icon: MoonIcon },
  system: { label: "System", Icon: MonitorIcon },
};

export function ThemeCycleToggle({ className = "" }: { className?: string }) {
  const { theme, mounted, setTheme } = useTheme();
  const current: ThemeChoice = mounted ? theme : "system";
  const next = CYCLE_ORDER[(CYCLE_ORDER.indexOf(current) + 1) % CYCLE_ORDER.length];
  const { Icon } = CYCLE_META[current];

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Theme: ${CYCLE_META[current].label}. Switch to ${CYCLE_META[next].label} theme`}
      title={`Theme: ${CYCLE_META[current].label} — click for ${CYCLE_META[next].label}`}
      className={`inline-flex items-center justify-center w-11 h-11 rounded-full border border-border bg-surface-2 text-muted hover:text-text hover:border-border-strong transition-colors duration-150 ease-out cursor-pointer ${className}`}
    >
      <Icon className="w-[18px] h-[18px]" />
    </button>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, mounted, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className={`inline-flex flex-wrap items-center rounded-[10px] border border-border bg-page p-1 gap-1 ${className}`}
    >
      {OPTIONS.map(({ value, text, label, Icon }) => {
        const active = mounted ? theme === value : value === "system";
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={label}
            aria-pressed={active}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-[8px] font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out cursor-pointer ${
              active
                ? "bg-tint text-tint-text"
                : "text-muted hover:text-text"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{text}</span>
          </button>
        );
      })}
    </div>
  );
}
