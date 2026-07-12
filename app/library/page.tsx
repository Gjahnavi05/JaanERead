"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import Link from "next/link";
import { db } from "../../lib/firebase";

interface Story {
  id: string;
  title: string;
  description: string;
  authorName: string;
  genre: string;
  premium: boolean;
}

export default function LibraryPage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStories() {
      try {
        const q = query(
          collection(db, "stories"),
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Story[];

        setStories(data);
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    }

    loadStories();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        Loading stories...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">📚 Library</h1>

      {stories.length === 0 ? (
        <p>No stories found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story) => (
            <Link
              key={story.id}
              href={`/story/${story.id}`}
              className="bg-gray-900 rounded-xl p-6 hover:bg-gray-800 transition"
            >
              <h2 className="text-2xl font-bold mb-2">
                {story.title}
              </h2>

              <p className="text-gray-400 mb-4">
                {story.description}
              </p>

              <div className="flex justify-between text-sm text-gray-500">
                <span>✍️ {story.authorName}</span>
                <span>{story.genre}</span>
              </div>

              {story.premium && (
                <div className="mt-4 text-yellow-400 font-semibold">
                  💎 Premium
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}