import React from "react";
import Link from "next/link";
import { IconBrandGithub, IconCode } from "@tabler/icons-react";

const Footer = () => {
    const links = [
        { title: "Home", href: "/" },
        { title: "Questions", href: "/questions" },
        { title: "Ask Question", href: "/questions/ask" },
    ];

    return (
        <footer className="border-t border-border bg-background">
            <div className="container mx-auto px-4 py-10 max-w-screen-2xl">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    {/* Brand */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <IconCode className="h-5 w-5 text-primary" />
                            <span className="font-bold text-foreground">Dev<span className="text-primary">Q&A</span></span>
                        </div>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            A professional developer knowledge-base. Ask, answer, and grow together.
                        </p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-wrap gap-6">
                        {links.map(item => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {item.title}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Bottom row */}
                <div className="mt-8 flex flex-col gap-2 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
                    <p className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Dev Q&A. All rights reserved.
                    </p>
                    <a
                        href="https://github.com/Subodh26oct/full-stack-qna-system"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <IconBrandGithub className="h-4 w-4" />
                        GitHub
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

