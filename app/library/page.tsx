"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "../../lib/firebase";
import { useAuth } from "../../context/AuthContext";
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
  deleteDoc,
} from "firebase/firestore";
interface Story {
  id: string;
  title: string;
  description: string;
  authorName: string;
  genre: string;
  premium: boolean;
}

export default function LibraryPage() {
  const { user, loading: authLoading } = useAuth();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBookmarks() {
      if (!user) {
        setLoading(false);
        return;
      }

      const bookmarkQuery = query(
        collection(db, "bookmarks"),
        where("userId", "==", user.uid)
      );

      const bookmarkSnap = await getDocs(bookmarkQuery);

      const storyList: Story[] = [];

      for (const bookmark of bookmarkSnap.docs) {
        const storyId = bookmark.data().storyId;

        const storySnap = await getDoc(
          doc(db, "stories", storyId)
        );

        if (storySnap.exists()) {
          storyList.push({
            id: storySnap.id,
            ...(storySnap.data() as Omit<Story, "id">),
          });
        }
      }

      setStories(storyList);
      setLoading(false);
    }

    if (authLoading) return;
    if (!user) { setStories([]); setLoading(false); return; }
    setLoading(true);
    loadBookmarks().catch((error) => { console.error(error); setLoading(false); });
  }, [user, authLoading]);
async function removeBookmark(storyId: string) {
  if (!user) return;

  try {
    const q = query(
      collection(db, "bookmarks"),
      where("userId", "==", user.uid),
      where("storyId", "==", storyId)
    );

    const snapshot = await getDocs(q);

    for (const bookmark of snapshot.docs) {
      await deleteDoc(doc(db, "bookmarks", bookmark.id));
    }

    setStories((prev) =>
      prev.filter((story) => story.id !== storyId)
    );

    alert("Bookmark removed.");
  } catch (error) {
    console.error(error);
    alert("Failed to remove bookmark.");
  }
}
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        📚 My Library
      </h1>

      {authLoading || loading ? (

        <p>Loading...</p>

      ) : stories.length === 0 ? (

        <div className="bg-gray-900 rounded-xl p-8 text-center">

          <h2 className="text-2xl font-bold">
            No Bookmarks Yet
          </h2>

          <p className="text-gray-400 mt-3">
            Bookmark stories to see them here.
          </p>

        </div>

      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {stories.map((story) => (

            <Link
              key={story.id}
              href={`/story/${story.id}`}
              className="bg-gray-900 rounded-xl p-6 hover:bg-gray-800"
            >

              <h2 className="text-2xl font-bold">
                {story.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {story.authorName}
              </p>

              <p className="mt-4 text-gray-300">
                {story.description}
              </p>

              <div className="mt-4 flex gap-2">

                <span className="bg-purple-700 px-3 py-1 rounded-full text-sm">
                  {story.genre}
                </span>

                {story.premium && (
                  <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
                    Premium
                  </span>
                )}

              </div>
              <div className="mt-5">
  <button
    onClick={(e) => {
      e.preventDefault();
      removeBookmark(story.id);
    }}
    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
  >
    ❌ Remove Bookmark
  </button>
</div>

            </Link>

          ))}

        </div>

      )}

    </main>
  );
}