import React from "react";
import { NeonGradientCard } from "@/components/magicui/neon-gradient-card";
import NumberTicker from "@/components/magicui/number-ticker";

const DashboardStatCard = ({
    label,
    value,
    detail,
    icon,
}: {
    label: string;
    value: number;
    detail: string;
    icon: React.ReactNode;
}) => {
    return (
        <NeonGradientCard
            borderRadius={28}
            neonColors={{ firstColor: "#f59e0b", secondColor: "#fcd34d" }}
            className="h-full rounded-[28px]"
        >
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-white/90 p-6 dark:bg-neutral-950/90">
                <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-medium uppercase tracking-[0.24em] text-amber-500">
                        {label}
                    </p>
                    <div className="rounded-full border border-amber-500/20 bg-amber-500/10 p-2 text-amber-600 dark:text-amber-200">
                        {icon}
                    </div>
                </div>
                <div className="mt-8">
                    <NumberTicker value={value} className="text-4xl font-semibold text-foreground" />
                    <p className="mt-3 text-sm text-foreground/65">{detail}</p>
                </div>
            </div>
        </NeonGradientCard>
    );
};

export default DashboardStatCard;
