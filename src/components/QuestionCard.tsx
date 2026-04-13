import React from "react";
import Link from "next/link";
import { Models } from "appwrite";
import slugify from "@/utils/slugify";
import { avatars } from "@/models/client/config";
import convertDateToRelativeTime from "@/utils/relativeTime";
import { cn } from "@/lib/utils";
import { IconMessageCircle2, IconArrowUp, IconPaperclip } from "@tabler/icons-react";
import DeleteQuestion from "@/app/questions/[quesId]/[quesName]/DeleteQuestion";
import { storage } from "@/models/client/config";
import { questionAttachmentBucket } from "@/models/name";

const QuestionCard = ({ ques }: { ques: Models.Document }) => {
    // Generate attachment URL if it exists
    let attachmentUrl = "";
    if (ques.attachmentId) {
        attachmentUrl = storage.getFilePreview(questionAttachmentBucket, ques.attachmentId).href;
    }

    return (
        <div className={cn(
            "group relative flex flex-col md:flex-row gap-0 rounded-2xl border border-white/10 bg-card overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:border-primary/30 dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.04)]"
        )}>
            {/* Accent Line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

            {/* Stats Column */}
            <div className="flex md:flex-col items-center gap-4 md:gap-3 p-4 md:w-24 md:border-r border-border shrink-0 bg-muted/20 md:justify-center relative z-10">
                {/* Votes */}
                <div className={cn(
                    "flex flex-row md:flex-col items-center gap-1.5 md:gap-0.5",
                    ques.totalVotes > 0 ? "text-primary dark:text-primary" : "text-muted-foreground"
                )}>
                    <div className="flex items-center justify-center p-1.5 rounded-full bg-background border border-border/50 shadow-sm md:mb-1">
                        <IconArrowUp className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold tabular-nums">{ques.totalVotes}</span>
                    <span className="text-[10px] uppercase font-semibold tracking-wider opacity-70">Votes</span>
                </div>
                
                {/* Answers */}
                <div className={cn(
                    "flex flex-row md:flex-col items-center gap-1.5 md:gap-0.5 mt-0 md:mt-2",
                    ques.totalAnswers > 0 ? "text-emerald-500" : "text-muted-foreground"
                )}>
                    <div className="flex items-center justify-center p-1.5 rounded-full bg-background border border-border/50 shadow-sm md:mb-1">
                        <IconMessageCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold tabular-nums">{ques.totalAnswers}</span>
                    <span className="text-[10px] uppercase font-semibold tracking-wider opacity-70">Answers</span>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 p-5 min-w-0 z-10">
                <div className="flex justify-between items-start gap-4 mb-2">
                    <Link
                        href={`/questions/${ques.$id}/${slugify(ques.title)}`}
                        className="text-lg font-bold text-foreground leading-tight hover:text-primary transition-colors line-clamp-2"
                    >
                        {ques.title}
                    </Link>

                    {/* Delete action area */}
                    <div className="shrink-0 -mt-1 -mr-1">
                        <DeleteQuestion 
                            questionId={ques.$id} 
                            authorId={ques.authorId} 
                            attachmentId={ques.attachmentId}
                            onDeleteRedirect={false} 
                        />
                    </div>
                </div>

                {/* Optional Attachment Preview Thumbnail */}
                {attachmentUrl && (
                    <div className="flex items-center gap-2 mb-4 text-xs font-medium text-muted-foreground bg-muted/40 w-fit px-2.5 py-1.5 rounded-md border border-border/50">
                        <IconPaperclip className="w-3.5 h-3.5" />
                        <span>Includes media attachment</span>
                    </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5 mt-auto">
                    {ques.tags.map((tag: string) => (
                        <Link
                            key={tag}
                            href={`/questions?tag=${tag}`}
                            className="inline-flex items-center justify-center rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                        >
                            #{tag}
                        </Link>
                    ))}
                </div>

                {/* Footer Area - Author and Date */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50 mt-auto">
                    <div className="flex items-center gap-2.5">
                        <picture>
                            <img
                                src={avatars.getInitials(ques.author.name, 36, 36).href}
                                alt={ques.author.name}
                                className="w-6 h-6 rounded-md shadow-sm border border-border/50"
                            />
                        </picture>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                                <Link
                                    href={`/users/${ques.author.$id}/${slugify(ques.author.name)}`}
                                    className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
                                >
                                    {ques.author.name}
                                </Link>
                                <span className="inline-flex items-center justify-center rounded bg-orange-500/10 px-1.5 py-0.5 text-[10px] font-bold text-orange-600 dark:text-orange-400">
                                    {ques.author.reputation}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                        {convertDateToRelativeTime(new Date(ques.$createdAt))}
                    </span>
                </div>
            </div>

            {/* Image background hint if attachment exists */}
            {attachmentUrl && (
                <div 
                    className="absolute inset-0 opacity-[0.03] pointer-events-none rounded-2xl z-0" 
                    style={{
                        backgroundImage: `url(${attachmentUrl})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
            )}
        </div>
    );
};

export default QuestionCard;
