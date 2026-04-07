import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div className="container mx-auto max-w-screen-2xl px-4 py-14">
            {/* Tag strip skeleton */}
            <div className="mb-12 flex flex-wrap gap-2">
                {Array.from({ length: 10 }).map((_, i) => (
                    <Skeleton key={i} className="h-8 w-24 rounded-md" />
                ))}
            </div>

            <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
                {/* Feed skeleton */}
                <div className="space-y-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={i}
                            className="flex gap-0 rounded-xl border border-border overflow-hidden"
                        >
                            <div className="w-20 shrink-0 bg-muted/30 px-3 py-5 space-y-3">
                                <Skeleton className="h-10 w-full rounded" />
                                <Skeleton className="h-10 w-full rounded" />
                            </div>
                            <div className="flex-1 px-5 py-4 space-y-3">
                                <Skeleton className="h-5 w-3/4 rounded" />
                                <div className="flex gap-2">
                                    <Skeleton className="h-4 w-14 rounded" />
                                    <Skeleton className="h-4 w-14 rounded" />
                                    <Skeleton className="h-4 w-14 rounded" />
                                </div>
                                <Skeleton className="h-3 w-40 rounded mt-2" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sidebar skeleton */}
                <div className="space-y-4">
                    <div className="rounded-xl border border-border p-4 space-y-3">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="flex items-center gap-3 py-2">
                                <Skeleton className="h-5 w-5 rounded" />
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <div className="flex-1 space-y-1">
                                    <Skeleton className="h-3 w-24 rounded" />
                                    <Skeleton className="h-2.5 w-16 rounded" />
                                </div>
                                <Skeleton className="h-5 w-12 rounded-full" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
