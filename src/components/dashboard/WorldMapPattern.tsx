import React from "react";
import { cn } from "@/lib/utils";

const continents = [
    [
        [118, 146],
        [144, 126],
        [170, 116],
        [190, 130],
        [206, 154],
        [186, 176],
        [160, 188],
        [138, 174],
        [112, 164],
        [94, 152],
        [154, 214],
        [170, 240],
        [182, 270],
        [170, 294],
        [150, 310],
        [132, 284],
        [136, 252],
        [144, 226],
    ],
    [
        [380, 132],
        [408, 124],
        [434, 130],
        [452, 144],
        [446, 164],
        [424, 172],
        [398, 166],
        [376, 152],
    ],
    [
        [428, 190],
        [452, 206],
        [468, 230],
        [476, 258],
        [468, 288],
        [450, 316],
        [428, 336],
        [412, 306],
        [406, 274],
        [412, 242],
        [418, 214],
    ],
    [
        [496, 126],
        [532, 114],
        [568, 118],
        [604, 128],
        [638, 120],
        [676, 130],
        [714, 138],
        [752, 156],
        [788, 176],
        [820, 194],
        [848, 214],
        [846, 236],
        [816, 238],
        [780, 228],
        [748, 218],
        [714, 222],
        [686, 240],
        [660, 258],
        [632, 252],
        [612, 228],
        [592, 212],
        [560, 208],
        [532, 224],
        [506, 214],
        [492, 190],
        [486, 162],
    ],
    [
        [724, 304],
        [748, 292],
        [774, 300],
        [796, 314],
        [808, 334],
        [796, 350],
        [770, 354],
        [742, 344],
        [722, 326],
    ],
];

const WorldMapPattern = ({ className }: { className?: string }) => {
    return (
        <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
            <svg
                viewBox="0 0 960 480"
                className="absolute inset-0 h-full w-full text-amber-500/20 dark:text-amber-200/10"
                fill="none"
                aria-hidden="true"
            >
                <defs>
                    <radialGradient id="dashboard-world-glow" cx="50%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <rect width="960" height="480" fill="url(#dashboard-world-glow)" />
                {continents.flat().map(([x, y], index) => (
                    <circle
                        key={`${x}-${y}-${index}`}
                        cx={x}
                        cy={y}
                        r={index % 5 === 0 ? "4.2" : "3.2"}
                        fill="currentColor"
                    />
                ))}
            </svg>
            <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.28),transparent_55%)] dark:bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.16),transparent_55%)]" />
        </div>
    );
};

export default WorldMapPattern;
