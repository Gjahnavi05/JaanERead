"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../../../lib/firebase";

interface Chapter {
  id: string;
  title: string;
}

export default function ManageStoryPage() {
  const { id } = useParams();

  const [chapters, setChapters] = useState<Chapter[]>([]);

  useEffect(() => {
    loadChapters();
  }, [id]);

  async function loadChapters() {
    try {
      const q = query(
        collection(db, "chapters"),
        where("storyId", "==", id)
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Chapter, "id">),
      }));

      setChapters(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete(chapterId: string) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this chapter?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "chapters", chapterId));

      setChapters((prev) =>
        prev.filter((chapter) => chapter.id !== chapterId)
      );

      alert("Chapter deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to delete chapter.");
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-6">
        📚 Story Manager
      </h1>

      <div className="mb-8">
        <Link
          href={`/story/chapter/create/${id}`}
          className="rounded-lg bg-purple-600 px-5 py-3 hover:bg-purple-700"
        >
          ➕ Add Chapter
        </Link>
      </div>

      <h2 className="text-2xl font-bold mb-5">
        Chapters
      </h2>

      {chapters.length === 0 ? (
        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">
            No chapters added yet.
          </p>
        </div>
      ) : (
        chapters.map((chapter, index) => (
          <div
            key={chapter.id}
            className="bg-gray-900 rounded-xl p-5 mb-4 flex justify-between items-center"
          >
            <div>
              <h3 className="text-lg font-bold">
                Chapter {index + 1}
              </h3>

              <p className="text-gray-300">
                {chapter.title}
              </p>
            </div>

            <div className="flex gap-3">

              <Link
                href={`/story/chapter/edit/${chapter.id}`}
                className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(chapter.id)}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
              >
                Delete
              </button>

            </div>

          </div>
        ))
      )}
    </main>
  );
}