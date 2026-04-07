"use client";

import { databases } from "@/models/client/config";
import { db, voteCollection } from "@/models/name";
import { useAuthStore } from "@/store/Auth";
import { cn } from "@/lib/utils";
import { IconCaretUpFilled, IconCaretDownFilled } from "@tabler/icons-react";
import { ID, Models, Query } from "appwrite";
import { useRouter } from "next/navigation";
import React from "react";

const VoteButtons = ({
    type,
    id,
    upvotes,
    downvotes,
    className,
}: {
    type: "question" | "answer";
    id: string;
    upvotes: Models.DocumentList<Models.Document>;
    downvotes: Models.DocumentList<Models.Document>;
    className?: string;
}) => {
    const [votedDocument, setVotedDocument] = React.useState<Models.Document | null>();
    const [voteResult, setVoteResult] = React.useState<number>(upvotes.total - downvotes.total);

    const { user } = useAuthStore();
    const router = useRouter();

    React.useEffect(() => {
        (async () => {
            if (user) {
                const response = await databases.listDocuments(db, voteCollection, [
                    Query.equal("type", type),
                    Query.equal("typeId", id),
                    Query.equal("votedById", user.$id),
                ]);
                setVotedDocument(() => response.documents[0] || null);
            }
        })();
    }, [user, id, type]);

    const toggleUpvote = async () => {
        if (!user) return router.push("/login");
        if (votedDocument === undefined) return;

        try {
            const response = await fetch(`/api/vote`, {
                method: "POST",
                body: JSON.stringify({ votedById: user.$id, voteStatus: "upvoted", type, typeId: id }),
            });
            const data = await response.json();
            if (!response.ok) throw data;
            setVoteResult(() => data.data.voteResult);
            setVotedDocument(() => data.data.document);
        } catch (error: any) {
            window.alert(error?.message || "Something went wrong");
        }
    };

    const toggleDownvote = async () => {
        if (!user) return router.push("/login");
        if (votedDocument === undefined) return;

        try {
            const response = await fetch(`/api/vote`, {
                method: "POST",
                body: JSON.stringify({ votedById: user.$id, voteStatus: "downvoted", type, typeId: id }),
            });
            const data = await response.json();
            if (!response.ok) throw data;
            setVoteResult(() => data.data.voteResult);
            setVotedDocument(() => data.data.document);
        } catch (error: any) {
            window.alert(error?.message || "Something went wrong");
        }
    };

    const isUpvoted = votedDocument?.voteStatus === "upvoted";
    const isDownvoted = votedDocument?.voteStatus === "downvoted";

    return (
        <div className={cn("flex shrink-0 flex-col items-center justify-start gap-y-2", className)}>
            <button
                onClick={toggleUpvote}
                title="Upvote"
                className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-md border transition-colors",
                    isUpvoted
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5"
                )}
            >
                <IconCaretUpFilled className="h-4 w-4" />
            </button>
            <span className={cn("text-sm font-semibold tabular-nums", voteResult > 0 ? "text-primary" : voteResult < 0 ? "text-destructive" : "text-muted-foreground")}>
                {voteResult}
            </span>
            <button
                onClick={toggleDownvote}
                title="Downvote"
                className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-md border transition-colors",
                    isDownvoted
                        ? "border-destructive bg-destructive/10 text-destructive"
                        : "border-border bg-background text-muted-foreground hover:border-destructive/50 hover:text-destructive hover:bg-destructive/5"
                )}
            >
                <IconCaretDownFilled className="h-4 w-4" />
            </button>
        </div>
    );
};

export default VoteButtons;

