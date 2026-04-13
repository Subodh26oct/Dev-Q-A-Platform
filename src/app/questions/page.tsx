import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Pagination from "@/components/Pagination";
import QuestionCard from "@/components/QuestionCard";
import { answerCollection, db, questionCollection, voteCollection } from "@/models/name";
import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import { Models, Query } from "node-appwrite";
import Search from "./Search";
import Link from "next/link";
import { IconInbox, IconPlus } from "@tabler/icons-react";

const QUESTIONS_PER_PAGE = 25;
const QUESTIONS_FETCH_LIMIT = 200;

type StoredQuestion = Models.Document & {
    title: string;
    content: string;
    tags: string[];
    authorId: string;
};

type QuestionCardDocument = StoredQuestion & {
    totalAnswers: number;
    totalVotes: number;
    author: {
        $id: string;
        name: string;
        reputation: number;
    };
};

const normalize = (value?: string) => (value || "").trim().toLowerCase();

export default async function QuestionsPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; search?: string; tag?: string }>;
}) {
    const resolvedSearchParams = await searchParams;
    const page = Math.max(1, Number(resolvedSearchParams.page || "1") || 1);
    const search = normalize(resolvedSearchParams.search);
    const tag = normalize(resolvedSearchParams.tag);

    const queries = [Query.orderDesc("$createdAt"), Query.limit(QUESTIONS_FETCH_LIMIT)];

    if (tag) {
        queries.push(Query.contains("tags", [tag]));
    }

    const questions = await databases.listDocuments<StoredQuestion>(db, questionCollection, queries);

    const enrichedQuestions: QuestionCardDocument[] = await Promise.all(
        questions.documents.map(async question => {
            const [author, answers, votes] = await Promise.all([
                users.get<UserPrefs>(question.authorId),
                databases.listDocuments(db, answerCollection, [
                    Query.equal("questionId", question.$id),
                    Query.limit(1),
                ]),
                databases.listDocuments(db, voteCollection, [
                    Query.equal("type", "question"),
                    Query.equal("typeId", question.$id),
                    Query.limit(1),
                ]),
            ]);

            return {
                ...question,
                totalAnswers: answers.total,
                totalVotes: votes.total,
                author: {
                    $id: author.$id,
                    name: author.name,
                    reputation: author.prefs.reputation,
                },
            };
        })
    );

    const filteredQuestions = search
        ? enrichedQuestions.filter(question =>
              [question.title, question.content, ...question.tags]
                  .join(" ")
                  .toLowerCase()
                  .includes(search)
          )
        : enrichedQuestions;

    const startIndex = (page - 1) * QUESTIONS_PER_PAGE;
    const paginatedQuestions = filteredQuestions.slice(startIndex, startIndex + QUESTIONS_PER_PAGE);

    return (
        <>
            <Header />
            <main className="flex-1 container mx-auto max-w-screen-2xl px-4 py-10">
                {/* Page header */}
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Browse
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-foreground">All Questions</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {filteredQuestions.length} question{filteredQuestions.length === 1 ? "" : "s"} found
                            {tag && <span> tagged <span className="font-medium text-foreground">#{tag}</span></span>}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-full max-w-xs md:max-w-sm">
                            <Search />
                        </div>
                        <Link
                            href="/questions/ask"
                            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            <IconPlus className="h-4 w-4" />
                            Ask Question
                        </Link>
                    </div>
                </div>

                {paginatedQuestions.length > 0 ? (
                    <div className="space-y-4">
                        {paginatedQuestions.map(question => (
                            <QuestionCard key={question.$id} ques={question} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border py-20 text-center">
                        <IconInbox className="h-10 w-10 text-muted-foreground/50" />
                        <div>
                            <p className="font-medium text-foreground">No questions found</p>
                            <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or ask a new question.</p>
                        </div>
                        <Link
                            href="/questions/ask"
                            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            Ask a Question
                        </Link>
                    </div>
                )}

                <div className="mt-10">
                    <Pagination total={filteredQuestions.length} limit={QUESTIONS_PER_PAGE} />
                </div>
            </main>
            <Footer />
        </>
    );
}

