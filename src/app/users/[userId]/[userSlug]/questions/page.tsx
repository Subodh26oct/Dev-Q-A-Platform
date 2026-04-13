import Pagination from "@/components/Pagination";
import QuestionCard from "@/components/QuestionCard";
import { answerCollection, db, questionCollection, voteCollection } from "@/models/name";
import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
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

    const questions = await databases.listDocuments(db, questionCollection, queries);

    questions.documents = await Promise.all(
        questions.documents.map(async ques => {
            const [author, answers, votes] = await Promise.all([
                users.get<UserPrefs>(ques.authorId),
                databases.listDocuments(db, answerCollection, [
                    Query.equal("questionId", ques.$id),
                    Query.limit(1), // for optimization
                ]),
                databases.listDocuments(db, voteCollection, [
                    Query.equal("type", "question"),
                    Query.equal("typeId", ques.$id),
                    Query.limit(1), // for optimization
                ]),
            ]);

            return {
                ...ques,
                totalAnswers: answers.total,
                totalVotes: votes.total,
                author: {
                    $id: author.$id,
                    reputation: author.prefs.reputation,
                    name: author.name,
                },
            };
        })
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">
                    Questions
                </p>
                <h2 className="text-3xl font-semibold">Published knowledge</h2>
                <p className="text-sm text-foreground/68">
                    {questions.total} public question{questions.total === 1 ? "" : "s"} from this
                    workspace.
                </p>
            </div>

            {questions.documents.length > 0 ? (
                <div className="space-y-6">
                    {questions.documents.map(ques => (
                        <QuestionCard key={ques.$id} ques={ques} />
                    ))}
                </div>
            ) : (
                <div className="rounded-[24px] border border-amber-500/15 bg-white/70 p-6 text-sm text-foreground/68 dark:bg-black/25">
                    No questions yet. The dashboard will populate here once the user publishes one.
                </div>
            )}

            <Pagination total={questions.total} limit={25} />
        </div>
    );
};

export default Page;
