import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LatestQuestions from "./components/LatestQuestions";
import TopContributers from "./components/TopContributers";

export default function HomePage() {
    return (
        <>
            <Header />
            <main className="pb-20">
                <HeroSection />

                <section className="container mx-auto grid gap-10 px-4 py-16 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
                    <div className="space-y-6">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                                Community Feed
                            </p>
                            <h2 className="mt-2 text-3xl font-semibold">Latest Questions</h2>
                        </div>
                        <LatestQuestions />
                    </div>

                    <aside className="space-y-6">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                                Community
                            </p>
                            <h2 className="mt-2 text-3xl font-semibold">Top Contributors</h2>
                        </div>
                        <TopContributers />
                    </aside>
                </section>
            </main>
            <Footer />
        </>
    );
}
