"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

const Pagination = ({
    className,
    total,
    limit,
}: {
    className?: string;
    limit: number;
    total: number;
}) => {
    const searchParams = useSearchParams();
    const page = searchParams.get("page") || "1";
    const totalPages = Math.ceil(total / limit);
    const router = useRouter();
    const pathname = usePathname();

    const prev = () => {
        if (page <= "1") return;
        const pageNumber = parseInt(page);
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("page", `${pageNumber - 1}`);
        router.push(`${pathname}?${newSearchParams}`);
    };

    const next = () => {
        if (page >= `${totalPages}`) return;
        const pageNumber = parseInt(page);
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("page", `${pageNumber + 1}`);
        router.push(`${pathname}?${newSearchParams}`);
    };

    return (
        <div className="flex items-center justify-center gap-3">
            <button
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                onClick={prev}
                disabled={page <= "1"}
            >
                <IconChevronLeft className="h-4 w-4" />
                Previous
            </button>
            <span className="rounded-md border border-border bg-muted px-4 py-2 text-sm text-muted-foreground">
                {page} / {totalPages || "1"}
            </span>
            <button
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                onClick={next}
                disabled={page >= `${totalPages}`}
            >
                Next
                <IconChevronRight className="h-4 w-4" />
            </button>
        </div>
    );
};

export default Pagination;

