"use client";

import Navbar from "../components/Navbar";
import ContinueReading from "./components/ContinueReading";
import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

interface Story {
  id: string;
  title: string;
  description: string;
  authorName: string;
  genre: string;
  premium: boolean;
}

export default function Home() {
  const [stories, setStories] = useState<Story[]>([]);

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

  return (
    <main className="min-h-screen bg-gray-950 text-white pb-24">
      <Navbar />

      {/* Welcome */}
      <section className="px-6 mt-8">
        <h2 className="text-4xl font-bold">
          Welcome 👋
        </h2>

        <p className="text-gray-400 mt-2">
          Discover amazing stories from talented writers.
        </p>
      </section>

      {/* Continue Reading */}
      <section className="px-6 mt-10">
        <ContinueReading />
      </section>

      {/* Trending Stories */}
      <section className="px-6 mt-10">
        <h2 className="text-2xl font-bold mb-5">
          🔥 Trending Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {stories.map((story) => (
            <Link
              key={story.id}
              href={`/story/${story.id}`}
            >
              <div className="bg-gray-900 rounded-xl p-5 hover:bg-gray-800 transition cursor-pointer">

                <div className="h-40 rounded-lg bg-purple-900 mb-4"></div>

                <h3 className="text-xl font-bold">
                  {story.title}
                </h3>

                <p className="text-gray-400">
                  {story.authorName}
                </p>

                <span className="inline-block mt-3 rounded-full bg-purple-700 px-3 py-1 text-sm">
                  {story.genre}
                </span>

                {story.premium && (
                  <div className="mt-3 text-yellow-400 font-semibold">
                    💎 Premium
                  </div>
                )}

              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 mt-12">
        <h2 className="text-2xl font-bold mb-5">
          Categories
        </h2>

        <div className="flex flex-wrap gap-3">
          {[
            "Fantasy",
            "Romance",
            "Horror",
            "Mystery",
            "Adventure",
            "Sci-Fi",
            "Poetry",
          ].map((cat) => (
            <button
              key={cat}
              className="rounded-full bg-gray-800 px-5 py-2 hover:bg-purple-700"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 flex justify-around py-4">

        <Link href="/">🏠 Home</Link>

        <Link href="/explore">🔍 Explore</Link>

        <Link href="/write">✍️ Write</Link>

        <Link href="/library">📚 Library</Link>

        <Link href="/profile">👤 Profile</Link>

      </nav>
    </main>
  );
}