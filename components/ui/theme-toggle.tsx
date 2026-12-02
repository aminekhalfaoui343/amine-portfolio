"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const subscribe = () => () => {};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  // Display placeholder before mounting
  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Loading theme selector"
        className="h-10 w-10 rounded-lg border border-border"
      />
    );
  }

  // Display the appropriate icon
  const isDark = resolvedTheme === "dark";
  const Icon = isDark ? Moon : Sun;

  // Toggle directly between Light and Dark
  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-background"
    >
      <Icon size={19} />
    </button>
  );
}
