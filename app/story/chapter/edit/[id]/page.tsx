"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../../../lib/firebase";

export default function EditChapterPage() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    async function loadChapter() {
      const chapterRef = doc(db, "chapters", id as string);
      const chapterSnap = await getDoc(chapterRef);

      if (chapterSnap.exists()) {
        const data = chapterSnap.data();
        setTitle(data.title);
        setContent(data.content);
      }
    }

    loadChapter();
  }, [id]);

  const handleUpdate = async () => {
    await updateDoc(doc(db, "chapters", id as string), {
      title,
      content,
    });

    alert("Chapter updated successfully!");

    router.back();
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex justify-center py-10">
      <div className="w-full max-w-3xl rounded-xl bg-gray-900 p-8">

        <h1 className="mb-8 text-4xl font-bold">
          Edit Chapter
        </h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 w-full rounded-lg bg-gray-800 p-3"
          placeholder="Chapter Title"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="mb-6 h-96 w-full rounded-lg bg-gray-800 p-3"
          placeholder="Chapter Content"
        />

        <button
          onClick={handleUpdate}
          className="w-full rounded-lg bg-green-600 py-3 hover:bg-green-700"
        >
          Save Changes
        </button>

      </div>
    </main>
  );
}