"use client";

import IconCloud from "@/components/magicui/icon-cloud";
import { useAuthStore } from "@/store/Auth";
import Link from "next/link";
import React from "react";
import { IconArrowRight, IconCode } from "@tabler/icons-react";

const slugs = [
    "typescript", "javascript", "react", "nextdotjs", "nodedotjs",
    "express", "prisma", "postgresql", "firebase", "docker",
    "git", "github", "vercel", "tailwindcss", "figma",
    "amazonaws", "cypress", "jest", "visualstudiocode", "sonarqube",
];

const HeroSectionHeader = () => {
    const { session } = useAuthStore();

    return (
        <div className="container mx-auto px-4">
            <div className="relative z-10 grid grid-cols-1 gap-12 md:grid-cols-2 items-center py-16 md:py-24">
                {/* Left: Text Content */}
                <div className="flex flex-col gap-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 w-fit text-sm font-medium text-primary">
                        <IconCode className="h-3.5 w-3.5" />
                        Community Knowledge Base
                    </div>

                    <h1 className="text-5xl font-bold leading-tight tracking-tight text-foreground lg:text-6xl">
                        Where Developers
                        <span className="block text-primary">Find Answers</span>
                    </h1>

                    <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                        Ask questions, share knowledge, and collaborate with developers worldwide. 
                        Build your reputation and enhance your skills.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        {session ? (
                            <Link
                                href="/questions/ask"
                                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
                            >
                                Ask a Question
                                <IconArrowRight className="h-4 w-4" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/register"
                                    className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
                                >
                                    Get Started Free
                                    <IconArrowRight className="h-4 w-4" />
                                </Link>
                                <Link
                                    href="/login"
                                    className="inline-flex items-center rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                                >
                                    Log in
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Stats row */}
                    <div className="flex flex-wrap gap-6 pt-4 border-t border-border text-sm text-muted-foreground">
                        <div><span className="font-semibold text-foreground">10k+</span> Questions</div>
                        <div><span className="font-semibold text-foreground">5k+</span> Developers</div>
                        <div><span className="font-semibold text-foreground">98%</span> Answered</div>
                    </div>
                </div>

                {/* Right: Icon Cloud */}
                <div className="flex items-center justify-center">
                    <div className="relative max-w-[28rem] w-full overflow-hidden">
                        <IconCloud iconSlugs={slugs} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSectionHeader;

