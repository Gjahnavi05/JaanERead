"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { db } from "../../../../lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function EditStoryPage() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("Ongoing");
  const [premium, setPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStory() {
      if (!id) return;

      const ref = doc(db, "stories", id as string);
      const snap = await getDoc(ref);

      if (!snap.exists()) {
        alert("Story not found.");
        router.push("/write");
        return;
      }

      const data = snap.data();

      setTitle(data.title || "");
      setDescription(data.description || "");
      setGenre(data.genre || "");
      setStatus(data.status || "Ongoing");
      setPremium(data.premium || false);

      setLoading(false);
    }

    loadStory();
  }, [id, router]);

  async function updateStory() {
    try {
      await updateDoc(doc(db, "stories", id as string), {
        title,
        description,
        genre,
        status,
        premium,
      });

      alert("Story updated successfully!");
      router.push("/write");
    } catch (error) {
      console.error(error);
      alert("Failed to update story.");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white flex justify-center py-10">
      <div className="w-full max-w-2xl bg-gray-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Edit Story
        </h1>

        <input
          className="w-full p-3 rounded-lg bg-gray-800 mb-4"
          placeholder="Story Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full p-3 rounded-lg bg-gray-800 mb-4 h-32"
          placeholder="Story Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="w-full p-3 rounded-lg bg-gray-800 mb-4"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <select
          className="w-full p-3 rounded-lg bg-gray-800 mb-4"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Ongoing</option>
          <option>Completed</option>
        </select>

        <label className="flex items-center gap-3 mb-6">
          <input
            type="checkbox"
            checked={premium}
            onChange={(e) => setPremium(e.target.checked)}
          />
          Premium Story
        </label>

        <button
          onClick={updateStory}
          className="w-full bg-purple-600 py-3 rounded-lg hover:bg-purple-700"
        >
          Save Changes
        </button>

      </div>
    </main>
  );
}