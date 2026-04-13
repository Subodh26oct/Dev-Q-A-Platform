import { db, questionCollection } from "@/models/name";
import { databases } from "@/models/server/config";
import React from "react";
import EditQues from "./EditQues";
import { notFound } from "next/navigation";

const Page = async ({ params }: { params: Promise<{ quesId: string; quesName: string }> }) => {
    const { quesId } = await params;

    let question;
    try {
        question = await databases.getDocument(db, questionCollection, quesId);
    } catch {
        notFound();
    }

    return <EditQues question={question} />;
};

export default Page;
