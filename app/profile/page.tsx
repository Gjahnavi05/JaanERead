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
} from "firebase/firestore";

interface Story {
  id: string;
  title: string;
}

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();

  const [bookmarks, setBookmarks] = useState<Story[]>([]);
  const [myStories, setMyStories] = useState<Story[]>([]);

  useEffect(() => {
    if (authLoading || !user) return;

    loadBookmarks();
    loadStories();
  }, [user, authLoading]);

  async function loadBookmarks() {
    const q = query(
      collection(db, "bookmarks"),
      where("userId", "==", user?.uid)
    );

    const snapshot = await getDocs(q);

    const list: Story[] = [];

    for (const bookmark of snapshot.docs) {
      const storyId = bookmark.data().storyId;

      const storyQuery = query(
        collection(db, "stories"),
        where("__name__", "==", storyId)
      );

      const storySnap = await getDocs(storyQuery);

      storySnap.forEach((doc) =>
        list.push({
          id: doc.id,
          title: doc.data().title,
        })
      );
    }

    setBookmarks(list);
  }

  async function loadStories() {
    const q = query(
      collection(db, "stories"),
      where("authorId", "==", user?.uid)
    );

    const snapshot = await getDocs(q);

    setMyStories(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        title: doc.data().title,
      }))
    );
  }

  if (authLoading) {
    return <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">Loading...</main>;
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        Please login first.
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white">

      <div className="max-w-5xl mx-auto p-8">

        <div className="bg-gray-900 rounded-xl p-8">

          <div className="flex items-center gap-6">

            <div className="w-24 h-24 rounded-full bg-purple-700 flex items-center justify-center text-4xl">
              👤
            </div>

            <div>

              <h1 className="text-4xl font-bold">
                {user.displayName || "Reader"}
              </h1>

              <p className="text-gray-400">
                {user.email}
              </p>

            </div>

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          <div className="bg-gray-900 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-5">
              📚 Bookmarked Stories
            </h2>

            {bookmarks.length === 0 ? (
              <p>No bookmarks yet.</p>
            ) : (
              bookmarks.map((story) => (
                <Link
                  key={story.id}
                  href={`/story/${story.id}`}
                  className="block bg-gray-800 rounded-lg p-4 mb-3 hover:bg-gray-700"
                >
                  {story.title}
                </Link>
              ))
            )}

          </div>

          <div className="bg-gray-900 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-5">
              ✍ My Stories
            </h2>

            {myStories.length === 0 ? (
              <p>You haven't published any stories.</p>
            ) : (
              myStories.map((story) => (
                <Link
                  key={story.id}
                  href={`/story/${story.id}`}
                  className="block bg-gray-800 rounded-lg p-4 mb-3 hover:bg-gray-700"
                >
                  {story.title}
                </Link>
              ))
            )}

          </div>

        </div>

      </div>

    </main>
  );
}