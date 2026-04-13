import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import React from "react";
import DashboardStatCard from "@/components/dashboard/DashboardStatCard";
import { answerCollection, db, questionCollection, voteCollection } from "@/models/name";
import { Query } from "node-appwrite";
import {
    IconBolt,
    IconChartHistogram,
    IconMessageCircle,
    IconNotebook,
    IconRosetteDiscountCheck,
    IconStarFilled,
} from "@tabler/icons-react";

const Page = async ({ params }: { params: Promise<{ userId: string; userSlug: string }> }) => {
    const { userId } = await params;
    const [user, questions, answers, votes] = await Promise.all([
        users.get<UserPrefs>(userId),
        databases.listDocuments(db, questionCollection, [
            Query.equal("authorId", userId),
            Query.limit(1), // for optimization
        ]),
        databases.listDocuments(db, answerCollection, [
            Query.equal("authorId", userId),
            Query.limit(1), // for optimization
        ]),
        databases.listDocuments(db, voteCollection, [
            Query.equal("votedById", userId),
            Query.limit(1),
        ]),
    ]);

    return (
        <div className="space-y-8">
            <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">
                    Overview
                </p>
                <h2 className="mt-3 text-3xl font-semibold">Performance snapshot</h2>
                <p className="mt-2 max-w-2xl text-sm text-foreground/70">
                    A compact view of trust, publishing cadence, and participation across the
                    knowledge graph.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <DashboardStatCard
                    label="Reputation"
                    value={user.prefs.reputation}
                    detail="Score earned from votes and contributions."
                    icon={<IconStarFilled className="h-4 w-4" />}
                />
                <DashboardStatCard
                    label="Questions"
                    value={questions.total}
                    detail="Problems turned into public knowledge."
                    icon={<IconNotebook className="h-4 w-4" />}
                />
                <DashboardStatCard
                    label="Answers"
                    value={answers.total}
                    detail="Helpful responses published to the feed."
                    icon={<IconMessageCircle className="h-4 w-4" />}
                />
                <DashboardStatCard
                    label="Votes"
                    value={votes.total}
                    detail="Signals cast to rank the best content."
                    icon={<IconRosetteDiscountCheck className="h-4 w-4" />}
                />
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,1fr)]">
                <div className="rounded-[28px] border border-amber-500/15 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] dark:bg-black/35 dark:shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full border border-amber-500/20 bg-amber-500/10 p-2 text-amber-600 dark:text-amber-200">
                            <IconChartHistogram className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Contribution health</h3>
                            <p className="text-sm text-foreground/65">
                                Balance between asking, answering, and evaluating.
                            </p>
                        </div>
                    </div>
                    <div className="mt-6 grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl bg-amber-500/10 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-amber-600">
                                Ask rate
                            </p>
                            <p className="mt-2 text-2xl font-semibold">{questions.total}</p>
                        </div>
                        <div className="rounded-2xl bg-amber-500/10 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-amber-600">
                                Solve rate
                            </p>
                            <p className="mt-2 text-2xl font-semibold">{answers.total}</p>
                        </div>
                        <div className="rounded-2xl bg-amber-500/10 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-amber-600">
                                Signal rate
                            </p>
                            <p className="mt-2 text-2xl font-semibold">{votes.total}</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-[28px] border border-amber-500/15 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] dark:bg-black/35 dark:shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full border border-amber-500/20 bg-amber-500/10 p-2 text-amber-600 dark:text-amber-200">
                            <IconBolt className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Operator notes</h3>
                            <p className="text-sm text-foreground/65">
                                Small cues to keep the dashboard moving.
                            </p>
                        </div>
                    </div>
                    <ul className="mt-6 space-y-3 text-sm text-foreground/72">
                        <li>Use tags consistently so future readers can discover your work.</li>
                        <li>Attach screenshots for tricky UI bugs and rendering issues.</li>
                        <li>Mix questions with answers to grow reputation faster and more evenly.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Page;
