import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import QuestionForm from "@/components/QuestionForm";
import Link from "next/link";

export default function AskQuestionPage() {
    return (
        <>
            <Header />
            <main className="container mx-auto px-4 pb-20 pt-32">
                <div className="mb-10 flex flex-col gap-3">
                    <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                        Ask RiverFlow
                    </p>
                    <h1 className="text-3xl font-semibold">Ask a public question</h1>
                    <p className="max-w-2xl text-sm text-white/70">
                        Share the problem clearly, add helpful tags, and include an image when it
                        makes the issue easier to understand.
                    </p>
                </div>

                <div className="flex flex-col gap-8 lg:flex-row">
                    <div className="w-full lg:w-2/3">
                        <QuestionForm />
                    </div>

                    <aside className="w-full lg:w-1/3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                            <h2 className="text-lg font-semibold">Writing a good question</h2>
                            <ul className="mt-4 space-y-3 text-sm text-white/70">
                                <li>Summarize the problem in one specific title.</li>
                                <li>Describe what you expected and what happened instead.</li>
                                <li>Add tags that match the language, framework, or tool.</li>
                                <li>Upload a screenshot when the UI or error output matters.</li>
                            </ul>
                            <div className="mt-6">
                                <Link
                                    href="/questions"
                                    className="text-sm font-medium text-orange-400 transition hover:text-orange-300"
                                >
                                    Browse recent questions
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
            <Footer />
        </>
    );
}
