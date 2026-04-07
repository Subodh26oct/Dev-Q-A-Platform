"use client";

import { IconSettings } from "@tabler/icons-react";
import { useAuthStore } from "@/store/Auth";
import Link from "next/link";
import { useParams } from "next/navigation";

const ProfileEditButton = () => {
    const { userId, userSlug } = useParams();
    const { user } = useAuthStore();

    if (user?.$id !== userId) return null;

    return (
        <Link
            href={`/users/${userId}/${userSlug}/edit`}
            className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-700 transition hover:border-amber-500/45 hover:bg-amber-500/15 dark:text-amber-200"
        >
            <IconSettings className="h-4 w-4" />
            Edit profile
        </Link>
    );
};

export default ProfileEditButton;
