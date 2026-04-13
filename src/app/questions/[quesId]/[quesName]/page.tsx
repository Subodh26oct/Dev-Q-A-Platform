import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Answers from "@/components/Answers";
import Comments from "@/components/Comments";
import { MarkdownPreview } from "@/components/RTE";
import VoteButtons from "@/components/VoteButtons";
import { avatars, storage } from "@/models/client/config";
import {
    answerCollection,
    commentCollection,
    db,
    questionAttachmentBucket,
    questionCollection,
    voteCollection,
} from "@/models/name";
import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import slugify from "@/utils/slugify";
import { Models, Query } from "node-appwrite";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteQuestion from "./DeleteQuestion";
import EditQuestion from "./EditQuestion";

const mapUser = (user: Models.User<UserPrefs>) => ({
    $id: user.$id,
    name: user.name,
    reputation: user.prefs.reputation,
});

const enrichComments = async (comments: Models.DocumentList<Models.Document>) => ({
    ...comments,
    documents: await Promise.all(
        comments.documents.map(async comment => {
            const author = await users.get<UserPrefs>(comment.authorId);

            return {
                ...comment,
                author: mapUser(author),
            };
        })
    ),
});

export default async function QuestionPage({
    params,
}: {
    params: Promise<{ quesId: string; quesName: string }>;
}) {
    const { quesId } = await params;
    let question: Models.Document;

    try {
        question = await databases.getDocument(db, questionCollection, quesId);
    } catch {
        notFound();
    }

    const [author, questionUpvotes, questionDownvotes, rawQuestionComments, rawAnswers] =
        await Promise.all([
            users.get<UserPrefs>(question.authorId),
            databases.listDocuments(db, voteCollection, [
                Query.equal("type", "question"),
                Query.equal("typeId", question.$id),
                Query.equal("voteStatus", "upvoted"),
                Query.limit(100),
            ]),
            databases.listDocuments(db, voteCollection, [
                Query.equal("type", "question"),
                Query.equal("typeId", question.$id),
                Query.equal("voteStatus", "downvoted"),
                Query.limit(100),
            ]),
            databases.listDocuments(db, commentCollection, [
                Query.equal("type", "question"),
                Query.equal("typeId", question.$id),
                Query.orderDesc("$createdAt"),
                Query.limit(100),
            ]),
            databases.listDocuments(db, answerCollection, [
                Query.equal("questionId", question.$id),
                Query.orderDesc("$createdAt"),
                Query.limit(100),
            ]),
        ]);

    const questionComments = await enrichComments(rawQuestionComments);

    const answers = {
        ...rawAnswers,
        documents: await Promise.all(
            rawAnswers.documents.map(async answer => {
                const [answerAuthor, upvotes, downvotes, rawComments] = await Promise.all([
                    users.get<UserPrefs>(answer.authorId),
                    databases.listDocuments(db, voteCollection, [
                        Query.equal("type", "answer"),
                        Query.equal("typeId", answer.$id),
                        Query.equal("voteStatus", "upvoted"),
                        Query.limit(100),
                    ]),
                    databases.listDocuments(db, voteCollection, [
                        Query.equal("type", "answer"),
                        Query.equal("typeId", answer.$id),
                        Query.equal("voteStatus", "downvoted"),
                        Query.limit(100),
                    ]),
                    databases.listDocuments(db, commentCollection, [
                        Query.equal("type", "answer"),
                        Query.equal("typeId", answer.$id),
                        Query.orderDesc("$createdAt"),
                        Query.limit(100),
                    ]),
                ]);

                return {
                    ...answer,
                    author: mapUser(answerAuthor),
                    upvotesDocuments: upvotes,
                    downvotesDocuments: downvotes,
                    comments: await enrichComments(rawComments),
                };
            })
        ),
    };

    const attachmentUrl = question.attachmentId
        ? storage.getFilePreview(questionAttachmentBucket, question.attachmentId).href
        : null;

    return (
        <>
            <Header />
            <main className="container mx-auto px-4 pb-20 pt-32">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                            Question
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold">{question.title}</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <EditQuestion
                            questionId={question.$id}
                            questionTitle={question.title}
                            authorId={question.authorId}
                        />
                        <DeleteQuestion
                            questionId={question.$id}
                            authorId={question.authorId}
                            attachmentId={question.attachmentId}
                        />
                    </div>
                </div>

                <div className="mt-10 flex flex-col gap-8 lg:flex-row">
                    <VoteButtons
                        type="question"
                        id={question.$id}
                        upvotes={questionUpvotes}
                        downvotes={questionDownvotes}
                        className="lg:sticky lg:top-24"
                    />

                    <div className="min-w-0 flex-1">
                        {attachmentUrl ? (
                            <img
                                src={attachmentUrl}
                                alt={question.title}
                                className="mb-6 max-h-[420px] w-full rounded-2xl object-cover"
                            />
                        ) : null}

                        <MarkdownPreview
                            source={question.content}
                            className="rounded-2xl border border-white/10 bg-white/5 p-6"
                        />

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-2">
                                {(question.tags as string[]).map(tag => (
                                    <Link
                                        key={tag}
                                        href={`/questions?tag=${tag}`}
                                        className="rounded-lg bg-white/10 px-3 py-1 text-sm transition hover:bg-white/20"
                                    >
                                        #{tag}
                                    </Link>
                                ))}
                            </div>

                            <Link
                                href={`/users/${author.$id}/${slugify(author.name)}`}
                                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10"
                            >
                                <img
                                    src={avatars.getInitials(author.name, 48, 48).href}
                                    alt={author.name}
                                    className="rounded-xl"
                                />
                                <div>
                                    <p className="text-sm text-white/70">Asked by</p>
                                    <p className="font-medium text-orange-400">{author.name}</p>
                                    <p className="text-sm text-white/70">
                                        Reputation {author.prefs.reputation}
                                    </p>
                                </div>
                            </Link>
                        </div>

                        <Comments
                            comments={questionComments}
                            type="question"
                            typeId={question.$id}
                            className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4"
                        />

                        <div className="mt-10">
                            <Answers answers={answers} questionId={question.$id} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
