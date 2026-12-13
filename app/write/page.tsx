"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import { useAuth } from "../../context/AuthContext";
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  writeBatch,
} from "firebase/firestore";

interface Story {
  id: string;
  title: string;
  description: string;
  genre: string;
  premium: boolean;
}

export default function WritePage() {
  const { user, loading: authLoading } = useAuth();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStories() {
      if (!user) {
        setLoading(false);
        return;
      }

      const q = query(
        collection(db, "stories"),
        where("authorId", "==", user.uid)
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Story, "id">),
      })) as Story[];

      setStories(data);
      setLoading(false);
    }

    if (authLoading) return;
    if (!user) { setStories([]); setLoading(false); return; }
    setLoading(true);
    loadStories().catch((error) => { console.error(error); setLoading(false); });
  }, [user, authLoading]);

  async function deleteStory(storyId: string) {
    const confirmDelete = window.confirm(
      "Delete this story and ALL its chapters?"
    );

    if (!confirmDelete) return;

    try {
      const batch = writeBatch(db);

      // Delete story
      batch.delete(doc(db, "stories", storyId));

      // Delete all chapters
      const chapterQuery = query(
        collection(db, "chapters"),
        where("storyId", "==", storyId)
      );

      const chapterSnapshot = await getDocs(chapterQuery);

      chapterSnapshot.forEach((chapter) => {
        batch.delete(chapter.ref);
      });

      await batch.commit();

      setStories((prev) =>
        prev.filter((story) => story.id !== storyId)
      );

      alert("Story and all chapters deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to delete story.");
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">My Stories</h1>

        <Link
          href="/story/create"
          className="bg-purple-600 px-5 py-3 rounded-lg hover:bg-purple-700"
        >
          ➕ Create Story
        </Link>
      </div>

      {authLoading || loading ? (
        <p className="text-center text-xl">Loading...</p>
      ) : stories.length === 0 ? (
        <div className="bg-gray-900 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold">
            No Stories Yet
          </h2>

          <p className="text-gray-400 mt-3">
            Create your first story.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {stories.map((story) => (
            <div
              key={story.id}
              className="bg-gray-900 rounded-xl p-6"
            >
              <h2 className="text-2xl font-bold">
                {story.title}
              </h2>

              <p className="text-gray-400 mt-3">
                {story.description}
              </p>

              <div className="flex gap-2 mt-4 flex-wrap">
                <span className="bg-purple-700 px-3 py-1 rounded-full text-sm">
                  {story.genre}
                </span>

                {story.premium && (
                  <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
                    Premium
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <Link
                  href={`/story/manage/${story.id}`}
                  className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
                >
                  📚 Manage Chapters
                </Link>

                <Link
                  href={`/story/edit/${story.id}`}
                  className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
                >
                  ✏ Edit Story
                </Link>

                <Link
                  href={`/story/${story.id}`}
                  className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-600"
                >
                  👁 View Story
                </Link>

                <button
                  onClick={() => deleteStory(story.id)}
                  className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}