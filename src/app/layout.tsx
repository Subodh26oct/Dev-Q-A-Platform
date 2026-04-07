import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import SessionProvider from "@/components/SessionProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
    title: "Dev Q&A Platform",
    description: "A professional community Q&A platform for developers",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
            <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
                <ThemeProvider>
                    {/* Silently verifies Appwrite session on every page load */}
                    <SessionProvider />
                    <div className="relative z-10 flex min-h-screen flex-col">
                        {children}
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
