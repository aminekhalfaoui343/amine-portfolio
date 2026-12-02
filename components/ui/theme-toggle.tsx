"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  // Prevent hydration mismatch
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Display placeholder before mounting
  if (!mounted) {
    return (
      <button
        aria-label="Loading theme selector"
        className="h-10 w-10 rounded-lg border border-border"
      />
    );
  }

  // Display the appropriate icon
  const Icon = theme === "dark" ? Moon : Sun;

  // Toggle directly between Light and Dark
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-background"
    >
      <Icon size={19} />
    </button>
  );
}
