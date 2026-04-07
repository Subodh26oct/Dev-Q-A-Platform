import React from "react";
import { cn } from "@/lib/utils";
import WorldMapPattern from "@/components/dashboard/WorldMapPattern";

const GoldenBackdrop = ({ className }: { className?: string }) => {
    return (
        <div className={cn("pointer-events-none fixed inset-0 overflow-hidden", className)}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.2),transparent_22%),linear-gradient(90deg,rgba(255,255,255,0.92),rgba(255,248,235,0.98),rgba(255,255,255,0.92))] dark:bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.16),transparent_20%),linear-gradient(145deg,rgba(11,11,12,1),rgba(24,19,10,1),rgba(11,11,12,1))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(245,158,11,0.12),transparent_16%),radial-gradient(circle_at_78%_18%,rgba(245,158,11,0.08),transparent_14%),radial-gradient(circle_at_50%_88%,rgba(120,53,15,0.08),transparent_24%)] dark:bg-[radial-gradient(circle_at_12%_16%,rgba(251,191,36,0.1),transparent_16%),radial-gradient(circle_at_82%_24%,rgba(251,191,36,0.06),transparent_12%),radial-gradient(circle_at_50%_90%,rgba(245,158,11,0.08),transparent_28%)]" />

            <div className="absolute inset-0 opacity-70 dark:opacity-55">
                <WorldMapPattern className="[mask-image:radial-gradient(circle_at_center,black,transparent_82%)]" />
                <WorldMapPattern className="scale-[1.1] opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_70%,transparent)]" />
            </div>

            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(245,158,11,0.03)_0,transparent_10%,transparent_90%,rgba(245,158,11,0.03)_100%)] dark:bg-[linear-gradient(90deg,rgba(251,191,36,0.04)_0,transparent_10%,transparent_90%,rgba(251,191,36,0.04)_100%)]" />
        </div>
    );
};

export default GoldenBackdrop;
