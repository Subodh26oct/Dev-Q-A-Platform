"use client";

import { databases, storage } from "@/models/client/config";
import { db, questionAttachmentBucket, questionCollection } from "@/models/name";
import { useAuthStore } from "@/store/Auth";
import { IconTrash } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import React from "react";

const DeleteQuestion = ({
    questionId,
    authorId,
    attachmentId,
    onDeleteRedirect,
}: {
    questionId: string;
    authorId: string;
    attachmentId?: string;
    onDeleteRedirect?: string | false; // Pass false to just refresh
}) => {
    const router = useRouter();
    const { user } = useAuthStore();
    const [showConfirm, setShowConfirm] = React.useState(false);
    const [deleting, setDeleting] = React.useState(false);

    const deleteQuestion = async () => {
        setDeleting(true);
        try {
            // Delete the attachment from storage if it exists
            if (attachmentId) {
                try {
                    await storage.deleteFile(questionAttachmentBucket, attachmentId);
                } catch {
                    // Attachment may already be deleted, continue
                }
            }

            await databases.deleteDocument(db, questionCollection, questionId);
            
            if (onDeleteRedirect === false) {
                router.refresh();
                setShowConfirm(false);
                setDeleting(false);
            } else {
                router.push(onDeleteRedirect || "/questions");
            }
        } catch (error: any) {
            window.alert(error?.message || "Something went wrong");
            setDeleting(false);
            setShowConfirm(false);
        }
    };

    if (user?.$id !== authorId) return null;

    return (
        <>
            <button
                className="flex h-10 w-10 items-center justify-center rounded-full border border-red-500/50 p-1 text-red-400 duration-200 hover:bg-red-500/10 hover:border-red-500 hover:text-red-500"
                onClick={() => setShowConfirm(true)}
                title="Delete question"
            >
                <IconTrash className="h-4 w-4" />
            </button>

            {/* Confirmation Modal */}
            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="mx-4 w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
                            <IconTrash className="h-6 w-6 text-red-500" />
                        </div>
                        <h3 className="text-lg font-semibold text-white">
                            Delete this question?
                        </h3>
                        <p className="mt-2 text-sm text-white/60">
                            This action cannot be undone. The question, its attachment, and all
                            associated data will be permanently removed.
                        </p>
                        <div className="mt-6 flex items-center justify-end gap-3">
                            <button
                                className="rounded-lg px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
                                onClick={() => setShowConfirm(false)}
                                disabled={deleting}
                            >
                                Cancel
                            </button>
                            <button
                                className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600 disabled:opacity-50"
                                onClick={deleteQuestion}
                                disabled={deleting}
                            >
                                {deleting ? (
                                    <>
                                        <svg
                                            className="h-4 w-4 animate-spin"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                            />
                                        </svg>
                                        Deleting…
                                    </>
                                ) : (
                                    "Yes, delete"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DeleteQuestion;
