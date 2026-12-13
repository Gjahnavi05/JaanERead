"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import { useAuth } from "../../context/AuthContext";
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

interface Comment {
  id: string;
  userName: string;
  text: string;
}

export default function Comments({ storyId }: { storyId: string }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");

  async function loadComments() {
    const q = query(
      collection(db, "comments"),
      where("storyId", "==", storyId)
    );

    const snap = await getDocs(q);

    const data = snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Comment, "id">),
    })) as Comment[];

    setComments(data);
  }

  useEffect(() => {
    loadComments().catch((error) => console.error(error));
  }, [storyId]);

  async function addComment() {
    if (!user) {
      alert("Login first.");
      return;
    }

    if (!text.trim()) return;

    await addDoc(collection(db, "comments"), {
      storyId,
      userId: user.uid,
      userName: user.displayName || "Anonymous",
      text,
      createdAt: serverTimestamp(),
    });

    setText("");
    loadComments();
  }

  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold mb-4">
        Comments
      </h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
        className="w-full bg-gray-900 rounded-lg p-4"
      />

      <button
        onClick={addComment}
        className="mt-4 bg-purple-600 px-6 py-3 rounded hover:bg-purple-700"
      >
        Post Comment
      </button>

      <div className="mt-8 space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-gray-900 rounded-lg p-4"
          >
            <h3 className="font-bold">
              {comment.userName}
            </h3>

            <p className="text-gray-300 mt-2">
              {comment.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}