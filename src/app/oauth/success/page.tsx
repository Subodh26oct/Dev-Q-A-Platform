"use client";

import { account } from "@/models/client/config";
import { useAuthStore } from "@/store/Auth";
import { UserPrefs } from "@/store/Auth";
import { useRouter } from "next/navigation";
import React from "react";
import { IconLoader2 } from "@tabler/icons-react";

/**
 * OAuth2 callback page.
 * Appwrite redirects here after a successful Google/GitHub login.
 * We fetch the full session + user + JWT and hydrate the Zustand store,
 * then redirect to home.
 *
 * Root cause of "still showing Log in":
 *   verfiySession() only sets `session` — but Header checks `user`.
 *   We must also fetch `account.get()` and set `user` + `jwt` in the store.
 */
export default function OAuthSuccessPage() {
    const router = useRouter();
    // Pull the raw setter from zustand so we can set user+session+jwt all at once
    const store = useAuthStore();

    React.useEffect(() => {
        const finishOAuth = async () => {
            try {
                // 1. Get the active session Appwrite created after OAuth redirect
                const session = await account.getSession("current");

                // 2. Get the authenticated user
                let user = await account.get<UserPrefs>();

                // 3. Ensure reputation pref exists (first-time OAuth users won't have it)
                if (!user.prefs?.reputation) {
                    await account.updatePrefs<UserPrefs>({ reputation: 0 });
                    user = await account.get<UserPrefs>(); // re-fetch with updated prefs
                }

                // 4. Create JWT for server-side calls
                const { jwt } = await account.createJWT();

                // 5. Write everything into the zustand store
                //    This is what makes Header show the user avatar instead of "Log in"
                useAuthStore.setState({ session, user, jwt });

                router.replace("/");
            } catch (err) {
                console.error("OAuth callback error:", err);
                router.replace("/login");
            }
        };

        finishOAuth();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
            <IconLoader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium text-foreground">Completing sign-in…</p>
            <p className="text-xs text-muted-foreground">You will be redirected shortly.</p>
        </div>
    );
}
