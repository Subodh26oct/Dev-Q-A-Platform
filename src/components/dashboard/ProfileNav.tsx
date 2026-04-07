"use client";

import {
    IconChartBar,
    IconChecklist,
    IconMessageCircle,
    IconRosetteDiscountCheck,
} from "@tabler/icons-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import React from "react";

const ProfileNav = () => {
    const { userId, userSlug } = useParams();
    const pathname = usePathname();

    const items = [
        {
            name: "Overview",
            href: `/users/${userId}/${userSlug}`,
            icon: IconChartBar,
        },
        {
            name: "Questions",
            href: `/users/${userId}/${userSlug}/questions`,
            icon: IconChecklist,
        },
        {
            name: "Answers",
            href: `/users/${userId}/${userSlug}/answers`,
            icon: IconMessageCircle,
        },
        {
            name: "Votes",
            href: `/users/${userId}/${userSlug}/votes`,
            icon: IconRosetteDiscountCheck,
        },
    ];

    return (
        <div className="rounded-[28px] border border-amber-500/15 bg-white/75 p-3 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:bg-black/35 dark:shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-[0.35em] text-amber-500/90">
                Dashboard
            </p>
            <ul className="flex w-full gap-2 overflow-auto lg:flex-col">
                {items.map(item => {
                    const Icon = item.icon;
                    const active = pathname === item.href;

                    return (
                        <li key={item.name} className="min-w-fit">
                            <Link
                                href={item.href}
                                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                                    active
                                        ? "bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-transparent text-amber-700 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.28)] dark:text-amber-200"
                                        : "text-foreground/75 hover:bg-amber-500/10 hover:text-foreground"
                                }`}
                            >
                                <Icon className="h-4 w-4 shrink-0" />
                                <span>{item.name}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default ProfileNav;
