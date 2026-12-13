"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import { useAuth } from "../../context/AuthContext";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

interface Props {
  chapterId: string;
  storyId: string;
}

export default function ChapterLikeButton({
  chapterId,
  storyId,
}: Props) {
  const { user, loading: authLoading } = useAuth();
  const [liked, setLiked] = useState(false);
  const [likeId, setLikeId] = useState("");
  const [count, setCount] = useState(0);

  console.log("ChapterLikeButton Loaded");

  useEffect(() => {
    if (!authLoading) loadLikes();
  }, [chapterId, user, authLoading]);

  async function loadLikes() {
    try {
      const q = query(
        collection(db, "likes"),
        where("chapterId", "==", chapterId)
      );

      const snapshot = await getDocs(q);

      setCount(snapshot.size);

      if (!user) {
        setLiked(false);
        return;
      }

      const mine = snapshot.docs.find(
        (d) => d.data().userId === user.uid
      );

      if (mine) {
        setLiked(true);
        setLikeId(mine.id);
      } else {
        setLiked(false);
        setLikeId("");
      }
    } catch (error) {
      console.error("Load Likes Error:", error);
    }
  }

  async function toggleLike() {
    console.log("❤️ Like button clicked");

    console.log("Current User:", user);

    if (!user) {
      alert("Please login first.");
      return;
    }

    try {
      if (liked) {
        console.log("Removing Like...");

        await deleteDoc(doc(db, "likes", likeId));

        console.log("Like Removed");
      } else {
        console.log("Adding Like...");

        const ref = await addDoc(collection(db, "likes"), {
          chapterId,
          storyId,
          userId: user.uid,
          createdAt: serverTimestamp(),
        });

        console.log("Like Added:", ref.id);
      }

      await loadLikes();
    } catch (error) {
      console.error("Like Error:", error);
      alert("Failed to like chapter.");
    }
  }

  return (
    <button
      onClick={toggleLike}
      disabled={authLoading}
      className={`px-5 py-3 rounded-lg transition ${
        liked
          ? "bg-pink-600 hover:bg-pink-700"
          : "bg-gray-800 hover:bg-gray-700"
      }`}
    >
      {liked ? "❤️" : "🤍"} {count} Likes
    </button>
  );
}