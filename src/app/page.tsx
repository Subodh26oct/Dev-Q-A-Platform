import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LatestQuestions from "./components/LatestQuestions";
import TopContributers from "./components/TopContributers";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { IconBolt, IconFlame, IconTag } from "@tabler/icons-react";

const FEATURED_TAGS = [
    "javascript", "typescript", "react", "nextjs", "nodejs",
    "python", "css", "tailwindcss", "docker", "postgresql",
];

export const dynamic = "force-dynamic";

export default function HomePage() {
    return (
        <>
            <Header />
            <main className="flex-1">
                <HeroSection />

                <div className="container mx-auto max-w-screen-2xl px-4 py-14">
                    {/* Featured Tags strip */}
                    <section className="mb-12">
                        <div className="flex items-center gap-2 mb-4">
                            <IconTag className="h-4 w-4 text-primary" />
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                                Trending Topics
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {FEATURED_TAGS.map((tag) => (
                                <Link
                                    key={tag}
                                    href={`/questions?tag=${tag}`}
                                    className="inline-flex items-center rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-150 shadow-sm"
                                >
                                    #{tag}
                                </Link>
                            ))}
                        </div>
                    </section>

                    <Separator className="mb-12" />

                    {/* Main two-column layout */}
                    <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">

                        {/* Latest Questions Feed */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <IconFlame className="h-4 w-4 text-orange-500" />
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                            Community Feed
                                        </p>
                                        <h2 className="text-xl font-semibold text-foreground">Latest Questions</h2>
                                    </div>
                                </div>
                                <Link
                                    href="/questions"
                                    className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                                >
                                    View all
                                </Link>
                            </div>
                            <LatestQuestions />
                        </div>

                        {/* Sidebar */}
                        <aside className="space-y-8">
                            {/* Top Contributors Card */}
                            <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
                                <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
                                    <IconBolt className="h-4 w-4 text-yellow-500" />
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Community</p>
                                        <h2 className="text-base font-semibold text-foreground">Top Contributors</h2>
                                    </div>
                                </div>
                                <div className="p-2">
                                    <TopContributers />
                                </div>
                            </div>

                            {/* Ask Question CTA Card */}
                            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-3">
                                <h3 className="font-semibold text-foreground">Got a question?</h3>
                                <p className="text-sm text-muted-foreground">
                                    Ask the community and get answers from experienced developers.
                                </p>
                                <Link
                                    href="/questions/ask"
                                    className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                                >
                                    Ask a Question
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
