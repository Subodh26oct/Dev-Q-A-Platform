"use client";

import React from "react";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "riverflow-theme";

type ThemeContextValue = {
    mounted: boolean;
    theme: ThemeMode;
    setTheme: (theme: ThemeMode) => void;
    toggleTheme: () => void;
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const applyTheme = (theme: ThemeMode) => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = React.useState(false);
    const [theme, setThemeState] = React.useState<ThemeMode>("dark");

    React.useEffect(() => {
        const storedTheme = window.localStorage.getItem(STORAGE_KEY);
        const nextTheme =
            storedTheme === "light" || storedTheme === "dark" ? storedTheme : getSystemTheme();

        setThemeState(nextTheme);
        applyTheme(nextTheme);
        setMounted(true);
    }, []);

    const setTheme = React.useCallback((nextTheme: ThemeMode) => {
        setThemeState(nextTheme);
        applyTheme(nextTheme);
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
    }, []);

    const toggleTheme = React.useCallback(() => {
        setTheme(theme === "dark" ? "light" : "dark");
    }, [setTheme, theme]);

    return (
        <ThemeContext.Provider value={{ mounted, theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = React.useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }

    return context;
}
