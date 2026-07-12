"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../../../lib/firebase";
import { useRouter } from "next/navigation";
export default function CreateStoryPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("Ongoing");
  const [premium, setPremium] = useState(false);
  const router = useRouter();
  const handleCreateStory = async () => {
  try {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first.");
      return;
    }

    const docRef = await addDoc(collection(db, "stories"), {
      title,
      description,
      genre,
      status,
      premium,
      authorId: user.uid,
      authorName: user.displayName || "Anonymous",
      createdAt: serverTimestamp(),
    });

    alert("Story created successfully!");

    router.push(`/story/manage/${docRef.id}`);
  } catch (error) {
    console.error(error);
    alert("Failed to create story.");
  }
};
  return (
    <main className="min-h-screen bg-gray-950 text-white flex justify-center py-10">
      <div className="w-full max-w-2xl bg-gray-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Create New Story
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
  onClick={handleCreateStory}
  className="w-full bg-purple-600 py-3 rounded-lg hover:bg-purple-700"
>
  Create Story
</button>

      </div>
    </main>
  );
}