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
  limit,
} from "firebase/firestore";

interface Progress {
  storyId: string;
  chapterId: string;
}

interface Story {
  title: string;
}

interface Chapter {
  title: string;
}

export default function ContinueReading() {
  const { user, loading: authLoading } = useAuth();
  const [story, setStory] = useState<Story | null>(null);
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [chapterId, setChapterId] = useState("");

  useEffect(() => {
    if (!authLoading && user) loadProgress();
    if (!authLoading && !user) {
      setStory(null);
      setChapter(null);
      setChapterId("");
    }
  }, [authLoading, user]);

  async function loadProgress() {
    if (!user) return;

    const q = query(
      collection(db, "readingProgress"),
      where("userId", "==", user.uid),
      limit(1)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) return;

    const progress = snapshot.docs[0].data() as Progress;

    setChapterId(progress.chapterId);

    const storySnap = await getDocs(
      query(
        collection(db, "stories"),
        where("__name__", "==", progress.storyId)
      )
    );

    if (!storySnap.empty) {
      setStory(storySnap.docs[0].data() as Story);
    }

    const chapterSnap = await getDocs(
      query(
        collection(db, "chapters"),
        where("__name__", "==", progress.chapterId)
      )
    );

    if (!chapterSnap.empty) {
      setChapter(chapterSnap.docs[0].data() as Chapter);
    }
  }

  if (!story || !chapter) return null;

  return (
    <div className="bg-gray-900 rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-bold mb-3">
        📖 Continue Reading
      </h2>

      <h3 className="text-xl font-semibold">
        {story.title}
      </h3>

      <p className="text-gray-400 mt-2">
        {chapter.title}
      </p>

      <Link
        href={`/story/read/${chapterId}`}
        className="inline-block mt-4 bg-purple-600 px-5 py-3 rounded-lg hover:bg-purple-700"
      >
        Continue →
      </Link>
    </div>
  );
}