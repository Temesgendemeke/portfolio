"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

/** Light / Dark / System switcher. Lives in the footer. Defaults to System. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <ToggleGroup
      type="single"
      aria-label="Theme"
      className="bg-transparent"
      // Before hydration we cannot know the stored theme, so default to "system" (the app default).
      value={mounted ? (theme ?? "system") : "system"}
      onValueChange={(v) => v && setTheme(v)}
    >
      <ToggleGroupItem value="light" aria-label="Light theme">
        <SunIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label="Dark theme">
        <MoonIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="system" aria-label="System theme">
        <MonitorIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
