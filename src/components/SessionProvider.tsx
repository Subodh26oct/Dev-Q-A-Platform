"use client";

import { useAuthStore } from "@/store/Auth";
import { useEffect } from "react";

/**
 * SessionProvider – placed once in the root layout.
 * On every page load it calls verfiySession() which fetches the
 * current Appwrite session + user + JWT and writes them into the
 * Zustand store. This ensures the Header always shows the correct
 * auth state even after OAuth redirects, page refreshes, etc.
 */
export default function SessionProvider() {
    const { verfiySession } = useAuthStore();

    useEffect(() => {
        verfiySession();
        // Run only once on mount – intentionally no deps
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return null; // renders nothing
}
