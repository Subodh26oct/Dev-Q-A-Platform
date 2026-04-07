import { users } from "@/models/server/config";
import { Models, Query } from "node-appwrite";
import { UserPrefs } from "@/store/Auth";
import convertDateToRelativeTime from "@/utils/relativeTime";
import { avatars } from "@/models/client/config";
import { cn } from "@/lib/utils";

const medals = ["🥇", "🥈", "🥉"];

const ContributorRow = ({
    user,
    rank,
}: {
    user: Models.User<UserPrefs>;
    rank: number;
}) => {
    return (
        <div className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/60 transition-colors">
            {/* Rank indicator */}
            <span className={cn(
                "w-7 text-center text-sm font-bold shrink-0",
                rank < 3 ? "text-base" : "text-muted-foreground"
            )}>
                {rank < 3 ? medals[rank] : rank + 1}
            </span>

            {/* Avatar */}
            <picture>
                <img
                    src={avatars.getInitials(user.name, 32, 32).href}
                    alt={user.name}
                    className="rounded-full shrink-0 h-8 w-8 object-cover ring-2 ring-border"
                />
            </picture>

            {/* Name & time */}
            <div className="flex flex-col min-w-0 flex-1">
                <span className="text-sm font-semibold text-foreground truncate">{user.name}</span>
                <span className="text-[11px] text-muted-foreground">
                    {convertDateToRelativeTime(new Date(user.$updatedAt))}
                </span>
            </div>

            {/* Reputation badge */}
            <span className={cn(
                "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold",
                rank === 0 ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400" :
                rank === 1 ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" :
                rank === 2 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400" :
                "bg-primary/10 text-primary"
            )}>
                {user.prefs.reputation.toLocaleString()}
            </span>
        </div>
    );
};

export default async function TopContributers() {
    // Appwrite Users API does not support ordering by prefs attributes (not indexed).
    // Fetch a larger batch and sort in-memory by reputation.
    const result = await users.list<UserPrefs>([Query.limit(100)]);
    const topUsers = {
        ...result,
        users: result.users
            .sort((a, b) => (b.prefs?.reputation ?? 0) - (a.prefs?.reputation ?? 0))
            .slice(0, 8),
    };

    return (
        <div className="divide-y divide-border">
            {topUsers.users.map((user, index) => (
                <div key={user.$id}>
                    <ContributorRow user={user} rank={index} />
                </div>
            ))}
        </div>
    );
}
