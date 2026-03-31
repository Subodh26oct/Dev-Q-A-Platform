import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Pagination from "@/components/Pagination";
import QuestionCard from "@/components/QuestionCard";
import { answerCollection, db, questionCollection, voteCollection } from "@/models/name";
import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import { Models, Query } from "node-appwrite";
import Search from "./Search";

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
    searchParams: { page?: string; search?: string; tag?: string };
}) {
    const page = Math.max(1, Number(searchParams.page || "1") || 1);
    const search = normalize(searchParams.search);
    const tag = normalize(searchParams.tag);

    const queries = [Query.orderDesc("$createdAt"), Query.limit(QUESTIONS_FETCH_LIMIT)];

    if (tag) {
        queries.push(Query.equal("tags", tag));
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
            <main className="container mx-auto px-4 pb-20 pt-32">
                <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                            Explore
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold">Questions</h1>
                        <p className="mt-2 text-sm text-white/70">
                            {filteredQuestions.length} question
                            {filteredQuestions.length === 1 ? "" : "s"} found
                        </p>
                    </div>
                    <div className="w-full max-w-2xl">
                        <Search />
                    </div>
                </div>

                {paginatedQuestions.length > 0 ? (
                    <div className="space-y-6">
                        {paginatedQuestions.map(question => (
                            <QuestionCard key={question.$id} ques={question} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
                        No questions matched this filter yet.
                    </div>
                )}

                <div className="mt-8">
                    <Pagination total={filteredQuestions.length} limit={QUESTIONS_PER_PAGE} />
                </div>
            </main>
            <Footer />
        </>
    );
}
