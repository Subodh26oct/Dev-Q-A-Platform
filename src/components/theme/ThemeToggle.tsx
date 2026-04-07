"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import React from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";

const ThemeToggle = ({ className }: { className?: string }) => {
    const { mounted, theme, toggleTheme } = useTheme();

    // Before mount, render invisible placeholder to avoid layout shift
    if (!mounted) {
        return (
            <div className={cn("h-9 w-9 rounded-md border border-border", className)} />
        );
    }

    const isDark = theme === "dark";

    return (
        <button
            type="button"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            onClick={toggleTheme}
            className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                className
            )}
        >
            {isDark ? (
                <IconSun className="h-4 w-4" />
            ) : (
                <IconMoon className="h-4 w-4" />
            )}
        </button>
    );
};

export default ThemeToggle;

