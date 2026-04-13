import Pagination from "@/components/Pagination";
import { MarkdownPreview } from "@/components/RTE";
import { answerCollection, db, questionCollection } from "@/models/name";
import { databases } from "@/models/server/config";
import slugify from "@/utils/slugify";
import Link from "next/link";
import { Query } from "node-appwrite";
import React from "react";

const Page = async ({
    params,
    searchParams,
}: {
    params: Promise<{ userId: string; userSlug: string }>;
    searchParams: Promise<{ page?: string }>;
}) => {
    const { userId } = await params;
    const resolvedSearchParams = await searchParams;
    const page = resolvedSearchParams.page || "1";

    const queries = [
        Query.equal("authorId", userId),
        Query.orderDesc("$createdAt"),
        Query.offset((+page - 1) * 25),
        Query.limit(25),
    ];

    const answers = await databases.listDocuments(db, answerCollection, queries);

    answers.documents = await Promise.all(
        answers.documents.map(async ans => {
            const question = await databases.getDocument(db, questionCollection, ans.questionId, [
                Query.select(["title"]),
            ]);
            return { ...ans, question };
        })
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">
                    Answers
                </p>
                <h2 className="text-3xl font-semibold">Solution feed</h2>
                <p className="text-sm text-foreground/68">
                    {answers.total} answer{answers.total === 1 ? "" : "s"} contributed back into
                    the community.
                </p>
            </div>

            {answers.documents.length > 0 ? (
                <div className="space-y-5">
                    {answers.documents.map(ans => (
                        <div
                            key={ans.$id}
                            className="rounded-[24px] border border-black/10 bg-white/80 p-5 shadow-[0_12px_40px_rgba(15,23,42,0.06)] dark:border-white/15 dark:bg-white/5 dark:shadow-none"
                        >
                            <div className="max-h-48 overflow-auto">
                                <MarkdownPreview
                                    source={ans.content}
                                    className="rounded-2xl bg-black/[0.03] p-4 dark:bg-white/[0.04]"
                                />
                            </div>
                            <Link
                                href={`/questions/${ans.questionId}/${slugify(ans.question.title)}`}
                                className="mt-4 inline-flex shrink-0 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-200"
                            >
                                Open parent question
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-[24px] border border-amber-500/15 bg-white/70 p-6 text-sm text-foreground/68 dark:bg-black/25">
                    No answers yet. When the user starts helping others, their solutions will show
                    up here.
                </div>
            )}

            <Pagination total={answers.total} limit={25} />
        </div>
    );
};

export default Page;
