"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { IconSearch } from "@tabler/icons-react";

const Search = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();
    const [search, setSearch] = React.useState(searchParams.get("search") || "");

    React.useEffect(() => {
        setSearch(() => searchParams.get("search") || "");
    }, [searchParams]);

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("search", search);
        router.push(`${pathname}?${newSearchParams}`);
    };

    return (
        <form className="flex w-full flex-row gap-3" onSubmit={handleSearch}>
            <div className="relative flex-1">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <input
                    type="text"
                    placeholder="Search questions by title, tag, or keyword..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full h-10 pl-9 pr-4 rounded-md border border-input bg-background text-sm text-foreground shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
                />
            </div>
            <button
                type="submit"
                className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
                Search
            </button>
        </form>
    );
};

export default Search;

