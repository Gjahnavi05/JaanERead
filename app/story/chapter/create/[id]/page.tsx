"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../../../../lib/firebase";
import { useAuth } from "../../../../../context/AuthContext";

export default function CreateChapterPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handlePublish = async () => {
    if (authLoading) return;
    if (!user) {
      alert("Please login first.");
      return;
    }

    try {
      await addDoc(collection(db, "chapters"), {
        storyId: id,
        title,
        content,
        authorId: user.uid,
        createdAt: serverTimestamp(),
      });

      alert("Chapter Published!");

      router.push(`/story/manage/${id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to publish chapter.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex justify-center py-10">
      <div className="w-full max-w-3xl bg-gray-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Add Chapter
        </h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Chapter Title"
          className="w-full rounded-lg bg-gray-800 p-3 mb-4"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your chapter..."
          className="w-full rounded-lg bg-gray-800 p-3 h-96 mb-6"
        />

        <button
          onClick={handlePublish}
          disabled={authLoading}
          className="w-full rounded-lg bg-purple-600 py-3 hover:bg-purple-700"
        >
          {authLoading ? "Loading..." : "Publish Chapter"}
        </button>

      </div>
    </main>
  );
}