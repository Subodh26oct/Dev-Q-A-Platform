"use client";
import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useAuthStore } from "@/store/Auth";

export const FloatingNav = ({
    navItems,
    className,
}: {
    navItems: {
        name: string;
        link: string;
        icon?: JSX.Element;
    }[];
    className?: string;
}) => {
    const { scrollYProgress, scrollY } = useScroll();

    const { session, logout } = useAuthStore();

    const [visible, setVisible] = useState(true);

    useMotionValueEvent(scrollYProgress, "change", current => {
        // Check if current is not undefined and is a number
        if (scrollY.get()! === 0) {
            setVisible(true);
            return;
        }
        if (typeof current === "number") {
            let direction = current! - scrollYProgress.getPrevious()!;

            if (scrollYProgress.get() < 0.05) {
                setVisible(false);
            } else {
                if (direction < 0) {
                    setVisible(true);
                } else {
                    setVisible(false);
                }
            }
        }
    });

    return (
        <AnimatePresence mode="wait">
            <motion.div
                initial={{
                    opacity: 1,
                    y: -100,
                }}
                animate={{
                    y: visible ? 0 : -100,
                    opacity: visible ? 1 : 0,
                }}
                transition={{
                    duration: 0.2,
                }}
                className={cn(
                    "fixed inset-x-0 top-6 z-50 mx-auto flex max-w-fit items-center justify-center gap-2 rounded-full border border-amber-500/30 bg-white/92 py-2 pl-5 pr-2 text-slate-900 shadow-[0_18px_50px_rgba(15,23,42,0.16)] ring-1 ring-black/5 backdrop-blur-xl dark:bg-[#0b0b0d]/88 dark:text-amber-50 dark:shadow-[0_22px_55px_rgba(0,0,0,0.5)] dark:ring-white/10",
                    className
                )}
            >
                {navItems.map((navItem: any, idx: number) => (
                    <Link
                        key={`link=${idx}`}
                        href={navItem.link}
                        className={cn(
                            "relative flex items-center space-x-1 rounded-full px-3 py-2 text-slate-800 transition hover:bg-amber-500/12 hover:text-amber-700 dark:text-amber-50/90 dark:hover:bg-amber-500/10 dark:hover:text-amber-200"
                        )}
                    >
                        <span className="block sm:hidden">{navItem.icon}</span>
                        <span className="hidden text-sm sm:block">{navItem.name}</span>
                    </Link>
                ))}
                {session ? (
                    <button
                        onClick={logout}
                        className="relative rounded-full border border-amber-500/30 bg-white/65 px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-amber-500/50 hover:bg-amber-500/10 dark:bg-transparent dark:text-amber-50"
                    >
                        <span>Logout</span>
                        <span className="absolute inset-x-0 -bottom-px mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
                    </button>
                ) : (
                    <>
                        <Link
                            href="/login"
                            className="relative rounded-full border border-amber-500/30 bg-white/65 px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-amber-500/50 hover:bg-amber-500/10 dark:bg-transparent dark:text-amber-50"
                        >
                            <span>Login</span>
                            <span className="absolute inset-x-0 -bottom-px mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
                        </Link>
                        <Link
                            href="/register"
                            className="relative rounded-full border border-amber-500/30 bg-white/65 px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-amber-500/50 hover:bg-amber-500/10 dark:bg-transparent dark:text-amber-50"
                        >
                            <span>Signup</span>
                            <span className="absolute inset-x-0 -bottom-px mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
                        </Link>
                    </>
                )}
            </motion.div>
        </AnimatePresence>
    );
};
