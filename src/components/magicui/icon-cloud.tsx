"use client";

export type DynamicCloudProps = {
    iconSlugs: string[];
};

export default function IconCloud({ iconSlugs }: DynamicCloudProps) {
    const labels = iconSlugs.slice(0, 18).map(slug =>
        slug
            .replace(/dot/gi, ".")
            .replace(/([a-z])([A-Z])/g, "$1 $2")
            .replace(/-/g, " ")
    );

    return (
        <div className="relative flex h-[420px] w-[420px] items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white/35 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:shadow-none">
            <div className="absolute h-56 w-56 rounded-full border border-black/10 dark:border-white/10" />
            <div className="absolute h-80 w-80 rounded-full border border-black/5 dark:border-white/5" />

            {labels.map((label, index) => {
                const angle = (index / labels.length) * Math.PI * 2;
                const radius = index % 2 === 0 ? 150 : 115;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                    <span
                        key={`${label}-${index}`}
                        className="absolute rounded-full border border-black/10 bg-white/75 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-800 shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur-sm dark:border-white/10 dark:bg-black/40 dark:text-white/80 dark:shadow-none"
                        style={{
                            transform: `translate(${x}px, ${y}px)`,
                        }}
                    >
                        {label}
                    </span>
                );
            })}

            <div className="relative rounded-full border border-orange-400/40 bg-white/85 px-8 py-6 text-center shadow-[0_0_80px_rgba(249,115,22,0.2)] dark:bg-orange-500/10">
                <p className="text-xs uppercase tracking-[0.4em] text-amber-600 dark:text-orange-300">Tech Stack</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">RiverFlow</p>
            </div>
        </div>
    );
}
