"use client";

import React from "react";
import { useAuthStore } from "@/store/Auth";
import Link from "next/link";
import { IconCode, IconLoader2, IconBrandGoogle, IconBrandGithub } from "@tabler/icons-react";

export default function Login() {
    const { login, loginWithOAuth } = useAuthStore();
    const [isLoading, setIsLoading] = React.useState(false);
    const [oauthLoading, setOauthLoading] = React.useState<"google" | "github" | null>(null);
    const [error, setError] = React.useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const email = formData.get("email");
        const password = formData.get("password");

        if (!email || !password) {
            setError("Please fill out all fields");
            return;
        }

        setIsLoading(true);
        setError("");

        const loginResponse = await login(email.toString(), password.toString());
        if (loginResponse.error) {
            setError(loginResponse.error!.message);
        }

        setIsLoading(false);
    };

    const handleOAuth = (provider: "google" | "github") => {
        setOauthLoading(provider);
        loginWithOAuth(provider);
    };

    return (
        <div className="flex min-h-screen">
            {/* Left Brand Panel */}
            <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-primary p-12 text-primary-foreground">
                <div className="flex items-center gap-2">
                    <IconCode className="h-6 w-6" />
                    <span className="text-xl font-bold">DevQ&A</span>
                </div>
                <div className="space-y-4">
                    <blockquote className="text-2xl font-semibold leading-snug">
                        &ldquo;The best way to learn is to teach — and the best way to teach is to answer a question.&rdquo;
                    </blockquote>
                    <p className="text-primary-foreground/70 text-sm">
                        Join thousands of developers answering questions every day.
                    </p>
                </div>
                <p className="text-xs text-primary-foreground/50">&copy; {new Date().getFullYear()} Dev Q&A</p>
            </div>

            {/* Right Form Panel */}
            <div className="flex flex-1 flex-col items-center justify-center p-8 bg-background">
                <div className="w-full max-w-sm space-y-6">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
                        <p className="text-sm text-muted-foreground">
                            Don&apos;t have an account?{" "}
                            <Link href="/register" className="font-medium text-primary hover:underline">
                                Sign up
                            </Link>
                        </p>
                    </div>

                    {error && (
                        <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                            {error}
                        </div>
                    )}

                    {/* OAuth Buttons */}
                    <div className="space-y-2">
                        <button
                            type="button"
                            disabled={!!oauthLoading}
                            onClick={() => handleOAuth("google")}
                            className="w-full inline-flex items-center justify-center gap-2.5 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {oauthLoading === "google" ? (
                                <IconLoader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <IconBrandGoogle className="h-4 w-4 text-[#4285F4]" />
                            )}
                            Continue with Google
                        </button>
                        <button
                            type="button"
                            disabled={!!oauthLoading}
                            onClick={() => handleOAuth("github")}
                            className="w-full inline-flex items-center justify-center gap-2.5 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {oauthLoading === "github" ? (
                                <IconLoader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <IconBrandGithub className="h-4 w-4" />
                            )}
                            Continue with GitHub
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="bg-background px-2 text-muted-foreground">
                                or continue with email
                            </span>
                        </div>
                    </div>

                    {/* Email/Password Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="text-sm font-medium text-foreground">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                required
                                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="password" className="text-sm font-medium text-foreground">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                required
                                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading && <IconLoader2 className="h-4 w-4 animate-spin" />}
                            {isLoading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
