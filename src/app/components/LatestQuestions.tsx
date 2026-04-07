import QuestionCard from "@/components/QuestionCard";
import { answerCollection, db, questionCollection, voteCollection } from "@/models/name";
import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import { Query } from "node-appwrite";
import React from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

const LatestQuestions = async () => {
    const questions = await databases.listDocuments(db, questionCollection, [
        Query.limit(5),
        Query.orderDesc("$createdAt"),
    ]);

    questions.documents = await Promise.all(
        questions.documents.map(async ques => {
            const [author, answers, votes] = await Promise.all([
                users.get<UserPrefs>(ques.authorId),
                databases.listDocuments(db, answerCollection, [
                    Query.equal("questionId", ques.$id),
                    Query.limit(1),
                ]),
                databases.listDocuments(db, voteCollection, [
                    Query.equal("type", "question"),
                    Query.equal("typeId", ques.$id),
                    Query.limit(1),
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

    if (questions.documents.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
                No questions yet. Be the first to ask!
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {questions.documents.map(question => (
                <QuestionCard key={question.$id} ques={question} />
            ))}
            <div className="pt-2">
                <Link
                    href="/questions"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                    Browse all questions
                    <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
            </div>
        </div>
    );
};

export default LatestQuestions;
