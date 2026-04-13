import Pagination from "@/components/Pagination";
import { answerCollection, db, questionCollection, voteCollection } from "@/models/name";
import { databases } from "@/models/server/config";
import convertDateToRelativeTime from "@/utils/relativeTime";
import slugify from "@/utils/slugify";
import Link from "next/link";
import { Query } from "node-appwrite";
import React from "react";

const Page = async ({
    params,
    searchParams,
}: {
    params: Promise<{ userId: string; userSlug: string }>;
    searchParams: Promise<{ page?: string; voteStatus?: "upvoted" | "downvoted" }>;
}) => {
    const { userId, userSlug } = await params;
    const resolvedSearchParams = await searchParams;
    const page = resolvedSearchParams.page || "1";

    const query = [
        Query.equal("votedById", userId),
        Query.orderDesc("$createdAt"),
        Query.offset((+page - 1) * 25),
        Query.limit(25),
    ];

    if (resolvedSearchParams.voteStatus) query.push(Query.equal("voteStatus", resolvedSearchParams.voteStatus));

    const votes = await databases.listDocuments(db, voteCollection, query);

    votes.documents = await Promise.all(
        votes.documents.map(async vote => {
            const questionOfTypeQuestion =
                vote.type === "question"
                    ? await databases.getDocument(db, questionCollection, vote.typeId, [
                          Query.select(["title"]),
                      ])
                    : null;

            if (questionOfTypeQuestion) {
                return {
                    ...vote,
                    question: questionOfTypeQuestion,
                };
            }

            const answer = await databases.getDocument(db, answerCollection, vote.typeId);
            const questionOfTypeAnswer = await databases.getDocument(
                db,
                questionCollection,
                answer.questionId,
                [Query.select(["title"])]
            );

            return {
                ...vote,
                question: questionOfTypeAnswer,
            };
        })
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">
                        Votes
                    </p>
                    <h2 className="mt-2 text-3xl font-semibold">Signal history</h2>
                    <p className="mt-2 text-sm text-foreground/68">
                        {votes.total} vote event{votes.total === 1 ? "" : "s"} recorded in this
                        dashboard.
                    </p>
                </div>
                <ul className="flex flex-wrap gap-2">
                    <li>
                        <Link
                            href={`/users/${userId}/${userSlug}/votes`}
                            className={`block w-full rounded-full border px-4 py-2 text-sm duration-200 ${
                                !resolvedSearchParams.voteStatus
                                    ? "border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-200"
                                    : "border-amber-500/15 hover:bg-amber-500/10"
                            }`}
                        >
                            All
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={`/users/${userId}/${userSlug}/votes?voteStatus=upvoted`}
                            className={`block w-full rounded-full border px-4 py-2 text-sm duration-200 ${
                                resolvedSearchParams?.voteStatus === "upvoted"
                                    ? "border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-200"
                                    : "border-amber-500/15 hover:bg-amber-500/10"
                            }`}
                        >
                            Upvotes
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={`/users/${userId}/${userSlug}/votes?voteStatus=downvoted`}
                            className={`block w-full rounded-full border px-4 py-2 text-sm duration-200 ${
                                resolvedSearchParams?.voteStatus === "downvoted"
                                    ? "border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-200"
                                    : "border-amber-500/15 hover:bg-amber-500/10"
                            }`}
                        >
                            Downvotes
                        </Link>
                    </li>
                </ul>
            </div>
            {votes.documents.length > 0 ? (
                <div className="space-y-5">
                    {votes.documents.map(vote => (
                        <div
                            key={vote.$id}
                            className="rounded-[24px] border border-black/10 bg-white/80 p-5 shadow-[0_12px_40px_rgba(15,23,42,0.06)] dark:border-white/15 dark:bg-white/5 dark:shadow-none"
                        >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex gap-3">
                                    <p className="shrink-0 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-600">
                                        {vote.voteStatus}
                                    </p>
                                    <p>
                                        <Link
                                            href={`/questions/${vote.question.$id}/${slugify(vote.question.title)}`}
                                            className="text-orange-500 hover:text-orange-600"
                                        >
                                            {vote.question.title}
                                        </Link>
                                    </p>
                                </div>
                                <p className="text-sm text-foreground/60">
                                    {convertDateToRelativeTime(new Date(vote.$createdAt))}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-[24px] border border-amber-500/15 bg-white/70 p-6 text-sm text-foreground/68 dark:bg-black/25">
                    No vote activity yet. Once this user starts ranking content, the signal trail
                    will appear here.
                </div>
            )}

            <Pagination total={votes.total} limit={25} />
        </div>
    );
};

export default Page;
