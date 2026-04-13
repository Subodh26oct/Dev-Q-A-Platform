import Header from "@/app/components/Header";
import DashboardStatCard from "@/components/dashboard/DashboardStatCard";
import ProfileEditButton from "@/components/dashboard/ProfileEditButton";
import ProfileNav from "@/components/dashboard/ProfileNav";
import WorldMapPattern from "@/components/dashboard/WorldMapPattern";
import { avatars } from "@/models/client/config";
import { answerCollection, db, questionCollection, voteCollection } from "@/models/name";
import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import convertDateToRelativeTime from "@/utils/relativeTime";
import Link from "next/link";
import React from "react";
import {
    IconClockFilled,
    IconMessageCircle,
    IconNotebook,
    IconRosetteDiscountCheck,
    IconStarFilled,
    IconUserFilled,
} from "@tabler/icons-react";
import { Query } from "node-appwrite";

const Layout = async ({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ userId: string; userSlug: string }>;
}) => {
    const { userId } = await params;
    const [user, questions, answers, votes] = await Promise.all([
        users.get<UserPrefs>(userId),
        databases.listDocuments(db, questionCollection, [
            Query.equal("authorId", userId),
            Query.limit(1),
        ]),
        databases.listDocuments(db, answerCollection, [
            Query.equal("authorId", userId),
            Query.limit(1),
        ]),
        databases.listDocuments(db, voteCollection, [
            Query.equal("votedById", userId),
            Query.limit(1),
        ]),
    ]);

    return (
        <>
            <Header />
            <section className="relative overflow-hidden pb-20 pt-28">
                <WorldMapPattern className="opacity-90" />
                <div className="container mx-auto px-4">
                    <div className="relative overflow-hidden rounded-[36px] border border-amber-500/15 bg-white/75 p-6 shadow-[0_28px_80px_rgba(15,23,42,0.1)] backdrop-blur-xl dark:bg-black/40 dark:shadow-[0_28px_80px_rgba(0,0,0,0.35)] lg:p-8">
                        <WorldMapPattern className="opacity-60" />
                        <div className="relative grid gap-8 xl:grid-cols-[280px_minmax(0,1fr)]">
                            <div className="rounded-[30px] border border-amber-500/15 bg-white/85 p-6 shadow-[0_10px_35px_rgba(15,23,42,0.08)] dark:bg-black/45">
                                <picture className="block">
                                    <img
                                        src={avatars.getInitials(user.name, 200, 200).href}
                                        alt={user.name}
                                        className="h-32 w-32 rounded-[28px] object-cover shadow-[0_18px_40px_rgba(15,23,42,0.2)]"
                                    />
                                </picture>
                                <div className="mt-5 space-y-3">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">
                                            RiverFlow ID
                                        </p>
                                        <h1 className="mt-2 text-3xl font-semibold">{user.name}</h1>
                                        <p className="mt-2 text-sm text-foreground/65">{user.email}</p>
                                    </div>
                                    <div className="space-y-2 text-sm text-foreground/70">
                                        <p className="flex items-center gap-2">
                                            <IconUserFilled className="h-4 w-4 text-amber-500" />
                                            Member since{" "}
                                            {convertDateToRelativeTime(new Date(user.$createdAt))}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <IconClockFilled className="h-4 w-4 text-amber-500" />
                                            Last activity{" "}
                                            {convertDateToRelativeTime(new Date(user.$updatedAt))}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <ProfileEditButton />
                                </div>
                            </div>

                            <div className="relative space-y-6">
                                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                                    <div className="max-w-2xl">
                                        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-500">
                                            Production Dashboard
                                        </p>
                                        <h2 className="mt-3 text-4xl font-semibold leading-tight">
                                            Golden knowledge cockpit for {user.name}
                                        </h2>
                                        <p className="mt-3 text-base text-foreground/70">
                                            Track publishing momentum, answer output, and community
                                            engagement in one focused space.
                                        </p>
                                    </div>
                                    <Link
                                        href="/questions/ask"
                                        className="inline-flex items-center justify-center rounded-full border border-amber-500/25 bg-amber-500 px-5 py-3 text-sm font-semibold text-amber-950 transition hover:scale-[1.01] hover:bg-amber-400"
                                    >
                                        Ask a golden question
                                    </Link>
                                </div>

                                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                                    <DashboardStatCard
                                        label="Reputation"
                                        value={user.prefs.reputation}
                                        detail="Trust earned from the community."
                                        icon={<IconStarFilled className="h-4 w-4" />}
                                    />
                                    <DashboardStatCard
                                        label="Questions"
                                        value={questions.total}
                                        detail="Published problem statements."
                                        icon={<IconNotebook className="h-4 w-4" />}
                                    />
                                    <DashboardStatCard
                                        label="Answers"
                                        value={answers.total}
                                        detail="Solutions shared with others."
                                        icon={<IconMessageCircle className="h-4 w-4" />}
                                    />
                                    <DashboardStatCard
                                        label="Votes"
                                        value={votes.total}
                                        detail="Signals sent across the platform."
                                        icon={<IconRosetteDiscountCheck className="h-4 w-4" />}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative mt-8 grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
                        <aside className="space-y-4">
                            <ProfileNav />
                            <div className="rounded-[28px] border border-amber-500/15 bg-white/75 p-5 text-sm text-foreground/72 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:bg-black/35 dark:shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">
                                    Quick Notes
                                </p>
                                <p className="mt-4">
                                    Keep titles sharp, tag thoughtfully, and turn every answer into
                                    a reusable artifact the next developer can trust.
                                </p>
                            </div>
                        </aside>
                        <div className="relative overflow-hidden rounded-[32px] border border-amber-500/15 bg-white/75 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:bg-black/40 dark:shadow-[0_24px_70px_rgba(0,0,0,0.35)] lg:p-8">
                            <WorldMapPattern className="opacity-40" />
                            <div className="relative">{children}</div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Layout;
