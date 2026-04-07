"use client";

import ThemeToggle from "@/components/theme/ThemeToggle";
import { useAuthStore } from "@/store/Auth";
import { useRouter } from "next/navigation";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
    const { session } = useAuthStore();
    const router = useRouter();

    React.useEffect(() => {
        if (session) {
            router.push("/");
        }
    }, [session, router]);

    if (session) {
        return null;
    }

    return (
        <div className="relative min-h-screen bg-background">
            {/* Theme toggle in top-right corner */}
            <div className="absolute right-6 top-6 z-20">
                <ThemeToggle />
            </div>
            {children}
        </div>
    );
};

export default Layout;
