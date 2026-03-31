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
        <div className="relative flex h-[420px] w-[420px] items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5">
            <div className="absolute h-56 w-56 rounded-full border border-white/10" />
            <div className="absolute h-80 w-80 rounded-full border border-white/5" />

            {labels.map((label, index) => {
                const angle = (index / labels.length) * Math.PI * 2;
                const radius = index % 2 === 0 ? 150 : 115;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                    <span
                        key={`${label}-${index}`}
                        className="absolute rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/80 backdrop-blur-sm"
                        style={{
                            transform: `translate(${x}px, ${y}px)`,
                        }}
                    >
                        {label}
                    </span>
                );
            })}

            <div className="relative rounded-full border border-orange-400/40 bg-orange-500/10 px-8 py-6 text-center shadow-[0_0_80px_rgba(249,115,22,0.25)]">
                <p className="text-xs uppercase tracking-[0.4em] text-orange-300">Tech Stack</p>
                <p className="mt-2 text-2xl font-semibold text-white">RiverFlow</p>
            </div>
        </div>
    );
}
