import React from "react";
import Link from "next/link";
import { Models } from "appwrite";
import slugify from "@/utils/slugify";
import { avatars } from "@/models/client/config";
import convertDateToRelativeTime from "@/utils/relativeTime";
import { cn } from "@/lib/utils";
import { IconMessageCircle2, IconArrowUp } from "@tabler/icons-react";

const QuestionCard = ({ ques }: { ques: Models.Document }) => {
    return (
        <div className={cn(
            "group relative flex flex-col sm:flex-row gap-0 rounded-xl border border-border bg-card shadow-sm",
            "transition-all duration-200 hover:shadow-md hover:border-primary/40 text-card-foreground overflow-hidden"
        )}>
            {/* Left accent bar */}
            <div className="hidden sm:block w-1 shrink-0 bg-transparent group-hover:bg-primary/60 transition-colors duration-200 rounded-l-xl" />

            {/* Stats column */}
            <div className="flex sm:flex-col shrink-0 gap-4 sm:gap-3 px-4 sm:px-3 py-4 sm:py-5 sm:w-20 sm:items-center sm:justify-start sm:border-r sm:border-border bg-muted/30">
                {/* Votes */}
                <div className={cn(
                    "flex sm:flex-col items-center gap-1 text-xs font-medium",
                    ques.totalVotes > 0 ? "text-primary" : "text-muted-foreground"
                )}>
                    <IconArrowUp className="h-3.5 w-3.5 shrink-0" />
                    <span className="text-sm font-semibold tabular-nums">{ques.totalVotes}</span>
                    <span className="text-[10px] font-normal">votes</span>
                </div>
                {/* Answers */}
                <div className={cn(
                    "flex sm:flex-col items-center gap-1 text-xs font-medium",
                    ques.totalAnswers > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                )}>
                    <IconMessageCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span className="text-sm font-semibold tabular-nums">{ques.totalAnswers}</span>
                    <span className="text-[10px] font-normal">answers</span>
                </div>
            </div>

            {/* Main content */}
            <div className="flex flex-col flex-1 min-w-0 px-5 py-4">
                <Link
                    href={`/questions/${ques.$id}/${slugify(ques.title)}`}
                    className="text-base font-semibold text-foreground leading-snug hover:text-primary transition-colors line-clamp-2 mb-2"
                >
                    {ques.title}
                </Link>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                    {ques.tags.map((tag: string) => (
                        <Link
                            key={tag}
                            href={`/questions?tag=${tag}`}
                            className="inline-flex items-center rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        >
                            #{tag}
                        </Link>
                    ))}
                </div>

                {/* Author & time */}
                <div className="mt-auto flex items-center gap-2 text-xs text-muted-foreground">
                    <picture>
                        <img
                            src={avatars.getInitials(ques.author.name, 18, 18).href}
                            alt={ques.author.name}
                            className="rounded"
                        />
                    </picture>
                    <Link
                        href={`/users/${ques.author.$id}/${slugify(ques.author.name)}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                        {ques.author.name}
                    </Link>
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                        {ques.author.reputation} rep
                    </span>
                    <span className="ml-auto">{convertDateToRelativeTime(new Date(ques.$createdAt))}</span>
                </div>
            </div>
        </div>
    );
};

export default QuestionCard;
