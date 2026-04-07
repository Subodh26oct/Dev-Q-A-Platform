"use client";
import React from "react";
import Link from "next/link";
import { IconSearch, IconUser, IconLogout } from "@tabler/icons-react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { useAuthStore } from "@/store/Auth";
import slugify from "@/utils/slugify";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
    const { user, hydrated, logout } = useAuthStore();
    const pathname = usePathname();
    const router = useRouter();

    const navItems = [
        { name: "Overview", link: "/" },
        { name: "Questions", link: "/questions" },
    ];

    const handleLogout = async () => {
        await logout();
        router.push("/login");
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 sm:px-6">

                {/* Left: Logo + Nav */}
                <div className="flex items-center gap-6 md:gap-10">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="inline-block font-bold leading-tight tracking-tighter text-lg">
                            Dev<span className="text-primary">Q&A</span>
                        </span>
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.link}
                                href={item.link}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    pathname === item.link ? "text-foreground" : "text-muted-foreground"
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Right: Search + Auth */}
                <div className="flex flex-1 items-center justify-end space-x-3">
                    {/* Search */}
                    <div className="relative hidden md:block">
                        <IconSearch className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="Search questions..."
                            className="h-9 w-[250px] lg:w-[300px] rounded-md border border-input bg-transparent px-9 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>

                    <ThemeToggle />

                    {/* Auth section — show skeleton while store is hydrating to avoid flash */}
                    {!hydrated ? (
                        <div className="h-8 w-20 rounded-md bg-muted animate-pulse" />
                    ) : user ? (
                        /* Logged-in state */
                        <div className="flex items-center gap-2">
                            <Link
                                href={`/users/${user.$id}/${slugify(user.name)}`}
                                className={cn(
                                    "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                                    "hover:bg-muted text-foreground"
                                )}
                            >
                                <IconUser className="h-4 w-4" />
                                <span className="hidden sm:inline">{user.name}</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                            >
                                <IconLogout className="h-4 w-4" />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </div>
                    ) : (
                        /* Logged-out state */
                        <div className="flex gap-2">
                            <Link
                                href="/login"
                                className="text-sm font-medium text-muted-foreground hover:text-primary px-3 py-2"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md transition-colors"
                            >
                                Sign up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
