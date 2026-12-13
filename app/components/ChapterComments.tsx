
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
  orderBy,
} from "firebase/firestore";

interface Props {
  chapterId: string;
  storyId: string;
}

interface Comment {
  id: string;
  userName: string;
  text: string;
}

export default function ChapterComments({
  chapterId,
  storyId,
}: Props) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    loadComments().catch((error) => console.error(error));
  }, [chapterId]);

  async function loadComments() {
    const q = query(
      collection(db, "comments"),
      where("chapterId", "==", chapterId),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Comment, "id">),
    })) as Comment[];

    setComments(data);
  }

  async function postComment() {
    if (!user) {
      alert("Please login.");
      return;
    }

    if (text.trim() === "") return;

    await addDoc(collection(db, "comments"), {
      chapterId,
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
      <h2 className="text-2xl font-bold mb-4">
        💬 Comments ({comments.length})
      </h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
        className="w-full bg-gray-900 rounded-lg p-4"
      />

      <button
        onClick={postComment}
        className="mt-3 bg-purple-600 px-5 py-3 rounded-lg hover:bg-purple-700"
      >
        Post Comment
      </button>

      <div className="mt-8 space-y-5">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-gray-900 rounded-lg p-4"
          >
            <h3 className="font-bold">
              {comment.userName}
            </h3>

            <p className="mt-2 text-gray-300">
              {comment.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}