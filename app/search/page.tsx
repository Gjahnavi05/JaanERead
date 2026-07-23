"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../lib/firebase";

interface Story {
  id: string;
  title?: string;
  description?: string;
  authorName?: string;
  genre?: string;
  premium?: boolean;
}

export default function SearchPage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadStories() {
      const snapshot = await getDocs(collection(db, "stories"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Story[];

      setStories(data);
    }

    loadStories();
  }, []);
const filteredStories = stories.filter((story) => {
  const value = search.toLowerCase();

  const title = story.title?.toLowerCase() || "";
  const author = story.authorName?.toLowerCase() || "";
  const genre = story.genre?.toLowerCase() || "";

  return (
    title.includes(value) ||
    author.includes(value) ||
    genre.includes(value)
  );
});

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        🔍 Search Stories
      </h1>

      <input
        type="text"
        placeholder="Search by title, author or genre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg bg-gray-900 p-4 mb-10 outline-none border border-gray-700 focus:border-purple-500"
      />

      <div className="grid md:grid-cols-3 gap-6">

        {filteredStories.map((story) => (

          <div
            key={story.id}
            className="bg-gray-900 rounded-xl overflow-hidden hover:bg-gray-800 transition"
          >

            <div className="h-48 bg-purple-900"></div>

            <div className="p-5">

              <h2 className="text-2xl font-bold">
                {story.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {story.authorName}
              </p>

              <span className="inline-block mt-3 bg-purple-700 px-3 py-1 rounded-full text-sm">
                {story.genre}
              </span>

              {story.premium && (
                <div className="mt-3 text-yellow-400 font-semibold">
                  💎 Premium
                </div>
              )}

              <Link
                href={`/story/${story.id}`}
                className="block mt-5 text-center bg-purple-600 py-3 rounded-lg hover:bg-purple-700"
              >
                Read Story
              </Link>

            </div>

          </div>

        ))}

      </div>

    </main>
  );
}