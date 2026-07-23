"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../../../lib/firebase";

interface Story {
  id: string;
  title: string;
  description: string;
  genre: string;
  premium: boolean;
  authorName: string;
}

export default function AuthorPage() {
  const { id } = useParams();

  const [stories, setStories] = useState<Story[]>([]);
  const [authorName, setAuthorName] = useState("");

  useEffect(() => {
    async function loadStories() {
      const q = query(
        collection(db, "stories"),
        where("authorId", "==", id)
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Story, "id">),
      })) as Story[];

      if (data.length > 0) {
        setAuthorName(data[0].authorName);
      }

      setStories(data);
    }

    if (id) loadStories();
  }, [id]);

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-4xl font-bold">{authorName}</h1>

      <p className="text-gray-400 mt-2">
        Stories by this author
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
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
              {story.description}
            </p>

            <div className="mt-4 flex gap-2">
              <span className="bg-purple-700 px-3 py-1 rounded-full text-sm">
                {story.genre}
              </span>

              {story.premium && (
                <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm">
                  Premium
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}